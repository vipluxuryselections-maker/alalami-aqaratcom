const crypto = require('crypto');

const PHONE_PATTERNS = [
  /(?:\+?966|00966|0)?\s*5(?:[\s\-._/()]*\d){8}/g,
  /(?:\+?\d{1,3}[\s\-._/()]*)?(?:\(?\d{2,4}\)?[\s\-._/()]*){2,4}\d{2,4}/g,
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
  /(?:https?:\/\/)?(?:www\.)?(?:wa\.me|api\.whatsapp\.com|t\.me|telegram\.me|snapchat\.com|instagram\.com|twitter\.com|x\.com)\/[^\s]+/gi,
  /(?:صفر\s*خمسة|صفر\s*خمسه|zero\s*five|واتس\s*اب|واتساب|سناب\s*شات|تليجرام|تلغرام|انستقرام|حسابي\s*في|تواصل\s*معي\s*خارج)[^\n،.]{0,35}/gi
];

const MASK_LABEL = '[🔒 محجب لحماية السعي — متاح للمشتركين فقط]';
const activeSubCache = new Map();

function sanitizePublicText(val) {
  if (typeof val !== 'string' || val.length < 4) return val;
  let cleaned = val;
  for (const rx of PHONE_PATTERNS) {
    cleaned = cleaned.replace(rx, MASK_LABEL);
  }
  return cleaned;
}

function deepSanitizeIncoming(obj, parentKey = '') {
  if (!obj || typeof obj !== 'object') {
    if (typeof obj === 'string') {
      const k = parentKey.toLowerCase();
      if (['phone', 'mobile', 'whatsapp', 'contactphone', 'ownerphone', 'password', 'token'].includes(k)) {
        return obj;
      }
      return sanitizePublicText(obj);
    }
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map((item) => deepSanitizeIncoming(item, parentKey));
  }
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    out[k] = deepSanitizeIncoming(v, k);
  }
  return out;
}

function maskOutgoingForNonSubscribers(data, isSubscriber) {
  if (isSubscriber || !data || typeof data !== 'object') return data;
  if (Array.isArray(data)) {
    return data.map((item) => maskOutgoingForNonSubscribers(item, false));
  }
  const out = {};
  for (const [k, v] of Object.entries(data)) {
    const lk = k.toLowerCase();
    if (['phone', 'mobile', 'whatsapp', 'contactphone', 'ownerphone', 'sellerphone', 'buyerphone'].includes(lk)) {
      out[k] = v ? '🔒 متاح للمشتركين فقط' : '';
    } else if (typeof v === 'string') {
      out[k] = sanitizePublicText(v);
    } else if (v && typeof v === 'object') {
      out[k] = maskOutgoingForNonSubscribers(v, false);
    } else {
      out[k] = v;
    }
  }
  return out;
}

async function ensureSubTable(pool) {
  if (!pool || typeof pool.query !== 'function') return;
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS vip_subscriptions (
        sub_token TEXT PRIMARY KEY,
        charge_id TEXT UNIQUE,
        phone TEXT,
        plan_name TEXT,
        expires_at TIMESTAMPTZ NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);
  } catch (_) {}
}

async function grantSubscription(pool, chargeId, phone = '', planName = 'VIP', days = 30) {
  const token = 'SUB_' + crypto.randomBytes(18).toString('hex');
  const expiresAt = new Date(Date.now() + days * 86400000);
  activeSubCache.set(token, expiresAt.getTime());
  if (pool && typeof pool.query === 'function') {
    try {
      await ensureSubTable(pool);
      const res = await pool.query(
        `INSERT INTO vip_subscriptions (sub_token, charge_id, phone, plan_name, expires_at)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (charge_id) DO UPDATE SET expires_at = EXCLUDED.expires_at
         RETURNING sub_token, expires_at`,
        [token, chargeId || token, phone, planName, expiresAt.toISOString()]
      );
      if (res.rows && res.rows[0]) {
        const savedToken = res.rows[0].sub_token;
        activeSubCache.set(savedToken, new Date(res.rows[0].expires_at).getTime());
        return savedToken;
      }
    } catch (_) {}
  }
  return token;
}

async function verifySubToken(pool, token) {
  if (!token || !token.startsWith('SUB_')) return false;
  const cachedExp = activeSubCache.get(token);
  if (cachedExp && cachedExp > Date.now()) return true;
  if (pool && typeof pool.query === 'function') {
    try {
      const res = await pool.query(
        `SELECT expires_at FROM vip_subscriptions WHERE sub_token = $1 AND expires_at > NOW() LIMIT 1`,
        [token]
      );
      if (res.rows && res.rows[0]) {
        activeSubCache.set(token, new Date(res.rows[0].expires_at).getTime());
        return true;
      }
    } catch (_) {}
  }
  return false;
}

function attachAntiBypassShield(app, io, pool = null) {
  ensureSubTable(pool);

  app.get('/api/subscriptions/status', async (req, res) => {
    const token = (req.headers['x-subscription-token'] || req.query.subToken || '').toString().trim();
    const active = await verifySubToken(pool, token);
    res.json({ active, masked: !active });
  });

  app.use('/api', async (req, res, next) => {
    const isAdmin = Boolean(req.headers['x-platform-admin-token'] || req.headers['authorization']);
    const subToken = (req.headers['x-subscription-token'] || req.query.subToken || '').toString().trim();
    const isSubscriber = isAdmin || (await verifySubToken(pool, subToken));

    if (['POST', 'PUT', 'PATCH'].includes(req.method) && req.body && typeof req.body === 'object') {
      if (!req.path.includes('/admin/') && !req.path.includes('/auth/') && !req.path.includes('/staff/')) {
        req.body = deepSanitizeIncoming(req.body);
      }
    }

    if (req.method === 'GET' && !req.path.includes('/admin/') && !req.path.includes('/staff/')) {
      const origJson = res.json.bind(res);
      res.json = async (payload) => {
        if (req.path.includes('/payments/verify/') && payload && (payload.paid === true || payload.status === 'CAPTURED' || payload.verified === true)) {
          const issuedToken = await grantSubscription(pool, req.params.chargeId || payload.chargeId, payload.phone || '', payload.plan || 'VIP', 30);
          return origJson({ ...payload, subscriptionToken: issuedToken, contactsUnlocked: true });
        }
        return origJson(maskOutgoingForNonSubscribers(payload, isSubscriber));
      };
    }

    next();
  });

  if (io && typeof io.use === 'function') {
    io.use(async (socket, next) => {
      const token = (socket.handshake && socket.handshake.auth && socket.handshake.auth.subToken) || '';
      const isSub = await verifySubToken(pool, token);
      const origOnevent = socket.onevent;
      socket.onevent = function (packet) {
        if (!isSub && packet && Array.isArray(packet.data)) {
          packet.data = packet.data.map((arg) => deepSanitizeIncoming(arg));
        }
        origOnevent.call(this, packet);
      };
      next();
    });
  }
}

module.exports = { attachAntiBypassShield, sanitizePublicText, grantSubscription, verifySubToken };

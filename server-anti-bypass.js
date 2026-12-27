const PHONE_PATTERNS = [
  /(?:\+?966|00966|0)?\s*5(?:[\s\-._/()]*\d){8}/g,
  /(?:\+?\d{1,3}[\s\-._/()]*)?(?:\(?\d{2,4}\)?[\s\-._/()]*){2,4}\d{2,4}/g,
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
  /(?:https?:\/\/)?(?:www\.)?(?:wa\.me|api\.whatsapp\.com|t\.me|telegram\.me|snapchat\.com|instagram\.com|twitter\.com|x\.com)\/[^\s]+/gi,
  /(?:صفر\s*خمسة|صفر\s*خمسه|zero\s*five|واتس\s*اب|واتساب|سناب\s*شات|تليجرام|تلغرام|انستقرام|حسابي\s*في|تواصل\s*معي\s*خارج)[^\n،.]{0,35}/gi
];

const MASK_LABEL = '[🔒 محجب لحماية السعي — متاح للمشتركين فقط]';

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

function attachAntiBypassShield(app, io) {
  app.use('/api', (req, res, next) => {
    const isAdmin = Boolean(req.headers['x-platform-admin-token'] || req.headers['authorization']);
    const subToken = (req.headers['x-subscription-token'] || req.query.subToken || '').toString().trim();
    const isSubscriber = isAdmin || (subToken.length >= 16 && subToken.startsWith('SUB_'));

    if (['POST', 'PUT', 'PATCH'].includes(req.method) && req.body && typeof req.body === 'object') {
      if (!req.path.includes('/admin/') && !req.path.includes('/auth/') && !req.path.includes('/staff/')) {
        req.body = deepSanitizeIncoming(req.body);
      }
    }

    if (req.method === 'GET' && !req.path.includes('/admin/') && !req.path.includes('/staff/')) {
      const origJson = res.json.bind(res);
      res.json = (payload) => origJson(maskOutgoingForNonSubscribers(payload, isSubscriber));
    }

    next();
  });

  if (io && typeof io.use === 'function') {
    io.use((socket, next) => {
      const origOnevent = socket.onevent;
      socket.onevent = function (packet) {
        if (packet && Array.isArray(packet.data)) {
          packet.data = packet.data.map((arg) => deepSanitizeIncoming(arg));
        }
        origOnevent.call(this, packet);
      };
      next();
    });
  }
}

module.exports = { attachAntiBypassShield, sanitizePublicText };

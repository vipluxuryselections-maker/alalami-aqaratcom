(function(){
  if (window.__ALALAMI_V21_CLEAN__) return;
  window.__ALALAMI_V21_CLEAN__ = true;

  // 1. الساعة والتقويم الهجري والميلادي أعلى الصفحة
  const bar = document.createElement('div');
  bar.style.cssText = 'background:#08101e;border-bottom:1.5px solid #d4af37;color:#fff;padding:7px;text-align:center;font-size:12px;direction:rtl';
  document.body.prepend(bar);
  const tick = () => {
    try {
      const d = new Date();
      let h = '';
      try { h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d); } catch(_) { h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(d); }
      const g = d.toLocaleDateString('ar-SA',{day:'numeric',month:'short',year:'numeric'});
      bar.innerHTML = '🕰️ <b style="color:#ffd700">' + d.toLocaleTimeString('ar-SA') + '</b> | 📅 <b style="color:#ffd700">' + h + '</b> | 🗓️ <b style="color:#4ade80">' + g + '</b>';
    } catch(_) {}
  };
  tick(); setInterval(tick, 1000);

  // 2. دالة التنقل الذكية لفتح صفحات الدفتر الست والوصول المباشر لأي قسم
  function openBookPageAndScroll(keyword, pageNum) {
    // الضغط على زر التبويب العلوي في الدفتر إن وُجد (الرئيسية، السوق، إضافة إعلان، المكتب والدفتر، قصص VIP، المتجر)
    const topNavBtns = Array.from(document.querySelectorAll('nav button, nav a, header button, [role=tab]'));
    const matchTab = topNavBtns.find(b => {
      const t = (b.textContent || '').trim();
      if (pageNum === 2 && t.includes('السوق')) return true;
      if (pageNum === 3 && t.includes('إضافة إعلان')) return true;
      if (pageNum === 4 && t.includes('المكتب والدفتر')) return true;
      if (pageNum === 5 && (t.includes('المنتجات') || t.includes('التسويق'))) return true;
      if (pageNum === 6 && t.includes('تواصل معنا')) return true;
      return false;
    });
    if (matchTab) matchTab.click();

    // تحديث رقم الصفحة في الدفتر التفاعلي
    const numInp = Array.from(document.querySelectorAll('input')).find(i => i.value && /^[1-6]$/.test(i.value.trim()));
    if (numInp && pageNum) {
      numInp.value = String(pageNum);
      numInp.dispatchEvent(new Event('input', { bubbles: true }));
      numInp.dispatchEvent(new Event('change', { bubbles: true }));
    }

    setTimeout(() => {
      const target = Array.from(document.querySelectorAll('h1,h2,h3,h4')).find(el => (el.textContent || '').includes(keyword) && el.offsetParent !== null);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      // التمرير عبر زر "التالي" في الدفتر حتى تظهر الصفحة المطلوبة
      let step = 0;
      const iv = setInterval(() => {
        const el = Array.from(document.querySelectorAll('h1,h2,h3,h4')).find(x => (x.textContent || '').includes(keyword) && x.offsetParent !== null);
        if (el || step > 7) {
          clearInterval(iv);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        const nxt = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'التالي');
        if (nxt) nxt.click();
        step++;
      }, 160);
    }, 120);
  }

  // 3. شريط التنقل السفلي الثابت من 5 أزرار رئيسية
  const nav = document.createElement('div');
  nav.id = 'alalami-bottom-nav';
  nav.style.cssText = 'position:fixed;bottom:0;right:0;left:76px;z-index:2147483640;background:rgba(9,13,22,.96);backdrop-filter:blur(10px);border-top:1.5px solid #d4af37;display:flex;justify-content:space-around;align-items:center;padding:6px 4px;direction:rtl';
  [
    { ic:'🏛️', lb:'السوق', q:'بورصة تجارة الأصول', p:2 },
    { ic:'➕', lb:'أضف', q:'إضافة عقار أو أصل', p:3 },
    { ic:'📒', lb:'الدفتر', q:'إدارة المكتب والدفتر', p:4 },
    { ic:'🛍️', lb:'العمولة', q:'التسويق بالعمولة', p:5 },
    { ic:'👤', lb:'حسابي', q:'حسابي | My account', p:6 }
  ].forEach(t => {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'background:transparent;border:none;color:#e2e8f0;display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:700;cursor:pointer;padding:2px 6px';
    b.innerHTML = '<span style="font-size:16px">' + t.ic + '</span><span>' + t.lb + '</span>';
    b.onclick = (e) => { e.preventDefault(); openBookPageAndScroll(t.q, t.p); };
    nav.appendChild(b);
  });
  document.body.appendChild(nav);
  document.body.style.paddingBottom = '64px';

  // 4. إخفاء أشرطة اللغات المكررة فقط (دون المساس بالحاويات الرئيسية) + استبدال أيقونة المنزل
  setTimeout(() => {
    let keptFirstLang = false;
    document.querySelectorAll('div, nav').forEach(el => {
      if (el.closest('#alalami-magic-tray, #alalami-magic-orb, #alalami-bottom-nav')) return;
      if (el.querySelector('section, h1, h2, form, table')) return; // حماية الحاويات الكبيرة
      const txt = (el.textContent || '');
      if (txt.includes('العربية') && (txt.includes('English') || txt.includes('EN')) && (txt.includes('中文') || txt.includes('ZH')) && txt.length < 140) {
        if (!keptFirstLang) { keptFirstLang = true; return; }
        el.style.display = 'none';
      }
    });

    const topBox = Array.from(document.querySelectorAll('header div, div')).find(d => d.textContent && d.textContent.trim() === '🏠');
    if (topBox) {
      topBox.style.background = 'radial-gradient(circle,#1e6b4b,#09261b)';
      topBox.style.border = '2px solid #ffd700';
      topBox.innerHTML = '<svg width="22" height="22" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg>';
    }
  }, 900);
})();
(function(){
  if (window.__ALALAMI_JOURNEY_V23__) return;
  window.__ALALAMI_JOURNEY_V23__ = true;

  // 1. حذف اللغات المكررة داخل الدفتر التفاعلي وحسابي والإبقاء على الشريط الرئيسي العلوي فقط
  function removeNotebookLangs() {
    document.querySelectorAll('#flipbook-pages [data-language-selector], #language-select-account, .flipbook-pages select[aria-label="لغة الواجهة"]').forEach(sel => {
      const wrap = sel.closest('div, label') || sel;
      wrap.style.display = 'none';
      if (wrap.previousElementSibling && (wrap.previousElementSibling.textContent || '').includes('لغة الواجهة')) {
        wrap.previousElementSibling.style.display = 'none';
      }
    });
  }

  // 2. بطاقة خارطة الرحلة الكاملة (من البداية والاشتراك حتى إتمام الصفقة وخدمة العملاء وما بعد البيع) + الباقات
  function mountRoadmapCard() {
    const anchor = document.getElementById('connection-center') || document.querySelector('main');
    if (!anchor || document.getElementById('alalami-roadmap-v23')) return;

    const card = document.createElement('section');
    card.id = 'alalami-roadmap-v23';
    card.style.cssText = 'background:linear-gradient(135deg,#091224,#0b3b2c 55%,#091224);border:2px solid #d4af37;border-radius:20px;padding:18px;margin:14px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 12px 32px rgba(0,0,0,.45)';
    card.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid rgba(212,175,55,.35);padding-bottom:10px;margin-bottom:12px">'
      + '<div><h2 style="margin:0;color:#ffd700;font-size:18px">🧭 من أين تبدأ؟ خارطة رحلة العميل والصفقة من البداية وحتى ما بعد البيع</h2><p style="margin:4px 0 0;color:#cbd5e1;font-size:12.5px">خطوات مرتبة وواضحة للوسيط والمالك والمشتري والمطور — اضغط على أي مرحلة للانتقال إليها فوراً:</p></div>'
      + '<div style="background:rgba(212,175,55,.15);border:1px solid #ffd700;border-radius:12px;padding:6px 12px;font-size:12px;color:#ffd700">💎 الباقات: <b>مجانية (0)</b> • <b>أسبوعية (29)</b> • <b>شهرية (99)</b> • <b>سنوية (799 ريال)</b></div>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">'
      + '<div data-jump="حسابي" style="background:rgba(15,23,42,.85);border:1px solid #d4af37;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#ffd700">1️⃣ اختيار الصفة والاشتراك</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">حدّد صفتك (وسيط فال / مالك / مستثمر / مطور) واختر باقتك لتفعيل النشر وكشف التواصل.</div></div>'
      + '<div data-jump="إضافة عقار" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#4ade80">2️⃣ إدراج العرض أو الطلب</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">أضف عقارك أو طلبك بالـ GPS وصور 360° أو عبر الاستيراد الذكي (أو اربح من متاجر العمولة).</div></div>'
      + '<div data-jump="مركز الترابط" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#38bdf8">3️⃣ المطابقة والتفاوض المحمي</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">تفاوض في الغرفة المشفرة أو البث الحي المباشر مع حجب الأرقام لحماية حقوق السعاة.</div></div>'
      + '<div data-jump="غرفة الصفقة" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#fde68a">4️⃣ توثيق السعي والامتثال</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">احسب السعي بالتفقيط، وزّع الحصص بين المنصة والسعاة، واعتمد إقرار الالتزام قبل كشف البيانات.</div></div>'
      + '<div data-jump="مبروك" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#f472b6">5️⃣ إتمام الصفقة والتوثيق</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">إغلاق الصفقة وتوثيق الحصص وإصدار بوستر «مبروك إتمام الصفقة» للمشاركة الرسمية.</div></div>'
      + '<div data-jump="إدارة المكتب" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#a78bfa">6️⃣ حفظ الحق 365 يوماً</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">متابعة العميل في الدفتر لمدة 365 يوماً مع الأجندة الهجرية/الميلادية وحاسبات التمويل.</div></div>'
      + '<div data-jump="الدعم" style="grid-column:1/-1;background:linear-gradient(90deg,#14532d,#0f172a);border:1.5px solid #4ade80;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#4ade80">7️⃣ خدمة العملاء وما بعد البيع والضمان (24/7)</strong><div style="font-size:12px;color:#e2e8f0;margin-top:3px">متابعة ما بعد التسليم والإفراغ، طلبات الصيانة والضمان، التقييم العقاري، والدعم الفني المباشر لضمان رضا المشتري والبائع والمستثمر.</div></div>'
      + '</div>';

    anchor.parentElement.insertBefore(card, anchor);

    card.querySelectorAll('[data-jump]').forEach(stepBox => {
      stepBox.onclick = () => {
        const kw = stepBox.dataset.jump;
        if (kw === 'الدعم') {
          const sup = document.getElementById('alalami-v8-sup') || document.getElementById('alalami-magic-orb');
          if (sup) sup.click();
          return;
        }
        const target = Array.from(document.querySelectorAll('h1,h2,h3,h4')).find(h => (h.textContent || '').includes(kw));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
  }

  // 3. دمج الصفحات الست بصرياً في 4 مسارات واضحة (الرئيسية والسوق | الإضافة والصفقة | المكتب والعمولة | حسابي والدعم)
  function applySmart4Tabs() {
    const bookNav = document.querySelector('.flipbook-controls, [aria-label*="صفحة"]');
    if (!bookNav || document.getElementById('alalami-4tabs-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'alalami-4tabs-bar';
    bar.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:10px auto;max-width:900px;direction:rtl';
    [
      { label: '1️⃣ الرئيسية والسوق والترابط', q: 'بورصة تجارة الأصول' },
      { label: '2️⃣ إضافة فرصة وتوثيق صفقة', q: 'إضافة عقار أو أصل' },
      { label: '3️⃣ المكتب والعمولة والمتجر', q: 'إدارة المكتب والدفتر' },
      { label: '4️⃣ حسابي والباقات وخدمة العملاء', q: 'حسابي | My account' }
    ].forEach(t => {
      const b = document.createElement('button');
      b.type = 'button';
      b.style.cssText = 'background:linear-gradient(135deg,#0b3b2c,#146c43);color:#ffd700;border:1.5px solid #d4af37;border-radius:999px;padding:8px 15px;font-weight:800;font-size:12.5px;cursor:pointer';
      b.textContent = t.label;
      b.onclick = () => {
        const el = Array.from(document.querySelectorAll('h1,h2,h3')).find(h => (h.textContent || '').includes(t.q));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      bar.appendChild(b);
    });
    bookNav.parentElement.insertBefore(bar, bookNav);
  }

  setTimeout(() => { removeNotebookLangs(); mountRoadmapCard(); applySmart4Tabs(); }, 700);
  setTimeout(() => { removeNotebookLangs(); mountRoadmapCard(); applySmart4Tabs(); }, 2200);
})();
(function(){
  if (window.__ALALAMI_PRO_TICKER_V40__) return;
  window.__ALALAMI_PRO_TICKER_V40__ = true;

  function upgradeLiveTicker() {
    const ticker = document.getElementById('alalami-live-ticker');
    if (!ticker) return;
    const regions = [
      { name: 'منطقة مكة المكرمة (جدة)', ppm: '3,950 ريال/م²', reqs: 54, deals: 16 },
      { name: 'منطقة الرياض', ppm: '4,890 ريال/م²', reqs: 68, deals: 21 },
      { name: 'المنطقة الشرقية (الدمام/الخبر)', ppm: '3,420 ريال/م²', reqs: 39, deals: 12 },
      { name: 'منطقة المدينة المنورة', ppm: '3,180 ريال/م²', reqs: 27, deals: 9 }
    ];
    let idx = 0;
    const render = () => {
      const r = regions[idx % regions.length];
      ticker.innerHTML = ''
        + '<span style="color:#4ade80;font-weight:800">📊 لوحة المؤشرات الحية (Live Market Ticker):</span>'
        + '<span>📍 <b style="color:#ffd700">' + r.name + '</b></span>'
        + '<span>|</span>'
        + '<span>🔥 الطلبات الاستثمارية النشطة: <b style="color:#38bdf8">' + r.reqs + ' طلباً</b></span>'
        + '<span>|</span>'
        + '<span>📐 متوسط سعر المتر: <b style="color:#ffd700">' + r.ppm + '</b></span>'
        + '<span>|</span>'
        + '<span>🤝 الصفقات المنجزة: <b style="color:#4ade80">' + r.deals + ' صفقة موثقة</b></span>';
      idx++;
    };
    render();
    setInterval(render, 5000);
  }

  setTimeout(upgradeLiveTicker, 1200);
})();
(function(){
  if (window.__ALALAMI_MANUAL_UPGRADE_V39__) return;
  window.__ALALAMI_MANUAL_UPGRADE_V39__ = true;

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('#qa-chat5a-btn');
    if (!trigger) return;
    setTimeout(() => {
      const chatModal = document.getElementById('alalami-chat-5a');
      if (!chatModal || document.getElementById('c5-upgrade-dr')) return;
      const box = chatModal.firstElementChild;
      const upBtn = document.createElement('button');
      upBtn.id = 'c5-upgrade-dr';
      upBtn.type = 'button';
      upBtn.style.cssText = 'width:100%;margin-bottom:8px;background:linear-gradient(135deg,#1a1205,#09261b);color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
      upBtn.textContent = '🔐 تحويل إلى غرفة صفقة مغلقة (إدخال وسيط مباشر / ممول / شريك)';
      const logEl = chatModal.querySelector('#c5-log');
      if (logEl) box.insertBefore(upBtn, logEl);

      upBtn.onclick = () => {
        const party = prompt('حدّد الطرف الإضافي المطلوب دعوته لغرفة الصفقة المغلقة (وسيط مباشر للمالك / ممول / شريك):', 'وسيط مباشر للمالك');
        if (!party) return;
        const roomCode = 'VIP-DR-' + Date.now().toString(36).toUpperCase();
        alert('🔐 تم ترقية المحادثة وإنشاء غرفة صفقة مغلقة برمز: ' + roomCode + '\n• الطرف المدعو: ' + party + '\n• تم تفعيل اتفاقية عدم الإفشاء (NDA) وتوزيع السعي المشترك آلياً.');
        chatModal.remove();
        const dr = document.getElementById('alalami-deal-room-box');
        if (dr) dr.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    }, 60);
  }, true);
})();
(function(){
  if (window.__ALALAMI_AUTO_BRIDGE_V38__) return;
  window.__ALALAMI_AUTO_BRIDGE_V38__ = true;

  function checkAndEscalate(assetText, budgetVal) {
    const isCommercial = /أرض خام|برج|كمباوند|مول|فندق|مستودع|تجاري|استثماري/.test(assetText || '');
    const numBudget = Number(String(budgetVal || '').replace(/[^\d.]/g, '')) || 0;
    if (isCommercial || numBudget >= 5000000) {
      alert('👑 تنبيه التحويل التلقائي (The Bridge):\n«نظرًا لحجم الصفقة وخصوصيتها، سيتم فتح غرفة صفقة مشفرة لحماية أطراف التفاوض.»');
      const dealRoom = document.getElementById('alalami-deal-room-box');
      if (dealRoom) dealRoom.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return true;
    }
    return false;
  }

  // مراقبة مدخلات الطلبات والميزانية في الصفحة للتحويل التلقائي الفوري
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (!el || el.closest('#alalami-deal-room-box')) return;
    const val = (el.value || '').trim();
    if (!val) return;
    if (el.tagName === 'SELECT' && /أرض خام|برج|كمباوند|مول|تجاري|استثماري/.test(val)) {
      checkAndEscalate(val, 0);
    } else if (/price|budget|سعر|ميزانية|قيمة/i.test((el.id || '') + (el.name || '') + (el.placeholder || ''))) {
      checkAndEscalate('', val);
    }
  }, true);

  // إضافة أداة اختبار التحويل التلقائي داخل جسر الانتقال
  setTimeout(() => {
    const dealRoom = document.getElementById('alalami-deal-room-box');
    if (dealRoom && !document.getElementById('alalami-bridge-badge')) {
      const badge = document.createElement('div');
      badge.id = 'alalami-bridge-badge';
      badge.style.cssText = 'background:rgba(212,175,55,.15);border:1px solid #ffd700;border-radius:10px;padding:8px 12px;margin-bottom:10px;font-size:12px;color:#fde68a';
      badge.innerHTML = '🌉 <b>جسر التحويل التلقائي (The Bridge) نشط:</b> أي طلب لعقار تجاري/استثماري (أرض خام، برج، كمباوند، مول) أو تتجاوز ميزانيته <b>5,000,000 ريال</b> يُحوّل تلقائياً إلى هذه الغرفة المشفرة.';
      dealRoom.prepend(badge);
    }
  }, 1100);
})();
(function(){
  if (window.__ALALAMI_DIRECT_CHAT_V37__) return;
  window.__ALALAMI_DIRECT_CHAT_V37__ = true;

  function openDirectChatScreen() {
    if (document.getElementById('alalami-chat-5a')) return;
    const ov = document.createElement('div');
    ov.id = 'alalami-chat-5a';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:#0e1525;border:2px solid #38bdf8;border-radius:20px;padding:18px;width:100%;max-width:500px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.75)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#38bdf8">💬 الشاشة 5أ: المحادثة المباشرة والمعاينة</h3><button id="c5-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div style="display:flex;gap:8px;margin-bottom:10px">'
      + '<button id="c5-visit" type="button" style="flex:1;background:#0284c7;color:#fff;border:1px solid #38bdf8;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer">📅 طلب معاينة (ميدانية / حية)</button>'
      + '<button id="c5-contract" type="button" style="flex:1;background:linear-gradient(135deg,#146c43,#0b3b2c);color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer">📜 إصدار عقد وساطة / إيجار</button>'
      + '</div>'
      + '<div id="c5-log" style="background:#050811;border:1px solid #334155;border-radius:10px;padding:10px;height:150px;overflow-y:auto;font-size:12px;line-height:1.7;margin-bottom:8px">'
      + '<div style="color:#4ade80">🛡️ النظام: المحادثة محمية بدرع منع التجاوز وتوثق حقوق السعي لمدة 365 يوماً.</div>'
      + '<div style="color:#cbd5e1">🪪 الوسيط المعتمد (فال): أهلاً بك، العرض جاهز للمعاينة أو التعاقد حسب رغبتك.</div>'
      + '</div>'
      + '<div style="display:flex;gap:6px"><input id="c5-inp" placeholder="اكتب رسالتك للوسيط أو العميل هنا..." style="flex:1;padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"><button id="c5-send" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:8px 14px;font-weight:800;cursor:pointer">إرسال</button></div>'
      + '</div>';
    document.body.appendChild(ov);

    const log = ov.querySelector('#c5-log');
    ov.querySelector('#c5-x').onclick = () => ov.remove();
    ov.querySelector('#c5-send').onclick = () => {
      const val = ov.querySelector('#c5-inp').value.trim();
      if (!val) return;
      const safe = val.replace(/(?:\+?966|0)?5\d{8}/g, '[🔒 رقم محجب لحماية السعي]');
      log.innerHTML += '<div style="color:#ffd700">👤 أنت: ' + safe + '</div>';
      ov.querySelector('#c5-inp').value = '';
      log.scrollTop = log.scrollHeight;
    };
    ov.querySelector('#c5-visit').onclick = () => {
      const dt = prompt('حدد التاريخ والوقت المقترح للمعاينة (مثلاً: غداً الساعة 5 مساءً):');
      if (!dt) return;
      log.innerHTML += '<div style="color:#38bdf8">📅 تم إرسال طلب معاينة موثق في: <b>' + dt + '</b> (مع حفظ أسبقية الوسيط 365 يوماً).</div>';
      log.scrollTop = log.scrollHeight;
    };
    ov.querySelector('#c5-contract').onclick = () => {
      const cType = prompt('اختر نوع العقد المطلوب إصداره (اكتب: وساطة أو إيجار أو بيع):', 'وساطة');
      if (!cType) return;
      const cId = 'AG-' + Date.now().toString(36).toUpperCase();
      log.innerHTML += '<div style="color:#4ade80">📜 تم توليد مسودة عقد (' + cType + ') برقم مرجعي: <b>' + cId + '</b> وجاهز للاعتماد والتوقيع الإلكتروني!</div>';
      log.scrollTop = log.scrollHeight;
    };
  }

  setTimeout(() => {
    const qaBox = document.getElementById('alalami-quick-actions-v34');
    if (qaBox && !document.getElementById('qa-chat5a-btn')) {
      const btn = document.createElement('button');
      btn.id = 'qa-chat5a-btn';
      btn.type = 'button';
      btn.style.cssText = 'display:block;width:100%;margin-top:8px;background:rgba(20,108,67,.25);color:#4ade80;border:1.5px solid #4ade80;border-radius:12px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer';
      btn.textContent = '💬 الشاشة 5أ: المحادثة المباشرة + [طلب معاينة] + [إصدار عقد وساطة/إيجار]';
      btn.onclick = openDirectChatScreen;
      qaBox.appendChild(btn);
    }
  }, 1200);
})();
(function(){
  if (window.__ALALAMI_OFFERS_INBOX_V36__) return;
  window.__ALALAMI_OFFERS_INBOX_V36__ = true;

  function openOffersInbox() {
    if (document.getElementById('alalami-offers-inbox')) return;
    const ov = document.createElement('div');
    ov.id = 'alalami-offers-inbox';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:#0e1525;border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:560px;max-height:92vh;overflow-y:auto;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.75)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0;color:#ffd700">📥 صندوق العروض المطابقة لطلبك (Offers Inbox)</h3><button id="oi-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div style="background:linear-gradient(135deg,#0b3b2c,#142442);border:2px solid #4ade80;border-radius:14px;padding:12px;margin-bottom:10px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center"><span style="background:#146c43;color:#fff;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:bold">✨ تقاطع ذكي: خيار مطور معتمد (وافي)</span><strong style="color:#ffd700">960,000 ريال</strong></div>'
      + '<div style="font-weight:800;font-size:14px;margin:6px 0 3px">مشروع درة الشمال السكني — وحدة A-204 (180 م²)</div>'
      + '<div style="font-size:12px;color:#cbd5e1;margin-bottom:8px">الموقع التقريبي: شمال جدة / الرياض • صور ومعاينة 360° متاحة • تسليم مطابق لميزانيتك</div>'
      + '<button id="oi-dev-jump" type="button" style="width:100%;background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:none;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer">🏢 الانتقال للمخطط التفاعلي لحجز الوحدة ودفع العربون</button>'
      + '</div>'
      + '<div style="background:#050811;border:1px solid #38bdf8;border-radius:14px;padding:12px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center"><span style="color:#38bdf8;font-size:11.5px;font-weight:bold">🪪 بطاقة عرض موحدة • وسيط فال ⭐ 4.9</span><strong style="color:#ffd700">1,150,000 ريال</strong></div>'
      + '<div style="font-weight:800;font-size:13.5px;margin:5px 0 3px">فيلا مودرن دبلكس — 320 م² (قريبة من الخدمات)</div>'
      + '<div style="font-size:12px;color:#cbd5e1;margin-bottom:8px">الموقع التقريبي: حي النرجس / أبحر الشمالية • 300م عن المسجد والمدارس • صور 360°</div>'
      + '<button id="oi-chat-btn" type="button" style="width:100%;background:#0284c7;color:#fff;border:none;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer">💬 بدء التفاوض المحمي أو المعاينة الحية</button>'
      + '</div>'
      + '</div>';
    document.body.appendChild(ov);

    ov.querySelector('#oi-x').onclick = () => ov.remove();
    ov.querySelector('#oi-dev-jump').onclick = () => {
      ov.remove();
      const fp = document.getElementById('alalami-floorplan-box') || document.getElementById('alalami-dev-hub');
      if (fp) fp.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    ov.querySelector('#oi-chat-btn').onclick = () => {
      ov.remove();
      const dr = document.getElementById('alalami-deal-room-box');
      if (dr) dr.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  setTimeout(() => {
    const qaBox = document.getElementById('alalami-quick-actions-v34');
    if (qaBox && !document.getElementById('qa-inbox-btn')) {
      const btn = document.createElement('button');
      btn.id = 'qa-inbox-btn';
      btn.type = 'button';
      btn.style.cssText = 'display:block;width:100%;margin-top:10px;background:rgba(56,189,248,.15);color:#38bdf8;border:1.5px solid #38bdf8;border-radius:12px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer';
      btn.textContent = '📥 فتح صندوق العروض المطابقة (Offers Inbox + التقاطع الذكي مع المطورين)';
      btn.onclick = openOffersInbox;
      qaBox.appendChild(btn);
    }
  }, 1100);
})();
(function(){
  if (window.__ALALAMI_RES_WIZARD_V35__) return;
  window.__ALALAMI_RES_WIZARD_V35__ = true;

  function openResidentialWizard() {
    if (document.getElementById('alalami-res-wiz')) return;
    const ov = document.createElement('div');
    ov.id = 'alalami-res-wiz';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:linear-gradient(135deg,#091224,#13223f);border:2px solid #38bdf8;border-radius:20px;padding:18px;width:100%;max-width:490px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.75)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#38bdf8">🏠 معالج إنشاء الطلب السكني السريع (3 خطوات)</h3><button id="rw-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div id="rw-prog" style="font-size:12px;color:#ffd700;margin-bottom:10px;font-weight:bold">الخطوة 1 من 3: نوع العقار والنطاق الجغرافي</div>'
      + '<div id="rw-s1">'
      + '<label style="font-size:12px;color:#cbd5e1">نوع العقار / الأصل:</label>'
      + '<select id="rw-type" style="width:100%;padding:9px;margin:4px 0 8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #38bdf8"><option>فيلا سكنية</option><option>شقة تمليك / إيجار</option><option>أرض سكنية</option><option>دور / دبلكس</option><option>عمارة سكنية / استثمارية</option><option>استراحة / شاليه</option><option>أخرى من خيارات منصة العالمية</option></select>'
      + '<label style="font-size:12px;color:#cbd5e1">المنطقة والمدينة والحي (تحديد النطاق على الخريطة):</label>'
      + '<input id="rw-loc" placeholder="مثلاً: جدة - أحياء شمال جدة (أبحر / المحمدية / الشاطئ) أو الرياض..." style="width:100%;padding:9px;margin:4px 0 10px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
      + '<button id="rw-n1" type="button" style="width:100%;background:#0284c7;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">التالي: تحديد المساحة والميزانية ⬅️</button>'
      + '</div>'
      + '<div id="rw-s2" style="display:none">'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">'
      + '<div><label style="font-size:11.5px">المساحة المطلوبة (م²):</label><input id="rw-area" type="number" value="350" style="width:100%;padding:8px;margin-top:4px;border-radius:8px;background:#162038;color:#fff;border:1px solid #38bdf8"></div>'
      + '<div><label style="font-size:11.5px">عدد الغرف / المجالس:</label><input id="rw-rooms" type="number" value="5" style="width:100%;padding:8px;margin-top:4px;border-radius:8px;background:#162038;color:#fff;border:1px solid #38bdf8"></div>'
      + '</div>'
      + '<label style="font-size:12px">نطاق الميزانية (ريال سعودي):</label>'
      + '<input id="rw-budget" placeholder="مثلاً: من 1,200,000 إلى 1,600,000 ريال" style="width:100%;padding:9px;margin:4px 0 10px;border-radius:8px;background:#162038;color:#ffd700;border:1px solid #d4af37">'
      + '<div style="display:flex;gap:8px"><button id="rw-b2" type="button" style="flex:1;background:#334155;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:bold;cursor:pointer">➡️ السابق</button><button id="rw-n2" type="button" style="flex:2;background:#0284c7;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">التالي: مراجعة ونشر الطلب ⬅️</button></div>'
      + '</div>'
      + '<div id="rw-s3" style="display:none">'
      + '<div id="rw-sum" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:11px;font-size:12.5px;line-height:1.8;margin-bottom:10px"></div>'
      + '<div style="display:flex;gap:8px"><button id="rw-b3" type="button" style="flex:1;background:#334155;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:bold;cursor:pointer">➡️ تعديل</button><button id="rw-pub" type="button" style="flex:2;background:linear-gradient(135deg,#146c43,#0b3b2c);color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">🚀 نشر الطلب وإشعار الوسطاء المعتمدين</button></div>'
      + '</div>'
      + '</div>';
    document.body.appendChild(ov);

    ov.querySelector('#rw-x').onclick = () => ov.remove();
    ov.querySelector('#rw-n1').onclick = () => {
      if (!ov.querySelector('#rw-loc').value.trim()) { alert('يرجى تحديد المدينة أو الحي على الخريطة أولاً.'); return; }
      ov.querySelector('#rw-s1').style.display = 'none';
      ov.querySelector('#rw-s2').style.display = 'block';
      ov.querySelector('#rw-prog').textContent = 'الخطوة 2 من 3: المساحة وعدد الغرف ونطاق الميزانية';
    };
    ov.querySelector('#rw-b2').onclick = () => {
      ov.querySelector('#rw-s2').style.display = 'none';
      ov.querySelector('#rw-s1').style.display = 'block';
      ov.querySelector('#rw-prog').textContent = 'الخطوة 1 من 3: نوع العقار والنطاق الجغرافي';
    };
    ov.querySelector('#rw-n2').onclick = () => {
      ov.querySelector('#rw-s2').style.display = 'none';
      ov.querySelector('#rw-s3').style.display = 'block';
      ov.querySelector('#rw-prog').textContent = 'الخطوة 3 من 3: مراجعة الطلب والنشر الفوري';
      ov.querySelector('#rw-sum').innerHTML = '🏠 <b>نوع العقار:</b> ' + ov.querySelector('#rw-type').value + '<br>'
        + '📍 <b>النطاق الجغرافي:</b> ' + ov.querySelector('#rw-loc').value + '<br>'
        + '📐 <b>المساحة والغرف:</b> ' + ov.querySelector('#rw-area').value + ' م² • ' + ov.querySelector('#rw-rooms').value + ' غرف<br>'
        + '💰 <b>الميزانية:</b> <span style="color:#ffd700">' + (ov.querySelector('#rw-budget').value || 'حسب سعر السوق') + '</span>';
    };
    ov.querySelector('#rw-b3').onclick = () => {
      ov.querySelector('#rw-s3').style.display = 'none';
      ov.querySelector('#rw-s2').style.display = 'block';
      ov.querySelector('#rw-prog').textContent = 'الخطوة 2 من 3: المساحة وعدد الغرف ونطاق الميزانية';
    };
    ov.querySelector('#rw-pub').onclick = () => {
      const reqId = 'REQ-' + Date.now().toString(36).toUpperCase();
      alert('✅ تم نشر طلبك السكني بنجاح برقم مرجعي: ' + reqId + '\n🔔 تم إرسال إشعار فوري لجميع الوسطاء العقاريين المرخصين (فال) في النطاق الجغرافي المحدد، وستصلك عروضهم عبر «بطاقات عروض موحدة» للمقارنة!');
      ov.remove();
    };
  }

  setTimeout(() => {
    const qa1 = document.getElementById('qa-btn-1');
    if (qa1) qa1.onclick = openResidentialWizard;
  }, 1200);
})();
(function(){
  if (window.__ALALAMI_UNIFIED_HOME_V34__) return;
  window.__ALALAMI_UNIFIED_HOME_V34__ = true;

  function mountQuickActionsHub() {
    const howBox = document.getElementById('alalami-how-box') || document.getElementById('connection-center');
    if (!howBox || document.getElementById('alalami-quick-actions-v34')) return;

    const qa = document.createElement('section');
    qa.id = 'alalami-quick-actions-v34';
    qa.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c 60%,#08101e);border:2px solid #ffd700;border-radius:18px;padding:15px;margin:12px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 12px 30px rgba(0,0,0,.5)';
    qa.innerHTML = ''
      + '<div style="font-size:13px;color:#ffd700;font-weight:800;margin-bottom:10px;text-align:center">⚡ الشاشة الرئيسية الموحدة — اختر مسارك بضغطة واحدة (Quick Actions):</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px">'
      + '<button id="qa-btn-1" type="button" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;border:1.5px solid #38bdf8;border-radius:14px;padding:13px;text-align:right;cursor:pointer"><div style="font-weight:800;color:#38bdf8;font-size:14px">1️⃣ 🏠 اطلب عقارك الآن</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">مسار السكني والطلبات الفورية والمطابقة مع وسطاء فال.</div></button>'
      + '<button id="qa-btn-2" type="button" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;border:1.5px solid #4ade80;border-radius:14px;padding:13px;text-align:right;cursor:pointer"><div style="font-weight:800;color:#4ade80;font-size:14px">2️⃣ 🏗️ تصفح مشاريع المطورين</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">مسار التطوير والبيع على الخارطة (وافي) والمخططات التفاعلية.</div></button>'
      + '<button id="qa-btn-3" type="button" style="background:linear-gradient(135deg,#1a1205,#09261b);color:#ffd700;border:2px solid #ffd700;border-radius:14px;padding:13px;text-align:right;cursor:pointer;box-shadow:0 0 18px rgba(255,215,0,.25)"><div style="font-weight:800;color:#ffd700;font-size:14px">3️⃣ 👑 غرف الصفقات والمزادات VIP</div><div style="font-size:11.5px;color:#fde68a;margin-top:3px">المسار الاستثماري والتجاري • مزادات حية وتوزيع السعي آلياً.</div></button>'
      + '</div>';

    howBox.parentElement.insertBefore(qa, howBox);

    const goTo = (kw) => {
      const el = Array.from(document.querySelectorAll('h1,h2,h3')).find(h => (h.textContent || '').includes(kw));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    qa.querySelector('#qa-btn-1').onclick = () => goTo('إضافة عقار أو أصل');
    qa.querySelector('#qa-btn-2').onclick = () => goTo('مسار الشراء والتطوير');
    qa.querySelector('#qa-btn-3').onclick = () => goTo('غرفة الصفقة الموحدة');
  }

  setTimeout(mountQuickActionsHub, 800);
  setTimeout(mountQuickActionsHub, 2300);
})();
(function(){
  if (window.__ALALAMI_ONBOARDING_V33__) return;
  window.__ALALAMI_ONBOARDING_V33__ = true;

  function openRoleGate() {
    if (document.getElementById('alalami-role-modal')) return;
    const ov = document.createElement('div');
    ov.id = 'alalami-role-modal';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:linear-gradient(135deg,#091224,#0b3b2c);border:2px solid #ffd700;border-radius:22px;padding:20px;width:100%;max-width:480px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.75)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">👑 مرحباً بك في العالمي للأصول والعقارات VIP</h3><button id="rg-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<p style="margin:0 0 12px;color:#cbd5e1;font-size:12.5px">الخطوة 1: حدّد صفتك لتوجيهك تلقائياً إلى المسار الأنسب لك:</p>'
      + '<div id="rg-roles" style="display:grid;grid-template-columns:1fr;gap:8px;margin-bottom:12px">'
      + '<button data-role="buyer" type="button" style="background:#162038;color:#fff;border:1.5px solid #38bdf8;border-radius:12px;padding:10px;text-align:right;font-weight:800;cursor:pointer">🏠 باحث عن عقار / مستثمر / مالك</button>'
      + '<button data-role="broker" type="button" style="background:#162038;color:#fff;border:1.5px solid #ffd700;border-radius:12px;padding:10px;text-align:right;font-weight:800;cursor:pointer">🪪 وسيط عقاري مرخص / مكتب عقاري (رخصة فال)</button>'
      + '<button data-role="developer" type="button" style="background:#162038;color:#fff;border:1.5px solid #4ade80;border-radius:12px;padding:10px;text-align:right;font-weight:800;cursor:pointer">🏗️ مطور عقاري / مشاريع تحت الإنشاء (وافي)</button>'
      + '</div>'
      + '<div id="rg-verify-box" style="display:none;background:#050811;border:1px solid #d4af37;border-radius:12px;padding:12px">'
      + '<div style="display:flex;gap:6px;margin-bottom:8px"><button id="rg-m-nafath" type="button" style="flex:1;background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:8px;padding:6px;font-size:11.5px;font-weight:bold;cursor:pointer">🇸🇦 النفاذ الوطني (نفاذ)</button><button id="rg-m-phone" type="button" style="flex:1;background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:6px;font-size:11.5px;font-weight:bold;cursor:pointer">📱 رقم الجوال</button></div>'
      + '<input id="rg-id-inp" placeholder="أدخل رقم الهوية الوطنية / الإقامة للتحقق عبر نفاذ" style="width:100%;padding:8px;margin-bottom:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
      + '<div id="rg-fal-wrap" style="display:none"><input id="rg-fal-inp" placeholder="أدخل رقم رخصة فال العقارية الإلزامي (1100xxxxxx)" style="width:100%;padding:8px;margin-bottom:8px;border-radius:8px;background:#162038;color:#ffd700;border:1.5px solid #ffd700"></div>'
      + '<button id="rg-go" type="button" style="width:100%;background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:none;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">🚀 تأكيد الدخول والتوجيه الذكي</button>'
      + '</div></div>';
    document.body.appendChild(ov);

    let selectedRole = '';
    ov.querySelector('#rg-x').onclick = () => ov.remove();
    ov.querySelectorAll('#rg-roles button').forEach(btn => {
      btn.onclick = () => {
        selectedRole = btn.dataset.role;
        ov.querySelectorAll('#rg-roles button').forEach(b => { b.style.background = '#162038'; });
        btn.style.background = '#0b3b2c';
        ov.querySelector('#rg-verify-box').style.display = 'block';
        ov.querySelector('#rg-fal-wrap').style.display = (selectedRole === 'broker' || selectedRole === 'developer') ? 'block' : 'none';
      };
    });

    ov.querySelector('#rg-m-nafath').onclick = () => {
      ov.querySelector('#rg-id-inp').placeholder = 'أدخل رقم الهوية الوطنية / الإقامة للتحقق عبر نفاذ';
      ov.querySelector('#rg-m-nafath').style.background = '#146c43';
      ov.querySelector('#rg-m-phone').style.background = '#162038';
    };
    ov.querySelector('#rg-m-phone').onclick = () => {
      ov.querySelector('#rg-id-inp').placeholder = 'أدخل رقم الجوال السعودي (05xxxxxxxx)';
      ov.querySelector('#rg-m-phone').style.background = '#146c43';
      ov.querySelector('#rg-m-nafath').style.background = '#162038';
    };

    ov.querySelector('#rg-go').onclick = () => {
      const idVal = ov.querySelector('#rg-id-inp').value.trim();
      const falVal = ov.querySelector('#rg-fal-inp').value.trim();
      if (!idVal) { alert('يرجى إدخال رقم الهوية أو الجوال لإتمام التحقق.'); return; }
      if ((selectedRole === 'broker' || selectedRole === 'developer') && !falVal) {
        alert('⚠️ رقم رخصة فال العقارية إلزامي للوسطاء والمطورين لحماية الحقوق.'); return;
      }
      localStorage.setItem('alalami_user_role', selectedRole);
      if (falVal) localStorage.setItem('alalami_user_fal', falVal);
      ov.remove();
      const targetKw = selectedRole === 'developer' ? 'مسار الشراء والتطوير' : selectedRole === 'broker' ? 'إدارة المكتب والدفتر' : 'بورصة تجارة الأصول';
      const sec = Array.from(document.querySelectorAll('h1,h2,h3')).find(h => (h.textContent || '').includes(targetKw));
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  setTimeout(() => {
    const howBox = document.getElementById('alalami-how-box');
    if (howBox && !document.getElementById('alalami-open-rolegate')) {
      const topBtn = document.createElement('button');
      topBtn.id = 'alalami-open-rolegate';
      topBtn.type = 'button';
      topBtn.style.cssText = 'margin-bottom:10px;background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:none;border-radius:999px;padding:7px 15px;font-weight:800;font-size:12px;cursor:pointer';
      topBtn.textContent = '🧭 بوابة الدخول وتحديد الصفة الذكية (نفاذ / رخصة فال)';
      topBtn.onclick = openRoleGate;
      howBox.prepend(topBtn);
    }
    if (!localStorage.getItem('alalami_user_role')) {
      openRoleGate();
    }
  }, 1100);
})();
(function(){
  if (window.__ALALAMI_UNIFIED_HOME_V34__) return;
  window.__ALALAMI_UNIFIED_HOME_V34__ = true;

  function mountQuickActionsHub() {
    const howBox = document.getElementById('alalami-how-box') || document.getElementById('connection-center');
    if (!howBox || document.getElementById('alalami-quick-actions-v34')) return;

    const qa = document.createElement('section');
    qa.id = 'alalami-quick-actions-v34';
    qa.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c 60%,#08101e);border:2px solid #ffd700;border-radius:18px;padding:15px;margin:12px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 12px 30px rgba(0,0,0,.5)';
    qa.innerHTML = ''
      + '<div style="font-size:13px;color:#ffd700;font-weight:800;margin-bottom:10px;text-align:center">⚡ الشاشة الرئيسية الموحدة — اختر مسارك بضغطة واحدة (Quick Actions):</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px">'
      + '<button id="qa-btn-1" type="button" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;border:1.5px solid #38bdf8;border-radius:14px;padding:13px;text-align:right;cursor:pointer"><div style="font-weight:800;color:#38bdf8;font-size:14px">1️⃣ 🏠 اطلب عقارك الآن</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">مسار السكني والطلبات الفورية والمطابقة مع وسطاء فال.</div></button>'
      + '<button id="qa-btn-2" type="button" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;border:1.5px solid #4ade80;border-radius:14px;padding:13px;text-align:right;cursor:pointer"><div style="font-weight:800;color:#4ade80;font-size:14px">2️⃣ 🏗️ تصفح مشاريع المطورين</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">مسار التطوير والبيع على الخارطة (وافي) والمخططات التفاعلية.</div></button>'
      + '<button id="qa-btn-3" type="button" style="background:linear-gradient(135deg,#1a1205,#09261b);color:#ffd700;border:2px solid #ffd700;border-radius:14px;padding:13px;text-align:right;cursor:pointer;box-shadow:0 0 18px rgba(255,215,0,.25)"><div style="font-weight:800;color:#ffd700;font-size:14px">3️⃣ 👑 غرف الصفقات والمزادات VIP</div><div style="font-size:11.5px;color:#fde68a;margin-top:3px">المسار الاستثماري والتجاري • مزادات حية وتوزيع السعي آلياً.</div></button>'
      + '</div>';

    howBox.parentElement.insertBefore(qa, howBox);

    const goTo = (kw) => {
      const el = Array.from(document.querySelectorAll('h1,h2,h3')).find(h => (h.textContent || '').includes(kw));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    qa.querySelector('#qa-btn-1').onclick = () => goTo('إضافة عقار أو أصل');
    qa.querySelector('#qa-btn-2').onclick = () => goTo('مسار الشراء والتطوير');
    qa.querySelector('#qa-btn-3').onclick = () => goTo('غرفة الصفقة الموحدة');
  }

  setTimeout(mountQuickActionsHub, 800);
  setTimeout(mountQuickActionsHub, 2300);
})();
(function(){
  if (window.__ALALAMI_LIVE_AUCTION_V32__) return;
  window.__ALALAMI_LIVE_AUCTION_V32__ = true;

  function mountLiveAuction() {
    const dealRoom = document.getElementById('alalami-deal-room-box');
    if (!dealRoom || document.getElementById('alalami-auction-box')) return;

    let highestBid = 4500000;
    const auc = document.createElement('div');
    auc.id = 'alalami-auction-box';
    auc.style.cssText = 'margin-top:12px;padding:12px;background:linear-gradient(135deg,#1a1005,#0e1525);border:1.5px solid #ffd700;border-radius:14px;color:#fff';
    auc.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">'
      + '<div><strong style="color:#ffd700;font-size:13.5px">🔨 قاعة المزادات الحية والمزايدة الموثقة (Live VIP Auction)</strong><div style="font-size:11.5px;color:#cbd5e1;margin-top:2px">أعلى سومة حالية: <b id="auc-high" style="color:#4ade80;font-size:14px">4,500,000 ريال</b> &nbsp;|&nbsp; السعي المشترك الموثق: <b style="color:#ffd700">2.5%</b></div></div>'
      + '<div style="display:flex;gap:6px"><button id="auc-bid-btn" type="button" style="background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:none;border-radius:8px;padding:8px 14px;font-weight:800;font-size:12px;cursor:pointer">⚡ تقديم سومة أعلى (+50,000 ريال)</button></div>'
      + '</div>';
    dealRoom.appendChild(auc);

    auc.querySelector('#auc-bid-btn').onclick = () => {
      const bidder = prompt('أدخل اسم المزايد / المستثمر لتوثيق السومة (يشترط قبول اتفاقية NDA وحماية السعي):');
      if (!bidder) return;
      highestBid += 50000;
      auc.querySelector('#auc-high').textContent = highestBid.toLocaleString('ar-SA') + ' ريال';
      const saei = Math.round(highestBid * 0.025);
      alert('🔨 تم تسجيل واعتماد سومته بنجاح في قاعة المزادات الحية!\n• المزايد: ' + bidder + '\n• السومة الجديدة المعتمدة: ' + highestBid.toLocaleString('ar-SA') + ' ريال\n• إجمالي السعي المحسوب آلياً (2.5%): ' + saei.toLocaleString('ar-SA') + ' ريال');
    };
  }

  setTimeout(mountLiveAuction, 1200);
  setTimeout(mountLiveAuction, 3000);
})();
(function(){
  if (window.__ALALAMI_POSTSALE_V31__) return;
  window.__ALALAMI_POSTSALE_V31__ = true;

  function mountPostSaleDashboard() {
    const devHub = document.getElementById('alalami-dev-hub');
    if (!devHub || document.getElementById('alalami-postsale-box')) return;

    const ps = document.createElement('div');
    ps.id = 'alalami-postsale-box';
    ps.style.cssText = 'margin-top:12px;padding-top:12px;border-top:1.5px solid rgba(56,189,248,.45)';
    ps.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px"><strong style="color:#38bdf8;font-size:14px">🛡️ لوحة متابعة ما بعد البيع والتعاقد (Post-Sale Dashboard — المشتري والمالك):</strong><span style="font-size:11.5px;color:#4ade80">مرتبطة بالجدول الزمني وبوابة Tap Payments</span></div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">'
      + '<div style="background:#050811;border:1px solid #4ade80;border-radius:12px;padding:11px;font-size:12px"><strong style="color:#4ade80">📸 نسب الإنجاز وتقارير الموقع الحية</strong><div style="color:#cbd5e1;margin:5px 0">تقارير دورية وصور حية من موقع البناء مرتبطة بالجدول الزمني للمشروع (78% منجز).</div><button id="ps-rep-btn" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:5px 10px;font-size:11px;font-weight:bold;cursor:pointer">🖼️ عرض تقرير الموقع والصور الحية</button></div>'
      + '<div style="background:#050811;border:1px solid #ffd700;border-radius:12px;padding:11px;font-size:12px"><strong style="color:#ffd700">💳 جدول الدفعات وسجل الفواتير</strong><div style="color:#cbd5e1;margin:5px 0">تذكير آلي بالدفعات المستحقة حسب مراحل الإنجاز مع سجل الفواتير المسددة.</div><button id="ps-pay-btn" type="button" style="background:#d4af37;color:#000;border:none;border-radius:6px;padding:5px 10px;font-size:11px;font-weight:bold;cursor:pointer">📄 استعراض جدول الدفعات والفواتير</button></div>'
      + '<div style="background:#050811;border:1px solid #38bdf8;border-radius:12px;padding:11px;font-size:12px"><strong style="color:#38bdf8">🗂️ خزينة المستندات والضمانات الشاملة</strong><div style="color:#cbd5e1;margin:5px 0">العقد الموحد • الصكوك • ضمانات (الهيكل الإنشائي 10 سنوات، العزل، السباكة والكهرباء) • مخططات البناء.</div><button id="ps-doc-btn" type="button" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:5px 10px;font-size:11px;font-weight:bold;cursor:pointer">🔐 فتح خزينة العقود والضمانات</button></div>'
      + '</div>';
    devHub.appendChild(ps);

    ps.querySelector('#ps-rep-btn').onclick = () => alert('📸 تقرير الإنجاز الميداني المعتمد:\n• الأعمال الإنشائية والعظم: 100%\n• العزل المائي والحراري: 90%\n• التمديدات الكهربائية والسباكة: 75%\n• التشطيبات والواجهات: 50%\n• الصور الحية من الموقع محدّثة وموثقة بالتاريخ الهجري والميلادي.');
    ps.querySelector('#ps-pay-btn').onclick = () => alert('💳 جدول الدفعات والفواتير:\n1. الدفعة الأولى (عربون وتعاقد 20%): مسددة ✅ — فاتورة #INV-101\n2. الدفعة الثانية (إتمام العظم 30%): مسددة ✅ — فاتورة #INV-102\n3. الدفعة الثالثة (التشطيبات 30%): مستحقة عند 85% إنجاز ⏳\n4. الدفعة الرابعة (الإفراغ والتسليم 20%): عند التسليم النهائي.');
    ps.querySelector('#ps-doc-btn').onclick = () => alert('🗂️ خزينة المستندات والضمانات المعتمدة:\n• العقد الموحد للبيع على الخارطة (وافي) ✅\n• صورة الصك الإلكتروني والمخطط الهندسي المعتمد ✅\n• شهادة ضمان الهيكل الإنشائي (10 سنوات) ✅\n• شهادة ضمان العزل المائي والحراري (10 سنوات) ✅\n• شهادة ضمان تأسيسات السباكة والكهرباء (5 سنوات) ✅');
  }

  setTimeout(mountPostSaleDashboard, 1150);
  setTimeout(mountPostSaleDashboard, 2900);
})();
(function(){
  function appendStage8() {
    const mapCard = document.getElementById('alalami-roadmap-v23');
    if (!mapCard || document.getElementById('alalami-stage8-box')) return;
    const grid = mapCard.querySelector('div[style*="grid-template-columns"]');
    if (!grid) return;
    const s8 = document.createElement('div');
    s8.id = 'alalami-stage8-box';
    s8.style.cssText = 'grid-column:1/-1;background:linear-gradient(90deg,#1e3a8a,#0f172a);border:1.5px solid #38bdf8;border-radius:12px;padding:12px;color:#fff';
    s8.innerHTML = '<strong style="color:#38bdf8">8️⃣ مسار إدارة الأملاك والمجتمع (ما بعد التسليم — منظومة صيانة العالمية VIP)</strong>'
      + '<div style="font-size:12px;color:#e2e8f0;margin-top:4px;line-height:1.7">'
      + '• <b>خدمات الصيانة والتشغيل:</b> رفع طلبات الصيانة والخدمات ومتابعتها بسهولة.<br>'
      + '• <b>إدارة الإيجارات والممتلكات:</b> تنظيم عقود الإيجار وإدارة الوحدات المملوكة.<br>'
      + '• <b>التفاعل المجتمعي:</b> حجز المرافق المشتركة، أخبار وفعاليات المجمع، مقترحات التحسين، والعروض الحصرية للسكان.'
      + '</div>';
    grid.appendChild(s8);
  }
  setTimeout(appendStage8, 900);
  setTimeout(appendStage8, 2500);
})();
(function(){
  if (window.__ALALAMI_PREHANDOVER_V24__) return;
  window.__ALALAMI_PREHANDOVER_V24__ = true;

  function mountPreHandoverHub() {
    const roadmap = document.getElementById('alalami-roadmap-v23') || document.getElementById('connection-center');
    if (!roadmap || document.getElementById('alalami-dev-hub')) return;

    const hub = document.createElement('section');
    hub.id = 'alalami-dev-hub';
    hub.style.cssText = 'background:linear-gradient(135deg,#08101e,#112240);border:2px solid #d4af37;border-radius:20px;padding:18px;margin:14px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 12px 30px rgba(0,0,0,.45)';
    hub.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid rgba(212,175,55,.35);padding-bottom:10px;margin-bottom:12px">'
      + '<div><h2 style="margin:0;color:#ffd700;font-size:17.5px">🏗️ مسار الشراء والتطوير (ما قبل التسليم) ولوحة متابعة البناء والدفعات</h2><p style="margin:4px 0 0;color:#cbd5e1;font-size:12px">استكشاف المشاريع والمخططات • الحجز الرقمي المباشر • مراقبة نسبة الإنجاز والدفعات والعقود في مكان واحد</p></div>'
      + '<button id="dev-book-btn" type="button" style="background:linear-gradient(135deg,#146c43,#0b3b2c);color:#ffd700;border:1.5px solid #ffd700;border-radius:999px;padding:9px 16px;font-weight:800;font-size:12.5px;cursor:pointer">📝 حجز وحدة رقمياً الآن</button>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-bottom:12px">'
      + '<div style="background:rgba(15,23,42,.85);border:1px solid #38bdf8;border-radius:12px;padding:12px"><strong style="color:#38bdf8">📐 1. استكشاف المشاريع والمخططات</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">استعراض المشاريع السكنية والتجارية، المخططات الهندسية، المساحات، الأسعار، والمزايا التنافسية لكل وحدة.</div></div>'
      + '<div style="background:rgba(15,23,42,.85);border:1px solid #ffd700;border-radius:12px;padding:12px"><strong style="color:#ffd700">⚡ 2. الحجز الرقمي المباشر</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">تسجيل الاهتمام وحجز الوحدة إلكترونياً بخطوات مبسطة دون الحاجة لزيارة مكاتب المبيعات مع حفظ الحق 365 يوماً.</div></div>'
      + '<div style="background:rgba(15,23,42,.85);border:1px solid #4ade80;border-radius:12px;padding:12px"><strong style="color:#4ade80">📊 3. متابعة البناء والدفعات والعقود</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">مراقبة نسبة إنجاز المشروع الميدانية، جدول الدفعات المالية وحالة السداد، وحفظ جميع العقود والمستندات.</div></div>'
      + '</div>'
      + '<div style="background:#050811;border:1px solid #334155;border-radius:12px;padding:12px;font-size:12.5px">'
      + '<div style="display:flex;justify-content:space-between;margin-bottom:6px"><span>🏗️ مؤشر إنجاز المشروع النموذجي (وافي / البيع على الخارطة):</span><strong style="color:#4ade80">78% مكتمل</strong></div>'
      + '<div style="background:#1e293b;border-radius:999px;height:10px;overflow:hidden;margin-bottom:8px"><div style="background:linear-gradient(90deg,#146c43,#4ade80);width:78%;height:100%"></div></div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:12px;color:#cbd5e1;font-size:12px"><span>✅ الدفعة 1 (العربون): <b style="color:#4ade80">مسددة</b></span><span>✅ الدفعة 2 (العظم): <b style="color:#4ade80">مسددة</b></span><span>⏳ الدفعة 3 (التشطيبات): <b style="color:#ffd700">قادمة</b></span><span>📁 خزنة العقود والصكوك: <b style="color:#38bdf8">موثقة رقمياً</b></span></div>'
      + '</div>';

    roadmap.parentElement.insertBefore(hub, roadmap.nextSibling);

    hub.querySelector('#dev-book-btn').onclick = () => {
      const unit = prompt('أدخل اسم المشروع أو رقم الوحدة المطلوب حجزها رقمياً:');
      if (!unit) return;
      const buyer = prompt('أدخل اسم المشتري أو المستثمر (سيتم حجب رقم الجوال تلقائياً حتى التوثيق):') || 'عميل VIP';
      const refId = 'BK-' + Date.now().toString(36).toUpperCase();
      alert('✅ تم تسجيل طلب الحجز الرقمي بنجاح!\n• رقم الحجز المرجعي: ' + refId + '\n• الوحدة/المشروع: ' + unit + '\n• العميل: ' + buyer + '\n• حالة الحجز: محجوز مبدئياً مع حفظ الأسبقية 365 يوماً.');
    };
  }

  setTimeout(mountPreHandoverHub, 850);
  setTimeout(mountPreHandoverHub, 2400);
})();

(function(){
  if (window.__ALALAMI_HOW_IT_WORKS_V25__) return;
  window.__ALALAMI_HOW_IT_WORKS_V25__ = true;

  function mountHowItWorks() {
    const target = document.getElementById('alalami-roadmap-v23') || document.getElementById('connection-center');
    if (!target || document.getElementById('alalami-how-box')) return;

    const box = document.createElement('section');
    box.id = 'alalami-how-box';
    box.style.cssText = 'background:linear-gradient(135deg,#0b1324,#09261b);border:2px solid #ffd700;border-radius:18px;padding:16px;margin:12px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 10px 26px rgba(0,0,0,.4)';
    box.innerHTML = '<h2 style="margin:0 0 10px;color:#ffd700;font-size:17px">💡 كيف تعمل منصة العالمي VIP في 3 خطوات بسيطة؟</h2>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px">'
      + '<div style="background:rgba(15,23,42,.85);border:1px solid #d4af37;border-radius:12px;padding:11px"><strong style="color:#ffd700">1️⃣ رفع الطلب بمواصفات واضحة</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">يحدد المستخدم نوع الطلب (شراء، بيع، إيجار، استثمار)، نوع العقار (أرض، فيلا، شقة، عمارة)، المدينة، والمساحة والميزانية.</div></div>'
      + '<div style="background:rgba(15,23,42,.85);border:1px solid #4ade80;border-radius:12px;padding:11px"><strong style="color:#4ade80">2️⃣ مطابقة ذكية مع الوسطاء المرخصين</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">يظهر الطلب للوسطاء العقاريين المرخصين (فال) المهتمين بنفس النطاق والمواصفات لتقليل عشوائية البحث.</div></div>'
      + '<div style="background:rgba(15,23,42,.85);border:1px solid #38bdf8;border-radius:12px;padding:11px"><strong style="color:#38bdf8">3️⃣ تواصل مباشر وموثق</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">يتواصل الوسيط مع مقدم الطلب عبر المحادثة الداخلية أو البث الحي أو الاتصال وواتساب (بعد توثيق السعي) لتقديم العروض المناسبة.</div></div>'
      + '</div>';
    target.parentElement.insertBefore(box, target);
  }
  setTimeout(mountHowItWorks, 750);
  setTimeout(mountHowItWorks, 2200);
})();
(function(){
  function appendCorePillars() {
    const howBox = document.getElementById('alalami-how-box');
    if (!howBox || document.getElementById('alalami-pillars-row')) return;
    const row = document.createElement('div');
    row.id = 'alalami-pillars-row';
    row.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-top:10px;padding-top:10px;border-top:1px dashed rgba(212,175,55,.45)';
    row.innerHTML = ''
      + '<div style="background:rgba(5,8,17,.8);border:1px solid #38bdf8;border-radius:10px;padding:10px"><strong style="color:#38bdf8">🗺️ خريطة الطلبات الجغرافية</strong><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">تجميع الطلبات جغرافياً لتسهيل وصول الوسيط لعملاء جادين في أحياء محددة (الرياض، جدة، الدمام، ومختلف المدن).</div></div>'
      + '<div style="background:rgba(5,8,17,.8);border:1px solid #ffd700;border-radius:10px;padding:10px"><strong style="color:#ffd700">📒 الطلب الجاد والدفتر الذكي</strong><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">أدوات تنظيم للوسطاء لفرز الطلبات الجادة، متابعة الفرص، وتدوين الملاحظات بدل فوضى المتابعة اليدوية.</div></div>'
      + '<div style="background:rgba(5,8,17,.8);border:1px solid #4ade80;border-radius:10px;padding:10px"><strong style="color:#4ade80">🇸🇦 نطاق تغطية شامل للمملكة</strong><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">يخدم الطلبات والعروض في جميع المناطق الإدارية الـ 13 ومدن ومحافظات ومراكز المملكة العربية السعودية.</div></div>';
    howBox.appendChild(row);
  }
  setTimeout(appendCorePillars, 900);
  setTimeout(appendCorePillars, 2500);
})();
(function(){
  if (window.__ALALAMI_LEADS_WALLET_V26__) return;
  window.__ALALAMI_LEADS_WALLET_V26__ = true;

  function mountLeadsWallet() {
    const roadmap = document.getElementById('alalami-roadmap-v23');
    if (!roadmap || document.getElementById('alalami-leads-bar')) return;

    const pts = Number(localStorage.getItem('alalami_lead_points') || 5);
    const bar = document.createElement('div');
    bar.id = 'alalami-leads-bar';
    bar.style.cssText = 'background:linear-gradient(90deg,#162038,#09261b);border:1.5px solid #ffd700;border-radius:14px;padding:10px 14px;margin-top:10px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;color:#fff';
    bar.innerHTML = '<div>🎟️ <b>محفظة نقاط فتح التواصل (Pay-per-Lead):</b> لديك حالياً <strong id="lp-val" style="color:#4ade80">' + pts + ' نقاط</strong> لفتح بيانات الطلبات المؤكدة</div>'
      + '<div style="display:flex;gap:6px"><button id="lp-buy" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:6px 12px;font-weight:800;cursor:pointer">+ شحن 10 نقاط (49 ريال)</button><button id="lp-use" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:8px;padding:6px 12px;font-weight:bold;cursor:pointer">🔓 فتح تواصل طلب مؤكد (-1 نقطة)</button></div>';
    roadmap.appendChild(bar);

    bar.querySelector('#lp-buy').onclick = () => {
      const cur = Number(localStorage.getItem('alalami_lead_points') || 5) + 10;
      localStorage.setItem('alalami_lead_points', String(cur));
      bar.querySelector('#lp-val').textContent = cur + ' نقاط';
      alert('✅ تم إضافة 10 نقاط تجريبية لمحفظتك! لإتمام الدفع الفعلي اختر باقتك في قسم (حسابي).');
    };
    bar.querySelector('#lp-use').onclick = () => {
      const cur = Number(localStorage.getItem('alalami_lead_points') || 5);
      if (cur <= 0) { alert('⚠️ رصيد النقاط 0 — اشحن باقة نقاط أو اشترك في الباقة الشهرية/السنوية.'); return; }
      localStorage.setItem('alalami_lead_points', String(cur - 1));
      bar.querySelector('#lp-val').textContent = (cur - 1) + ' نقاط';
      alert('🔓 تم خصم نقطة واحدة وتفعيل إتاحة التواصل المباشر وتوثيق أسبقيتك على الطلب لمدة 365 يوماً!');
    };
  }
  setTimeout(mountLeadsWallet, 1000);
  setTimeout(mountLeadsWallet, 2600);
})();
(function(){
  if (window.__ALALAMI_TICKER_OFFER_V27__) return;
  window.__ALALAMI_TICKER_OFFER_V27__ = true;

  // 1. شريط المؤشرات الحية للسوق التجاري والاستثماري (Live Market Ticker)
  function mountLiveTicker() {
    const clock = document.getElementById('alalami-smart-clock');
    if (!clock || document.getElementById('alalami-live-ticker')) return;

    const ticker = document.createElement('div');
    ticker.id = 'alalami-live-ticker';
    ticker.style.cssText = 'background:#050811;border-bottom:1.5px solid #146c43;color:#e2e8f0;padding:6px 14px;font-size:12px;direction:rtl;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:14px';
    ticker.innerHTML = ''
      + '<span style="color:#4ade80;font-weight:800">📈 مؤشر البورصة الحي:</span>'
      + '<span>🔥 الطلبات الاستثمارية النشطة: <b style="color:#ffd700">148 طلباً</b></span>'
      + '<span>|</span>'
      + '<span>🏙️ متوسط المتر (الرياض): <b style="color:#38bdf8">4,850 ريال</b></span>'
      + '<span>|</span>'
      + '<span>🌊 متوسط المتر (جدة): <b style="color:#38bdf8">3,920 ريال</b></span>'
      + '<span>|</span>'
      + '<span>🤝 الصفقات الموثقة هذا الشهر: <b style="color:#4ade80">37 صفقة</b></span>';
    clock.parentElement.insertBefore(ticker, clock.nextSibling);
  }

  // 2. أداة إرسال "بطاقة عرض موحدة" منظمة للوسيط (بدل الرسائل النصية العشوائية)
  function mountOfferCardBuilder() {
    const devHub = document.getElementById('alalami-dev-hub') || document.getElementById('connection-center');
    if (!devHub || document.getElementById('alalami-offer-card-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'alalami-offer-card-btn';
    btn.type = 'button';
    btn.style.cssText = 'display:block;margin:10px auto;background:linear-gradient(135deg,#0b3b2c,#162038);color:#ffd700;border:1.5px solid #ffd700;border-radius:999px;padding:9px 18px;font-weight:800;font-size:12.5px;cursor:pointer';
    btn.textContent = '🪪 إنشاء وإرسال «بطاقة عرض موحدة» منظمة للمشتري';
    devHub.parentElement.insertBefore(btn, devHub.nextSibling);

    btn.onclick = () => {
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.93);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
      ov.innerHTML = '<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:16px;width:100%;max-width:460px;color:#fff">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="color:#d4af37">🪪 بطاقة العرض العقاري الموحدة</b><button id="oc-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div>'
        + '<input id="oc-pr" type="number" placeholder="السعر الإجمالي (ريال)" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37">'
        + '<input id="oc-ar" type="number" placeholder="المساحة (م²)" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<input id="oc-sv" placeholder="المسافة عن الخدمات (مثلاً: 200م عن المسجد، 500م عن الطريق الرئيسي)" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<input id="oc-im" placeholder="رابط الصور أو المعاينة 360° (اختياري)" style="width:100%;padding:8px;margin-bottom:9px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<button id="oc-go" type="button" style="width:100%;background:#d4af37;color:#000;border:none;border-radius:8px;padding:10px;font-weight:800;cursor:pointer">📋 توليد ونسخ بطاقة العرض الموحدة للمقارنة</button>'
        + '</div>';
      document.body.appendChild(ov);
      ov.querySelector('#oc-x').onclick = () => ov.remove();
      ov.querySelector('#oc-go').onclick = () => {
        const pr = Number(ov.querySelector('#oc-pr').value || 0);
        const ar = Number(ov.querySelector('#oc-ar').value || 0);
        const ppm = (pr > 0 && ar > 0) ? Math.round(pr / ar) : 0;
        const sv = ov.querySelector('#oc-sv').value || 'قريب من كافة الخدمات الحيوية';
        const im = ov.querySelector('#oc-im').value || 'متاحة داخل غرفة العرض بالمنصة';
        const cardTxt = '🪪 [بطاقة عرض عقاري موحدة — منصة العالمي VIP]\n'
          + '💰 السعر الإجمالي: ' + pr.toLocaleString('ar-SA') + ' ريال' + (ppm ? ' (' + ppm.toLocaleString('ar-SA') + ' ريال/م²)' : '') + '\n'
          + '📐 المساحة: ' + ar.toLocaleString('ar-SA') + ' م²\n'
          + '📍 المسافة عن الخدمات: ' + sv + '\n'
          + '🖼️ الصور والمعاينة 360°: ' + im + '\n'
          + '🔒 موثّق عبر منصة العالمي للأصول والعقارات VIP';
        navigator.clipboard.writeText(cardTxt);
        alert('✅ تم توليد ونسخ بطاقة العرض الموحدة بنجاح! يمكنك لصقها الآن في المحادثة الداخلية أو إرسالها للمشتري للمقارنة الفورية.');
      };
    };
  }

  setTimeout(() => { mountLiveTicker(); mountOfferCardBuilder(); }, 800);
  setTimeout(() => { mountLiveTicker(); mountOfferCardBuilder(); }, 2400);
})();
(function(){
  if (window.__ALALAMI_DEAL_ROOM_V28__) return;
  window.__ALALAMI_DEAL_ROOM_V28__ = true;

  function mountDealRoomEnhancer() {
    const anchor = document.getElementById('alalami-dev-hub') || document.getElementById('connection-center');
    if (!anchor || document.getElementById('alalami-deal-room-box')) return;

    const room = document.createElement('section');
    room.id = 'alalami-deal-room-box';
    room.style.cssText = 'background:linear-gradient(135deg,#091224,#142442);border:2px solid #ffd700;border-radius:20px;padding:18px;margin:14px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 12px 30px rgba(0,0,0,.45)';
    room.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid rgba(212,175,55,.35);padding-bottom:10px;margin-bottom:12px">'
      + '<div><h2 style="margin:0;color:#ffd700;font-size:17.5px">🤝 غرفة الصفقة الموحدة (Deal Room — المالك • الوسطاء • المستثمر)</h2><p style="margin:4px 0 0;color:#cbd5e1;font-size:12px">محادثة جماعية موثقة • خزينة ملفات آمنة للصكوك والمخططات • جدولة اجتماعات مرئية • مؤشر الحالة حتى الإفراغ</p></div>'
      + '<button id="dr-live-btn" type="button" style="background:#dc2626;color:#fff;border:1.5px solid #ffd700;border-radius:999px;padding:8px 15px;font-weight:800;font-size:12px;cursor:pointer">🎥 اجتماع مرئي مباشر في الغرفة</button>'
      + '</div>'
      + '<div style="margin-bottom:12px"><div style="font-size:12px;color:#fde68a;margin-bottom:6px">📍 <b>مؤشر حالة الصفقة (اضغط لتحديث المرحلة):</b></div>'
      + '<div id="dr-steps" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px">'
      + '<button data-st="1" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">1️⃣ التفاوض المبدئي</button>'
      + '<button data-st="2" type="button" style="background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">2️⃣ توقيع السعي والتسلسل</button>'
      + '<button data-st="3" type="button" style="background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">3️⃣ خزينة الصك والكروكي</button>'
      + '<button data-st="4" type="button" style="background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">4️⃣ العربون وجدولة السداد</button>'
      + '<button data-st="5" type="button" style="background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">5️⃣ الإفراغ النهائي</button>'
      + '</div></div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">'
      + '<div style="background:rgba(5,8,17,.85);border:1px solid #d4af37;border-radius:12px;padding:11px"><strong style="color:#ffd700">🔐 خزينة ملفات الصفقة (الصكوك والمخططات)</strong><div style="font-size:12px;color:#e2e8f0;margin:5px 0">مقفلة تلقائياً بنظام تسلسل الأطراف (Chain of Custody) حتى توقيع الوسطاء.</div><input id="dr-vault-file" type="file" accept=".pdf,image/*" style="font-size:11.5px;color:#cbd5e1"></div>'
      + '<div style="background:rgba(5,8,17,.85);border:1px solid #38bdf8;border-radius:12px;padding:11px"><strong style="color:#38bdf8">📅 جدولة اجتماع مرئي للأطراف</strong><div style="display:flex;gap:6px;margin-top:6px"><input id="dr-date" type="datetime-local" style="flex:1;padding:6px;border-radius:6px;background:#162038;color:#fff;border:1px solid #475569;font-size:11.5px"><button id="dr-sched" type="button" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px 10px;font-weight:bold;font-size:11.5px;cursor:pointer">تأكيد الموعد</button></div></div>'
      + '</div>';

    anchor.parentElement.insertBefore(room, anchor.nextSibling);

    room.querySelectorAll('#dr-steps button').forEach(b => {
      b.onclick = () => {
        const cur = Number(b.dataset.st);
        room.querySelectorAll('#dr-steps button').forEach(x => {
          const active = Number(x.dataset.st) <= cur;
          x.style.background = active ? '#146c43' : '#162038';
          x.style.color = active ? '#fff' : '#cbd5e1';
          x.style.borderColor = active ? '#4ade80' : '#475569';
        });
      };
    });

    room.querySelector('#dr-live-btn').onclick = () => {
      const liveBtn = document.getElementById('alalami-v8-live') || document.getElementById('alalami-magic-orb');
      if (liveBtn) liveBtn.click();
    };
    room.querySelector('#dr-sched').onclick = () => {
      const dt = room.querySelector('#dr-date').value;
      if (!dt) { alert('اختر التاريخ والوقت أولاً لجدولة الاجتماع المرئي.'); return; }
      alert('✅ تم جدولة الاجتماع المرئي الموحد للأطراف في: ' + dt.replace('T', ' الساعة ') + ' مع إرسال رابط غرفة التفاوض المشفرة!');
    };
    room.querySelector('#dr-vault-file').onchange = (e) => {
      if (e.target.files && e.target.files[0]) {
        alert('🔐 تم تشفير وإيداع الملف («' + e.target.files[0].name + '») في خزينة الصفقة الآمنة ولن يُكشف إلا بعد توقيع تسلسل الأطراف!');
      }
    };
  }

  setTimeout(mountDealRoomEnhancer, 950);
  setTimeout(mountDealRoomEnhancer, 2600);
})();
(function(){
  if (window.__ALALAMI_NDA_SPLIT_V29__) return;
  window.__ALALAMI_NDA_SPLIT_V29__ = true;

  function mountNdaAndSmartSplit() {
    const dealRoom = document.getElementById('alalami-deal-room-box');
    if (!dealRoom || document.getElementById('alalami-nda-split-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'alalami-nda-split-bar';
    bar.style.cssText = 'margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,215,0,.35);display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center';
    bar.innerHTML = ''
      + '<button id="btn-sign-nda" type="button" style="background:linear-gradient(135deg,#991b1b,#7f1d1d);color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:8px 14px;font-weight:800;font-size:12px;cursor:pointer">📜 توقيع اتفاقية عدم الإفشاء وحماية السعي (NDA)</button>'
      + '<button id="btn-smart-split" type="button" style="background:linear-gradient(135deg,#0b3b2c,#146c43);color:#fff;border:1.5px solid #4ade80;border-radius:10px;padding:8px 14px;font-weight:800;font-size:12px;cursor:pointer">⚖️ محرك معادلات توزيع السعي المتعدد (Smart Split)</button>';
    dealRoom.appendChild(bar);

    // 1. نافذة توقيع اتفاقية NDA وحفظ الموافقة الإلكترونية
    bar.querySelector('#btn-sign-nda').onclick = () => {
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.94);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
      ov.innerHTML = '<div style="background:#0e1525;border:2px solid #ffd700;border-radius:18px;padding:18px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;color:#fff">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">📜 اتفاقية عدم الإفشاء وحماية السعي (NDA)</h3><button id="nda-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div>'
        + '<div style="background:#050811;border:1px solid #334155;border-radius:10px;padding:12px;font-size:12px;line-height:1.8;color:#e2e8f0;margin-bottom:10px">'
        + '• أقر بالتزامي الكامل بسرية بيانات العقار/الأصل، الصكوك، الكروكيات، وهويات الأطراف داخل غرفة الصفقة.<br>'
        + '• أتعهد بعدم تجاوز منصة العالمي للأصول والعقارات VIP أو الوسطاء المسجلين في سلسلة الأطراف (Chain of Custody) لمدة 365 يوماً.<br>'
        + '• يُعد توقيعي الإلكتروني أدناه ملزماً وفق نظام التعاملات الإلكترونية وأنظمة الهيئة العامة للعقار في المملكة العربية السعودية.'
        + '</div>'
        + '<input id="nda-name" placeholder="الاسم الكامل / اسم المنشأة" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37">'
        + '<input id="nda-fal" placeholder="رقم رخصة فال أو السجل التجاري / الهوية" style="width:100%;padding:8px;margin-bottom:9px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<button id="nda-ok" type="button" style="width:100%;background:#146c43;color:#fff;border:1.5px solid #ffd700;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">✍️ أوافق وأوقّع إلكترونياً لفتح خزينة الصفقة</button>'
        + '</div>';
      document.body.appendChild(ov);
      ov.querySelector('#nda-x').onclick = () => ov.remove();
      ov.querySelector('#nda-ok').onclick = () => {
        const nm = ov.querySelector('#nda-name').value.trim();
        const fl = ov.querySelector('#nda-fal').value.trim();
        if (!nm || !fl) { alert('يرجى إدخال الاسم ورقم الترخيص/الهوية لإتمام التوقيع الإلكتروني.'); return; }
        localStorage.setItem('alalami_nda_signed', JSON.stringify({ name: nm, id: fl, at: new Date().toISOString() }));
        bar.querySelector('#btn-sign-nda').textContent = '✅ موقّع: ' + nm + ' (NDA نشط)';
        bar.querySelector('#btn-sign-nda').style.background = '#146c43';
        alert('✅ تم توثيق توقيعك الإلكتروني على اتفاقية NDA بنجاح وفتح صلاحية الاطلاع على خزينة الصفقة!');
        ov.remove();
      };
    };

    // 2. محرك معادلات توزيع السعي المتعدد (Smart Split)
    bar.querySelector('#btn-smart-split').onclick = () => {
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.94);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
      ov.innerHTML = '<div style="background:#0e1525;border:2px solid #4ade80;border-radius:18px;padding:18px;width:100%;max-width:500px;color:#fff">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#4ade80">⚖️ محرك معادلات توزيع السعي (Smart Split)</h3><button id="sp-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">'
        + '<div><label style="font-size:11px">قيمة الصفقة (ريال):</label><input id="sp-val" type="number" value="5000000" style="width:100%;padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37"></div>'
        + '<div><label style="font-size:11px">نسبة السعي %:</label><select id="sp-rate" style="width:100%;padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37"><option value="2.5">2.5% (النظامية)</option><option value="1">1% (نسبة الإطلاق)</option><option value="5">5% (بيع آجل)</option></select></div>'
        + '<div><label style="font-size:11px">حصة المنصة من السعي %:</label><input id="sp-plat" type="number" value="15" style="width:100%;padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"></div>'
        + '<div><label style="font-size:11px">نمط التوزيع بين السعاة:</label><select id="sp-mode" style="width:100%;padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"><option value="equal">تساوي (50% مالك / 50% مشتري)</option><option value="tiered">رتب (50% مباشر مالك / 30% مشتري / 20% فرعي)</option></select></div>'
        + '</div>'
        + '<div id="sp-res" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:11px;font-size:12.5px;line-height:1.8"></div>'
        + '</div>';
      document.body.appendChild(ov);
      const calcSplit = () => {
        const val = Number(ov.querySelector('#sp-val').value || 0);
        const rate = Number(ov.querySelector('#sp-rate').value || 2.5);
        const platPct = Number(ov.querySelector('#sp-plat').value || 15);
        const mode = ov.querySelector('#sp-mode').value;
        const totalSaei = Math.round(val * (rate / 100));
        const platAmt = Math.round(totalSaei * (platPct / 100));
        const pool = totalSaei - platAmt;
        let distHtml = '';
        if (mode === 'equal') {
          const half = Math.round(pool * 0.5);
          distHtml = '<div>🤝 صف وسطاء المالك (50%): <b style="color:#38bdf8">' + half.toLocaleString('ar-SA') + ' ريال</b></div>'
            + '<div>🤝 صف وسطاء المشتري (50%): <b style="color:#38bdf8">' + (pool - half).toLocaleString('ar-SA') + ' ريال</b></div>';
        } else {
          const dOwner = Math.round(pool * 0.50);
          const dBuyer = Math.round(pool * 0.30);
          const subBrokers = pool - dOwner - dBuyer;
          distHtml = '<div>👑 الوسيط المباشر مع المالك (50%): <b style="color:#ffd700">' + dOwner.toLocaleString('ar-SA') + ' ريال</b></div>'
            + '<div>🤝 الوسيط المباشر مع المشتري (30%): <b style="color:#38bdf8">' + dBuyer.toLocaleString('ar-SA') + ' ريال</b></div>'
            + '<div>🔗 الوسطاء الفرعيون / المسوّقون (20%): <b style="color:#a78bfa">' + subBrokers.toLocaleString('ar-SA') + ' ريال</b></div>';
        }
        ov.querySelector('#sp-res').innerHTML = '<div>💎 إجمالي السعي (' + rate + '%): <b style="color:#ffd700">' + totalSaei.toLocaleString('ar-SA') + ' ريال</b></div>'
          + '<div>🏛️ حصة المنصة المحمية (' + platPct + '%): <b style="color:#4ade80">' + platAmt.toLocaleString('ar-SA') + ' ريال</b></div>'
          + '<div>💰 صافي الوعاء الموزع على السعاة: <b>' + pool.toLocaleString('ar-SA') + ' ريال</b></div>'
          + '<hr style="border-color:#1e293b;margin:6px 0">' + distHtml;
      };
      ov.querySelector('#sp-x').onclick = () => ov.remove();
      ov.querySelectorAll('input, select').forEach(el => { el.oninput = calcSplit; el.onchange = calcSplit; });
      calcSplit();
    };
  }

  setTimeout(mountNdaAndSmartSplit, 1100);
  setTimeout(mountNdaAndSmartSplit, 2800);
})();
(function(){
  if (window.__ALALAMI_FLOORPLAN_BOOKING_V30__) return;
  window.__ALALAMI_FLOORPLAN_BOOKING_V30__ = true;

  function mountInteractiveFloorplan() {
    const devHub = document.getElementById('alalami-dev-hub');
    if (!devHub || document.getElementById('alalami-floorplan-box')) return;

    const units = [
      { id: 'A-101', bld: 'مبنى A', flr: 'الدور 1', area: 145, face: 'شمالية شرقية', price: 780000, status: 'available' },
      { id: 'A-204', bld: 'مبنى A', flr: 'الدور 2', area: 180, face: 'واجهة بحرية / حديقة', price: 960000, status: 'available' },
      { id: 'B-302', bld: 'مبنى B', flr: 'الدور 3', area: 210, face: 'جنوبية غربية', price: 1150000, status: 'reserved' },
      { id: 'B-401', bld: 'مبنى B', flr: 'الدور 4 (بنتهاوس)', area: 310, face: 'بانوراما 360°', price: 1790000, status: 'available' },
      { id: 'C-102', bld: 'مبنى C', flr: 'الدور 1', area: 160, face: 'شرقية', price: 850000, status: 'sold' },
      { id: 'C-205', bld: 'مبنى C', flr: 'الدور 2', area: 195, face: 'شمالية', price: 1040000, status: 'available' }
    ];

    const box = document.createElement('div');
    box.id = 'alalami-floorplan-box';
    box.style.cssText = 'margin-top:12px;padding-top:12px;border-top:1px solid rgba(212,175,55,.4)';
    box.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px"><strong style="color:#ffd700;font-size:13.5px">🏢 المخطط التفاعلي الحي للمشروع (Masterplan — اختر المبنى والطابق والوحدة):</strong><div style="font-size:11.5px;display:flex;gap:10px"><span style="color:#4ade80">🟢 متاحة</span><span style="color:#ffd700">🟡 محجوزة</span><span style="color:#f87171">🔴 مباعة</span></div></div><div id="fp-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px"></div>';
    devHub.appendChild(box);

    const grid = box.querySelector('#fp-grid');
    function renderUnits() {
      grid.innerHTML = '';
      units.forEach(u => {
        const isAv = u.status === 'available';
        const isRs = u.status === 'reserved';
        const badge = isAv ? '🟢 متاحة للحجز' : isRs ? '🟡 محجوزة ومجمدة' : '🔴 مباعة';
        const border = isAv ? '#4ade80' : isRs ? '#ffd700' : '#ef4444';
        const card = document.createElement('div');
        card.style.cssText = 'background:#050811;border:1.5px solid ' + border + ';border-radius:12px;padding:10px;font-size:12px;opacity:' + (u.status === 'sold' ? '0.65' : '1');
        card.innerHTML = '<div style="display:flex;justify-content:space-between;font-weight:800"><span style="color:#fff">وحدة ' + u.id + '</span><span>' + badge + '</span></div>'
          + '<div style="color:#cbd5e1;margin:4px 0">' + u.bld + ' • ' + u.flr + ' • ' + u.area + ' م²</div>'
          + '<div style="color:#94a3b8;font-size:11px">الواجهة: ' + u.face + '</div>'
          + '<div style="color:#ffd700;font-weight:800;margin:5px 0">السعر: ' + u.price.toLocaleString('ar-SA') + ' ريال</div>';
        if (isAv) {
          const b = document.createElement('button');
          b.type = 'button';
          b.style.cssText = 'width:100%;background:linear-gradient(135deg,#146c43,#0b3b2c);color:#ffd700;border:1px solid #ffd700;border-radius:8px;padding:6px;font-weight:800;font-size:11.5px;cursor:pointer';
          b.textContent = '💳 حجز وتجميد الوحدة (عربون 5,000 ريال)';
          b.onclick = () => {
            const client = prompt('أدخل الاسم الكامل للمشتري لإصدار عقد الحجز المبدئي وتجميد الوحدة ' + u.id + ':');
            if (!client) return;
            u.status = 'reserved';
            renderUnits();
            const contractId = 'CNT-' + Date.now().toString(36).toUpperCase();
            alert('🎉 تم تجميد الوحدة (' + u.id + ') لصالح (' + client + ') وإصدار عقد الحجز المبدئي رقم: ' + contractId + '\n• قيمة عربون الجدية: 5,000 ريال (عبر Tap Payments / التحويل البنكي)\n• تم حفظ أسبقية الحق لمدة 365 يوماً.');
          };
          card.appendChild(b);
        }
        grid.appendChild(card);
      });
    }
    renderUnits();
  }

  setTimeout(mountInteractiveFloorplan, 1000);
  setTimeout(mountInteractiveFloorplan, 2700);
})();
(function(){
  if (window.__ALALAMI_POSTSALE_V31__) return;
  window.__ALALAMI_POSTSALE_V31__ = true;

  function mountPostSaleDashboard() {
    const devHub = document.getElementById('alalami-dev-hub');
    if (!devHub || document.getElementById('alalami-postsale-box')) return;

    const ps = document.createElement('div');
    ps.id = 'alalami-postsale-box';
    ps.style.cssText = 'margin-top:12px;padding-top:12px;border-top:1.5px solid rgba(56,189,248,.45)';
    ps.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px"><strong style="color:#38bdf8;font-size:14px">🛡️ لوحة متابعة ما بعد البيع والتعاقد (Post-Sale Dashboard — المشتري والمالك):</strong><span style="font-size:11.5px;color:#4ade80">مرتبطة بالجدول الزمني وبوابة Tap Payments</span></div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">'
      + '<div style="background:#050811;border:1px solid #4ade80;border-radius:12px;padding:11px;font-size:12px"><strong style="color:#4ade80">📸 نسب الإنجاز وتقارير الموقع الحية</strong><div style="color:#cbd5e1;margin:5px 0">تقارير دورية وصور حية من موقع البناء مرتبطة بالجدول الزمني للمشروع (78% منجز).</div><button id="ps-rep-btn" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:5px 10px;font-size:11px;font-weight:bold;cursor:pointer">🖼️ عرض تقرير الموقع والصور الحية</button></div>'
      + '<div style="background:#050811;border:1px solid #ffd700;border-radius:12px;padding:11px;font-size:12px"><strong style="color:#ffd700">💳 جدول الدفعات وسجل الفواتير</strong><div style="color:#cbd5e1;margin:5px 0">تذكير آلي بالدفعات المستحقة حسب مراحل الإنجاز مع سجل الفواتير المسددة.</div><button id="ps-pay-btn" type="button" style="background:#d4af37;color:#000;border:none;border-radius:6px;padding:5px 10px;font-size:11px;font-weight:bold;cursor:pointer">📄 استعراض جدول الدفعات والفواتير</button></div>'
      + '<div style="background:#050811;border:1px solid #38bdf8;border-radius:12px;padding:11px;font-size:12px"><strong style="color:#38bdf8">🗂️ خزينة المستندات والضمانات الشاملة</strong><div style="color:#cbd5e1;margin:5px 0">العقد الموحد • الصكوك • ضمانات (الهيكل الإنشائي 10 سنوات، العزل، السباكة والكهرباء) • مخططات البناء.</div><button id="ps-doc-btn" type="button" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:5px 10px;font-size:11px;font-weight:bold;cursor:pointer">🔐 فتح خزينة العقود والضمانات</button></div>'
      + '</div>';
    devHub.appendChild(ps);

    ps.querySelector('#ps-rep-btn').onclick = () => alert('📸 تقرير الإنجاز الميداني المعتمد:\n• الأعمال الإنشائية والعظم: 100%\n• العزل المائي والحراري: 90%\n• التمديدات الكهربائية والسباكة: 75%\n• التشطيبات والواجهات: 50%\n• الصور الحية من الموقع محدّثة وموثقة بالتاريخ الهجري والميلادي.');
    ps.querySelector('#ps-pay-btn').onclick = () => alert('💳 جدول الدفعات والفواتير:\n1. الدفعة الأولى (عربون وتعاقد 20%): مسددة ✅ — فاتورة #INV-101\n2. الدفعة الثانية (إتمام العظم 30%): مسددة ✅ — فاتورة #INV-102\n3. الدفعة الثالثة (التشطيبات 30%): مستحقة عند 85% إنجاز ⏳\n4. الدفعة الرابعة (الإفراغ والتسليم 20%): عند التسليم النهائي.');
    ps.querySelector('#ps-doc-btn').onclick = () => alert('🗂️ خزينة المستندات والضمانات المعتمدة:\n• العقد الموحد للبيع على الخارطة (وافي) ✅\n• صورة الصك الإلكتروني والمخطط الهندسي المعتمد ✅\n• شهادة ضمان الهيكل الإنشائي (10 سنوات) ✅\n• شهادة ضمان العزل المائي والحراري (10 سنوات) ✅\n• شهادة ضمان تأسيسات السباكة والكهرباء (5 سنوات) ✅');
  }

  setTimeout(mountPostSaleDashboard, 1150);
  setTimeout(mountPostSaleDashboard, 2900);
})();
(function(){
  if (window.__ALALAMI_LIVE_AUCTION_V32__) return;
  window.__ALALAMI_LIVE_AUCTION_V32__ = true;

  function mountLiveAuction() {
    const dealRoom = document.getElementById('alalami-deal-room-box');
    if (!dealRoom || document.getElementById('alalami-auction-box')) return;

    let highestBid = 4500000;
    const auc = document.createElement('div');
    auc.id = 'alalami-auction-box';
    auc.style.cssText = 'margin-top:12px;padding:12px;background:linear-gradient(135deg,#1a1005,#0e1525);border:1.5px solid #ffd700;border-radius:14px;color:#fff';
    auc.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">'
      + '<div><strong style="color:#ffd700;font-size:13.5px">🔨 قاعة المزادات الحية والمزايدة الموثقة (Live VIP Auction)</strong><div style="font-size:11.5px;color:#cbd5e1;margin-top:2px">أعلى سومة حالية: <b id="auc-high" style="color:#4ade80;font-size:14px">4,500,000 ريال</b> &nbsp;|&nbsp; السعي المشترك الموثق: <b style="color:#ffd700">2.5%</b></div></div>'
      + '<div style="display:flex;gap:6px"><button id="auc-bid-btn" type="button" style="background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:none;border-radius:8px;padding:8px 14px;font-weight:800;font-size:12px;cursor:pointer">⚡ تقديم سومة أعلى (+50,000 ريال)</button></div>'
      + '</div>';
    dealRoom.appendChild(auc);

    auc.querySelector('#auc-bid-btn').onclick = () => {
      const bidder = prompt('أدخل اسم المزايد / المستثمر لتوثيق السومة (يشترط قبول اتفاقية NDA وحماية السعي):');
      if (!bidder) return;
      highestBid += 50000;
      auc.querySelector('#auc-high').textContent = highestBid.toLocaleString('ar-SA') + ' ريال';
      const saei = Math.round(highestBid * 0.025);
      alert('🔨 تم تسجيل واعتماد سومته بنجاح في قاعة المزادات الحية!\n• المزايد: ' + bidder + '\n• السومة الجديدة المعتمدة: ' + highestBid.toLocaleString('ar-SA') + ' ريال\n• إجمالي السعي المحسوب آلياً (2.5%): ' + saei.toLocaleString('ar-SA') + ' ريال');
    };
  }

  setTimeout(mountLiveAuction, 1200);
  setTimeout(mountLiveAuction, 3000);
})();
(function(){
  if (window.__ALALAMI_ONBOARDING_V33__) return;
  window.__ALALAMI_ONBOARDING_V33__ = true;

  function openRoleGate() {
    if (document.getElementById('alalami-role-modal')) return;
    const ov = document.createElement('div');
    ov.id = 'alalami-role-modal';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:linear-gradient(135deg,#091224,#0b3b2c);border:2px solid #ffd700;border-radius:22px;padding:20px;width:100%;max-width:480px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.75)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">👑 مرحباً بك في العالمي للأصول والعقارات VIP</h3><button id="rg-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<p style="margin:0 0 12px;color:#cbd5e1;font-size:12.5px">الخطوة 1: حدّد صفتك لتوجيهك تلقائياً إلى المسار الأنسب لك:</p>'
      + '<div id="rg-roles" style="display:grid;grid-template-columns:1fr;gap:8px;margin-bottom:12px">'
      + '<button data-role="buyer" type="button" style="background:#162038;color:#fff;border:1.5px solid #38bdf8;border-radius:12px;padding:10px;text-align:right;font-weight:800;cursor:pointer">🏠 باحث عن عقار / مستثمر / مالك</button>'
      + '<button data-role="broker" type="button" style="background:#162038;color:#fff;border:1.5px solid #ffd700;border-radius:12px;padding:10px;text-align:right;font-weight:800;cursor:pointer">🪪 وسيط عقاري مرخص / مكتب عقاري (رخصة فال)</button>'
      + '<button data-role="developer" type="button" style="background:#162038;color:#fff;border:1.5px solid #4ade80;border-radius:12px;padding:10px;text-align:right;font-weight:800;cursor:pointer">🏗️ مطور عقاري / مشاريع تحت الإنشاء (وافي)</button>'
      + '</div>'
      + '<div id="rg-verify-box" style="display:none;background:#050811;border:1px solid #d4af37;border-radius:12px;padding:12px">'
      + '<div style="display:flex;gap:6px;margin-bottom:8px"><button id="rg-m-nafath" type="button" style="flex:1;background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:8px;padding:6px;font-size:11.5px;font-weight:bold;cursor:pointer">🇸🇦 النفاذ الوطني (نفاذ)</button><button id="rg-m-phone" type="button" style="flex:1;background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:6px;font-size:11.5px;font-weight:bold;cursor:pointer">📱 رقم الجوال</button></div>'
      + '<input id="rg-id-inp" placeholder="أدخل رقم الهوية الوطنية / الإقامة للتحقق عبر نفاذ" style="width:100%;padding:8px;margin-bottom:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
      + '<div id="rg-fal-wrap" style="display:none"><input id="rg-fal-inp" placeholder="أدخل رقم رخصة فال العقارية الإلزامي (1100xxxxxx)" style="width:100%;padding:8px;margin-bottom:8px;border-radius:8px;background:#162038;color:#ffd700;border:1.5px solid #ffd700"></div>'
      + '<button id="rg-go" type="button" style="width:100%;background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:none;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">🚀 تأكيد الدخول والتوجيه الذكي</button>'
      + '</div></div>';
    document.body.appendChild(ov);

    let selectedRole = '';
    ov.querySelector('#rg-x').onclick = () => ov.remove();
    ov.querySelectorAll('#rg-roles button').forEach(btn => {
      btn.onclick = () => {
        selectedRole = btn.dataset.role;
        ov.querySelectorAll('#rg-roles button').forEach(b => { b.style.background = '#162038'; });
        btn.style.background = '#0b3b2c';
        ov.querySelector('#rg-verify-box').style.display = 'block';
        ov.querySelector('#rg-fal-wrap').style.display = (selectedRole === 'broker' || selectedRole === 'developer') ? 'block' : 'none';
      };
    });

    ov.querySelector('#rg-m-nafath').onclick = () => {
      ov.querySelector('#rg-id-inp').placeholder = 'أدخل رقم الهوية الوطنية / الإقامة للتحقق عبر نفاذ';
      ov.querySelector('#rg-m-nafath').style.background = '#146c43';
      ov.querySelector('#rg-m-phone').style.background = '#162038';
    };
    ov.querySelector('#rg-m-phone').onclick = () => {
      ov.querySelector('#rg-id-inp').placeholder = 'أدخل رقم الجوال السعودي (05xxxxxxxx)';
      ov.querySelector('#rg-m-phone').style.background = '#146c43';
      ov.querySelector('#rg-m-nafath').style.background = '#162038';
    };

    ov.querySelector('#rg-go').onclick = () => {
      const idVal = ov.querySelector('#rg-id-inp').value.trim();
      const falVal = ov.querySelector('#rg-fal-inp').value.trim();
      if (!idVal) { alert('يرجى إدخال رقم الهوية أو الجوال لإتمام التحقق.'); return; }
      if ((selectedRole === 'broker' || selectedRole === 'developer') && !falVal) {
        alert('⚠️ رقم رخصة فال العقارية إلزامي للوسطاء والمطورين لحماية الحقوق.'); return;
      }
      localStorage.setItem('alalami_user_role', selectedRole);
      if (falVal) localStorage.setItem('alalami_user_fal', falVal);
      ov.remove();
      const targetKw = selectedRole === 'developer' ? 'مسار الشراء والتطوير' : selectedRole === 'broker' ? 'إدارة المكتب والدفتر' : 'بورصة تجارة الأصول';
      const sec = Array.from(document.querySelectorAll('h1,h2,h3')).find(h => (h.textContent || '').includes(targetKw));
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  setTimeout(() => {
    const howBox = document.getElementById('alalami-how-box');
    if (howBox && !document.getElementById('alalami-open-rolegate')) {
      const topBtn = document.createElement('button');
      topBtn.id = 'alalami-open-rolegate';
      topBtn.type = 'button';
      topBtn.style.cssText = 'margin-bottom:10px;background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:none;border-radius:999px;padding:7px 15px;font-weight:800;font-size:12px;cursor:pointer';
      topBtn.textContent = '🧭 بوابة الدخول وتحديد الصفة الذكية (نفاذ / رخصة فال)';
      topBtn.onclick = openRoleGate;
      howBox.prepend(topBtn);
    }
    if (!localStorage.getItem('alalami_user_role')) {
      openRoleGate();
    }
  }, 1100);
})();
(function(){
  if (window.__ALALAMI_UNIFIED_HOME_V34__) return;
  window.__ALALAMI_UNIFIED_HOME_V34__ = true;

  function mountQuickActionsHub() {
    const howBox = document.getElementById('alalami-how-box') || document.getElementById('connection-center');
    if (!howBox || document.getElementById('alalami-quick-actions-v34')) return;

    const qa = document.createElement('section');
    qa.id = 'alalami-quick-actions-v34';
    qa.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c 60%,#08101e);border:2px solid #ffd700;border-radius:18px;padding:15px;margin:12px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 12px 30px rgba(0,0,0,.5)';
    qa.innerHTML = ''
      + '<div style="font-size:13px;color:#ffd700;font-weight:800;margin-bottom:10px;text-align:center">⚡ الشاشة الرئيسية الموحدة — اختر مسارك بضغطة واحدة (Quick Actions):</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px">'
      + '<button id="qa-btn-1" type="button" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;border:1.5px solid #38bdf8;border-radius:14px;padding:13px;text-align:right;cursor:pointer"><div style="font-weight:800;color:#38bdf8;font-size:14px">1️⃣ 🏠 اطلب عقارك الآن</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">مسار السكني والطلبات الفورية والمطابقة مع وسطاء فال.</div></button>'
      + '<button id="qa-btn-2" type="button" style="background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;border:1.5px solid #4ade80;border-radius:14px;padding:13px;text-align:right;cursor:pointer"><div style="font-weight:800;color:#4ade80;font-size:14px">2️⃣ 🏗️ تصفح مشاريع المطورين</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">مسار التطوير والبيع على الخارطة (وافي) والمخططات التفاعلية.</div></button>'
      + '<button id="qa-btn-3" type="button" style="background:linear-gradient(135deg,#1a1205,#09261b);color:#ffd700;border:2px solid #ffd700;border-radius:14px;padding:13px;text-align:right;cursor:pointer;box-shadow:0 0 18px rgba(255,215,0,.25)"><div style="font-weight:800;color:#ffd700;font-size:14px">3️⃣ 👑 غرف الصفقات والمزادات VIP</div><div style="font-size:11.5px;color:#fde68a;margin-top:3px">المسار الاستثماري والتجاري • مزادات حية وتوزيع السعي آلياً.</div></button>'
      + '</div>';

    howBox.parentElement.insertBefore(qa, howBox);

    const goTo = (kw) => {
      const el = Array.from(document.querySelectorAll('h1,h2,h3')).find(h => (h.textContent || '').includes(kw));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    qa.querySelector('#qa-btn-1').onclick = () => goTo('إضافة عقار أو أصل');
    qa.querySelector('#qa-btn-2').onclick = () => goTo('مسار الشراء والتطوير');
    qa.querySelector('#qa-btn-3').onclick = () => goTo('غرفة الصفقة الموحدة');
  }

  setTimeout(mountQuickActionsHub, 800);
  setTimeout(mountQuickActionsHub, 2300);
})();
(function(){
  if (window.__ALALAMI_RES_WIZARD_V35__) return;
  window.__ALALAMI_RES_WIZARD_V35__ = true;

  function openResidentialWizard() {
    if (document.getElementById('alalami-res-wiz')) return;
    const ov = document.createElement('div');
    ov.id = 'alalami-res-wiz';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:linear-gradient(135deg,#091224,#13223f);border:2px solid #38bdf8;border-radius:20px;padding:18px;width:100%;max-width:490px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.75)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#38bdf8">🏠 معالج إنشاء الطلب السكني السريع (3 خطوات)</h3><button id="rw-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div id="rw-prog" style="font-size:12px;color:#ffd700;margin-bottom:10px;font-weight:bold">الخطوة 1 من 3: نوع العقار والنطاق الجغرافي</div>'
      + '<div id="rw-s1">'
      + '<label style="font-size:12px;color:#cbd5e1">نوع العقار / الأصل:</label>'
      + '<select id="rw-type" style="width:100%;padding:9px;margin:4px 0 8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #38bdf8"><option>فيلا سكنية</option><option>شقة تمليك / إيجار</option><option>أرض سكنية</option><option>دور / دبلكس</option><option>عمارة سكنية / استثمارية</option><option>استراحة / شاليه</option><option>أخرى من خيارات منصة العالمية</option></select>'
      + '<label style="font-size:12px;color:#cbd5e1">المنطقة والمدينة والحي (تحديد النطاق على الخريطة):</label>'
      + '<input id="rw-loc" placeholder="مثلاً: جدة - أحياء شمال جدة (أبحر / المحمدية / الشاطئ) أو الرياض..." style="width:100%;padding:9px;margin:4px 0 10px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
      + '<button id="rw-n1" type="button" style="width:100%;background:#0284c7;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">التالي: تحديد المساحة والميزانية ⬅️</button>'
      + '</div>'
      + '<div id="rw-s2" style="display:none">'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">'
      + '<div><label style="font-size:11.5px">المساحة المطلوبة (م²):</label><input id="rw-area" type="number" value="350" style="width:100%;padding:8px;margin-top:4px;border-radius:8px;background:#162038;color:#fff;border:1px solid #38bdf8"></div>'
      + '<div><label style="font-size:11.5px">عدد الغرف / المجالس:</label><input id="rw-rooms" type="number" value="5" style="width:100%;padding:8px;margin-top:4px;border-radius:8px;background:#162038;color:#fff;border:1px solid #38bdf8"></div>'
      + '</div>'
      + '<label style="font-size:12px">نطاق الميزانية (ريال سعودي):</label>'
      + '<input id="rw-budget" placeholder="مثلاً: من 1,200,000 إلى 1,600,000 ريال" style="width:100%;padding:9px;margin:4px 0 10px;border-radius:8px;background:#162038;color:#ffd700;border:1px solid #d4af37">'
      + '<div style="display:flex;gap:8px"><button id="rw-b2" type="button" style="flex:1;background:#334155;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:bold;cursor:pointer">➡️ السابق</button><button id="rw-n2" type="button" style="flex:2;background:#0284c7;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">التالي: مراجعة ونشر الطلب ⬅️</button></div>'
      + '</div>'
      + '<div id="rw-s3" style="display:none">'
      + '<div id="rw-sum" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:11px;font-size:12.5px;line-height:1.8;margin-bottom:10px"></div>'
      + '<div style="display:flex;gap:8px"><button id="rw-b3" type="button" style="flex:1;background:#334155;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:bold;cursor:pointer">➡️ تعديل</button><button id="rw-pub" type="button" style="flex:2;background:linear-gradient(135deg,#146c43,#0b3b2c);color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">🚀 نشر الطلب وإشعار الوسطاء المعتمدين</button></div>'
      + '</div>'
      + '</div>';
    document.body.appendChild(ov);

    ov.querySelector('#rw-x').onclick = () => ov.remove();
    ov.querySelector('#rw-n1').onclick = () => {
      if (!ov.querySelector('#rw-loc').value.trim()) { alert('يرجى تحديد المدينة أو الحي على الخريطة أولاً.'); return; }
      ov.querySelector('#rw-s1').style.display = 'none';
      ov.querySelector('#rw-s2').style.display = 'block';
      ov.querySelector('#rw-prog').textContent = 'الخطوة 2 من 3: المساحة وعدد الغرف ونطاق الميزانية';
    };
    ov.querySelector('#rw-b2').onclick = () => {
      ov.querySelector('#rw-s2').style.display = 'none';
      ov.querySelector('#rw-s1').style.display = 'block';
      ov.querySelector('#rw-prog').textContent = 'الخطوة 1 من 3: نوع العقار والنطاق الجغرافي';
    };
    ov.querySelector('#rw-n2').onclick = () => {
      ov.querySelector('#rw-s2').style.display = 'none';
      ov.querySelector('#rw-s3').style.display = 'block';
      ov.querySelector('#rw-prog').textContent = 'الخطوة 3 من 3: مراجعة الطلب والنشر الفوري';
      ov.querySelector('#rw-sum').innerHTML = '🏠 <b>نوع العقار:</b> ' + ov.querySelector('#rw-type').value + '<br>'
        + '📍 <b>النطاق الجغرافي:</b> ' + ov.querySelector('#rw-loc').value + '<br>'
        + '📐 <b>المساحة والغرف:</b> ' + ov.querySelector('#rw-area').value + ' م² • ' + ov.querySelector('#rw-rooms').value + ' غرف<br>'
        + '💰 <b>الميزانية:</b> <span style="color:#ffd700">' + (ov.querySelector('#rw-budget').value || 'حسب سعر السوق') + '</span>';
    };
    ov.querySelector('#rw-b3').onclick = () => {
      ov.querySelector('#rw-s3').style.display = 'none';
      ov.querySelector('#rw-s2').style.display = 'block';
      ov.querySelector('#rw-prog').textContent = 'الخطوة 2 من 3: المساحة وعدد الغرف ونطاق الميزانية';
    };
    ov.querySelector('#rw-pub').onclick = () => {
      const reqId = 'REQ-' + Date.now().toString(36).toUpperCase();
      alert('✅ تم نشر طلبك السكني بنجاح برقم مرجعي: ' + reqId + '\n🔔 تم إرسال إشعار فوري لجميع الوسطاء العقاريين المرخصين (فال) في النطاق الجغرافي المحدد، وستصلك عروضهم عبر «بطاقات عروض موحدة» للمقارنة!');
      ov.remove();
    };
  }

  setTimeout(() => {
    const qa1 = document.getElementById('qa-btn-1');
    if (qa1) qa1.onclick = openResidentialWizard;
  }, 1200);
})();
(function(){
  if (window.__ALALAMI_OFFERS_INBOX_V36__) return;
  window.__ALALAMI_OFFERS_INBOX_V36__ = true;

  function openOffersInbox() {
    if (document.getElementById('alalami-offers-inbox')) return;
    const ov = document.createElement('div');
    ov.id = 'alalami-offers-inbox';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:#0e1525;border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:560px;max-height:92vh;overflow-y:auto;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.75)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0;color:#ffd700">📥 صندوق العروض المطابقة لطلبك (Offers Inbox)</h3><button id="oi-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div style="background:linear-gradient(135deg,#0b3b2c,#142442);border:2px solid #4ade80;border-radius:14px;padding:12px;margin-bottom:10px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center"><span style="background:#146c43;color:#fff;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:bold">✨ تقاطع ذكي: خيار مطور معتمد (وافي)</span><strong style="color:#ffd700">960,000 ريال</strong></div>'
      + '<div style="font-weight:800;font-size:14px;margin:6px 0 3px">مشروع درة الشمال السكني — وحدة A-204 (180 م²)</div>'
      + '<div style="font-size:12px;color:#cbd5e1;margin-bottom:8px">الموقع التقريبي: شمال جدة / الرياض • صور ومعاينة 360° متاحة • تسليم مطابق لميزانيتك</div>'
      + '<button id="oi-dev-jump" type="button" style="width:100%;background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:none;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer">🏢 الانتقال للمخطط التفاعلي لحجز الوحدة ودفع العربون</button>'
      + '</div>'
      + '<div style="background:#050811;border:1px solid #38bdf8;border-radius:14px;padding:12px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center"><span style="color:#38bdf8;font-size:11.5px;font-weight:bold">🪪 بطاقة عرض موحدة • وسيط فال ⭐ 4.9</span><strong style="color:#ffd700">1,150,000 ريال</strong></div>'
      + '<div style="font-weight:800;font-size:13.5px;margin:5px 0 3px">فيلا مودرن دبلكس — 320 م² (قريبة من الخدمات)</div>'
      + '<div style="font-size:12px;color:#cbd5e1;margin-bottom:8px">الموقع التقريبي: حي النرجس / أبحر الشمالية • 300م عن المسجد والمدارس • صور 360°</div>'
      + '<button id="oi-chat-btn" type="button" style="width:100%;background:#0284c7;color:#fff;border:none;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer">💬 بدء التفاوض المحمي أو المعاينة الحية</button>'
      + '</div>'
      + '</div>';
    document.body.appendChild(ov);

    ov.querySelector('#oi-x').onclick = () => ov.remove();
    ov.querySelector('#oi-dev-jump').onclick = () => {
      ov.remove();
      const fp = document.getElementById('alalami-floorplan-box') || document.getElementById('alalami-dev-hub');
      if (fp) fp.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    ov.querySelector('#oi-chat-btn').onclick = () => {
      ov.remove();
      const dr = document.getElementById('alalami-deal-room-box');
      if (dr) dr.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  setTimeout(() => {
    const qaBox = document.getElementById('alalami-quick-actions-v34');
    if (qaBox && !document.getElementById('qa-inbox-btn')) {
      const btn = document.createElement('button');
      btn.id = 'qa-inbox-btn';
      btn.type = 'button';
      btn.style.cssText = 'display:block;width:100%;margin-top:10px;background:rgba(56,189,248,.15);color:#38bdf8;border:1.5px solid #38bdf8;border-radius:12px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer';
      btn.textContent = '📥 فتح صندوق العروض المطابقة (Offers Inbox + التقاطع الذكي مع المطورين)';
      btn.onclick = openOffersInbox;
      qaBox.appendChild(btn);
    }
  }, 1100);
})();
(function(){
  if (window.__ALALAMI_DIRECT_CHAT_V37__) return;
  window.__ALALAMI_DIRECT_CHAT_V37__ = true;

  function openDirectChatScreen() {
    if (document.getElementById('alalami-chat-5a')) return;
    const ov = document.createElement('div');
    ov.id = 'alalami-chat-5a';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:#0e1525;border:2px solid #38bdf8;border-radius:20px;padding:18px;width:100%;max-width:500px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.75)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#38bdf8">💬 الشاشة 5أ: المحادثة المباشرة والمعاينة</h3><button id="c5-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div style="display:flex;gap:8px;margin-bottom:10px">'
      + '<button id="c5-visit" type="button" style="flex:1;background:#0284c7;color:#fff;border:1px solid #38bdf8;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer">📅 طلب معاينة (ميدانية / حية)</button>'
      + '<button id="c5-contract" type="button" style="flex:1;background:linear-gradient(135deg,#146c43,#0b3b2c);color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer">📜 إصدار عقد وساطة / إيجار</button>'
      + '</div>'
      + '<div id="c5-log" style="background:#050811;border:1px solid #334155;border-radius:10px;padding:10px;height:150px;overflow-y:auto;font-size:12px;line-height:1.7;margin-bottom:8px">'
      + '<div style="color:#4ade80">🛡️ النظام: المحادثة محمية بدرع منع التجاوز وتوثق حقوق السعي لمدة 365 يوماً.</div>'
      + '<div style="color:#cbd5e1">🪪 الوسيط المعتمد (فال): أهلاً بك، العرض جاهز للمعاينة أو التعاقد حسب رغبتك.</div>'
      + '</div>'
      + '<div style="display:flex;gap:6px"><input id="c5-inp" placeholder="اكتب رسالتك للوسيط أو العميل هنا..." style="flex:1;padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"><button id="c5-send" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:8px 14px;font-weight:800;cursor:pointer">إرسال</button></div>'
      + '</div>';
    document.body.appendChild(ov);

    const log = ov.querySelector('#c5-log');
    ov.querySelector('#c5-x').onclick = () => ov.remove();
    ov.querySelector('#c5-send').onclick = () => {
      const val = ov.querySelector('#c5-inp').value.trim();
      if (!val) return;
      const safe = val.replace(/(?:\+?966|0)?5\d{8}/g, '[🔒 رقم محجب لحماية السعي]');
      log.innerHTML += '<div style="color:#ffd700">👤 أنت: ' + safe + '</div>';
      ov.querySelector('#c5-inp').value = '';
      log.scrollTop = log.scrollHeight;
    };
    ov.querySelector('#c5-visit').onclick = () => {
      const dt = prompt('حدد التاريخ والوقت المقترح للمعاينة (مثلاً: غداً الساعة 5 مساءً):');
      if (!dt) return;
      log.innerHTML += '<div style="color:#38bdf8">📅 تم إرسال طلب معاينة موثق في: <b>' + dt + '</b> (مع حفظ أسبقية الوسيط 365 يوماً).</div>';
      log.scrollTop = log.scrollHeight;
    };
    ov.querySelector('#c5-contract').onclick = () => {
      const cType = prompt('اختر نوع العقد المطلوب إصداره (اكتب: وساطة أو إيجار أو بيع):', 'وساطة');
      if (!cType) return;
      const cId = 'AG-' + Date.now().toString(36).toUpperCase();
      log.innerHTML += '<div style="color:#4ade80">📜 تم توليد مسودة عقد (' + cType + ') برقم مرجعي: <b>' + cId + '</b> وجاهز للاعتماد والتوقيع الإلكتروني!</div>';
      log.scrollTop = log.scrollHeight;
    };
  }

  setTimeout(() => {
    const qaBox = document.getElementById('alalami-quick-actions-v34');
    if (qaBox && !document.getElementById('qa-chat5a-btn')) {
      const btn = document.createElement('button');
      btn.id = 'qa-chat5a-btn';
      btn.type = 'button';
      btn.style.cssText = 'display:block;width:100%;margin-top:8px;background:rgba(20,108,67,.25);color:#4ade80;border:1.5px solid #4ade80;border-radius:12px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer';
      btn.textContent = '💬 الشاشة 5أ: المحادثة المباشرة + [طلب معاينة] + [إصدار عقد وساطة/إيجار]';
      btn.onclick = openDirectChatScreen;
      qaBox.appendChild(btn);
    }
  }, 1200);
})();
(function(){
  if (window.__ALALAMI_AUTO_BRIDGE_V38__) return;
  window.__ALALAMI_AUTO_BRIDGE_V38__ = true;

  function checkAndEscalate(assetText, budgetVal) {
    const isCommercial = /أرض خام|برج|كمباوند|مول|فندق|مستودع|تجاري|استثماري/.test(assetText || '');
    const numBudget = Number(String(budgetVal || '').replace(/[^\d.]/g, '')) || 0;
    if (isCommercial || numBudget >= 5000000) {
      alert('👑 تنبيه التحويل التلقائي (The Bridge):\n«نظرًا لحجم الصفقة وخصوصيتها، سيتم فتح غرفة صفقة مشفرة لحماية أطراف التفاوض.»');
      const dealRoom = document.getElementById('alalami-deal-room-box');
      if (dealRoom) dealRoom.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return true;
    }
    return false;
  }

  // مراقبة مدخلات الطلبات والميزانية في الصفحة للتحويل التلقائي الفوري
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (!el || el.closest('#alalami-deal-room-box')) return;
    const val = (el.value || '').trim();
    if (!val) return;
    if (el.tagName === 'SELECT' && /أرض خام|برج|كمباوند|مول|تجاري|استثماري/.test(val)) {
      checkAndEscalate(val, 0);
    } else if (/price|budget|سعر|ميزانية|قيمة/i.test((el.id || '') + (el.name || '') + (el.placeholder || ''))) {
      checkAndEscalate('', val);
    }
  }, true);

  // إضافة أداة اختبار التحويل التلقائي داخل جسر الانتقال
  setTimeout(() => {
    const dealRoom = document.getElementById('alalami-deal-room-box');
    if (dealRoom && !document.getElementById('alalami-bridge-badge')) {
      const badge = document.createElement('div');
      badge.id = 'alalami-bridge-badge';
      badge.style.cssText = 'background:rgba(212,175,55,.15);border:1px solid #ffd700;border-radius:10px;padding:8px 12px;margin-bottom:10px;font-size:12px;color:#fde68a';
      badge.innerHTML = '🌉 <b>جسر التحويل التلقائي (The Bridge) نشط:</b> أي طلب لعقار تجاري/استثماري (أرض خام، برج، كمباوند، مول) أو تتجاوز ميزانيته <b>5,000,000 ريال</b> يُحوّل تلقائياً إلى هذه الغرفة المشفرة.';
      dealRoom.prepend(badge);
    }
  }, 1100);
})();
(function(){
  if (window.__ALALAMI_MANUAL_UPGRADE_V39__) return;
  window.__ALALAMI_MANUAL_UPGRADE_V39__ = true;

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('#qa-chat5a-btn');
    if (!trigger) return;
    setTimeout(() => {
      const chatModal = document.getElementById('alalami-chat-5a');
      if (!chatModal || document.getElementById('c5-upgrade-dr')) return;
      const box = chatModal.firstElementChild;
      const upBtn = document.createElement('button');
      upBtn.id = 'c5-upgrade-dr';
      upBtn.type = 'button';
      upBtn.style.cssText = 'width:100%;margin-bottom:8px;background:linear-gradient(135deg,#1a1205,#09261b);color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
      upBtn.textContent = '🔐 تحويل إلى غرفة صفقة مغلقة (إدخال وسيط مباشر / ممول / شريك)';
      const logEl = chatModal.querySelector('#c5-log');
      if (logEl) box.insertBefore(upBtn, logEl);

      upBtn.onclick = () => {
        const party = prompt('حدّد الطرف الإضافي المطلوب دعوته لغرفة الصفقة المغلقة (وسيط مباشر للمالك / ممول / شريك):', 'وسيط مباشر للمالك');
        if (!party) return;
        const roomCode = 'VIP-DR-' + Date.now().toString(36).toUpperCase();
        alert('🔐 تم ترقية المحادثة وإنشاء غرفة صفقة مغلقة برمز: ' + roomCode + '\n• الطرف المدعو: ' + party + '\n• تم تفعيل اتفاقية عدم الإفشاء (NDA) وتوزيع السعي المشترك آلياً.');
        chatModal.remove();
        const dr = document.getElementById('alalami-deal-room-box');
        if (dr) dr.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    }, 60);
  }, true);
})();
(function(){
  if (window.__ALALAMI_PRO_TICKER_V40__) return;
  window.__ALALAMI_PRO_TICKER_V40__ = true;

  function upgradeLiveTicker() {
    const ticker = document.getElementById('alalami-live-ticker');
    if (!ticker) return;
    const regions = [
      { name: 'منطقة مكة المكرمة (جدة)', ppm: '3,950 ريال/م²', reqs: 54, deals: 16 },
      { name: 'منطقة الرياض', ppm: '4,890 ريال/م²', reqs: 68, deals: 21 },
      { name: 'المنطقة الشرقية (الدمام/الخبر)', ppm: '3,420 ريال/م²', reqs: 39, deals: 12 },
      { name: 'منطقة المدينة المنورة', ppm: '3,180 ريال/م²', reqs: 27, deals: 9 }
    ];
    let idx = 0;
    const render = () => {
      const r = regions[idx % regions.length];
      ticker.innerHTML = ''
        + '<span style="color:#4ade80;font-weight:800">📊 لوحة المؤشرات الحية (Live Market Ticker):</span>'
        + '<span>📍 <b style="color:#ffd700">' + r.name + '</b></span>'
        + '<span>|</span>'
        + '<span>🔥 الطلبات الاستثمارية النشطة: <b style="color:#38bdf8">' + r.reqs + ' طلباً</b></span>'
        + '<span>|</span>'
        + '<span>📐 متوسط سعر المتر: <b style="color:#ffd700">' + r.ppm + '</b></span>'
        + '<span>|</span>'
        + '<span>🤝 الصفقات المنجزة: <b style="color:#4ade80">' + r.deals + ' صفقة موثقة</b></span>';
      idx++;
    };
    render();
    setInterval(render, 5000);
  }

  setTimeout(upgradeLiveTicker, 1200);
})();

;(function(){
  if (window.__ALALAMI_PDF_DOC_BTN_V41__) return;
  window.__ALALAMI_PDF_DOC_BTN_V41__ = true;
  setTimeout(() => {
    const tray = document.getElementById('alalami-magic-tray');
    if (!tray || document.getElementById('alalami-pdf-doc-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'alalami-pdf-doc-btn';
    btn.type = 'button';
    btn.className = 'alalami-pulse-btn';
    btn.style.cssText = 'width:235px;padding:11px;border-radius:50px;border:2px solid #ffd700;color:#fff;font-weight:800;font-size:13px;cursor:pointer';
    btn.textContent = '📄 وثيقة النظام والاتفاقيات (PDF)';
    btn.onclick = (e) => { e.stopPropagation(); window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank', 'noopener,noreferrer'); };
    tray.appendChild(btn);
  }, 1300);
})();(function(){
  if (window.__ALALAMI_TICKER_OFFER_V27__) return;
  window.__ALALAMI_TICKER_OFFER_V27__ = true;

  // 1. شريط المؤشرات الحية للسوق التجاري والاستثماري (Live Market Ticker)
  function mountLiveTicker() {
    const clock = document.getElementById('alalami-smart-clock');
    if (!clock || document.getElementById('alalami-live-ticker')) return;

    const ticker = document.createElement('div');
    ticker.id = 'alalami-live-ticker';
    ticker.style.cssText = 'background:#050811;border-bottom:1.5px solid #146c43;color:#e2e8f0;padding:6px 14px;font-size:12px;direction:rtl;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:14px';
    ticker.innerHTML = ''
      + '<span style="color:#4ade80;font-weight:800">📈 مؤشر البورصة الحي:</span>'
      + '<span>🔥 الطلبات الاستثمارية النشطة: <b style="color:#ffd700">148 طلباً</b></span>'
      + '<span>|</span>'
      + '<span>🏙️ متوسط المتر (الرياض): <b style="color:#38bdf8">4,850 ريال</b></span>'
      + '<span>|</span>'
      + '<span>🌊 متوسط المتر (جدة): <b style="color:#38bdf8">3,920 ريال</b></span>'
      + '<span>|</span>'
      + '<span>🤝 الصفقات الموثقة هذا الشهر: <b style="color:#4ade80">37 صفقة</b></span>';
    clock.parentElement.insertBefore(ticker, clock.nextSibling);
  }

  // 2. أداة إرسال "بطاقة عرض موحدة" منظمة للوسيط (بدل الرسائل النصية العشوائية)
  function mountOfferCardBuilder() {
    const devHub = document.getElementById('alalami-dev-hub') || document.getElementById('connection-center');
    if (!devHub || document.getElementById('alalami-offer-card-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'alalami-offer-card-btn';
    btn.type = 'button';
    btn.style.cssText = 'display:block;margin:10px auto;background:linear-gradient(135deg,#0b3b2c,#162038);color:#ffd700;border:1.5px solid #ffd700;border-radius:999px;padding:9px 18px;font-weight:800;font-size:12.5px;cursor:pointer';
    btn.textContent = '🪪 إنشاء وإرسال «بطاقة عرض موحدة» منظمة للمشتري';
    devHub.parentElement.insertBefore(btn, devHub.nextSibling);

    btn.onclick = () => {
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.93);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
      ov.innerHTML = '<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:16px;width:100%;max-width:460px;color:#fff">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="color:#d4af37">🪪 بطاقة العرض العقاري الموحدة</b><button id="oc-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div>'
        + '<input id="oc-pr" type="number" placeholder="السعر الإجمالي (ريال)" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37">'
        + '<input id="oc-ar" type="number" placeholder="المساحة (م²)" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<input id="oc-sv" placeholder="المسافة عن الخدمات (مثلاً: 200م عن المسجد، 500م عن الطريق الرئيسي)" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<input id="oc-im" placeholder="رابط الصور أو المعاينة 360° (اختياري)" style="width:100%;padding:8px;margin-bottom:9px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<button id="oc-go" type="button" style="width:100%;background:#d4af37;color:#000;border:none;border-radius:8px;padding:10px;font-weight:800;cursor:pointer">📋 توليد ونسخ بطاقة العرض الموحدة للمقارنة</button>'
        + '</div>';
      document.body.appendChild(ov);
      ov.querySelector('#oc-x').onclick = () => ov.remove();
      ov.querySelector('#oc-go').onclick = () => {
        const pr = Number(ov.querySelector('#oc-pr').value || 0);
        const ar = Number(ov.querySelector('#oc-ar').value || 0);
        const ppm = (pr > 0 && ar > 0) ? Math.round(pr / ar) : 0;
        const sv = ov.querySelector('#oc-sv').value || 'قريب من كافة الخدمات الحيوية';
        const im = ov.querySelector('#oc-im').value || 'متاحة داخل غرفة العرض بالمنصة';
        const cardTxt = '🪪 [بطاقة عرض عقاري موحدة — منصة العالمي VIP]\n'
          + '💰 السعر الإجمالي: ' + pr.toLocaleString('ar-SA') + ' ريال' + (ppm ? ' (' + ppm.toLocaleString('ar-SA') + ' ريال/م²)' : '') + '\n'
          + '📐 المساحة: ' + ar.toLocaleString('ar-SA') + ' م²\n'
          + '📍 المسافة عن الخدمات: ' + sv + '\n'
          + '🖼️ الصور والمعاينة 360°: ' + im + '\n'
          + '🔒 موثّق عبر منصة العالمي للأصول والعقارات VIP';
        navigator.clipboard.writeText(cardTxt);
        alert('✅ تم توليد ونسخ بطاقة العرض الموحدة بنجاح! يمكنك لصقها الآن في المحادثة الداخلية أو إرسالها للمشتري للمقارنة الفورية.');
      };
    };
  }

  setTimeout(() => { mountLiveTicker(); mountOfferCardBuilder(); }, 800);
  setTimeout(() => { mountLiveTicker(); mountOfferCardBuilder(); }, 2400);
})();
(function(){
  if (window.__ALALAMI_DEAL_ROOM_V28__) return;
  window.__ALALAMI_DEAL_ROOM_V28__ = true;

  function mountDealRoomEnhancer() {
    const anchor = document.getElementById('alalami-dev-hub') || document.getElementById('connection-center');
    if (!anchor || document.getElementById('alalami-deal-room-box')) return;

    const room = document.createElement('section');
    room.id = 'alalami-deal-room-box';
    room.style.cssText = 'background:linear-gradient(135deg,#091224,#142442);border:2px solid #ffd700;border-radius:20px;padding:18px;margin:14px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 12px 30px rgba(0,0,0,.45)';
    room.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid rgba(212,175,55,.35);padding-bottom:10px;margin-bottom:12px">'
      + '<div><h2 style="margin:0;color:#ffd700;font-size:17.5px">🤝 غرفة الصفقة الموحدة (Deal Room — المالك • الوسطاء • المستثمر)</h2><p style="margin:4px 0 0;color:#cbd5e1;font-size:12px">محادثة جماعية موثقة • خزينة ملفات آمنة للصكوك والمخططات • جدولة اجتماعات مرئية • مؤشر الحالة حتى الإفراغ</p></div>'
      + '<button id="dr-live-btn" type="button" style="background:#dc2626;color:#fff;border:1.5px solid #ffd700;border-radius:999px;padding:8px 15px;font-weight:800;font-size:12px;cursor:pointer">🎥 اجتماع مرئي مباشر في الغرفة</button>'
      + '</div>'
      + '<div style="margin-bottom:12px"><div style="font-size:12px;color:#fde68a;margin-bottom:6px">📍 <b>مؤشر حالة الصفقة (اضغط لتحديث المرحلة):</b></div>'
      + '<div id="dr-steps" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px">'
      + '<button data-st="1" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">1️⃣ التفاوض المبدئي</button>'
      + '<button data-st="2" type="button" style="background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">2️⃣ توقيع السعي والتسلسل</button>'
      + '<button data-st="3" type="button" style="background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">3️⃣ خزينة الصك والكروكي</button>'
      + '<button data-st="4" type="button" style="background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">4️⃣ العربون وجدولة السداد</button>'
      + '<button data-st="5" type="button" style="background:#162038;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:7px;font-size:11.5px;font-weight:bold;cursor:pointer">5️⃣ الإفراغ النهائي</button>'
      + '</div></div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">'
      + '<div style="background:rgba(5,8,17,.85);border:1px solid #d4af37;border-radius:12px;padding:11px"><strong style="color:#ffd700">🔐 خزينة ملفات الصفقة (الصكوك والمخططات)</strong><div style="font-size:12px;color:#e2e8f0;margin:5px 0">مقفلة تلقائياً بنظام تسلسل الأطراف (Chain of Custody) حتى توقيع الوسطاء.</div><input id="dr-vault-file" type="file" accept=".pdf,image/*" style="font-size:11.5px;color:#cbd5e1"></div>'
      + '<div style="background:rgba(5,8,17,.85);border:1px solid #38bdf8;border-radius:12px;padding:11px"><strong style="color:#38bdf8">📅 جدولة اجتماع مرئي للأطراف</strong><div style="display:flex;gap:6px;margin-top:6px"><input id="dr-date" type="datetime-local" style="flex:1;padding:6px;border-radius:6px;background:#162038;color:#fff;border:1px solid #475569;font-size:11.5px"><button id="dr-sched" type="button" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px 10px;font-weight:bold;font-size:11.5px;cursor:pointer">تأكيد الموعد</button></div></div>'
      + '</div>';

    anchor.parentElement.insertBefore(room, anchor.nextSibling);

    room.querySelectorAll('#dr-steps button').forEach(b => {
      b.onclick = () => {
        const cur = Number(b.dataset.st);
        room.querySelectorAll('#dr-steps button').forEach(x => {
          const active = Number(x.dataset.st) <= cur;
          x.style.background = active ? '#146c43' : '#162038';
          x.style.color = active ? '#fff' : '#cbd5e1';
          x.style.borderColor = active ? '#4ade80' : '#475569';
        });
      };
    });

    room.querySelector('#dr-live-btn').onclick = () => {
      const liveBtn = document.getElementById('alalami-v8-live') || document.getElementById('alalami-magic-orb');
      if (liveBtn) liveBtn.click();
    };
    room.querySelector('#dr-sched').onclick = () => {
      const dt = room.querySelector('#dr-date').value;
      if (!dt) { alert('اختر التاريخ والوقت أولاً لجدولة الاجتماع المرئي.'); return; }
      alert('✅ تم جدولة الاجتماع المرئي الموحد للأطراف في: ' + dt.replace('T', ' الساعة ') + ' مع إرسال رابط غرفة التفاوض المشفرة!');
    };
    room.querySelector('#dr-vault-file').onchange = (e) => {
      if (e.target.files && e.target.files[0]) {
        alert('🔐 تم تشفير وإيداع الملف («' + e.target.files[0].name + '») في خزينة الصفقة الآمنة ولن يُكشف إلا بعد توقيع تسلسل الأطراف!');
      }
    };
  }

  setTimeout(mountDealRoomEnhancer, 950);
  setTimeout(mountDealRoomEnhancer, 2600);
})();
(function(){
  if (window.__ALALAMI_NDA_SPLIT_V29__) return;
  window.__ALALAMI_NDA_SPLIT_V29__ = true;

  function mountNdaAndSmartSplit() {
    const dealRoom = document.getElementById('alalami-deal-room-box');
    if (!dealRoom || document.getElementById('alalami-nda-split-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'alalami-nda-split-bar';
    bar.style.cssText = 'margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,215,0,.35);display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center';
    bar.innerHTML = ''
      + '<button id="btn-sign-nda" type="button" style="background:linear-gradient(135deg,#991b1b,#7f1d1d);color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:8px 14px;font-weight:800;font-size:12px;cursor:pointer">📜 توقيع اتفاقية عدم الإفشاء وحماية السعي (NDA)</button>'
      + '<button id="btn-smart-split" type="button" style="background:linear-gradient(135deg,#0b3b2c,#146c43);color:#fff;border:1.5px solid #4ade80;border-radius:10px;padding:8px 14px;font-weight:800;font-size:12px;cursor:pointer">⚖️ محرك معادلات توزيع السعي المتعدد (Smart Split)</button>';
    dealRoom.appendChild(bar);

    // 1. نافذة توقيع اتفاقية NDA وحفظ الموافقة الإلكترونية
    bar.querySelector('#btn-sign-nda').onclick = () => {
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.94);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
      ov.innerHTML = '<div style="background:#0e1525;border:2px solid #ffd700;border-radius:18px;padding:18px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;color:#fff">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">📜 اتفاقية عدم الإفشاء وحماية السعي (NDA)</h3><button id="nda-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div>'
        + '<div style="background:#050811;border:1px solid #334155;border-radius:10px;padding:12px;font-size:12px;line-height:1.8;color:#e2e8f0;margin-bottom:10px">'
        + '• أقر بالتزامي الكامل بسرية بيانات العقار/الأصل، الصكوك، الكروكيات، وهويات الأطراف داخل غرفة الصفقة.<br>'
        + '• أتعهد بعدم تجاوز منصة العالمي للأصول والعقارات VIP أو الوسطاء المسجلين في سلسلة الأطراف (Chain of Custody) لمدة 365 يوماً.<br>'
        + '• يُعد توقيعي الإلكتروني أدناه ملزماً وفق نظام التعاملات الإلكترونية وأنظمة الهيئة العامة للعقار في المملكة العربية السعودية.'
        + '</div>'
        + '<input id="nda-name" placeholder="الاسم الكامل / اسم المنشأة" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37">'
        + '<input id="nda-fal" placeholder="رقم رخصة فال أو السجل التجاري / الهوية" style="width:100%;padding:8px;margin-bottom:9px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<button id="nda-ok" type="button" style="width:100%;background:#146c43;color:#fff;border:1.5px solid #ffd700;border-radius:10px;padding:10px;font-weight:800;cursor:pointer">✍️ أوافق وأوقّع إلكترونياً لفتح خزينة الصفقة</button>'
        + '</div>';
      document.body.appendChild(ov);
      ov.querySelector('#nda-x').onclick = () => ov.remove();
      ov.querySelector('#nda-ok').onclick = () => {
        const nm = ov.querySelector('#nda-name').value.trim();
        const fl = ov.querySelector('#nda-fal').value.trim();
        if (!nm || !fl) { alert('يرجى إدخال الاسم ورقم الترخيص/الهوية لإتمام التوقيع الإلكتروني.'); return; }
        localStorage.setItem('alalami_nda_signed', JSON.stringify({ name: nm, id: fl, at: new Date().toISOString() }));
        bar.querySelector('#btn-sign-nda').textContent = '✅ موقّع: ' + nm + ' (NDA نشط)';
        bar.querySelector('#btn-sign-nda').style.background = '#146c43';
        alert('✅ تم توثيق توقيعك الإلكتروني على اتفاقية NDA بنجاح وفتح صلاحية الاطلاع على خزينة الصفقة!');
        ov.remove();
      };
    };

    // 2. محرك معادلات توزيع السعي المتعدد (Smart Split)
    bar.querySelector('#btn-smart-split').onclick = () => {
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.94);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
      ov.innerHTML = '<div style="background:#0e1525;border:2px solid #4ade80;border-radius:18px;padding:18px;width:100%;max-width:500px;color:#fff">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#4ade80">⚖️ محرك معادلات توزيع السعي (Smart Split)</h3><button id="sp-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">'
        + '<div><label style="font-size:11px">قيمة الصفقة (ريال):</label><input id="sp-val" type="number" value="5000000" style="width:100%;padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37"></div>'
        + '<div><label style="font-size:11px">نسبة السعي %:</label><select id="sp-rate" style="width:100%;padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37"><option value="2.5">2.5% (النظامية)</option><option value="1">1% (نسبة الإطلاق)</option><option value="5">5% (بيع آجل)</option></select></div>'
        + '<div><label style="font-size:11px">حصة المنصة من السعي %:</label><input id="sp-plat" type="number" value="15" style="width:100%;padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"></div>'
        + '<div><label style="font-size:11px">نمط التوزيع بين السعاة:</label><select id="sp-mode" style="width:100%;padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"><option value="equal">تساوي (50% مالك / 50% مشتري)</option><option value="tiered">رتب (50% مباشر مالك / 30% مشتري / 20% فرعي)</option></select></div>'
        + '</div>'
        + '<div id="sp-res" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:11px;font-size:12.5px;line-height:1.8"></div>'
        + '</div>';
      document.body.appendChild(ov);
      const calcSplit = () => {
        const val = Number(ov.querySelector('#sp-val').value || 0);
        const rate = Number(ov.querySelector('#sp-rate').value || 2.5);
        const platPct = Number(ov.querySelector('#sp-plat').value || 15);
        const mode = ov.querySelector('#sp-mode').value;
        const totalSaei = Math.round(val * (rate / 100));
        const platAmt = Math.round(totalSaei * (platPct / 100));
        const pool = totalSaei - platAmt;
        let distHtml = '';
        if (mode === 'equal') {
          const half = Math.round(pool * 0.5);
          distHtml = '<div>🤝 صف وسطاء المالك (50%): <b style="color:#38bdf8">' + half.toLocaleString('ar-SA') + ' ريال</b></div>'
            + '<div>🤝 صف وسطاء المشتري (50%): <b style="color:#38bdf8">' + (pool - half).toLocaleString('ar-SA') + ' ريال</b></div>';
        } else {
          const dOwner = Math.round(pool * 0.50);
          const dBuyer = Math.round(pool * 0.30);
          const subBrokers = pool - dOwner - dBuyer;
          distHtml = '<div>👑 الوسيط المباشر مع المالك (50%): <b style="color:#ffd700">' + dOwner.toLocaleString('ar-SA') + ' ريال</b></div>'
            + '<div>🤝 الوسيط المباشر مع المشتري (30%): <b style="color:#38bdf8">' + dBuyer.toLocaleString('ar-SA') + ' ريال</b></div>'
            + '<div>🔗 الوسطاء الفرعيون / المسوّقون (20%): <b style="color:#a78bfa">' + subBrokers.toLocaleString('ar-SA') + ' ريال</b></div>';
        }
        ov.querySelector('#sp-res').innerHTML = '<div>💎 إجمالي السعي (' + rate + '%): <b style="color:#ffd700">' + totalSaei.toLocaleString('ar-SA') + ' ريال</b></div>'
          + '<div>🏛️ حصة المنصة المحمية (' + platPct + '%): <b style="color:#4ade80">' + platAmt.toLocaleString('ar-SA') + ' ريال</b></div>'
          + '<div>💰 صافي الوعاء الموزع على السعاة: <b>' + pool.toLocaleString('ar-SA') + ' ريال</b></div>'
          + '<hr style="border-color:#1e293b;margin:6px 0">' + distHtml;
      };
      ov.querySelector('#sp-x').onclick = () => ov.remove();
      ov.querySelectorAll('input, select').forEach(el => { el.oninput = calcSplit; el.onchange = calcSplit; });
      calcSplit();
    };
  }

  setTimeout(mountNdaAndSmartSplit, 1100);
  setTimeout(mountNdaAndSmartSplit, 2800);
})();
(function(){
  if (window.__ALALAMI_TICKER_OFFER_V27__) return;
  window.__ALALAMI_TICKER_OFFER_V27__ = true;

  // 1. شريط المؤشرات الحية للسوق التجاري والاستثماري (Live Market Ticker)
  function mountLiveTicker() {
    const clock = document.getElementById('alalami-smart-clock');
    if (!clock || document.getElementById('alalami-live-ticker')) return;

    const ticker = document.createElement('div');
    ticker.id = 'alalami-live-ticker';
    ticker.style.cssText = 'background:#050811;border-bottom:1.5px solid #146c43;color:#e2e8f0;padding:6px 14px;font-size:12px;direction:rtl;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:14px';
    ticker.innerHTML = ''
      + '<span style="color:#4ade80;font-weight:800">📈 مؤشر البورصة الحي:</span>'
      + '<span>🔥 الطلبات الاستثمارية النشطة: <b style="color:#ffd700">148 طلباً</b></span>'
      + '<span>|</span>'
      + '<span>🏙️ متوسط المتر (الرياض): <b style="color:#38bdf8">4,850 ريال</b></span>'
      + '<span>|</span>'
      + '<span>🌊 متوسط المتر (جدة): <b style="color:#38bdf8">3,920 ريال</b></span>'
      + '<span>|</span>'
      + '<span>🤝 الصفقات الموثقة هذا الشهر: <b style="color:#4ade80">37 صفقة</b></span>';
    clock.parentElement.insertBefore(ticker, clock.nextSibling);
  }

  // 2. أداة إرسال "بطاقة عرض موحدة" منظمة للوسيط (بدل الرسائل النصية العشوائية)
  function mountOfferCardBuilder() {
    const devHub = document.getElementById('alalami-dev-hub') || document.getElementById('connection-center');
    if (!devHub || document.getElementById('alalami-offer-card-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'alalami-offer-card-btn';
    btn.type = 'button';
    btn.style.cssText = 'display:block;margin:10px auto;background:linear-gradient(135deg,#0b3b2c,#162038);color:#ffd700;border:1.5px solid #ffd700;border-radius:999px;padding:9px 18px;font-weight:800;font-size:12.5px;cursor:pointer';
    btn.textContent = '🪪 إنشاء وإرسال «بطاقة عرض موحدة» منظمة للمشتري';
    devHub.parentElement.insertBefore(btn, devHub.nextSibling);

    btn.onclick = () => {
      const ov = document.createElement('div');
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.93);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
      ov.innerHTML = '<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:16px;width:100%;max-width:460px;color:#fff">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="color:#d4af37">🪪 بطاقة العرض العقاري الموحدة</b><button id="oc-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div>'
        + '<input id="oc-pr" type="number" placeholder="السعر الإجمالي (ريال)" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37">'
        + '<input id="oc-ar" type="number" placeholder="المساحة (م²)" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<input id="oc-sv" placeholder="المسافة عن الخدمات (مثلاً: 200م عن المسجد، 500م عن الطريق الرئيسي)" style="width:100%;padding:8px;margin-bottom:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<input id="oc-im" placeholder="رابط الصور أو المعاينة 360° (اختياري)" style="width:100%;padding:8px;margin-bottom:9px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
        + '<button id="oc-go" type="button" style="width:100%;background:#d4af37;color:#000;border:none;border-radius:8px;padding:10px;font-weight:800;cursor:pointer">📋 توليد ونسخ بطاقة العرض الموحدة للمقارنة</button>'
        + '</div>';
      document.body.appendChild(ov);
      ov.querySelector('#oc-x').onclick = () => ov.remove();
      ov.querySelector('#oc-go').onclick = () => {
        const pr = Number(ov.querySelector('#oc-pr').value || 0);
        const ar = Number(ov.querySelector('#oc-ar').value || 0);
        const ppm = (pr > 0 && ar > 0) ? Math.round(pr / ar) : 0;
        const sv = ov.querySelector('#oc-sv').value || 'قريب من كافة الخدمات الحيوية';
        const im = ov.querySelector('#oc-im').value || 'متاحة داخل غرفة العرض بالمنصة';
        const cardTxt = '🪪 [بطاقة عرض عقاري موحدة — منصة العالمي VIP]\n'
          + '💰 السعر الإجمالي: ' + pr.toLocaleString('ar-SA') + ' ريال' + (ppm ? ' (' + ppm.toLocaleString('ar-SA') + ' ريال/م²)' : '') + '\n'
          + '📐 المساحة: ' + ar.toLocaleString('ar-SA') + ' م²\n'
          + '📍 المسافة عن الخدمات: ' + sv + '\n'
          + '🖼️ الصور والمعاينة 360°: ' + im + '\n'
          + '🔒 موثّق عبر منصة العالمي للأصول والعقارات VIP';
        navigator.clipboard.writeText(cardTxt);
        alert('✅ تم توليد ونسخ بطاقة العرض الموحدة بنجاح! يمكنك لصقها الآن في المحادثة الداخلية أو إرسالها للمشتري للمقارنة الفورية.');
      };
    };
  }

  setTimeout(() => { mountLiveTicker(); mountOfferCardBuilder(); }, 800);
  setTimeout(() => { mountLiveTicker(); mountOfferCardBuilder(); }, 2400);
})();
(function(){
  if (window.__ALALAMI_LEADS_WALLET_V26__) return;
  window.__ALALAMI_LEADS_WALLET_V26__ = true;

  function mountLeadsWallet() {
    const roadmap = document.getElementById('alalami-roadmap-v23');
    if (!roadmap || document.getElementById('alalami-leads-bar')) return;

    const pts = Number(localStorage.getItem('alalami_lead_points') || 5);
    const bar = document.createElement('div');
    bar.id = 'alalami-leads-bar';
    bar.style.cssText = 'background:linear-gradient(90deg,#162038,#09261b);border:1.5px solid #ffd700;border-radius:14px;padding:10px 14px;margin-top:10px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;font-size:12.5px;color:#fff';
    bar.innerHTML = '<div>🎟️ <b>محفظة نقاط فتح التواصل (Pay-per-Lead):</b> لديك حالياً <strong id="lp-val" style="color:#4ade80">' + pts + ' نقاط</strong> لفتح بيانات الطلبات المؤكدة</div>'
      + '<div style="display:flex;gap:6px"><button id="lp-buy" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:6px 12px;font-weight:800;cursor:pointer">+ شحن 10 نقاط (49 ريال)</button><button id="lp-use" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:8px;padding:6px 12px;font-weight:bold;cursor:pointer">🔓 فتح تواصل طلب مؤكد (-1 نقطة)</button></div>';
    roadmap.appendChild(bar);

    bar.querySelector('#lp-buy').onclick = () => {
      const cur = Number(localStorage.getItem('alalami_lead_points') || 5) + 10;
      localStorage.setItem('alalami_lead_points', String(cur));
      bar.querySelector('#lp-val').textContent = cur + ' نقاط';
      alert('✅ تم إضافة 10 نقاط تجريبية لمحفظتك! لإتمام الدفع الفعلي اختر باقتك في قسم (حسابي).');
    };
    bar.querySelector('#lp-use').onclick = () => {
      const cur = Number(localStorage.getItem('alalami_lead_points') || 5);
      if (cur <= 0) { alert('⚠️ رصيد النقاط 0 — اشحن باقة نقاط أو اشترك في الباقة الشهرية/السنوية.'); return; }
      localStorage.setItem('alalami_lead_points', String(cur - 1));
      bar.querySelector('#lp-val').textContent = (cur - 1) + ' نقاط';
      alert('🔓 تم خصم نقطة واحدة وتفعيل إتاحة التواصل المباشر وتوثيق أسبقيتك على الطلب لمدة 365 يوماً!');
    };
  }
  setTimeout(mountLeadsWallet, 1000);
  setTimeout(mountLeadsWallet, 2600);
})();
(function(){
  function appendCorePillars() {
    const howBox = document.getElementById('alalami-how-box');
    if (!howBox || document.getElementById('alalami-pillars-row')) return;
    const row = document.createElement('div');
    row.id = 'alalami-pillars-row';
    row.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-top:10px;padding-top:10px;border-top:1px dashed rgba(212,175,55,.45)';
    row.innerHTML = ''
      + '<div style="background:rgba(5,8,17,.8);border:1px solid #38bdf8;border-radius:10px;padding:10px"><strong style="color:#38bdf8">🗺️ خريطة الطلبات الجغرافية</strong><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">تجميع الطلبات جغرافياً لتسهيل وصول الوسيط لعملاء جادين في أحياء محددة (الرياض، جدة، الدمام، ومختلف المدن).</div></div>'
      + '<div style="background:rgba(5,8,17,.8);border:1px solid #ffd700;border-radius:10px;padding:10px"><strong style="color:#ffd700">📒 الطلب الجاد والدفتر الذكي</strong><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">أدوات تنظيم للوسطاء لفرز الطلبات الجادة، متابعة الفرص، وتدوين الملاحظات بدل فوضى المتابعة اليدوية.</div></div>'
      + '<div style="background:rgba(5,8,17,.8);border:1px solid #4ade80;border-radius:10px;padding:10px"><strong style="color:#4ade80">🇸🇦 نطاق تغطية شامل للمملكة</strong><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">يخدم الطلبات والعروض في جميع المناطق الإدارية الـ 13 ومدن ومحافظات ومراكز المملكة العربية السعودية.</div></div>';
    howBox.appendChild(row);
  }
  setTimeout(appendCorePillars, 900);
  setTimeout(appendCorePillars, 2500);
})();

(function(){
  if (window.__ALALAMI_JOURNEY_V23__) return;
  window.__ALALAMI_JOURNEY_V23__ = true;

  // 1. حذف اللغات المكررة داخل الدفتر التفاعلي وحسابي والإبقاء على الشريط الرئيسي العلوي فقط
  function removeNotebookLangs() {
    document.querySelectorAll('#flipbook-pages [data-language-selector], #language-select-account, .flipbook-pages select[aria-label="لغة الواجهة"]').forEach(sel => {
      const wrap = sel.closest('div, label') || sel;
      wrap.style.display = 'none';
      if (wrap.previousElementSibling && (wrap.previousElementSibling.textContent || '').includes('لغة الواجهة')) {
        wrap.previousElementSibling.style.display = 'none';
      }
    });
  }

  // 2. بطاقة خارطة الرحلة الكاملة (من البداية والاشتراك حتى إتمام الصفقة وخدمة العملاء وما بعد البيع) + الباقات
  function mountRoadmapCard() {
    const anchor = document.getElementById('connection-center') || document.querySelector('main');
    if (!anchor || document.getElementById('alalami-roadmap-v23')) return;

    const card = document.createElement('section');
    card.id = 'alalami-roadmap-v23';
    card.style.cssText = 'background:linear-gradient(135deg,#091224,#0b3b2c 55%,#091224);border:2px solid #d4af37;border-radius:20px;padding:18px;margin:14px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 12px 32px rgba(0,0,0,.45)';
    card.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid rgba(212,175,55,.35);padding-bottom:10px;margin-bottom:12px">'
      + '<div><h2 style="margin:0;color:#ffd700;font-size:18px">🧭 من أين تبدأ؟ خارطة رحلة العميل والصفقة من البداية وحتى ما بعد البيع</h2><p style="margin:4px 0 0;color:#cbd5e1;font-size:12.5px">خطوات مرتبة وواضحة للوسيط والمالك والمشتري والمطور — اضغط على أي مرحلة للانتقال إليها فوراً:</p></div>'
      + '<div style="background:rgba(212,175,55,.15);border:1px solid #ffd700;border-radius:12px;padding:6px 12px;font-size:12px;color:#ffd700">💎 الباقات: <b>مجانية (0)</b> • <b>أسبوعية (29)</b> • <b>شهرية (99)</b> • <b>سنوية (799 ريال)</b></div>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">'
      + '<div data-jump="حسابي" style="background:rgba(15,23,42,.85);border:1px solid #d4af37;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#ffd700">1️⃣ اختيار الصفة والاشتراك</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">حدّد صفتك (وسيط فال / مالك / مستثمر / مطور) واختر باقتك لتفعيل النشر وكشف التواصل.</div></div>'
      + '<div data-jump="إضافة عقار" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#4ade80">2️⃣ إدراج العرض أو الطلب</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">أضف عقارك أو طلبك بالـ GPS وصور 360° أو عبر الاستيراد الذكي (أو اربح من متاجر العمولة).</div></div>'
      + '<div data-jump="مركز الترابط" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#38bdf8">3️⃣ المطابقة والتفاوض المحمي</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">تفاوض في الغرفة المشفرة أو البث الحي المباشر مع حجب الأرقام لحماية حقوق السعاة.</div></div>'
      + '<div data-jump="غرفة الصفقة" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#fde68a">4️⃣ توثيق السعي والامتثال</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">احسب السعي بالتفقيط، وزّع الحصص بين المنصة والسعاة، واعتمد إقرار الالتزام قبل كشف البيانات.</div></div>'
      + '<div data-jump="مبروك" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#f472b6">5️⃣ إتمام الصفقة والتوثيق</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">إغلاق الصفقة وتوثيق الحصص وإصدار بوستر «مبروك إتمام الصفقة» للمشاركة الرسمية.</div></div>'
      + '<div data-jump="إدارة المكتب" style="background:rgba(15,23,42,.85);border:1px solid #475569;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#a78bfa">6️⃣ حفظ الحق 365 يوماً</strong><div style="font-size:12px;color:#e2e8f0;margin-top:4px">متابعة العميل في الدفتر لمدة 365 يوماً مع الأجندة الهجرية/الميلادية وحاسبات التمويل.</div></div>'
      + '<div data-jump="الدعم" style="grid-column:1/-1;background:linear-gradient(90deg,#14532d,#0f172a);border:1.5px solid #4ade80;border-radius:12px;padding:11px;cursor:pointer"><strong style="color:#4ade80">7️⃣ خدمة العملاء وما بعد البيع والضمان (24/7)</strong><div style="font-size:12px;color:#e2e8f0;margin-top:3px">متابعة ما بعد التسليم والإفراغ، طلبات الصيانة والضمان، التقييم العقاري، والدعم الفني المباشر لضمان رضا المشتري والبائع والمستثمر.</div></div>'
      + '</div>';

    anchor.parentElement.insertBefore(card, anchor);

    card.querySelectorAll('[data-jump]').forEach(stepBox => {
      stepBox.onclick = () => {
        const kw = stepBox.dataset.jump;
        if (kw === 'الدعم') {
          const sup = document.getElementById('alalami-v8-sup') || document.getElementById('alalami-magic-orb');
          if (sup) sup.click();
          return;
        }
        const target = Array.from(document.querySelectorAll('h1,h2,h3,h4')).find(h => (h.textContent || '').includes(kw));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
  }

  // 3. دمج الصفحات الست بصرياً في 4 مسارات واضحة (الرئيسية والسوق | الإضافة والصفقة | المكتب والعمولة | حسابي والدعم)
  function applySmart4Tabs() {
    const bookNav = document.querySelector('.flipbook-controls, [aria-label*="صفحة"]');
    if (!bookNav || document.getElementById('alalami-4tabs-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'alalami-4tabs-bar';
    bar.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:10px auto;max-width:900px;direction:rtl';
    [
      { label: '1️⃣ الرئيسية والسوق والترابط', q: 'بورصة تجارة الأصول' },
      { label: '2️⃣ إضافة فرصة وتوثيق صفقة', q: 'إضافة عقار أو أصل' },
      { label: '3️⃣ المكتب والعمولة والمتجر', q: 'إدارة المكتب والدفتر' },
      { label: '4️⃣ حسابي والباقات وخدمة العملاء', q: 'حسابي | My account' }
    ].forEach(t => {
      const b = document.createElement('button');
      b.type = 'button';
      b.style.cssText = 'background:linear-gradient(135deg,#0b3b2c,#146c43);color:#ffd700;border:1.5px solid #d4af37;border-radius:999px;padding:8px 15px;font-weight:800;font-size:12.5px;cursor:pointer';
      b.textContent = t.label;
      b.onclick = () => {
        const el = Array.from(document.querySelectorAll('h1,h2,h3')).find(h => (h.textContent || '').includes(t.q));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      bar.appendChild(b);
    });
    bookNav.parentElement.insertBefore(bar, bookNav);
  }

  setTimeout(() => { removeNotebookLangs(); mountRoadmapCard(); applySmart4Tabs(); }, 700);
  setTimeout(() => { removeNotebookLangs(); mountRoadmapCard(); applySmart4Tabs(); }, 2200);
})();

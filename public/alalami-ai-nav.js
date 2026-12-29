(function(){
  if (window.__ALALAMI_AI_NAV_V50__) return; window.__ALALAMI_AI_NAV_V50__ = true;

  const st = document.createElement('style');
  st.textContent = '@keyframes aiGlow{0%,100%{box-shadow:0 0 12px rgba(255,215,0,.45),0 8px 24px rgba(0,0,0,.6)}50%{box-shadow:0 0 26px rgba(74,222,128,.8),0 10px 28px rgba(0,0,0,.75)}}'
    + '#ai-magic-trigger{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:2147483645;background:linear-gradient(135deg,#09261b,#0f172a,#0b3b2c);color:#ffd700;border:2px solid #ffd700;border-radius:999px;padding:11px 22px;font-weight:800;font-size:13.5px;cursor:pointer;display:flex;align-items:center;gap:9px;animation:aiGlow 2.4s infinite;white-space:nowrap}'
    + '#ai-magic-dock{position:fixed;inset:0;z-index:2147483646;background:rgba(5,10,20,.92);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:14px;direction:rtl}';
  document.head.appendChild(st);

  // زر سحري واضح وجذاب يجذب الزائر للتصفح والانتقال الذكي
  const trig = document.createElement('button');
  trig.id = 'ai-magic-trigger'; trig.type = 'button';
  trig.innerHTML = '<span style="font-size:18px">🧭</span><span>✨ استكشف المنصة وتنقل بذكاء (4 مسارات موحدة)</span><span style="background:#ffd700;color:#000;border-radius:999px;padding:2px 8px;font-size:11px">اضغط هنا</span>';
  document.body.appendChild(trig);

  // لوحة التنقل الذكية الموحدة بالذكاء الاصطناعي
  const dock = document.createElement('div');
  dock.id = 'ai-magic-dock';
  dock.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c 65%,#08101e);border:2px solid #ffd700;border-radius:22px;padding:18px;width:100%;max-width:640px;max-height:90vh;overflow-y:auto;color:#fff">'
    + '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,215,0,.3);padding-bottom:10px;margin-bottom:12px">'
    + '<div><h3 style="margin:0;color:#ffd700;font-size:17px">🤖 المساعد الذكي وبوابة التنقل الموحدة VIP</h3><div style="font-size:12px;color:#cbd5e1">تم دمج الصفحات الـ 6 في 4 مسارات ذكية — اختر وجهتك بلمسة واحدة:</div></div>'
    + '<button id="ai-dock-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:5px 11px;font-weight:bold;cursor:pointer">✕</button>'
    + '</div>'
    + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;margin-bottom:12px">'
    + '<button data-go="1" type="button" style="background:#162038;color:#fff;border:1.5px solid #38bdf8;border-radius:14px;padding:12px;text-align:right;cursor:pointer"><b style="color:#38bdf8;font-size:14px">1️⃣ 🏛️ البورصة والسوق الفوري</b><div style="font-size:11.5px;color:#cbd5e1;margin-top:4px">اطلب عقارك في 3 خطوات • خريطة الطلبات (13 منطقة) • المؤشرات الحية</div></button>'
    + '<button data-go="2" type="button" style="background:#162038;color:#fff;border:1.5px solid #4ade80;border-radius:14px;padding:12px;text-align:right;cursor:pointer"><b style="color:#4ade80;font-size:14px">2️⃣ 🏗️ مشاريع المطورين (وافي)</b><div style="font-size:11.5px;color:#cbd5e1;margin-top:4px">المخطط التفاعلي الحي • رخصة وافي • تجميد الوحدة ومتابعة البناء والضمانات</div></button>'
    + '<button data-go="3" type="button" style="background:#1a1205;color:#ffd700;border:2px solid #ffd700;border-radius:14px;padding:12px;text-align:right;cursor:pointer"><b style="color:#ffd700;font-size:14px">3️⃣ 👑 غرف الصفقات والمزادات VIP</b><div style="font-size:11.5px;color:#fde68a;margin-top:4px">اتفاقية NDA • تسلسل الأطراف • خزينة الصكوك • المزاد الحي وتوزيع السعي</div></button>'
    + '<button data-go="4" type="button" style="background:#162038;color:#fff;border:1.5px solid #a78bfa;border-radius:14px;padding:12px;text-align:right;cursor:pointer"><b style="color:#a78bfa;font-size:14px">4️⃣ 💼 المكتب، العمولة، والاشتراكات</b><div style="font-size:11.5px;color:#cbd5e1;margin-top:4px">حفظ الحق 365 يوماً • متاجر العمولة الـ 12 • الدفع والآيبان • صيانة العالمية VIP</div></button>'
    + '</div>'
    + '<div style="display:flex;flex-wrap:wrap;gap:8px">'
    + '<button id="ai-role-btn" type="button" style="flex:1;background:#d4af37;color:#000;border:none;border-radius:10px;padding:9px;font-weight:800;font-size:12px;cursor:pointer">🧭 تحديد الصفة (نفاذ / فال / وافي)</button>'
    + '<button id="ai-pdf-btn" type="button" style="flex:1;background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:10px;padding:9px;font-weight:800;font-size:12px;cursor:pointer">📄 وثيقة النظام والاتفاقيات (PDF)</button>'
    + '</div></div>';
  document.body.appendChild(dock);

  trig.onclick = () => { dock.style.display = 'flex'; };
  dock.querySelector('#ai-dock-x').onclick = () => { dock.style.display = 'none'; };
  dock.querySelector('#ai-pdf-btn').onclick = () => { window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank'); };
  dock.querySelector('#ai-role-btn').onclick = () => {
    const r = prompt('اختر صفتك (1: باحث/مستثمر | 2: وسيط فال | 3: مطور عقاري):', '3'); if (!r) return;
    const f = (r === '2' || r === '3') ? prompt('أدخل رقم رخصة فال العقارية الإلزامي:') : '';
    const w = (r === '3') ? prompt('أدخل رقم ترخيص وافي الخاص بمشروع المطور:', 'WAFI-2026-8841') : '';
    alert('✅ تم التوثيق عبر النفاذ الوطني!' + (f ? '\n• رخصة فال: ' + f : '') + (w ? '\n• ترخيص وافي: ' + w : ''));
  };

  function jumpToPath(num) {
    dock.style.display = 'none';
    const kwMap = { '1': 'بورصة تجارة الأصول', '2': 'إضافة عقار أو أصل', '3': 'مركز الترابط', '4': 'التسويق بالعمولة' };
    const pageMap = { '1': 2, '2': 3, '3': 1, '4': 5 };
    const pInp = Array.from(document.querySelectorAll('input')).find(i => i.value && /^[1-6]$/.test(i.value.trim()));
    if (pInp) { pInp.value = String(pageMap[num]); pInp.dispatchEvent(new Event('change', { bubbles: true })); }
    const target = Array.from(document.querySelectorAll('h1,h2,h3')).find(el => (el.textContent || '').includes(kwMap[num]));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  dock.querySelectorAll('button[data-go]').forEach(b => { b.onclick = () => jumpToPath(b.dataset.go); });
})();
(function(){
  if (window.__ALALAMI_CLEAN_HIDE_V51__) return; window.__ALALAMI_CLEAN_HIDE_V51__ = true;
  function hideLegacyControls() {
    document.querySelectorAll('div, nav, span, button').forEach(el => {
      if (el.closest('#ai-magic-dock, #ai-magic-trigger, #alalami-magic-tray, #alalami-magic-orb')) return;
      const t = (el.textContent || '').trim();
      if (t === '⚙ خيارات وأدوات متقدمة' || (t.includes('صفحة 1 من 6') && t.length < 90)) {
        el.style.display = 'none';
      }
    });
  }
  hideLegacyControls();
  new MutationObserver(hideLegacyControls).observe(document.body, { childList: true, subtree: true });
})();
(function(){
  const css = document.createElement('style');
  css.textContent = '.flipbook-controls, .flipbook-nav, details > summary { display: none !important; }';
  document.head.appendChild(css);
  setInterval(() => {
    document.querySelectorAll('summary, button, div, nav').forEach(el => {
      if (el.closest('#ai-magic-dock, #ai-magic-trigger, #alalami-magic-tray, #alalami-magic-orb')) return;
      const t = (el.textContent || '').trim();
      if (t.includes('خيارات وأدوات متقدمة') || (/صفحة\s*\d+\s*من\s*6/.test(t) && t.length < 120)) {
        el.style.setProperty('display', 'none', 'important');
      }
    });
  }, 500);
})();
(function(){
  if (window.__ALALAMI_SMART_JUMP_V52__) return; window.__ALALAMI_SMART_JUMP_V52__ = true;

  // إخفاء شريط صفحات الدفتر القديم بصرياً مع إبقائه قابلاً للنقر البرمجي في الخلفية
  setTimeout(() => {
    const nextBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'التالي');
    if (nextBtn && nextBtn.parentElement) {
      const bar = nextBtn.closest('div');
      if (bar) { bar.style.height = '0'; bar.style.overflow = 'hidden'; bar.style.opacity = '0'; bar.style.pointerEvents = 'none'; }
    }
  }, 800);

  // ربط أزرار المسارات الأربعة في لوحة الذكاء الاصطناعي بالنقر الفعلي على أزرار صفحات الدفتر
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#ai-magic-dock button[data-go]');
    if (!btn) return;
    const go = btn.dataset.go;
    const targetPage = go === '1' ? '2' : go === '2' ? '3' : go === '3' ? '1' : '5';
    const kw = go === '1' ? 'بورصة تجارة الأصول' : go === '2' ? 'إضافة عقار أو أصل' : go === '3' ? 'مركز الترابط' : 'التسويق بالعمولة';

    // النقر على زر رقم الصفحة في الدفتر (1..6)
    const numBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === targetPage);
    if (numBtn) numBtn.click();

    setTimeout(() => {
      const sec = Array.from(document.querySelectorAll('h1,h2,h3')).find(h => (h.textContent || '').includes(kw) && h.offsetParent !== null);
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 250);
  }, true);
})();
(function(){
  if (window.__ALALAMI_EXACT_NAV_V53__) return; window.__ALALAMI_EXACT_NAV_V53__ = true;

  // 1. إخفاء شريط "السابق | رقم الصفحة | صفحة 1 من 6 | التالي" فقط
  setTimeout(() => {
    const inp = Array.from(document.querySelectorAll('input')).find(i => i.value === '1' && i.parentElement && (i.parentElement.textContent || '').includes('صفحة'));
    if (inp && inp.parentElement) {
      inp.parentElement.style.display = 'none';
    }
  }, 600);

  // 2. ربط المسارات الأربعة بالتبويبات العلوية الأصلية للصفحات
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#ai-magic-dock button[data-go]');
    if (!btn) return;
    const go = btn.dataset.go;
    const tabMap = { '1': 'السوق', '2': 'إضافة إعلان', '3': 'الرئيسية', '4': 'التسويق بالعمولة' };
    const tab = Array.from(document.querySelectorAll('button, a')).find(el => !el.closest('#ai-magic-dock') && (el.textContent || '').trim().includes(tabMap[go]));
    if (tab) tab.click();
  }, true);
})();
(function(){
  if (window.__ALALAMI_FIX_PAGER_V54__) return; window.__ALALAMI_FIX_PAGER_V54__ = true;
  setTimeout(() => {
    const sp = Array.from(document.querySelectorAll('span')).find(s => (s.textContent || '').includes('صفحة 1 من 6'));
    if (sp && sp.parentElement) sp.parentElement.style.display = 'none';
  }, 500);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#ai-magic-dock button[data-go]');
    if (!b) return;
    const map = { '1': 'السوق', '2': 'إضافة إعلان', '3': 'الرئيسية', '4': 'التسويق بالعمولة' };
    const t = Array.from(document.querySelectorAll('button,a')).find(el => !el.closest('#ai-magic-dock') && (el.textContent||'').trim() === map[b.dataset.go]);
    if (t) t.click();
  }, true);
})();
(function(){
  if (window.__ALALAMI_EXACT_HREF_V55__) return; window.__ALALAMI_EXACT_HREF_V55__ = true;

  // 1. إخفاء شريط "السابق | رقم الصفحة 1 | صفحة 1 من 6 | التالي" فقط
  setTimeout(() => {
    const inp = Array.from(document.querySelectorAll('input')).find(i => (i.getAttribute('aria-label')||'').includes('رقم الصفحة') || (i.parentElement && (i.parentElement.textContent||'').includes('صفحة 1 من 6')));
    if (inp) {
      const bar = inp.closest('div, nav, section');
      if (bar && !bar.classList.contains('home-nav')) bar.style.display = 'none';
    }
  }, 500);

  // 2. ربط المسارات الأربعة في زر التنقل السحري بروابط .home-nav الدقيقة
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#ai-magic-dock button[data-go]');
    if (!b) return;
    const hrefMap = { '1': '#market-section', '2': '#listing-section', '3': '#home-hub', '4': '#affiliate-section' };
    const link = document.querySelector('.home-nav a[href="' + hrefMap[b.dataset.go] + '"]');
    if (link) link.click();
  }, true);
})();
(function(){
  if (window.__ALALAMI_HIDE_PREV_SIBLING_V56__) return; window.__ALALAMI_HIDE_PREV_SIBLING_V56__ = true;
  function cleanBar() {
    const fp = document.getElementById('flipbook-pages');
    if (!fp) return;
    let prev = fp.previousElementSibling;
    while (prev) {
      if ((prev.textContent || '').includes('صفحة') && (prev.textContent || '').includes('التالي')) {
        prev.style.setProperty('display', 'none', 'important');
        break;
      }
      prev = prev.previousElementSibling;
    }
  }
  cleanBar();
  setTimeout(cleanBar, 600);
  setTimeout(cleanBar, 1500);
})();

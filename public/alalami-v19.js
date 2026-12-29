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

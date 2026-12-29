(function(){
  try {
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
  } catch(_) {}
})();
(function(){
  // 1. حماية كلمة "زد" وأسماء المتاجر من الترجمة الخاطئة
  document.querySelectorAll('h3, h4, a, button, strong').forEach(el => {
    const t = (el.textContent || '').trim();
    if (/^(زد|سلة|مخازن|أمازون السعودية|زيارة زد|زيارة سلة)$/.test(t)) {
      el.setAttribute('translate', 'no');
      el.classList.add('notranslate');
    }
  });

  // 2. استبدال أيقونة المنزل الصغيرة في الهيدر بشعار التاج الذهبي VIP
  const topBox = Array.from(document.querySelectorAll('header div, .brand-icon, .logo-box, div')).find(d => d.textContent && d.textContent.trim() === '🏠');
  if (topBox) {
    topBox.style.background = 'radial-gradient(circle,#1e6b4b,#09261b)';
    topBox.style.border = '2px solid #ffd700';
    topBox.innerHTML = '<svg width="22" height="22" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg>';
  }
})();
(function(){
  const fixAffiliates = () => {
    document.querySelectorAll('h3, h4, article, .card, div').forEach(card => {
      if (card.children.length > 5) return;
      const txt = (card.innerText || '').trim();
      if (txt.includes('مخازن') && txt.length < 180) {
        card.setAttribute('translate', 'no');
        card.classList.add('notranslate');
        card.innerHTML = '<h3>نون • شي إن • الجمعة البيضاء</h3><p>بوابات التسويق بالعمولة والعروض الكبرى (Noon, SHEIN, White Friday) — روّج واربح عمولتك.</p><a href="https://noon.com" target="_blank" rel="noopener noreferrer">زيارة نون</a> &nbsp;|&nbsp; <a href="https://shein.com" target="_blank" rel="noopener noreferrer">زيارة شي إن</a> &nbsp;|&nbsp; <a href="https://amazon.sa" target="_blank" rel="noopener noreferrer">الجمعة البيضاء</a>';
      }
    });
    document.querySelectorAll('h3, h4, a, button, strong').forEach(el => {
      const t = (el.textContent || '').trim();
      if (/^(زد|سلة|نون|شي إن|الجمعة البيضاء|أمازون السعودية|زيارة زد|زيارة سلة|زيارة نون|زيارة شي إن)$/.test(t)) {
        el.setAttribute('translate', 'no');
        el.classList.add('notranslate');
      }
    });
  };
  setTimeout(fixAffiliates, 600);
  setTimeout(fixAffiliates, 2000);
})();
(function(){
  function addAffiliateNetworks(){
    const headings = Array.from(document.querySelectorAll('h2, h3'));
    const targetH = headings.find(h => (h.textContent || '').includes('التسويق بالعمولة والمنتجات التجارية'));
    if (!targetH || document.getElementById('alalami-aff-networks')) return;

    const netBox = document.createElement('div');
    netBox.id = 'alalami-aff-networks';
    netBox.setAttribute('translate', 'no');
    netBox.className = 'notranslate';
    netBox.style.cssText = 'background:#0b1324;border:1.5px solid #d4af37;border-radius:16px;padding:14px;margin:12px 0;color:#fff;direction:rtl';
    netBox.innerHTML = '<h4 style="margin:0 0 10px;color:#ffd700">🌐 بوابات ومنصات التسويق بالعمولة المعتمدة (السعودية والعالمية)</h4>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px">'
      + '<a href="https://arabyads.com" target="_blank" rel="noopener noreferrer" style="background:#162038;border:1px solid #d4af37;border-radius:10px;padding:10px;color:#fff;text-decoration:none;font-weight:bold;text-align:center">🚀 عربي أدز ArabyAds</a>'
      + '<a href="https://admitad.com" target="_blank" rel="noopener noreferrer" style="background:#162038;border:1px solid #d4af37;border-radius:10px;padding:10px;color:#fff;text-decoration:none;font-weight:bold;text-align:center">💎 ادميتاد Admitad</a>'
      + '<a href="https://linkaraby.com" target="_blank" rel="noopener noreferrer" style="background:#162038;border:1px solid #d4af37;border-radius:10px;padding:10px;color:#fff;text-decoration:none;font-weight:bold;text-align:center">🔗 لينك عربي LinkAraby</a>'
      + '<a href="https://namshi.com" target="_blank" rel="noopener noreferrer" style="background:#162038;border:1px solid #475569;border-radius:10px;padding:10px;color:#ffd700;text-decoration:none;font-weight:bold;text-align:center">👗 نمشي Namshi</a>'
      + '<a href="https://niceonesa.com" target="_blank" rel="noopener noreferrer" style="background:#162038;border:1px solid #475569;border-radius:10px;padding:10px;color:#ffd700;text-decoration:none;font-weight:bold;text-align:center">💄 نايس ون Nice One</a>'
      + '<a href="https://iherb.com" target="_blank" rel="noopener noreferrer" style="background:#162038;border:1px solid #475569;border-radius:10px;padding:10px;color:#4ade80;text-decoration:none;font-weight:bold;text-align:center">🌿 آي هيرب iHerb</a>'
      + '<a href="https://aliexpress.com" target="_blank" rel="noopener noreferrer" style="background:#162038;border:1px solid #475569;border-radius:10px;padding:10px;color:#38bdf8;text-decoration:none;font-weight:bold;text-align:center">🛒 علي إكسبريس AliExpress</a>'
      + '<a href="https://noon.com" target="_blank" rel="noopener noreferrer" style="background:#162038;border:1px solid #d4af37;border-radius:10px;padding:10px;color:#ffd700;text-decoration:none;font-weight:bold;text-align:center">🟡 نون • شي إن • الجمعة البيضاء</a>'
      + '</div>';

    const proBox = document.getElementById('alalami-aff-pro-box');
    if (proBox) proBox.parentElement.insertBefore(netBox, proBox);
    else targetH.parentElement.insertBefore(netBox, targetH.nextSibling);

    const sel = document.getElementById('af-store');
    if (sel && !sel.querySelector('option[value="arabyads"]')) {
      sel.innerHTML += '<option value="arabyads">عربي أدز (ArabyAds)</option><option value="admitad">ادमिटاد (Admitad)</option><option value="linkaraby">لينك عربي (LinkAraby)</option><option value="namshi">نمشي (Namshi)</option><option value="niceone">نايس ون (Nice One)</option><option value="iherb">آي هيرب (iHerb)</option><option value="aliexpress">علي إكسبريس (AliExpress)</option>';
    }
  }
  setTimeout(addAffiliateNetworks, 900);
  setTimeout(addAffiliateNetworks, 2700);
})();
(function(){
  function mountClickProfitTracker(){
    const anchor = document.getElementById('alalami-vip-promos') || document.getElementById('alalami-aff-pro-box');
    if (!anchor || document.getElementById('alalami-cpc-ledger')) return;

    const cpcBar = document.createElement('div');
    cpcBar.id = 'alalami-cpc-ledger';
    cpcBar.setAttribute('translate', 'no');
    cpcBar.className = 'notranslate';
    cpcBar.style.cssText = 'background:linear-gradient(135deg,#09261b,#0e1525);border:1.5px solid #ffd700;border-radius:14px;padding:12px 14px;margin:10px 0;color:#fff;font-size:12.5px;direction:rtl;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px';
    anchor.parentElement.insertBefore(cpcBar, anchor.nextSibling);

    function refreshStats(){
      const clicks = Number(localStorage.getItem('alalami_aff_clicks') || 0);
      const cpcRate = 0.50; // متوسط عائد النقرة التقديري بالريال
      const clickRevenue = (clicks * cpcRate).toFixed(2);
      cpcBar.innerHTML = '<div>📊 <strong style="color:#ffd700">سجل أرباح النقر ونصيب المنصة VIP:</strong><div style="color:#e2e8f0;margin-top:3px">إجمالي النقرات على الروابط والأكواد: <b style="color:#38bdf8">' + clicks + ' نقرة</b> &nbsp;|&nbsp; أرباح النقر للمنصة: <b style="color:#4ade80">' + clickRevenue + ' ريال</b> &nbsp;|&nbsp; حصة المنصة من المبيعات: <b style="color:#ffd700">30% محفوظة آلياً</b></div></div>';
    }
    refreshStats();

    document.addEventListener('click', (e) => {
      const hit = e.target.closest('#alalami-aff-networks a, #alalami-vip-promos button, #af-gen');
      if (!hit) return;
      localStorage.setItem('alalami_aff_clicks', String(Number(localStorage.getItem('alalami_aff_clicks') || 0) + 1));
      refreshStats();
    }, true);
  }
  setTimeout(mountClickProfitTracker, 1300);
  setTimeout(mountClickProfitTracker, 3100);
})();

;(function(){
  if (window.__ALALAMI_COMPACT_NAV__) return;
  window.__ALALAMI_COMPACT_NAV__ = true;

  // 1. شريط تنقل سفلي ثابت من 5 أزرار رئيسية فقط لتسهيل الوصول السريع
  const nav = document.createElement('div');
  nav.id = 'alalami-bottom-nav';
  nav.style.cssText = 'position:fixed;bottom:0;right:0;left:76px;z-index:2147483640;background:rgba(9,13,22,.96);backdrop-filter:blur(10px);border-top:1.5px solid #d4af37;display:flex;justify-content:space-around;align-items:center;padding:6px 4px;direction:rtl';
  const tabs = [
    { ic:'🏛️', lb:'السوق', q:'بورصة تجارة الأصول' },
    { ic:'➕', lb:'أضف', q:'إضافة عقار أو أصل' },
    { ic:'📒', lb:'الدفتر', q:'إدارة المكتب والدفتر' },
    { ic:'🛍️', lb:'العمولة', q:'التسويق بالعمولة' },
    { ic:'👤', lb:'حسابي', q:'حسابي | My account' }
  ];
  tabs.forEach(t => {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'background:transparent;border:none;color:#e2e8f0;display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:700;cursor:pointer;padding:2px 6px';
    b.innerHTML = '<span style="font-size:16px">' + t.ic + '</span><span>' + t.lb + '</span>';
    b.onclick = () => {
      const target = Array.from(document.querySelectorAll('h1,h2,h3')).find(el => (el.textContent || '').includes(t.q));
      if (target) {
        const sec = target.closest('section, .card, div[id]') || target;
        if (sec.dataset.collapsed === '1') target.click();
        target.scrollIntoView({ behavior:'smooth', block:'start' });
      }
    };
    nav.appendChild(b);
  });
  document.body.appendChild(nav);
  document.body.style.paddingBottom = '64px';

  // 2. طيّ ذكي للأقسام الثانوية الطويلة لتقليل التمرير بنسبة 70%
  setTimeout(() => {
    document.querySelectorAll('section').forEach((sec, idx) => {
      if (idx < 2 || sec.offsetHeight < 420) return;
      const heading = sec.querySelector('h2, h3');
      if (!heading || heading.dataset.foldReady) return;
      heading.dataset.foldReady = '1';
      heading.style.cursor = 'pointer';
      heading.style.display = 'flex';
      heading.style.justifyContent = 'space-between';
      heading.style.alignItems = 'center';
      const badge = document.createElement('span');
      badge.style.cssText = 'font-size:11px;background:#162038;color:#ffd700;border:1px solid #d4af37;border-radius:999px;padding:3px 10px';
      badge.textContent = '▼ اضغط للفتح';
      heading.appendChild(badge);

      const children = Array.from(sec.children).filter(c => c !== heading);
      children.forEach(c => { c.style.display = 'none'; });
      sec.dataset.collapsed = '1';

      heading.onclick = () => {
        const isClosed = sec.dataset.collapsed === '1';
        children.forEach(c => { c.style.display = isClosed ? '' : 'none'; });
        sec.dataset.collapsed = isClosed ? '0' : '1';
        badge.textContent = isClosed ? '▲ طيّ القسم' : '▼ اضغط للفتح';
      };
    });
  }, 1500);
})();
;(function(){
  if (window.__ALALAMI_PAGE_SWITCHER_V20__) return;
  window.__ALALAMI_PAGE_SWITCHER_V20__ = true;

  // 1. دالة ذكية لفتح أي صفحة من صفحات الدفتر الست والانتقال للقسم المطلوب فوراً
  function jumpToSection(keyword, targetPageNum) {
    const pageInput = Array.from(document.querySelectorAll('input[type=number], input[type=text]')).find(i => i.value && /^[1-6]$/.test(i.value.trim()));
    if (pageInput && targetPageNum) {
      pageInput.value = String(targetPageNum);
      pageInput.dispatchEvent(new Event('input', { bubbles: true }));
      pageInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    setTimeout(() => {
      const target = Array.from(document.querySelectorAll('h1,h2,h3,h4')).find(el => (el.textContent || '').includes(keyword) && el.offsetParent !== null);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      // إذا لم تظهر الصفحة بعد، نضغط زر "التالي" تلقائياً حتى نصل للقسم
      let tries = 0;
      const stepTimer = setInterval(() => {
        const found = Array.from(document.querySelectorAll('h1,h2,h3,h4')).find(el => (el.textContent || '').includes(keyword) && el.offsetParent !== null);
        if (found || tries > 7) {
          clearInterval(stepTimer);
          if (found) found.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        const nextBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'التالي');
        if (nextBtn) nextBtn.click();
        tries++;
      }, 180);
    }, 120);
  }

  // ربط أزرار الشريط السفلي الخمسة بالدالة الذكية لفتح صفحات الدفتر فوراً
  setTimeout(() => {
    const nav = document.getElementById('alalami-bottom-nav');
    if (nav) {
      const map = [
        { q: 'بورصة تجارة الأصول', p: 2 },
        { q: 'إضافة عقار أو أصل', p: 3 },
        { q: 'إدارة المكتب والدفتر', p: 4 },
        { q: 'التسويق بالعمولة', p: 5 },
        { q: 'حسابي | My account', p: 6 }
      ];
      Array.from(nav.querySelectorAll('button')).forEach((btn, idx) => {
        if (!map[idx]) return;
        btn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          jumpToSection(map[idx].q, map[idx].p);
        };
      });
    }

    // تنظيف الأزرار المكررة من واجهة الصفحة (واتساب، اتصال، دعوة عميل العائمة) لأنها مدمجة داخل الكرة الزجاجية
    document.querySelectorAll('a, button').forEach(el => {
      if (el.closest('#alalami-magic-tray, #alalami-magic-orb, #alalami-bottom-nav, #alalami-live-overlay')) return;
      const t = (el.textContent || '').trim();
      const st = getComputedStyle(el);
      if ((st.position === 'fixed' && /^(واتساب|اتصال|تاجر للمنصة)/.test(t)) || t === 'دعوة عميل / تاجر للمنصة') {
        el.style.display = 'none';
      }
    });
  }, 1200);
})();
;(function(){
  function cleanDuplicateLangBars() {
    const langContainers = [];
    document.querySelectorAll('div, nav, section').forEach(el => {
      if (el.closest('#alalami-magic-tray, #alalami-magic-orb, #alalami-bottom-nav')) return;
      const txt = (el.textContent || '');
      if (txt.includes('العربية') && (txt.includes('English') || txt.includes('EN')) && (txt.includes('Français') || txt.includes('FR')) && (txt.includes('中文') || txt.includes('ZH')) && el.children.length >= 6 && el.children.length <= 14) {
        langContainers.push(el);
      }
    });
    // الإبقاء على أول شريط لغات رئيسي في الأعلى فقط وإخفاء كل ما عداه داخل الدفتر وأسفل الصفحة
    langContainers.forEach((box, idx) => {
      if (idx > 0) {
        box.style.display = 'none';
        const prev = box.previousElementSibling;
        if (prev && (prev.textContent || '').trim() === 'لغة الواجهة') prev.style.display = 'none';
      }
    });
  }
  setTimeout(cleanDuplicateLangBars, 700);
  setTimeout(cleanDuplicateLangBars, 2200);
})();
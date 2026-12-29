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

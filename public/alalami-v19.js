(function(){
  if (window.__ALALAMI_SAFE_PURE_V22__) return;
  window.__ALALAMI_SAFE_PURE_V22__ = true;

  // 1. الساعة والتقويم الهجري والميلادي في أعلى الصفحة (آمن 100% ولا يلمس أزرار الصفحة)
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

  // 2. استبدال أيقونة المنزل في الهيدر بشعار التاج الملكي الذهبي
  setTimeout(() => {
    const topBox = Array.from(document.querySelectorAll('header div, div')).find(d => d.textContent && d.textContent.trim() === '🏠');
    if (topBox) {
      topBox.style.background = 'radial-gradient(circle,#1e6b4b,#09261b)';
      topBox.style.border = '2px solid #ffd700';
      topBox.innerHTML = '<svg width="22" height="22" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg>';
    }
  }, 800);
})();

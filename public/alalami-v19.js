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

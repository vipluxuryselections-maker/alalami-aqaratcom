(function(){
  if (window.__ALALAMI_PACK1__) return; window.__ALALAMI_PACK1__ = true;
  // 1. الساعة الهجرية والميلادية + شريط المؤشرات الحية
  const topWrap = document.createElement('div');
  topWrap.style.cssText = 'position:relative;z-index:9999;direction:rtl;font-size:12px;color:#fff';
  topWrap.innerHTML = '<div id="ac-clk" style="background:linear-gradient(90deg,#08101e,#0b3b2c,#08101e);border-bottom:1px solid #d4af37;padding:6px;text-align:center"></div>'
    + '<div id="ac-tkr" style="background:#050811;border-bottom:1.5px solid #146c43;padding:6px;text-align:center"></div>';
  document.body.prepend(topWrap);

  const regs = [
    { n:'منطقة مكة المكرمة (جدة)', p:'3,950 ريال/م²', r:54, d:16 },
    { n:'منطقة الرياض', p:'4,890 ريال/م²', r:68, d:21 },
    { n:'المنطقة الشرقية (الدمام/الخبر)', p:'3,420 ريال/م²', r:39, d:12 }
  ];
  let ri = 0;
  const upd = () => {
    try {
      const d = new Date();
      let h = '';
      try { h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d); } catch(_) { h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(d); }
      document.getElementById('ac-clk').innerHTML = '🕰️ <b style="color:#ffd700">'+d.toLocaleTimeString('ar-SA')+'</b> | 📅 <b style="color:#ffd700">'+h+'</b> | 🗓️ <b style="color:#4ade80">'+d.toLocaleDateString('ar-SA')+'</b>';
    } catch(_) {}
  };
  const updTkr = () => {
    const r = regs[ri++ % regs.length];
    document.getElementById('ac-tkr').innerHTML = '📈 <b style="color:#4ade80">مؤشر البورصة:</b> <b style="color:#ffd700">'+r.n+'</b> | 🔥 طلبات نشطة: <b style="color:#38bdf8">'+r.r+'</b> | 📐 متوسط المتر: <b style="color:#ffd700">'+r.p+'</b> | 🤝 صفقات موثقة: <b style="color:#4ade80">'+r.d+'</b>';
  };
  upd(); setInterval(upd, 1000); updTkr(); setInterval(updTkr, 5000);

  // 2. تنظيف اللغات المكررة داخل الدفتر + استبدال أيقونة المنزل بالتاج
  setTimeout(() => {
    document.querySelectorAll('#flipbook-pages [data-language-selector], #language-select-account').forEach(s => {
      const w = s.closest('div,label') || s; w.style.display = 'none';
    });
    const box = Array.from(document.querySelectorAll('header div,div')).find(d => d.textContent && d.textContent.trim() === '🏠');
    if (box) {
      box.style.background = 'radial-gradient(circle,#1e6b4b,#09261b)'; box.style.border = '2px solid #ffd700';
      box.innerHTML = '<svg width="22" height="22" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg>';
    }
  }, 800);
})();

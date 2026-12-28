(function(){
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;

  // ضمان عمل التواريخ والخطوط بسلاسة على سفاري آيفون القديم والحديث
  document.documentElement.style.webkitTextSizeAdjust = '100%';

  if (isIOS && !isStandalone && !sessionStorage.getItem('ios_pwa_tip')) {
    sessionStorage.setItem('ios_pwa_tip', '1');
    const tip = document.createElement('div');
    tip.style.cssText = 'position:fixed;bottom:92px;right:14px;left:14px;z-index:2147483645;background:linear-gradient(135deg,#0e1525,#162038);border:2px solid #d4af37;border-radius:16px;padding:12px 14px;color:#fff;font-size:12.5px;direction:rtl;box-shadow:0 12px 30px rgba(0,0,0,.65);display:flex;align-items:center;justify-content:space-between;gap:10px';
    tip.innerHTML = '<div><strong style="color:#ffd700">📱 لمستخدمي الآيفون (iPhone):</strong><div style="color:#e2e8f0;margin-top:3px">لتثبيت <b>العالمي VIP</b> كتطبيق على شاشتك: اضغط زر المشاركة <b style="color:#38bdf8">⬆️</b> بالأسفل ثم اختر <b>«إضافة إلى الشاشة الرئيسية»</b>.</div></div><button id="ios-tip-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-weight:bold">✕</button>';
    document.body.appendChild(tip);
    tip.querySelector('#ios-tip-x').onclick = () => tip.remove();
  }
})();

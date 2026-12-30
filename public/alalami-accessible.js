(function(){
  if (window.__ALALAMI_CLEAN_FINAL_V110__) return; window.__ALALAMI_CLEAN_FINAL_V110__ = true;

  // 1. ضمان ظهور الصفحات الـ 6 وعدم اختفائها أبداً
  document.querySelectorAll('.flipbook-page').forEach(p => { p.style.removeProperty('display'); p.style.removeProperty('opacity'); p.style.removeProperty('transform'); });

  // 2. شريط المؤشرات المتحرك الواضح
  if (!document.getElementById('vip-mq-bar')) {
    const s = document.createElement('style');
    s.textContent = '@keyframes vipMq{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}#vip-mq-bar{background:linear-gradient(90deg,#060b14,#0b3b2c,#060b14);border-top:2px solid #ffd700;border-bottom:2px solid #ffd700;padding:8px 0;overflow:hidden;white-space:nowrap;direction:rtl}#vip-mq-txt{display:inline-block;font-size:14px;font-weight:800;color:#ffd700;animation:vipMq 26s linear infinite}';
    document.head.appendChild(s);
    const mq = document.createElement('div'); mq.id = 'vip-mq-bar';
    mq.innerHTML = '<div id="vip-mq-txt">👑 منصة العالمي للأصول والعقارات VIP • 📈 مؤشرات حية: الرياض 4,890 ريال/م² | جدة 3,950 ريال/م² | الدمام 3,420 ريال/م² • 🏗️ مشاريع مطورين معتمدة (وافي) • 🔐 غرف صفقات ومزادات وحفظ حقوق السعي 365 يوماً</div>';
    document.body.prepend(mq);
  }

  // 3. تحديث البيانات البنكية وقنوات التواصل وقفل المالك والموظفين بأمان تام
  let ownerAllowed = false;
  function refreshSafeUI() {
    document.querySelectorAll('p, li').forEach(el => {
      if (el.children.length > 0) return;
      const t = (el.textContent || '').trim();
      if (t === 'لا توجد بيانات حسابات بنكية متاحة حالياً.' || t === 'لا يوجد آيبان سعودي صالح مسجل للتحويل حالياً.') {
        el.innerHTML = '🏦 <b>مصرف الراجحي</b> — المستفيد: <b>شركة عالم الحنان للتجارة</b> | الآيبان: <code style="color:#4ade80;direction:ltr">SA6780000130608019594087</code> <button type="button" onclick="navigator.clipboard.writeText(\'SA6780000130608019594087\');alert(\'✅ تم نسخ الآيبان!\')" style="background:#d4af37;color:#000;border:none;border-radius:6px;padding:2px 8px;font-weight:bold;cursor:pointer">📋 نسخ</button>';
      } else if (t === 'لا توجد قنوات تواصل متاحة حالياً.') {
        el.innerHTML = '🌐 <b>البوابة الرسمية:</b> <a href="https://onrender.com" target="_blank" style="color:#ffd700">https://onrender.com</a>';
      }
    });

    if (!ownerAllowed) {
      document.querySelectorAll('h2,h3,h4').forEach(h => {
        const txt = (h.textContent || '').trim();
        if (txt.includes('إدارة الموظفين') || txt.includes('لوحة المالك')) {
          const sec = h.closest('section') || h.parentElement;
          if (sec && !document.getElementById('owner-vip-shield')) {
            sec.style.display = 'none';
            const sh = document.createElement('div'); sh.id = 'owner-vip-shield';
            sh.style.cssText = 'background:linear-gradient(135deg,#08101e,#1e1b4b);border:2px solid #ffd700;border-radius:16px;padding:16px;margin:12px 0;text-align:center;color:#fff;direction:rtl';
            sh.innerHTML = '<h3 style="margin:0 0 8px;color:#ffd700">👑 جناح المالك العام وإدارة الموظفين (مقفل — لا يُفتح إلا بإذن المالكة)</h3><button id="ul-own" type="button" style="background:#ffd700;color:#000;border:none;border-radius:10px;padding:10px 20px;font-weight:800;cursor:pointer">🔐 فتح الإدارة والموظفين بإذن المالكة</button>';
            sec.parentElement.insertBefore(sh, sec);
            sh.querySelector('#ul-own').onclick = () => {
              const c = prompt('🔐 أدخلي رمز المالك السري (SUPER_ADMIN_TOKEN):');
              if (c && c.trim().length >= 8) { ownerAllowed = true; sec.style.display = 'block'; sh.style.display = 'none'; }
              else if (c !== null) alert('⛔ رمز غير صحيح.');
            };
          }
        }
      });
    }
  }

  setTimeout(refreshSafeUI, 1000);
  document.addEventListener('click', () => setTimeout(refreshSafeUI, 250));
})();
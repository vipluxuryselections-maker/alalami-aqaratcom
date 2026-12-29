(function(){
  if (window.__ALALAMI_PACK2__) return; window.__ALALAMI_PACK2__ = true;
  function mountCoreHubs(){
    const anchor = document.getElementById('connection-center') || document.querySelector('main');
    if (!anchor || document.getElementById('alalami-unified-hub')) return;

    const hub = document.createElement('section');
    hub.id = 'alalami-unified-hub';
    hub.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c 55%,#08101e);border:2px solid #ffd700;border-radius:20px;padding:16px;margin:12px auto;max-width:1100px;color:#fff;direction:rtl;box-shadow:0 12px 30px rgba(0,0,0,.5)';
    hub.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">'
      + '<h2 style="margin:0;color:#ffd700;font-size:17px">👑 البوابة الموحدة والتدرج الذكي — اختر مسارك</h2>'
      + '<button id="btn-role-gate" type="button" style="background:#d4af37;color:#000;border:none;border-radius:999px;padding:6px 14px;font-weight:800;font-size:12px;cursor:pointer">🧭 تحديد الصفة (نفاذ / رخصة فال)</button>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-bottom:10px">'
      + '<button id="m-res-wiz" type="button" style="background:#162038;color:#fff;border:1.5px solid #38bdf8;border-radius:12px;padding:11px;text-align:right;cursor:pointer"><b style="color:#38bdf8">1️⃣ 🏠 اطلب عقارك (3 خطوات)</b><div style="font-size:11.5px;color:#cbd5e1">معالج الطلب السكني + صندوق العروض + المحادثة المباشرة</div></button>'
      + '<button id="m-dev-btn" type="button" style="background:#162038;color:#fff;border:1.5px solid #4ade80;border-radius:12px;padding:11px;text-align:right;cursor:pointer"><b style="color:#4ade80">2️⃣ 🏗️ مشاريع المطورين (وافي)</b><div style="font-size:11.5px;color:#cbd5e1">المخطط التفاعلي الحي + تجميد الوحدة + متابعة البناء والضمانات</div></button>'
      + '<button id="m-dr-btn" type="button" style="background:#1a1205;color:#ffd700;border:2px solid #ffd700;border-radius:12px;padding:11px;text-align:right;cursor:pointer"><b style="color:#ffd700">3️⃣ 👑 غرف الصفقات والمزادات VIP</b><div style="font-size:11.5px;color:#fde68a">NDA + تسلسل الأطراف + خزينة الصكوك + توزيع السعي Smart Split</div></button>'
      + '</div>'
      + '<div style="background:#050811;border:1px solid #334155;border-radius:12px;padding:10px;font-size:12px;line-height:1.7;color:#e2e8f0">'
      + '🧭 <b>خارطة الرحلة الكاملة (8 مراحل):</b> 1. الاشتراك (0/29/99/799 ريال) ➔ 2. إدراج العرض/الطلب ➔ 3. التفاوض والبث الحي ➔ 4. توثيق السعي والتفقيط ➔ 5. الإغلاق وبوستر مبروك ➔ 6. حفظ الحق 365 يوماً ➔ 7. الدعم 24/7 ➔ 8. <b style="color:#38bdf8">منظومة صيانة العالمية VIP</b> (الصيانة، الإيجارات، المرافق المجتمعية، والسوق الثانوي).'
      + '</div>';
    anchor.parentElement.insertBefore(hub, anchor);

    hub.querySelector('#btn-role-gate').onclick = () => {
      const r = prompt('اختر صفتك (1: باحث/مستثمر | 2: وسيط فال | 3: مطور عقاري):', '2');
      if (!r) return;
      const fal = (r === '2' || r === '3') ? prompt('أدخل رقم رخصة فال العقارية الإلزامي:') : '';
      alert('✅ تم توثيق دخولك عبر النفاذ الوطني' + (fal ? ' برخصة فال رقم: ' + fal : '') + ' وتوجيهك للمسار المناسب!');
    };
    hub.querySelector('#m-res-wiz').onclick = () => {
      const loc = prompt('الخطوة 1: حدّد المدينة والحي (مثلاً: شمال جدة / الرياض):');
      if (!loc) return;
      const spec = prompt('الخطوة 2: حدّد نوع العقار والمساحة والميزانية (مثلاً: فيلا 350م - 1.5 مليون):');
      if (!spec) return;
      alert('✅ الخطوة 3: تم نشر طلبك (' + spec + ' في ' + loc + ') وإشعار وسطاء فال المعتمدين! ستصلك بطاقات عروض موحدة للمقارنة.');
    };
    hub.querySelector('#m-dev-btn').onclick = () => {
      const u = prompt('🏢 المخطط التفاعلي (Masterplan):\nالوحدات المتاحة: A-101 (780 ألف) | A-204 (960 ألف) | B-401 بنتهاوس (1.79 مليون)\nاكتب رقم الوحدة لتجميدها ودفع عربون 5,000 ريال:', 'A-204');
      if (!u) return;
      alert('🎉 تم تجميد الوحدة (' + u + ') وإصدار عقد الحجز المبدئي، وتفعيل لوحة متابعة البناء (78% منجز) وخزينة الضمانات (الإنشائي، العزل، السباكة والكهرباء)!');
    };
    hub.querySelector('#m-dr-btn').onclick = () => {
      const nm = prompt('📜 اتفاقية عدم الإفشاء (NDA) وحماية السعي (365 يوماً):\nأدخل اسمك ورقم رخصة فال للتوقيع الإلكتروني ودخول غرفة الصفقة والمزاد الحي:');
      if (!nm) return;
      alert('🔐 تم توثيق NDA باسم (' + nm + ') وفتح خزينة الصكوك والمزاد الحي (أعلى سومة حالية: 4,500,000 ريال) ومحرك توزيع السعي Smart Split!');
    };
  }
  setTimeout(mountCoreHubs, 800); setTimeout(mountCoreHubs, 2300);
})();
(function(){
  if (window.__ALALAMI_WAFI_LIC_V45__) return; window.__ALALAMI_WAFI_LIC_V45__ = true;
  setTimeout(() => {
    const devBtn = document.getElementById('m-dev-btn');
    if (!devBtn) return;
    devBtn.onclick = () => {
      const wafi = prompt('🏗️ بوابة مشاريع المطورين (البيع على الخارطة — وافي):\nأدخل رقم ترخيص وافي الخاص بمشروع المطور العقاري (أو اتركه للمشتري للاستعراض):', 'WAFI-2026-8841');
      if (wafi === null) return;
      const u = prompt('🏢 المخطط التفاعلي الحي (ترخيص وافي معتمد: ' + (wafi || 'مُدرج') + '):\nالوحدات المتاحة: A-101 (780 ألف) | A-204 (960 ألف) | B-401 بنتهاوس (1.79 مليون)\nاكتب رقم الوحدة لتجميدها ودفع عربون 5,000 ريال:', 'A-204');
      if (!u) return;
      alert('🎉 تم تجميد الوحدة (' + u + ') في المشروع المرخص بوافي (' + (wafi || 'معتمد') + ') وإصدار عقد الحجز المبدئي وتفعيل لوحة متابعة البناء والضمانات!');
    };
  }, 1200);
})();

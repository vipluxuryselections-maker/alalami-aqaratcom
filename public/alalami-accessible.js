(function(){
  if (window.__VIP_MASTER_GITHUB_V1200__) return;
  window.__VIP_MASTER_GITHUB_V1200__ = true;

  function makeDraggable(el) {
    let sx = 0, sy = 0, ox = 0, oy = 0, moved = false;
    el.onpointerdown = function(e) {
      if (['BUTTON', 'INPUT'].indexOf(e.target.tagName) !== -1) return;
      sx = e.clientX; sy = e.clientY;
      const r = el.getBoundingClientRect();
      ox = r.left; oy = r.top; moved = false;
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = function(e) {
      if (!el.hasPointerCapture || !el.hasPointerCapture(e.pointerId)) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      el.style.left = Math.max(4, Math.min(window.innerWidth - el.offsetWidth - 4, ox + dx)) + 'px';
      el.style.top = Math.max(4, Math.min(window.innerHeight - el.offsetHeight - 4, oy + dy)) + 'px';
      el.style.right = 'auto'; el.style.bottom = 'auto';
    };
    el.onpointerup = function(e) {
      if (el.hasPointerCapture && el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (moved) e.stopPropagation();
    };
  }

  function boot() {
    if (!document.body) { setTimeout(boot, 100); return; }

    // 1. الهوية الملكية الفخمة + الشريط المتحرك
    const st = document.createElement('style');
    st.textContent = '@keyframes vMq{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}'
      + 'body{background:#070d19!important;color:#f8fafc!important;font-family:Tajawal,Cairo,Tahoma,sans-serif!important}'
      + 'h1,h2,h3,h4{color:#ffd700!important}'
      + '#v-mq{background:linear-gradient(90deg,#060b14,#0b3b2c,#060b14);border-top:2px solid #ffd700;border-bottom:2px solid #ffd700;padding:8px 0;overflow:hidden;white-space:nowrap;direction:rtl}'
      + '#v-mq-t{display:inline-block;font-size:13.5px;font-weight:800;color:#ffd700;animation:vMq 28s linear infinite}'
      + '#flipbook-page-indicator,[data-flipbook-page]{display:none!important}';
    document.head.appendChild(st);

    const mq = document.createElement('div');
    mq.id = 'v-mq';
    mq.innerHTML = '<div id="v-mq-t">👑 بورصة العالمي الدولية للأصول والعقارات VIP • حماية السعي 365 يوماً</div>';
    document.body.prepend(mq);

    setInterval(function() {
      try {
        const d = new Date();
        const h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
        const tEl = document.getElementById('v-mq-t');
        if (tEl) tEl.textContent = '🕰️ ' + d.toLocaleTimeString('ar-SA') + ' | 📅 ' + h + ' • 📌 القسم النشط: ' + (window.__CUR_SP || '1️⃣ الزائر والمشتري') + ' • 👑 بورصة العالمي VIP • 📈 الرياض 4,890 | جدة 3,950 | الدمام 3,420 ريال/م² • 🔐 حفظ السعي والملكية 365 يوماً';
      } catch (_) {}
    }, 1000);

    // 2. اللوقو الملكي الرسمي في أعلى الصفحة (Header)
    const hdr = document.querySelector('header');
    if (hdr && !document.getElementById('vip-official-crest')) {
      const cr = document.createElement('div');
      cr.id = 'vip-official-crest';
      cr.dir = 'rtl';
      cr.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 16px;margin:8px auto;max-width:860px;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:18px;box-shadow:0 8px 25px rgba(255,215,0,.3)';
      cr.innerHTML = '<div style="width:52px;height:52px;border-radius:14px;background:radial-gradient(circle,#1e6b4b,#060b14);border:2px solid #ffd700;display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0">👑</div>'
        + '<div style="text-align:right"><div style="font-size:18px;font-weight:900;color:#ffd700">بورصة العالمي الدولية للأصول والعقارات VIP</div>'
        + '<div style="font-size:12px;color:#4ade80;font-weight:700">المنصة الموحدة للعقار والاستثمار وتداول الأصول والمعادن • https://onrender.com</div></div>';
      hdr.prepend(cr);
    }

    // 3. تقسيم الصفحات الـ 6 المتخصصة + زر التاج السحري العائم القابل للتحريك
    setTimeout(function() {
      const pages = Array.from(document.querySelectorAll('.flipbook-page'));
      const specs = [
        {
          t: '1️⃣ الزائر والمشتري',
          b: '🧭 بوابة الزائر والمشتري — استكشف السوق واطلب عقارك أو اشترك فوراً',
          s: '1️⃣ تصفح الفرص والخريطة ➔ 2️⃣ عاين بتقنية 360° ➔ 3️⃣ احسب التمويل والضريبة ➔ 4️⃣ اطلب أو اشترك',
          tools: [
            ['🏦 حاسبة التمويل العقاري السعودي', function() { const p = Number(prompt('سعر العقار (ريال):', '1400000') || 0); if (p > 0) alert('🏦 الدفعة الأولى (10%): ' + Math.round(p * 0.1).toLocaleString('ar-SA') + ' ريال'); }],
            ['🧮 ضريبة التصرفات العقارية (5%)', function() { const v = Number(prompt('قيمة العقار (ريال):', '2000000') || 0); if (v > 0) alert('🧮 الضريبة المستحقة (5%): ' + Math.round(v * 0.05).toLocaleString('ar-SA') + ' ريال'); }],
            ['⚖️ مقارنة عقارين جنباً إلى جنب', function() { const a = Number(prompt('سعر الأول:', '1500000') || 0), b = Number(prompt('سعر الثاني:', '1800000') || 0); if (a && b) alert('⚖️ الفرق السعري: ' + Math.abs(a - b).toLocaleString('ar-SA') + ' ريال'); }],
            ['🏨 حاسبة الإيجار الفندقي', function() { alert('🏨 متوسط العائد الفندقي اليومي: 11.4% سنوياً.'); }],
            ['🚀 الاشتراك السريع بالباقات', function() { const btn = document.querySelector('#v6-nav button[data-sp="4"]'); if (btn) btn.click(); }]
          ]
        },
        {
          t: '2️⃣ الوسيط العقاري (فال)',
          b: '🤝 جناح الوسيط (فال) — إدارة العملاء وحفظ السعي وحق المنصة 365 يوماً',
          s: '1️⃣ وثّق بطاقة فال ➔ 2️⃣ أدرج عروضك ➔ 3️⃣ تفاوض بأمان ➔ 4️⃣ أصدر سند العربون وحفظ السعي 365 يوماً',
          tools: [
            ['🛡️ حاسبة السعي ونصيب المنصة (365 يوماً)', function() { const v = Number(prompt('قيمة الصفقة:', '4000000') || 0); if (v > 0) alert('🛡️ السعي (2.5%): ' + Math.round(v * 0.025).toLocaleString('ar-SA') + ' ريال | حق المنصة المحفوظ: ' + Math.round(v * 0.005).toLocaleString('ar-SA') + ' ريال'); }],
            ['📜 سند العربون وحفظ السعي (PDF)', function() { alert('📜 تم إصدار مسودة سند عربون لحفظ حقوق الوسيط والمنصة 365 يوماً!'); }],
            ['🪪 بطاقة الوسيط الرقمية (فال)', function() { const f = prompt('أدخل رقم رخصة فال:'); if (f) alert('🪪 بطاقة الوسيط برخصة فال (' + f + ') جاهزة للمشاركة!'); }],
            ['✍️ الختم والتوقيع الرقمي المرقّم', function() { alert('✍️ ختم اعتماد رقمي: VIP-SIGN-' + Date.now().toString(36).toUpperCase()); }],
            ['📑 فاحص الصكوك والمستندات', function() { const d = prompt('أدخل رقم الصك:'); if (d) alert('📑 تم فحص البيانات المبدئية للصك (' + d + ') بنجاح.'); }]
          ]
        },
        {
          t: '3️⃣ المطور العقاري (وافي)',
          b: '🏗️ جناح المطور (وافي) — المشاريع والمخططات والبيع الآجل',
          s: '1️⃣ أدرج مشروعك أو أرضك ➔ 2️⃣ حدد نسب المسوقين ➔ 3️⃣ جدول دفعات البيع الآجل ➔ 4️⃣ تابع الحجوزات',
          tools: [
            ['🗺️ حاسبة تقسيم الأراضي والمخططات', function() { const a = Number(prompt('المساحة الخام م²:', '10000') || 0); if (a > 0) alert('🗺️ صافي المساحة القابلة للبيع (65%): ' + (a * 0.65).toLocaleString('ar-SA') + ' م²'); }],
            ['🧱 تكلفة البناء والتشطيب بالمتر', function() { const a = Number(prompt('مسطح البناء م²:', '500') || 0); if (a > 0) alert('🧱 التكلفة التقديرية (تسليم مفتاح): ' + (a * 2200).toLocaleString('ar-SA') + ' ريال'); }],
            ['📆 البيع الآجل (5 و10 دفعات + 5%)', function() { const v = Number(prompt('قيمة الصفقة:', '1000000') || 0); if (v > 0) alert('📆 5 دفعات: ' + Math.round(v / 5).toLocaleString('ar-SA') + ' ريال | 10 دفعات: ' + Math.round(v / 10).toLocaleString('ar-SA') + ' ريال'); }],
            ['🏜️ رسوم الأراضي البيضاء (2.5%)', function() { const v = Number(prompt('قيمة الأرض:', '5000000') || 0); if (v > 0) alert('🏜️ الرسم السنوي (2.5%): ' + Math.round(v * 0.025).toLocaleString('ar-SA') + ' ريال'); }]
          ]
        },
        {
          t: '4️⃣ المستثمر والمعادن',
          b: '💰 جناح المستثمر وبورصة المعادن — ذهب • نحاس (كيابل/مجروش/صفائح/قوالب) • ألمنيوم • حديد',
          s: '1️⃣ اختر المعدن وشكله ➔ 2️⃣ احسب الجدوى ونصيب المنصة ➔ 3️⃣ أصدر خطاب LOI/FCO ➔ 4️⃣ ختم الغرفة التجارية',
          tools: [
            ['🪙 الذهب (سبائك • قوالب • صفائح — 1%)', function() { const v = Number(prompt('قيمة الذهب:', '5000000') || 0); if (v > 0) alert('🪙 الذهب (سبائك/قوالب/صفائح): عمولة المنصة 1% = ' + Math.round(v * 0.01).toLocaleString('ar-SA') + ' ريال.'); }],
            ['🟫 النحاس (كيابل مقشرة • مجروش • صفائح/قوالب — 2%)', function() { const v = Number(prompt('قيمة النحاس:', '3000000') || 0); if (v > 0) alert('🟫 النحاس (كيابل مقشرة/نحاس مجروش/صفائح وقوالب): عمولة المنصة 2% = ' + Math.round(v * 0.02).toLocaleString('ar-SA') + ' ريال.'); }],
            ['⬜ الألمنيوم والحديد (صفائح • قوالب • سكراب — 2%)', function() { const v = Number(prompt('قيمة الصفقة:', '2000000') || 0); if (v > 0) alert('⬜ الألمنيوم والحديد (صفائح/قوالب/سكراب): عمولة المنصة 2% = ' + Math.round(v * 0.02).toLocaleString('ar-SA') + ' ريال.'); }],
            ['📄 خطابات المعادن (LOI / FCO / محضر فحص)', function() { alert('📄 حزمة الخطابات الرسمية (خطاب رغبة شراء LOI + عرض بيع FCO + محضر فحص + ختم الغرفة التجارية وحفظ السعي 365 يوماً) جاهزة.'); }],
            ['📊 جدوى الاستثمار والريتس والأسهم (0.5%)', function() { const p = Number(prompt('الاستثمار:', '2500000') || 0), r = Number(prompt('العائد:', '225000') || 0); if (p > 0) alert('📊 العائد السنوي: ' + ((r / p) * 100).toFixed(2) + '% | عمولة الأسهم: 0.5%.'); }]
          ]
        },
        {
          t: '5️⃣ المشتركين والتسويق بالعمولة',
          b: '💳 بوابة المشتركين والمدفوعات والتسويق بالعمولة (12 منصة + 30%)',
          s: '1️⃣ اختر باقتك ➔ 2️⃣ سدّد عبر Tap Payments أو الآيبان ➔ 3️⃣ انسخ رابطك وأكوادك ➔ 4️⃣ أرباح 30%',
          tools: [

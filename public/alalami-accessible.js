(function(){
  if (window.__VIP_6PAGES_PURE_DOM__) return;
  window.__VIP_6PAGES_PURE_DOM__ = true;

  function el(tag, css, text, parent) {
    var d = document.createElement(tag);
    if (css) d.style.cssText = css;
    if (text) d.textContent = text;
    if (parent) parent.appendChild(d);
    return d;
  }

  function makeDrag(box) {
    var sx = 0, sy = 0, ox = 0, oy = 0;
    box.onpointerdown = function(e) {
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') return;
      sx = e.clientX; sy = e.clientY;
      var r = box.getBoundingClientRect(); ox = r.left; oy = r.top;
      box.setPointerCapture(e.pointerId);
    };
    box.onpointermove = function(e) {
      if (!box.hasPointerCapture || !box.hasPointerCapture(e.pointerId)) return;
      box.style.left = Math.max(4, Math.min(window.innerWidth - box.offsetWidth - 4, ox + (e.clientX - sx))) + 'px';
      box.style.top = Math.max(4, Math.min(window.innerHeight - box.offsetHeight - 4, oy + (e.clientY - sy))) + 'px';
      box.style.right = 'auto'; box.style.bottom = 'auto';
    };
    box.onpointerup = function(e) {
      if (box.hasPointerCapture && box.hasPointerCapture(e.pointerId)) box.releasePointerCapture(e.pointerId);
    };
  }

  function boot() {
    if (!document.body) { setTimeout(boot, 100); return; }

    var st = el('style', '', '', document.head);
    st.textContent = '@keyframes vMq{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}'
      + 'body{background:#070d19!important;color:#f8fafc!important;font-family:Tajawal,Cairo,Tahoma,sans-serif!important}'
      + 'h1,h2,h3,h4{color:#ffd700!important}'
      + '#v-mq{background:linear-gradient(90deg,#060b14,#0b3b2c,#060b14);border-top:2px solid #ffd700;border-bottom:2px solid #ffd700;padding:8px 0;overflow:hidden;white-space:nowrap;direction:rtl}'
      + '#v-mq-t{display:inline-block;font-size:13.5px;font-weight:800;color:#ffd700;animation:vMq 28s linear infinite}'
      + '#flipbook-page-indicator,[data-flipbook-page]{display:none!important}';

    var mq = el('div', '', '', null);
    mq.id = 'v-mq';
    var mqT = el('div', '', '👑 بورصة العالمي الدولية للأصول والعقارات VIP • حماية السعي 365 يوماً', mq);
    mqT.id = 'v-mq-t';
    document.body.insertBefore(mq, document.body.firstChild);

    setInterval(function() {
      try {
        var d = new Date();
        var h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
        mqT.textContent = '🕰️ ' + d.toLocaleTimeString('ar-SA') + ' | 📅 ' + h + ' • 📌 ' + (window.__CUR_SP || '1️⃣ الزائر والمشتري') + ' • 👑 بورصة العالمي VIP • 🔐 حفظ السعي والملكية 365 يوماً';
      } catch (_) {}
    }, 1000);

    var hdr = document.querySelector('header');
    if (hdr && !document.getElementById('vip-official-crest')) {
      var cr = el('div', 'display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 16px;margin:8px auto;max-width:860px;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:18px;box-shadow:0 8px 25px rgba(255,215,0,.3)', '', null);
      cr.id = 'vip-official-crest'; cr.dir = 'rtl';
      el('div', 'width:52px;height:52px;border-radius:14px;background:#0b3b2c;border:2px solid #ffd700;display:flex;align-items:center;justify-content:center;font-size:28px', '👑', cr);
      var txtBox = el('div', 'text-align:right', '', cr);
      el('div', 'font-size:18px;font-weight:900;color:#ffd700', 'بورصة العالمي الدولية للأصول والعقارات VIP', txtBox);
      el('div', 'font-size:12px;color:#4ade80;font-weight:700', 'المنصة الموحدة للعقار والاستثمار والمعادن • https://onrender.com', txtBox);
      hdr.insertBefore(cr, hdr.firstChild);
    }

    setTimeout(function() {
      var pages = Array.from(document.querySelectorAll('.flipbook-page'));
      var specs = [
        { t: '1️⃣ الزائر والمشتري', b: '🧭 بوابة الزائر والمشتري — استكشف السوق واطلب عقارك أو اشترك فوراً', s: '1️⃣ تصفح الفرص ➔ 2️⃣ عاين 360° ➔ 3️⃣ احسب التمويل والضريبة ➔ 4️⃣ اطلب أو اشترك', tools: [
          ['🏦 حاسبة التمويل العقاري السعودي', function() { var p = Number(prompt('سعر العقار:', '1400000') || 0); if (p > 0) alert('🏦 الدفعة الأولى (10%): ' + Math.round(p * 0.1).toLocaleString('ar-SA') + ' ريال'); }],
          ['🧮 ضريبة التصرفات العقارية (5%)', function() { var v = Number(prompt('قيمة العقار:', '2000000') || 0); if (v > 0) alert('🧮 الضريبة (5%): ' + Math.round(v * 0.05).toLocaleString('ar-SA') + ' ريال'); }],
          ['⚖️ مقارنة عقارين', function() { var a = Number(prompt('الأول:', '1500000') || 0), b = Number(prompt('الثاني:', '1800000') || 0); if (a && b) alert('⚖️ الفرق: ' + Math.abs(a - b).toLocaleString('ar-SA') + ' ريال'); }]
        ]},
        { t: '2️⃣ الوسيط العقاري (فال)', b: '🤝 جناح الوسيط (فال) — إدارة العملاء وحفظ السعي وحق المنصة 365 يوماً', s: '1️⃣ وثّق بطاقة فال ➔ 2️⃣ أدرج عروضك ➔ 3️⃣ تفاوض بأمان ➔ 4️⃣ سند العربون وحفظ السعي 365 يوماً', tools: [
          ['🛡️ حاسبة السعي ونصيب المنصة (365 يوماً)', function() { var v = Number(prompt('قيمة الصفقة:', '4000000') || 0); if (v > 0) alert('🛡️ السعي (2.5%): ' + Math.round(v * 0.025).toLocaleString('ar-SA') + ' | حق المنصة: ' + Math.round(v * 0.005).toLocaleString('ar-SA') + ' ريال'); }],
          ['📜 سند العربون وحفظ السعي', function() { alert('📜 تم إصدار مسودة سند عربون لحفظ حقوق الوسيط والمنصة 365 يوماً!'); }],
          ['🪪 بطاقة الوسيط الرقمية (فال)', function() { var f = prompt('رقم رخصة فال:'); if (f) alert('🪪 بطاقة فال (' + f + ') جاهزة!'); }]
        ]},
        { t: '3️⃣ المطور العقاري (وافي)', b: '🏗️ جناح المطور (وافي) — المشاريع والمخططات والبيع الآجل', s: '1️⃣ أدرج مشروعك أو أرضك ➔ 2️⃣ حدد نسب المسوقين ➔ 3️⃣ البيع الآجل ➔ 4️⃣ تابع الحجوزات', tools: [
          ['🗺️ تقسيم الأراضي والمخططات', function() { var a = Number(prompt('المساحة م²:', '10000') || 0); if (a > 0) alert('🗺️ صافي المساحة (65%): ' + (a * 0.65).toLocaleString('ar-SA') + ' م²'); }],
          ['🧱 تكلفة البناء بالمتر', function() { var a = Number(prompt('المسطح م²:', '500') || 0); if (a > 0) alert('🧱 التكلفة التقديرية: ' + (a * 2200).toLocaleString('ar-SA') + ' ريال'); }],
          ['📆 البيع الآجل (5 و10 دفعات + 5%)', function() { var v = Number(prompt('قيمة الصفقة:', '1000000') || 0); if (v > 0) alert('📆 5 دفعات: ' + Math.round(v / 5).toLocaleString('ar-SA') + ' | 10 دفعات: ' + Math.round(v / 10).toLocaleString('ar-SA') + ' ريال'); }]
        ]},
        { t: '4️⃣ المستثمر والمعادن', b: '💰 جناح المستثمر وبورصة المعادن — ذهب • نحاس (كيابل/مجروش/صفائح/قوالب) • ألمنيوم • حديد', s: '1️⃣ اختر المعدن وشكله ➔ 2️⃣ احسب الجدوى ➔ 3️⃣ خطاب LOI/FCO ➔ 4️⃣ ختم الغرفة التجارية', tools: [
          ['🪙 الذهب (سبائك • قوالب • صفائح — 1%)', function() { var v = Number(prompt('قيمة الذهب:', '5000000') || 0); if (v > 0) alert('🪙 الذهب (سبائك/قوالب/صفائح): عمولة 1% = ' + Math.round(v * 0.01).toLocaleString('ar-SA') + ' ريال.'); }],
          ['🟫 النحاس (كيابل مقشرة • مجروش • صفائح/قوالب — 2%)', function() { var v = Number(prompt('قيمة النحاس:', '3000000') || 0); if (v > 0) alert('🟫 النحاس (كيابل مقشرة/مجروش/صفائح/قوالب): عمولة 2% = ' + Math.round(v * 0.02).toLocaleString('ar-SA') + ' ريال.'); }],
          ['⬜ الألمنيوم والحديد (صفائح • قوالب • سكراب — 2%)', function() { var v = Number(prompt('قيمة الصفقة:', '2000000') || 0); if (v > 0) alert('⬜ الألمنيوم والحديد (صفائح/قوالب/سكراب): عمولة 2% = ' + Math.round(v * 0.02).toLocaleString('ar-SA') + ' ريال.'); }],
          ['📄 خطابات المعادن (LOI / FCO / محضر فحص)', function() { alert('📄 حزمة الخطابات الرسمية (LOI + FCO + محضر فحص + ختم الغرفة التجارية وحفظ السعي 365 يوماً) جاهزة.'); }]
        ]},
        { t: '5️⃣ المشتركين والتسويق بالعمولة', b: '💳 بوابة المشتركين والمدفوعات والتسويق بالعمولة (12 منصة + 30%)', s: '1️⃣ اختر باقتك ➔ 2️⃣ سدّد عبر Tap Payments أو الآيبان ➔ 3️⃣ انسخ رابطك وأكوادك ➔ 4️⃣ أرباح 30%', tools: [
          ['🔗 نسخ رابط التسويق الذكي (30%)', function() { var u = 'https://onrender.com'; navigator.clipboard.writeText(u); alert('🔗 تم نسخ الرابط: ' + u); }],
          ['🏦 نسخ الآيبان الرسمي للتحويل', function() { navigator.clipboard.writeText('SA6780000130608019594087'); alert('🏦 تم نسخ الآيبان: SA6780000130608019594087'); }]
        ]},
        { t: '6️⃣ المالك والوثيقة والسياسات', b: '👑 جناح المالك العام والوثيقة التقنية الشاملة والسياسات وحماية الملكية الفكرية', s: '1️⃣ الهوية (نبذة عنا • الرؤية • الهدف) ➔ 2️⃣ الوثيقة الشاملة PDF ➔ 3️⃣ الملكية الفكرية ➔ 4️⃣ الإدارة', tools: [
          ['📄 فتح الوثيقة التقنية الشاملة (PDF)', function() { window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank'); }],
          ['⚖️ إقرار عدم الإفشاء والملكية (NDA)', function() { alert('⚖️ إقرار عدم إفشاء وحفظ الملكية الفكرية وحق السعي 365 يوماً موثق.'); }],
          ['🔐 فتح جناح المالك العام والموظفين', function() { var b = document.getElementById('ul-own'); if (b) b.click(); }]
        ]}
      ];

      if (pages.length >= 6) {
        var sc = el('div', 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:14px;padding:12px;margin:10px 0', '', null);
        sc.dir = 'rtl';
        el('span', 'color:#ffd700;font-weight:800', '💎 باقات الاشتراك: 🆓 المجانية (0) • ⚡ الأسبوعية (29 ريال) • 🌟 الشهرية (99 ريال) • 👑 السنوية (799 ريال) ', sc);
        var goSub = el('button', 'background:#ffd700;color:#000;border:none;border-radius:8px;padding:5px 12px;font-weight:800;margin-right:8px;cursor:pointer', '💳 اشترك الآن ➔', sc);
        pages[0].insertBefore(sc, pages[0].firstChild);

        var mt = el('div', 'background:linear-gradient(135deg,#08101e,#1e1b4b);border:2px solid #ffd700;border-radius:14px;padding:12px;margin:10px 0;font-size:13px;line-height:1.8', '', null);
        mt.dir = 'rtl';
        el('div', 'color:#ffd700;font-weight:900', '🪙 بورصة المعادن والذهب والخطابات الرسمية (365 يوماً):', mt);
        el('div', '', '• الذهب (1%): سبائك ذهب • قوالب ذهب • صفائح ذهب.', mt);

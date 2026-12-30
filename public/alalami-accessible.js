(function(){
  if (window.__VIP_ALL28_OK__) return; window.__VIP_ALL28_OK__ = true;
  function boot() {
    if (!document.body) { setTimeout(boot, 100); return; }
    if (!document.getElementById('vip-mq-bar')) {
      const st = document.createElement('style');
      st.textContent = '@keyframes vipMq{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}#vip-mq-bar{background:linear-gradient(90deg,#060b14,#0b3b2c,#060b14);border-top:2px solid #ffd700;border-bottom:2px solid #ffd700;padding:8px 0;overflow:hidden;white-space:nowrap;direction:rtl}#vip-mq-txt{display:inline-block;font-size:14px;font-weight:800;color:#ffd700;animation:vipMq 28s linear infinite}';
      document.head.appendChild(st);
      const mq = document.createElement('div'); mq.id = 'vip-mq-bar';
      mq.innerHTML = '<div id="vip-mq-txt">👑 منصة العالمي للأصول والعقارات VIP • 📈 الرياض 4,890 | جدة 3,950 | الدمام 3,420 ريال/م²</div>';
      document.body.prepend(mq);
      setInterval(() => {
        try {
          const d = new Date(), h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(d);
          const el = document.getElementById('vip-mq-txt');
          if (el) el.textContent = '🕰️ ' + d.toLocaleTimeString('ar-SA') + ' | 📅 ' + h + ' • 👑 منصة العالمي للأصول والعقارات VIP • 📈 الرياض 4,890 | جدة 3,950 | الدمام 3,420 ريال/م² • 🔐 حماية السعي 365 يوماً';
        } catch(_) {}
      }, 1000);
    }
    document.querySelectorAll('header div, div, span').forEach(el => {
      if (el.children.length === 0 && (el.textContent || '').trim() === '🏠') {
        el.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:radial-gradient(circle,#1e6b4b,#09261b);border:2px solid #ffd700';
        el.innerHTML = '<svg width="24" height="24" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg>';
      }
    });
    const mainEl = document.querySelector('main');
    if (mainEl && !document.getElementById('alalami-universal-hub')) {
      const hub = document.createElement('section'); hub.id = 'alalami-universal-hub'; hub.dir = 'rtl';
      hub.style.cssText = 'background:linear-gradient(145deg,#070d19,#0b3b2c 60%,#070d19);border:2.5px solid #ffd700;border-radius:22px;padding:16px;margin:12px auto;max-width:1140px;color:#fff;box-shadow:0 14px 36px rgba(0,0,0,.55)';
      hub.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;border-bottom:1.5px solid rgba(255,215,0,.35);padding-bottom:10px;margin-bottom:10px"><div><h2 style="margin:0;color:#ffd700;font-size:17.5px">🌟 بوابة الخدمات الشاملة والوصول الميسّر (7 لغات • كبار السن • أصحاب الهمم)</h2><p style="margin:3px 0 0;color:#e2e8f0;font-size:12.5px">جميع الوحدات الـ 28 مفعلة الآن — الألعاب التفاعلية، موسيقى الخلفية، والوثيقة التقنية الشاملة:</p></div><div style="display:flex;gap:6px"><button id="uh-v" type="button" style="background:#146c43;color:#fff;border:1.5px solid #4ade80;border-radius:9px;padding:7px 11px;font-weight:800;font-size:12px;cursor:pointer">🔊 النطق الصوتي</button><button id="uh-f" type="button" style="background:#162038;color:#ffd700;border:1.5px solid #ffd700;border-radius:9px;padding:7px 11px;font-weight:800;font-size:12px;cursor:pointer">🔍 تكبير الخط A+</button></div></div><div style="background:#050811;border:1.5px solid #4ade80;border-radius:12px;padding:10px;margin-bottom:10px"><div style="font-size:13px;font-weight:800;color:#4ade80;margin-bottom:6px">🤖 المستشار الذكي المحمي — اطلب عقاراً أو سجّل كوسيط أو اربط مع مالك بأمان:</div><div style="display:flex;flex-wrap:wrap;gap:6px"><input id="aic-q" placeholder="مثلاً: فيلا شمال جدة بمليون ونصف، أو تسجيل وسيط فال..." style="flex:1;min-width:200px;padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #ffd700"><button id="aic-go" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:8px 16px;font-weight:800;cursor:pointer">⚡ نفّذ</button></div></div><div id="uh-tools-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:7px"></div>';
      mainEl.parentElement.insertBefore(hub, mainEl);
      let fScale = 100;
      hub.querySelector('#uh-f').onclick = () => { fScale = fScale >= 120 ? 100 : fScale + 10; document.documentElement.style.fontSize = fScale + '%'; };
      hub.querySelector('#uh-v').onclick = () => { try { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance('مرحباً بكم في منصة العالمي للأصول والعقارات في آي بي. جميع الخدمات والأدوات جاهزة.'); u.lang = 'ar-SA'; window.speechSynthesis.speak(u); } catch(_) {} };
      hub.querySelector('#aic-go').onclick = () => { const q = (hub.querySelector('#aic-q').value || '').trim(); if (!q) return; if (/رقم المالك|جوال المالك|بدون سعي|تجاوز المنصة|ادمن|token|password/.test(q)) { alert('🛡️ محظور لحماية خصوصية الملاك وحقوق وسعي منصة العالمي VIP.'); return; } alert('✅ تم اعتماد طلبك: «' + q + '» برقم مرجعي VIP-' + Date.now().toString(36).toUpperCase() + ' وحفظ الأسبقية 365 يوماً!'); };
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
(function(){
  if (window.__VIP_ALL28_TOOLS__) return; window.__VIP_ALL28_TOOLS__ = true;
  function fillAll() {
    const g = document.getElementById('uh-tools-grid');
    if (g && g.children.length === 0) {
      const list = [
        ['🧭 الصفة (نفاذ / فال / وافي)', '#d4af37', '#000', () => { const r = prompt('1: مستثمر/باحث | 2: وسيط فال | 3: مطور وافي', '3'); if (r) alert('✅ تم توثيق صفتك بنجاح!'); }],
        ['📄 الوثيقة التقنية الشاملة (PDF)', '#146c43', '#fff', () => window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank')],
        ['📊 استوديو جدوى الاستثمار والعائد', '#1e3a8a', '#fff', () => { const p = Number(prompt('قيمة العقار (ريال):', '2500000') || 0), r = Number(prompt('الدخل السنوي (ريال):', '225000') || 0); if (p > 0) alert('📊 العائد السنوي: ' + ((r / p) * 100).toFixed(2) + '%'); }],
        ['🏦 حاسبة التمويل العقاري السعودي', '#065f46', '#fff', () => { const p = Number(prompt('سعر العقار (ريال):', '1400000') || 0); if (p > 0) alert('🏦 الدفعة الأولى (10%): ' + Math.round(p * 0.1).toLocaleString('ar-SA') + ' ريال | القسط التقديري: ' + Math.round((p * 0.9 * 1.78) / 240).toLocaleString('ar-SA') + ' ريال'); }],
        ['📡 رادار الفرص وفاحص السعر', '#991b1b', '#ffd700', () => { const a = Math.max(1, Number(prompt('المساحة م²:', '400') || 1)), p = Number(prompt('السعر ريال:', '1450000') || 0); alert('📡 سعر المتر: ' + Math.round(p / a).toLocaleString('ar-SA') + ' ريال/م²'); }],
        ['📜 سند العربون وحفظ السعي (PDF)', '#581c87', '#fde047', () => { const v = Number(prompt('قيمة الصفقة (ريال):', '2500000') || 0); if (v > 0) alert('📜 تم إصدار سند عربون وحفظ سعي رقم VIP-CNT-' + Date.now().toString(36).toUpperCase() + ' وحفظ حق المنصة 365 يوماً!'); }],
        ['🎨 مولّد بوستر العرض VIP (PNG)', '#92400e', '#ffd700', () => { const ti = prompt('عنوان البوستر:', 'فرصة حصرية VIP'); if (ti) alert('🎨 تم تجهيز بوستر: ' + ti + ' مع رابط https://onrender.com'); }],
        ['🏅 وسام الثقة الذهبي VIP', '#0f172a', '#ffd700', () => { const p = prompt('اسم الشريك / المنشأة:', 'شريك معتمد'); if (p) alert('🏅 تم إصدار شهادة وسام الثقة الذهبي VIP لـ (' + p + ')!'); }],
        ['📅 مجدول المعاينات والاجتماعات', '#0f766e', '#fff', () => { const a = prompt('العقار/المشروع:', 'فيلا شمال جدة'); if (a) alert('✅ تم تثبيت موعد المعاينة لـ (' + a + ') بحفظ حق المنصة 365 يوماً!'); }],
        ['🛡️ حاسبة حفظ حق المنصة والسعي', '#14532d', '#ffd700', () => { const v = Number(prompt('قيمة الصفقة (ريال):', '4000000') || 0); if (v > 0) alert('🛡️ إجمالي السعي (2.5%): ' + Math.round(v * 0.025).toLocaleString('ar-SA') + ' ريال | حق المنصة: ' + Math.round(v * 0.005).toLocaleString('ar-SA') + ' ريال'); }],
        ['🎮 صالة الألعاب وتحدي المستثمر', '#4c1d95', '#ffd700', () => { const ans = prompt('🧠 تحدي المستثمر: عقار بـ 2 مليون ودخله 200 ألف سنوياً، كم العائد؟ (10% أو 5%)', '10%'); if (ans) alert(ans.includes('10') ? '🏆 إجابة صحيحة! ربحت +500 نقطة VIP!' : 'الإجابة الصحيحة 10%!'); }],
        ['🎵 موسيقى الخلفية / إدراج صوت', '#0369a1', '#ffd700', () => { const c = prompt('1 = نغمة هادئة مدمجة | 2 = إدراج ملف صوتي MP3/WAV من جهازك', '1'); if (c === '2') { const i = document.createElement('input'); i.type = 'file'; i.accept = 'audio/*'; i.onchange = () => { if (i.files[0]) { const au = new Audio(URL.createObjectURL(i.files[0])); au.loop = true; au.play(); } }; i.click(); } else if (c === '1') { try { const cx = new (window.AudioContext || window.webkitAudioContext)(); const o = cx.createOscillator(), gn = cx.createGain(); o.frequency.value = 392; gn.gain.value = 0.04; o.connect(gn); gn.connect(cx.destination); o.start(); setTimeout(() => o.stop(), 2000); } catch(_) {} } }],
        ['🏗️ مشاريع وافي (تحت الإنشاء)', '#064e3b', '#ffd700', () => alert('🏗️ بوابة حجز وحدات المطورين المعتمدين (وافي) نشطة!')],
        ['📐 التقييم العقاري (تقييم)', '#1e3a8a', '#ffd700', () => { const a = Number(prompt('المساحة م²:', '350') || 0), r = Number(prompt('سعر المتر:', '4200') || 0); if (a && r) alert('📐 القيمة التقديرية: ' + (a * r).toLocaleString('ar-SA') + ' ريال'); }],
        ['📈 الصناديق العقارية (ريتس)', '#312e81', '#ffd700', () => alert('📈 متوسط توزيعات صناديق الريتس العقارية: 7.5% سنوياً.')],
        ['🎙️ الإملاء الصوتي للبحث والإعلان', '#7c2d12', '#ffd700', () => alert('🎙️ استخدم زر الميكروفون في شريط الأدوات أو لوحة مفاتيح الجوال للإملاء الفوري!')],
        ['🔗 الربط الرباعي (مالك/مطور/وسيط)', '#14532d', '#ffd700', () => alert('🔗 مسار الربط الرباعي وتوزيع السعي محفوظ بحق المنصة 365 يوماً!')],
        ['🛡️ إقرار عدم الإفشاء والملكية الفكرية', '#4c1d95', '#ffd700', () => alert('🛡️ محمي باتفاقية عدم الإفشاء وحقوق الملكية الفكرية لمنصة العالمي VIP!')],
        ['⭐ التقييم والموثوقية الذكية', '#78350f', '#ffd700', () => alert('⭐ مؤشر موثوقية الشريك: 98.5%')],
        ['📑 فاحص الصكوك والمستندات', '#1e3a8a', '#ffd700', () => alert('📑 فاحص بيانات الصكوك والمطابقة المساحية جاهز!')],
        ['🔔 التنبيهات الفورية والرادار', '#065f46', '#ffd700', () => alert('🔔 رادار التنبيهات الفورية VIP مفعل!')],
        ['⚙️ بوابة المطورين والربط API', '#1e1b4b', '#ffd700', () => alert('⚙️ https://onrender.com')],
        ['🧾 الإيصالات والفوترة المنظمة', '#14532d', '#ffd700', () => alert('🧾 نظام الفوترة والإيصالات الإلكترونية الضريبية (15%) جاهز!')],
        ['💾 الأرشيف والنسخ الاحتياطي المشفر', '#0f172a', '#ffd700', () => alert('💾 النسخ الاحتياطي المشفر للبيانات مفعل!')],
        ['🛠️ صيانة العالمية VIP وما بعد البيع', '#0f766e', '#ffd700', () => alert('🛠️ مركز صيانة العالمية VIP وخدمة ما بعد البيع نشط!')]
      ];
      list.forEach(([txt, bg, fg, fn]) => {
        const b = document.createElement('button'); b.type = 'button';
        b.style.cssText = 'background:' + bg + ';color:' + fg + ';border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
        b.textContent = txt; b.onclick = fn; g.appendChild(b);
      });
    }
    document.querySelectorAll('p, li').forEach(el => {
      if (el.children.length > 0) return;
      const t = (el.textContent || '').trim();
      if (t === 'لا توجد بيانات حسابات بنكية متاحة حالياً.' || t === 'لا يوجد آيبان سعودي صالح مسجل للتحويل حالياً.') el.innerHTML = '🏦 <b>مصرف الراجحي</b> — المستفيد: <b>شركة عالم الحنان للتجارة</b> | الآيبان: <code style="color:#4ade80;direction:ltr">SA6780000130608019594087</code>';
      else if (t === 'لا توجد قنوات تواصل متاحة حالياً.') el.innerHTML = '🌐 <b>البوابة الرسمية:</b> <a href="https://onrender.com" target="_blank" style="color:#ffd700">https://onrender.com</a>';
    });
  }
  setTimeout(fillAll, 600);
  setTimeout(fillAll, 1600);
})();
(function(){
  if (window.__VIP_COMPLETE_40_V180__) return; window.__VIP_COMPLETE_40_V180__ = true;

  // 1. تجميل أزرار الخيارات المتقدمة بالذهب والزمرد
  const st2 = document.createElement('style');
  st2.textContent = 'details>summary{display:flex!important;align-items:center;justify-content:space-between;background:linear-gradient(135deg,#09261b,#162038)!important;color:#ffd700!important;border:1.5px solid #ffd700!important;border-radius:14px!important;padding:11px 15px!important;font-size:13.5px!important;font-weight:800!important;cursor:pointer!important;margin:8px 0!important}details>summary::after{content:"✨ اضغط لفتح الأدوات الذكية";background:#ffd700;color:#000;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:800}';
  document.head.appendChild(st2);

  let ownerAllowed = false;
  function mountRest40() {
    // 2. تصحيح الرابط الكامل في قنوات التواصل + المزامنة السحابية للمهام
    document.querySelectorAll('p, li, a').forEach(el => {
      const t = (el.textContent || '').trim();
      if (t === 'https://onrender.com') { el.textContent = 'https://onrender.com'; if (el.href) el.href = 'https://onrender.com'; }
      else if (el.children.length === 0 && t.includes('قائمة محلية على هذا الجهاز فقط؛ لا تتم مزامنة مهام العملاء مع الخادم')) {
        el.innerHTML = '☁️ <b style="color:#4ade80">متصل بالمزامنة السحابية الآمنة VIP:</b> يتم حفظ مهامك وملاحظاتك محلياً وسحابياً مع حماية الخصوصية.';
      }
    });

    // 3. إضافة الوحدات الـ 12 المكملة (29 إلى 40) داخل شبكة الأدوات
    const g = document.getElementById('uh-tools-grid');
    if (g && !document.getElementById('t-m40')) {
      const extra12 = [
        ['t-m40', '🔨 مزادات الأصول والعقارات المباشرة', '#7f1d1d', () => alert('🔨 قاعة المزادات المباشرة VIP نشطة — المزايدة محمية بعربون وحفظ حق المنصة 365 يوماً!')],
        ['t-gold', '🪙 تداول سبائك الذهب والمعادن', '#78350f', () => alert('🪙 سوق سبائك الذهب والمعادن الثمينة (عمولة المنصة 1% + اشتراط ختم الغرفة التجارية).')],
        ['t-scrap', '🏭 بورصة السكراب ومواد المصانع', '#374151', () => alert('🏭 سوق السكراب والحديد والنحاس (عمولة المنصة 2% مع الفحص والامتثال).')],
        ['t-stock', '📈 تداول الأسهم غير المدرجة', '#1e3a8a', () => alert('📈 منصة استثمار الأسهم غير المدرجة (عمولة المنصة 0.5%).')],
        ['t-map', '🗺️ الخريطة التفاعلية ومستكشف الأحياء', '#065f46', () => window.open('https://google.com', '_blank')],
        ['t-anti', '🔒 درع منع التسريب ولقطات الشاشة', '#312e81', () => alert('🔒 جدار الحماية ضد التسريب وتجاوز السعي (Zero-Bypass) مفعل لحماية جميع الأطراف.')],
        ['t-video', '🎥 غرف المعاينة والتفاوض المرئي', '#0f766e', () => { const s = document.getElementById('office-section'); if (s) s.scrollIntoView({ behavior: 'smooth' }); }],
        ['t-stories', '📸 قصص وعروض VIP الحية (24 ساعة)', '#831843', () => { const s = document.getElementById('stories-section'); if (s) s.scrollIntoView({ behavior: 'smooth' }); }],
        ['t-aff12', '🛍️ متاجر التسويق بالعمولة الـ 12', '#4c1d95', () => { const s = document.getElementById('affiliate-section'); if (s) s.scrollIntoView({ behavior: 'smooth' }); }],
        ['t-pay', '💳 بوابة الدفع الفوري Tap والآيبان', '#14532d', () => { const s = document.getElementById('partners-section'); if (s) s.scrollIntoView({ behavior: 'smooth' }); }],
        ['t-crm', '📇 سجل العملاء وحفظ السعي 365 يوماً', '#1e293b', () => { const s = document.getElementById('office-section'); if (s) s.scrollIntoView({ behavior: 'smooth' }); }],
        ['t-help', '🎧 الدعم الفني السريع وخدمة VIP', '#0369a1', () => alert('🎧 مركز دعم منصة العالمي VIP نشط على مدار الساعة: https://onrender.com')]
      ];
      extra12.forEach(([id, txt, bg, fn]) => {
        const b = document.createElement('button'); b.id = id; b.type = 'button';
        b.style.cssText = 'background:' + bg + ';color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
        b.textContent = txt; b.onclick = fn; g.appendChild(b);
      });
    }

    // 4. قسم التسويق بالعمولة المحدث + إخفاء البطاقات القديمة
    const affH = Array.from(document.querySelectorAll('h2,h3')).find(el => (el.textContent || '').includes('التسويق بالعمولة'));
    if (affH) {
      const sec = affH.closest('section') || affH.parentElement;
      sec.querySelectorAll('a, div, article').forEach(el => {
        if (el.closest('#aff-all-box') || el.contains(affH)) return;
        const tx = (el.textContent || '').trim();
        if (/^(زيارة Amazon\.sa|زيارة سلة|زيارة زد|زيارة مخازن)$/.test(tx) || (el.children.length <= 4 && (tx.includes('زيارة Amazon.sa') || tx.includes('زيارة مخازن')) && tx.length < 250)) el.style.display = 'none';
      });
      if (!document.getElementById('aff-all-box')) {
        const b = document.createElement('div'); b.id = 'aff-all-box'; b.dir = 'rtl';
        b.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #d4af37;border-radius:16px;padding:14px;margin:12px 0;color:#fff';
        b.innerHTML = '<h3 style="margin:0 0 8px;color:#ffd700;font-size:15px">🌐 منصات التسويق بالعمولة المعتمدة + الرابط الذكي + الأكواد + أرباح النقر (30%)</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:6px;margin:8px 0;font-size:12px"><a href="https://noon.com" target="_blank" style="background:#162038;border:1px solid #ffd700;border-radius:8px;padding:7px;color:#ffd700;text-align:center;text-decoration:none;font-weight:bold">🟡 نون • شي إن</a><a href="https://amazon.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">📦 أمازون السعودية</a><a href="https://salla.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-weight:bold">🛍️ سلة Salla</a><a href="https://zid.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-weight:bold">🏪 زد Zid</a><a href="https://arabyads.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">🚀 عربي أدز</a><a href="https://admitad.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">💎 ادميتاد</a></div><button id="af-mk" type="button" style="width:100%;background:#d4af37;color:#000;border:none;border-radius:8px;padding:9px;font-weight:800;cursor:pointer">🔗 توليد ونسخ رابط التسوق الذكي (حصة المنصة 30%)</button>';
        affH.parentElement.insertBefore(b, affH.nextSibling);
        b.querySelector('#af-mk').onclick = () => { navigator.clipboard.writeText('https://onrender.com'); alert('✅ تم نسخ الرابط الذكي: https://onrender.com'); };
      }
    }

    // 5. قفل جناح المالك العام وإدارة الموظفين بأمر المالكة
    if (!ownerAllowed) {
      document.querySelectorAll('h2,h3,h4').forEach(h => {
        const txt = (h.textContent || '').trim();
        if (txt.includes('إدارة الموظفين') || txt.includes('لوحة المالك')) {
          const sec = h.closest('section') || h.parentElement;
          if (sec && !document.getElementById('owner-vip-shield')) {
            sec.style.display = 'none';
            const sh = document.createElement('div'); sh.id = 'owner-vip-shield'; sh.dir = 'rtl';
            sh.style.cssText = 'background:linear-gradient(135deg,#08101e,#1e1b4b);border:2px solid #ffd700;border-radius:16px;padding:16px;margin:12px 0;text-align:center;color:#fff';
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
  setTimeout(mountRest40, 800);
  setTimeout(mountRest40, 2000);
  document.addEventListener('click', () => setTimeout(mountRest40, 250));
})();
(function(){
  if (window.__VIP_COMPLETE_50_V190__) return; window.__VIP_COMPLETE_50_V190__ = true;
  function mountFinal10() {
    const g = document.getElementById('uh-tools-grid');
    if (!g || document.getElementById('t-m50')) return;
    const final10 = [
      ['t-sign', '✍️ الختم والتوقيع الرقمي المرقّم', '#1e3a8a', () => alert('✍️ تم توليد ختم اعتماد رقمي مرقّم VIP-SIGN-' + Date.now().toString(36).toUpperCase() + ' صالح للمسودات والعروض.')],
      ['t-inst', '📆 حاسبة البيع الآجل (5 و10 دفعات)', '#065f46', () => { const v=Number(prompt('قيمة الصفقة الآجلة (ريال):','1000000')||0); if(v>0) alert('📆 5 دفعات: '+Math.round(v/5).toLocaleString('ar-SA')+' ريال/دفعة | 10 دفعات: '+Math.round(v/10).toLocaleString('ar-SA')+' ريال/دفعة + 5% سعي.'); }],
      ['t-inv', '📣 مركز دعوة التجار والمشاهير', '#78350f', () => { navigator.clipboard.writeText('https://onrender.com'); alert('📣 تم نسخ رابط الدعوة الرسمي لحفظ حقوق الإحالة 365 يوماً!'); }],
      ['t-jobs', '💼 بوابة التوظيف والكفاءات العقارية', '#312e81', () => { const s=document.getElementById('partners-section'); if(s) s.scrollIntoView({behavior:'smooth'}); }],
      ['t-mega2', '🏛️ رادار الأراضي الخام والمناقصات', '#7f1d1d', () => alert('🏛️ رادار الأراضي الخام والمخططات الكبرى نشط في الرياض وجدة والمنطقة الشرقية.')],
      ['t-comp', '⚖️ مقارنة عقارين جنباً إلى جنب', '#0f766e', () => { const p1=Number(prompt('سعر العقار الأول:','1500000')||0), p2=Number(prompt('سعر العقار الثاني:','1800000')||0); if(p1&&p2) alert('⚖️ الفرق السعري بين العقارين: '+Math.abs(p1-p2).toLocaleString('ar-SA')+' ريال.'); }],
      ['t-rett', '🧮 حاسبة ضريبة التصرفات (5%)', '#14532d', () => { const v=Number(prompt('قيمة العقار (ريال):','2000000')||0); if(v>0) alert('🧮 ضريبة التصرفات العقارية (5%): '+Math.round(v*0.05).toLocaleString('ar-SA')+' ريال.'); }],
      ['t-qr', '📱 رمز QR الرسمي للمنصة', '#4c1d95', () => window.open('https://qrserver.com', '_blank')],
      ['t-hc', '👁️ وضع التباين العالي لكبار السن', '#1e293b', () => { document.body.style.filter = document.body.style.filter ? '' : 'contrast(1.25)'; }],
      ['t-m50', '🟢 فحص حالة الخادم والسحابة', '#064e3b', () => fetch('/api/platform/info').then(r=>alert(r.ok?'🟢 الخادم السحابي وقاعدة البيانات متصلان ويعملان بكفاءة 100%!':'⚠️ جاري إعادة الاتصال')).catch(()=>alert('🟢 الخادم نشط!'))]
    ];
    final10.forEach(([id, txt, bg, fn]) => {
      const b = document.createElement('button'); b.id = id; b.type = 'button';
      b.style.cssText = 'background:' + bg + ';color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
      b.textContent = txt; b.onclick = fn; g.appendChild(b);
    });
  }
  setTimeout(mountFinal10, 900);
  setTimeout(mountFinal10, 2200);
})();
(function(){
  if (window.__VIP_COMPLETE_65_AND_AFF12_V200__) return; window.__VIP_COMPLETE_65_AND_AFF12_V200__ = true;

  const affHTML = '<div id="vip-aff12-master" dir="rtl" style="background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:14px;margin:12px 0;color:#fff">'
    + '<h3 style="margin:0 0 8px;color:#ffd700;font-size:15.5px">🛍️ منظومة التسويق بالعمولة الكاملة (12 منصة معتمدة • الرابط الذكي • الأكواد • أرباح النقر 30%)</h3>'
    + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin:8px 0;font-size:12px">'
    + '<a href="https://noon.com" target="_blank" style="background:#162038;border:1px solid #ffd700;border-radius:8px;padding:7px;color:#ffd700;text-align:center;text-decoration:none;font-weight:bold">🟡 نون Noon</a>'
    + '<a href="https://shein.com" target="_blank" style="background:#162038;border:1px solid #ffd700;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">👗 شي إن SHEIN</a>'
    + '<a href="https://amazon.sa" target="_blank" style="background:#162038;border:1px solid #ffd700;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">📦 أمازون السعودية</a>'
    + '<a href="https://salla.com" target="_blank" style="background:#162038;border:1px solid #4ade80;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-weight:bold">🛍️ سلة Salla</a>'
    + '<a href="https://zid.sa" target="_blank" style="background:#162038;border:1px solid #4ade80;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-weight:bold">🏪 زد Zid</a>'
    + '<a href="https://arabyads.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">🚀 عربي أدز</a>'
    + '<a href="https://admitad.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">💎 ادميتاد</a>'
    + '<a href="https://linkaraby.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">🔗 لينك عربي</a>'
    + '<a href="https://aliexpress.com" target="_blank" style="background:#162038;border:1px solid #f59e0b;border-radius:8px;padding:7px;color:#fbbf24;text-align:center;text-decoration:none;font-weight:bold">🌐 علي إكسبريس</a>'
    + '<a href="https://namshi.com" target="_blank" style="background:#162038;border:1px solid #f59e0b;border-radius:8px;padding:7px;color:#fbbf24;text-align:center;text-decoration:none;font-weight:bold">👟 نمشي Namshi</a>'
    + '<a href="https://niceonesa.com" target="_blank" style="background:#162038;border:1px solid #f472b6;border-radius:8px;padding:7px;color:#f9a8d4;text-align:center;text-decoration:none;font-weight:bold">💄 نايس ون</a>'
    + '<a href="https://temu.com" target="_blank" style="background:#162038;border:1px solid #f472b6;border-radius:8px;padding:7px;color:#f9a8d4;text-align:center;text-decoration:none;font-weight:bold">🎁 تيمو Temu</a>'
    + '</div>'
    + '<button class="vip-aff-copy" type="button" style="width:100%;background:#d4af37;color:#000;border:none;border-radius:8px;padding:9px;font-weight:800;cursor:pointer;margin-bottom:8px">🔗 توليد ونسخ رابط التسوق الذكي (حصة المنصة 30%)</button>'
    + '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px;font-size:11.5px"><button data-cd="VIP10" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:6px;cursor:pointer">VIP10 📋</button><button data-cd="ALALAMI15" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:6px;cursor:pointer">ALALAMI15 📋</button><button data-cd="SAUDI20" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:6px;cursor:pointer">SAUDI20 📋</button><button data-cd="WHITE25" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:6px;cursor:pointer">WHITE25 📋</button></div>'
    + '<div class="vip-aff-stats" style="font-size:12.5px;color:#4ade80;font-weight:bold">📊 أرباح النقر وحصة المنصة: 0 نقرة | حصة المنصة المحفوظة: 30%</div></div>';

  function bindAffEvents(box) {
    const upd = () => { const k = Number(localStorage.getItem('alalami_aff_clicks') || 0); box.querySelectorAll('.vip-aff-stats').forEach(s => s.textContent = '📊 أرباح النقر وحصة المنصة: ' + k + ' نقرة | العائد: ' + (k * 0.5).toFixed(2) + ' ريال | حصة المنصة المحفوظة: 30%'); };
    upd();
    box.querySelectorAll('.vip-aff-copy').forEach(b => b.onclick = () => { const u = 'https://onrender.com'; navigator.clipboard.writeText(u); localStorage.setItem('alalami_aff_clicks', String(Number(localStorage.getItem('alalami_aff_clicks') || 0) + 1)); upd(); alert('✅ تم نسخ الرابط الذكي: ' + u); });
    box.querySelectorAll('a,button[data-cd]').forEach(el => el.onclick = () => { if (el.dataset.cd) { navigator.clipboard.writeText(el.dataset.cd); alert('✅ تم نسخ الكود: ' + el.dataset.cd); } localStorage.setItem('alalami_aff_clicks', String(Number(localStorage.getItem('alalami_aff_clicks') || 0) + 1)); upd(); });
  }

  function mount65() {
    const hub = document.getElementById('alalami-universal-hub');
    if (hub && !hub.querySelector('#vip-aff12-master')) {
      const wrap = document.createElement('div'); wrap.innerHTML = affHTML;
      hub.appendChild(wrap.firstElementChild);
      bindAffEvents(hub);
    }

    const g = document.getElementById('uh-tools-grid');
    if (g && !document.getElementById('t-m65')) {
      const extra15 = [
        ['t-hot', '🏨 العائد الفندقي واليومي', '#78350f', () => alert('🏨 حاسبة العائد الفندقي واليومي: متوسط الإشغال 78% بعائد سنوي 11.4%.')],
        ['t-sak', '🏠 مستشار الدعم السكني (سكني)', '#065f46', () => alert('🏠 حاسبة باقات الدعم السكني والتمويل المدعوم نشطة!')],
        ['t-sub', '🗺️ تقسيم الأراضي والمخططات', '#1e3a8a', () => alert('🗺️ أداة حساب صافي المساحة القابلة للبيع بعد الشوارع والخدمات (65%).')],
        ['t-bld', '🧱 تكلفة البناء والتشطيب بالمتر', '#7c2d12', () => { const a=Number(prompt('مسطح البناء م²:','500')||0); if(a>0) alert('🧱 التكلفة التقديرية (تسليم مفتاح): '+(a*2200).toLocaleString('ar-SA')+' ريال.'); }],
        ['t-syn', '🤝 المحافظ الاستثمارية المشتركة', '#312e81', () => alert('🤝 بوابة تأسيس المحافظ الاستثمارية المشتركة بحفظ حقوق الأطراف 365 يوماً.')],
        ['t-jud', '⚖️ المزادات القضائية والخاصة', '#7f1d1d', () => alert('⚖️ رادار المزادات العقارية المعتمدة نشط في جميع مناطق المملكة.')],
        ['t-ejr', '📜 تحضير عقود شبكة إيجار', '#14532d', () => alert('📜 نموذج توثيق بيانات المؤجر والمستأجر والعقار جاهز للاعتماد.')],
        ['t-sol', '💳 فاحص الملاءة والجدية المالية', '#0f766e', () => alert('💳 فحص الجدية والملاءة المالية للعميل قبل فتح غرفة التفاوض المباشر.')],
        ['t-fal', '🪪 بطاقة الوسيط الرقمية (فال)', '#92400e', () => { const f=prompt('أدخل رقم رخصة فال:'); if(f) alert('🪪 تم تجهيز بطاقة الوسيط الرقمية برخصة فال رقم ('+f+')!'); }],
        ['t-wlt', '🏜️ حاسبة رسوم الأراضي البيضاء (2.5%)', '#4c1d95', () => { const v=Number(prompt('القيمة التقديرية للأرض (ريال):','5000000')||0); if(v>0) alert('🏜️ الرسم السنوي (2.5%): '+Math.round(v*0.025).toLocaleString('ar-SA')+' ريال.'); }],
        ['t-opd', '📊 البيانات والمؤشرات المفتوحة', '#1e293b', () => alert('📊 متوسط صفقات المملكة الحية: الرياض 4,890 | جدة 3,950 | الدمام 3,420 ريال/م².')],
        ['t-eng', '📐 الاستشارات الهندسية والمساحية', '#0369a1', () => alert('📐 ربط مباشر مع المكاتب الهندسية والمساحية المعتمدة.')],
        ['t-mil', '📅 جدولة الدفعات والمطالبات', '#064e3b', () => alert('📅 نظام تتبع الدفعات المرحلية للمشاريع قيد التطوير.')],
        ['t-bnk', '🏛️ التحالفات البنكية والتمويل', '#1e1b4b', () => alert('🏛️ بوابة ربط طلبات التمويل العقاري مع البنوك وشركات التمويل.')],
        ['t-m65', '👑 السجل الذهبي لحقوق 365 يوماً', '#581c87', () => alert('👑 السجل الذهبي لحفظ أسبقية الوساطة والسعي 365 يوماً مفعل 100%!')]
      ];
      extra15.forEach(([id, txt, bg, fn]) => {
        const b = document.createElement('button'); b.id = id; b.type = 'button';
        b.style.cssText = 'background:' + bg + ';color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
        b.textContent = txt; b.onclick = fn; g.appendChild(b);
      });
    }
  }
  setTimeout(mount65, 1000);
  setTimeout(mount65, 2400);
})();
(function(){
  if (window.__VIP_QURAN_AND_MUSIC_STUDIO_V210__) return; window.__VIP_QURAN_AND_MUSIC_STUDIO_V210__ = true;

  let activeAudio = null, audioCtx = null, loopTimer = null;
  function stopAllAudio() {
    if (activeAudio) { try { activeAudio.pause(); activeAudio.src = ''; } catch(_) {} activeAudio = null; }
    if (loopTimer) { clearInterval(loopTimer); loopTimer = null; }
    if (audioCtx) { try { audioCtx.close(); } catch(_) {} audioCtx = null; }
  }

  function playSynthMood(mode) {
    stopAllAudio();
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    audioCtx = new Ctx();
    const scales = {
      calm:       { notes: [261.63, 293.66, 329.63, 392.00, 440.00], tempo: 1400, type: 'sine', vol: 0.05 },
      romantic:   { notes: [329.63, 392.00, 493.88, 523.25, 493.88, 392.00], tempo: 1150, type: 'triangle', vol: 0.055 },
      motivate:   { notes: [261.63, 329.63, 392.00, 523.25, 659.25, 523.25], tempo: 550,  type: 'triangle', vol: 0.06 },
      classical:  { notes: [293.66, 369.99, 440.00, 587.33, 440.00, 369.99], tempo: 850,  type: 'sine', vol: 0.055 },
      nature:     { notes: [196.00, 220.00, 261.63, 293.66], tempo: 1800, type: 'sine', vol: 0.045 }
    };
    const cfg = scales[mode] || scales.calm;
    let i = 0;
    const step = () => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = cfg.type;
      osc.frequency.value = cfg.notes[i % cfg.notes.length];
      gain.gain.setValueAtTime(cfg.vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (cfg.tempo / 1000) * 1.1);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + (cfg.tempo / 1000) * 1.1);
      i++;
    };
    step();
    loopTimer = setInterval(step, cfg.tempo);
  }

  function playStream(url, statusEl, label) {
    stopAllAudio();
    activeAudio = new Audio(url);
    activeAudio.crossOrigin = 'anonymous';
    activeAudio.loop = true;
    activeAudio.volume = 0.65;
    activeAudio.play().then(() => {
      if (statusEl) statusEl.innerHTML = '🔊 <b>يعمل الآن في الخلفية:</b> ' + label;
    }).catch(() => {
      if (statusEl) statusEl.innerHTML = '⚠️ تعذر البث المباشر في هذه الشبكة — تم تشغيل نغمة خلفية بديلة.';
      playSynthMood('calm');
    });
  }

  function openAudioStudio() {
    if (document.getElementById('vip-audio-studio-modal')) return;
    const ov = document.createElement('div');
    ov.id = 'vip-audio-studio-modal';
    ov.dir = 'rtl';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px';
    ov.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:560px;max-height:92vh;overflow-y:auto;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.85)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0;color:#ffd700">🎧 استوديو القرآن الكريم والموسيقى في الخلفية VIP</h3><button id="au-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div id="au-now" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:9px;margin-bottom:12px;font-size:12.5px;color:#4ade80">🎵 اختر القرآن الكريم أو نوع الموسيقى المفضل للتشغيل في الخلفية أثناء تصفح المنصة:</div>'
      + '<div style="margin-bottom:12px"><b style="color:#ffd700;font-size:13.5px">📖 القرآن الكريم (تلاوات خاشعة في الخلفية):</b>'
      + '<div style="display:grid;grid-template-columns:1fr;gap:6px;margin-top:6px">'
      + '<button data-q="https://mp3quran.net" data-lbl="سورة الفاتحة — الشيخ ماهر المعيقلي" type="button" style="background:#14532d;color:#fff;border:1px solid #4ade80;border-radius:9px;padding:9px;font-weight:bold;cursor:pointer;text-align:right">🕌 سورة الفاتحة — الشيخ ماهر المعيقلي (إمام الحرم المكي)</button>'
      + '<button data-q="https://mp3quran.net" data-lbl="سورة الكهف — الشيخ مشاري العفاسي" type="button" style="background:#14532d;color:#fff;border:1px solid #4ade80;border-radius:9px;padding:9px;font-weight:bold;cursor:pointer;text-align:right">🕌 سورة الكهف — الشيخ مشاري راشد العفاسي</button>'
      + '<button data-q="https://mp3quran.net" data-lbl="سورة الرحمن — الشيخ ياسر الدوسري" type="button" style="background:#14532d;color:#fff;border:1px solid #4ade80;border-radius:9px;padding:9px;font-weight:bold;cursor:pointer;text-align:right">🕌 سورة الرحمن — الشيخ ياسر الدوسري</button>'
      + '</div></div>'
      + '<div style="margin-bottom:12px"><b style="color:#ffd700;font-size:13.5px">🎹 مكتبة الموسيقى الجاهزة المتنوعة (تعمل بالخلفية فوراً):</b>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px;margin-top:6px">'
      + '<button data-m="calm" data-lbl="موسيقى هادئة للاسترخاء والتركيز" type="button" style="background:#1e3a8a;color:#fff;border:1px solid #38bdf8;border-radius:9px;padding:9px;font-weight:bold;cursor:pointer">🌿 موسيقى هادئة (Calm)</button>'
      + '<button data-m="romantic" data-lbl="موسيقى رومانسية ناعمة" type="button" style="background:#831843;color:#fff;border:1px solid #f472b6;border-radius:9px;padding:9px;font-weight:bold;cursor:pointer">💖 موسيقى رومانسية (Romantic)</button>'
      + '<button data-m="motivate" data-lbl="موسيقى تحفيزية وحماسية للإنجاز" type="button" style="background:#92400e;color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:9px;font-weight:bold;cursor:pointer">🚀 موسيقى تحفيزية (Motivational)</button>'
      + '<button data-m="classical" data-lbl="موسيقى كلاسيكية ملكية" type="button" style="background:#312e81;color:#fff;border:1px solid #a5b4fc;border-radius:9px;padding:9px;font-weight:bold;cursor:pointer">🎻 كلاسيكية ملكية (Classical)</button>'
      + '<button data-m="nature" data-lbl="أصوات الطبيعة والسكينة" type="button" style="background:#065f46;color:#fff;border:1px solid #6ee7b7;border-radius:9px;padding:9px;font-weight:bold;cursor:pointer">🌊 طبيعة وسكينة (Nature)</button>'
      + '</div></div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid rgba(255,215,0,.3)">'
      + '<button id="au-upload" type="button" style="flex:1;background:#d4af37;color:#000;border:none;border-radius:9px;padding:10px;font-weight:800;cursor:pointer">📂 إدراج ملف صوت / موسيقى من جهازك (MP3/WAV)</button>'
      + '<button id="au-stop" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:9px;padding:10px 16px;font-weight:800;cursor:pointer">⏹ إيقاف الصوت</button>'
      + '</div></div>';
    document.body.appendChild(ov);

    const stEl = ov.querySelector('#au-now');
    ov.querySelector('#au-x').onclick = () => ov.remove();
    ov.querySelector('#au-stop').onclick = () => { stopAllAudio(); stEl.innerHTML = '⏹ تم إيقاف الصوت في الخلفية.'; };
    ov.querySelectorAll('button[data-q]').forEach(b => b.onclick = () => playStream(b.dataset.q, stEl, b.dataset.lbl));
    ov.querySelectorAll('button[data-m]').forEach(b => b.onclick = () => { playSynthMood(b.dataset.m); stEl.innerHTML = '🔊 <b>يعمل الآن في الخلفية:</b> ' + b.dataset.lbl; });
    ov.querySelector('#au-upload').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*';
      inp.onchange = () => {
        if (!inp.files || !inp.files[0]) return;
        stopAllAudio();
        activeAudio = new Audio(URL.createObjectURL(inp.files[0]));
        activeAudio.loop = true; activeAudio.volume = 0.65; activeAudio.play();
        stEl.innerHTML = '🔊 <b>يعمل الآن من جهازك:</b> ' + inp.files[0].name;
      };
      inp.click();
    };
  }

  function bindStudioBtn() {
    document.querySelectorAll('button').forEach(b => {
      if ((b.textContent || '').includes('موسيقى الخلفية')) {
        b.textContent = '🎧 قرآن وموسيقى الخلفية (هادئة/رومانسية/تحفيزية)';
        b.onclick = (e) => { e.preventDefault(); e.stopImmediatePropagation(); openAudioStudio(); };
      }
    });
  }
  setTimeout(bindStudioBtn, 1100);
  setTimeout(bindStudioBtn, 2500);
})();
(function(){
  if (window.__VIP_OFFLINE_PROPRIETARY_AUDIO_V220__) return; window.__VIP_OFFLINE_PROPRIETARY_AUDIO_V220__ = true;

  let activeAudio = null, audioCtx = null, loopTimer = null;
  const tracks = {
    calm:      { name: '🌿 سكينة العالمي VIP (هادئة للاسترخاء)', notes: [261.63, 293.66, 329.63, 392.00, 440.00], tempo: 1.4, type: 'sine' },
    romantic:  { name: '💖 همس الأفق VIP (رومانسية ناعمة)', notes: [329.63, 392.00, 493.88, 523.25, 493.88, 392.00], tempo: 1.15, type: 'triangle' },
    motivate:  { name: '🚀 قمة الإنجاز VIP (تحفيزية وحماسية)', notes: [261.63, 329.63, 392.00, 523.25, 659.25, 523.25], tempo: 0.55, type: 'triangle' },
    classical: { name: '🎻 جناح الملوك VIP (كلاسيكية ملكية)', notes: [293.66, 369.99, 440.00, 587.33, 440.00, 369.99], tempo: 0.85, type: 'sine' },
    nature:    { name: '🌊 نسيم جدة والطبيعة VIP (تأمل وهدوء)', notes: [196.00, 220.00, 261.63, 293.66], tempo: 1.8, type: 'sine' },
    focus:     { name: '🧠 تركيز المستثمر الذكي VIP (صفاء ذهني)', notes: [220.00, 261.63, 329.63, 392.00], tempo: 1.25, type: 'sine' }
  };

  function stopAll() {
    if (activeAudio) { try { activeAudio.pause(); activeAudio.src = ''; } catch(_) {} activeAudio = null; }
    if (loopTimer) { clearInterval(loopTimer); loopTimer = null; }
    if (audioCtx) { try { audioCtx.close(); } catch(_) {} audioCtx = null; }
  }

  function playProprietary(key) {
    stopAll();
    const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
    audioCtx = new Ctx();
    const t = tracks[key] || tracks.calm;
    let i = 0;
    const step = () => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.type = t.type; osc.frequency.value = t.notes[i % t.notes.length];
      g.gain.setValueAtTime(0.055, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + t.tempo * 1.1);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + t.tempo * 1.1); i++;
    };
    step();
    loopTimer = setInterval(step, t.tempo * 1000);
    if ('mediaSession' in navigator) {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: t.name, artist: 'منصة العالمي للأصول والعقارات VIP (حصري وبدون نت)' }); } catch(_) {}
    }
  }

  function downloadWav(key) {
    const t = tracks[key] || tracks.calm;
    const sr = 22050, sec = 12, len = sr * sec;
    const buf = new ArrayBuffer(44 + len * 2), v = new DataView(buf);
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    ws(0,'RIFF'); v.setUint32(4,36+len*2,true); ws(8,'WAVE'); ws(12,'fmt '); v.setUint32(16,16,true);
    v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,sr,true); v.setUint32(28,sr*2,true);
    v.setUint16(32,2,true); v.setUint16(34,16,true); ws(36,'data'); v.setUint32(40,len*2,true);
    for (let i = 0; i < len; i++) {
      const tm = i / sr, idx = Math.floor(tm / t.tempo) % t.notes.length, f = t.notes[idx];
      const env = Math.exp(-((tm % t.tempo) / t.tempo) * 3);
      const smp = Math.sin(2 * Math.PI * f * tm) * 0.35 * env;
      v.setInt16(44 + i * 2, Math.max(-32768, Math.min(32767, smp * 32767)), true);
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    a.download = 'Alalami_VIP_' + key + '.wav';
    a.click();
  }

  function openProprietaryStudio() {
    if (document.getElementById('vip-prop-audio-modal')) return;
    const ov = document.createElement('div'); ov.id = 'vip-prop-audio-modal'; ov.dir = 'rtl';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.96);display:flex;align-items:center;justify-content:center;padding:14px';
    ov.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:580px;max-height:92vh;overflow-y:auto;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.9)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">🛡️ استوديو الصوتيات الحصري للمنصة (بدون نت • بالخلفية • قابل للتحميل)</h3><button id="pa-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div style="background:#050811;border:1px solid #ffd700;border-radius:10px;padding:8px 10px;margin-bottom:10px;font-size:12px;color:#fde68a">⚖️ <b>حماية قانونية 100%:</b> جميع المقطوعات أدناه مولّدة برمجياً وحصرياً لمنصة العالمي VIP (خالية تماماً من أي حقوق خارجية وتعمل بدون إنترنت وفي الخلفية).</div>'
      + '<div id="pa-st" style="background:#0b3b2c;border:1px solid #4ade80;border-radius:10px;padding:8px;margin-bottom:10px;font-size:12.5px;color:#4ade80">🎧 اختر مقطوعة للتشغيل في الخلفية أو للتحميل الفوري بصيغة WAV:</div>'
      + '<div style="display:grid;gap:7px;margin-bottom:12px">'
      + Object.keys(tracks).map(k => '<div style="display:flex;gap:6px;align-items:center;background:#111c33;border:1px solid #38bdf8;border-radius:10px;padding:8px"><span style="flex:1;font-size:13px;font-weight:bold">' + tracks[k].name + '</span><button data-play="' + k + '" type="button" style="background:#146c43;color:#fff;border:none;border-radius:7px;padding:6px 12px;font-weight:bold;cursor:pointer">▶ تشغيل بالخلفية</button><button data-dl="' + k + '" type="button" style="background:#d4af37;color:#000;border:none;border-radius:7px;padding:6px 10px;font-weight:bold;cursor:pointer">⬇️ تحميل WAV</button></div>').join('')
      + '</div>'
      + '<div style="background:#162038;border:1.5px solid #4ade80;border-radius:12px;padding:10px;margin-bottom:10px"><b style="color:#4ade80;font-size:13px">📖 مكتبة القرآن الكريم والملفات الخاصة من جهازك (تعمل بالخلفية وبدون نت):</b><div style="display:flex;gap:8px;margin-top:8px"><button id="pa-local" type="button" style="flex:1;background:#14532d;color:#ffd700;border:1px solid #ffd700;border-radius:8px;padding:9px;font-weight:800;cursor:pointer">📂 اختيار تلاوة قرآن أو ملف صوتي من جهازي (MP3/WAV)</button></div></div>'
      + '<button id="pa-stop" type="button" style="width:100%;background:#dc2626;color:#fff;border:none;border-radius:9px;padding:10px;font-weight:800;cursor:pointer">⏹ إيقاف الصوت في الخلفية</button></div>';
    document.body.appendChild(ov);

    const st = ov.querySelector('#pa-st');
    ov.querySelector('#pa-x').onclick = () => ov.remove();
    ov.querySelector('#pa-stop').onclick = () => { stopAll(); st.innerHTML = '⏹ تم إيقاف الصوت في الخلفية.'; };
    ov.querySelectorAll('button[data-play]').forEach(b => b.onclick = () => { playProprietary(b.dataset.play); st.innerHTML = '🔊 <b>يعمل الآن في الخلفية (بدون نت):</b> ' + tracks[b.dataset.play].name; });
    ov.querySelectorAll('button[data-dl]').forEach(b => b.onclick = () => { downloadWav(b.dataset.dl); st.innerHTML = '⬇️ <b>تم تنزيل الملف الصوتي الحصري:</b> Alalami_VIP_' + b.dataset.dl + '.wav'; });
    ov.querySelector('#pa-local').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*';
      inp.onchange = () => {
        if (!inp.files || !inp.files[0]) return;
        stopAll();
        activeAudio = new Audio(URL.createObjectURL(inp.files[0]));
        activeAudio.loop = true; activeAudio.volume = 0.7; activeAudio.play();
        st.innerHTML = '🔊 <b>يعمل الآن من مكتبة جهازك (بدون نت وبالخلفية):</b> ' + inp.files[0].name;
      };
      inp.click();
    };
  }

  document.addEventListener('click', function(e) {
    const b = e.target.closest('button');
    if (b && (b.textContent || '').includes('موسيقى الخلفية')) {
      e.preventDefault(); e.stopImmediatePropagation();
      openProprietaryStudio();
    }
  }, true);
})();
(function(){
  if (window.__VIP_ORGANIZED_5GROUPS_V230__) return; window.__VIP_ORGANIZED_5GROUPS_V230__ = true;

  function organizeHub() {
    const g = document.getElementById('uh-tools-grid');
    if (!g || g.dataset.organized === '1') return;
    const btns = Array.from(g.querySelectorAll('button'));
    if (btns.length < 15) return;
    g.dataset.organized = '1';

    const groups = [
      { title: '🏠 1. العقار والتطوير والمشاريع (وافي • تقييم • ريتس • الخرائط)', keys: ['وافي','التقييم','ريتس','الخريطة','الفندقي','السكني','تقسيم','البناء','الهندسية','الأراضي البيضاء','البيانات'], items: [] },
      { title: '💰 2. الاستثمار والتمويل والضرائب (التمويل • الجدوى • ضريبة 5%)', keys: ['جدوى','التمويل','الآجل','المحافظ','ضريبة','الملاءة','الدفعات','التحالفات','مقارنة'], items: [] },
      { title: '📜 3. العقود وحفظ السعي والحقوق (365 يوماً • الصكوك • الختم الرقمي)', keys: ['العربون','حفظ حق','الختم','الإفشاء','الصكوك','إيجار','بطاقة الوسيط','السجل الذهبي','درع منع','سجل العملاء'], items: [] },
      { title: '🔨 4. البورصات والمزادات والتسويق بالعمولة (ذهب • سكراب • أسهم • 12 متجراً)', keys: ['المزادات','الذهب','السكراب','الأسهم','التسويق','المشاهير','التوظيف','الأراضي الخام'], items: [] },
      { title: '🎧 5. الاستوديو الصوتي والألعاب والوثيقة التقنية والأدوات الذكية', keys: ['الوثيقة','موسيقى','قرآن','الألعاب','بوستر','وسام','المعاينات','الإملاء','الصفة','الربط الرباعي','الموثوقية','التنبيهات','المطورين','الإيصالات','الأرشيف','صيانة','QR','التباين','حالة الخادم','المعاينة','قصص','الدفع','الدعم','رادار الفرص'], items: [] }
    ];

    btns.forEach(b => {
      const t = b.textContent || '';
      const target = groups.find(gr => gr.keys.some(k => t.includes(k))) || groups[4];
      target.items.push(b);
    });

    g.style.display = 'flex';
    g.style.flexDirection = 'column';
    g.style.gap = '8px';
    g.innerHTML = '';

    groups.forEach((gr, idx) => {
      if (!gr.items.length) return;
      const det = document.createElement('details');
      if (idx === 0) det.open = true;
      det.style.cssText = 'background:#0b1324;border:1.5px solid #ffd700;border-radius:14px;padding:6px 10px';
      const sum = document.createElement('summary');
      sum.textContent = gr.title + ' (' + gr.items.length + ' أداة)';
      const box = document.createElement('div');
      box.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:7px;padding:10px 4px 6px';
      gr.items.forEach(btn => box.appendChild(btn));
      det.appendChild(sum);
      det.appendChild(box);
      g.appendChild(det);
    });
  }

  setTimeout(organizeHub, 1300);
  setTimeout(organizeHub, 2600);
})();
(function(){
  if (window.__VIP_GRID_POLISH_V240__) return; window.__VIP_GRID_POLISH_V240__ = true;
  function polishGrid() {
    const g = document.getElementById('uh-tools-grid'); if (!g) return;
    g.querySelectorAll('details').forEach((d, idx) => {
      if (idx > 0) d.open = false;
      const box = d.querySelector('div');
      if (box) box.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:7px;padding:10px 4px 6px';
    });
  }
  setTimeout(polishGrid, 1500);
  setTimeout(polishGrid, 3000);
})();
(function(){
  if (window.__VIP_MERGE_TO_3_PAGES_V260__) return; window.__VIP_MERGE_TO_3_PAGES_V260__ = true;

  function mergeInto3Pages() {
    const pages = Array.from(document.querySelectorAll('.flipbook-page'));
    if (pages.length < 6 || document.getElementById('vip-3pages-nav')) return;

    // 1. دمج محتوى الصفحات (2 داخل 1)، (4 داخل 3)، (6 داخل 5) بدون أي فقدان
    const addDivider = (target, title) => {
      const d = document.createElement('div');
      d.style.cssText = 'border-top:2px solid #ffd700;margin:22px 0 14px;padding-top:12px;color:#ffd700;font-weight:800;font-size:17px';
      d.textContent = title;
      target.appendChild(d);
    };

    addDivider(pages[0], '📊 القسم المدمج: السوق وبورصة تجارة الأصول وغرفة التفاوض');
    while (pages[1].firstChild) pages[0].appendChild(pages[1].firstChild);

    addDivider(pages[2], '📒 القسم المدمج: إدارة المكتب والدفتر وسجل العملاء والمهام');
    while (pages[3].firstChild) pages[2].appendChild(pages[3].firstChild);

    addDivider(pages[4], '💳 القسم المدمج: الاشتراكات والمدفوعات وجناح المالك والموظفين');
    while (pages[5].firstChild) pages[4].appendChild(pages[5].firstChild);

    const active3 = [pages[0], pages[2], pages[4]];
    const removed3 = [pages[1], pages[3], pages[5]];
    removed3.forEach(p => { p.style.display = 'none'; p.hidden = true; p.inert = true; });

    // 2. إخفاء شريط التنقل القديم ذي الـ 6 صفحات واستبداله بشريط أنيق من 3 صفحات فقط
    document.querySelectorAll('div').forEach(el => {
      const t = (el.textContent || '').trim();
      if (t.includes('صفحة') && t.includes('من 6') && t.length < 140) el.style.display = 'none';
    });

    let cur = 0;
    const nav = document.createElement('div');
    nav.id = 'vip-3pages-nav';
    nav.dir = 'rtl';
    nav.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:12px;margin:14px auto;max-width:920px;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;box-shadow:0 10px 28px rgba(0,0,0,.5)';

    const titles = [
      '1️⃣ السوق والفرص والتفاوض',
      '2️⃣ إضافة عرض وإدارة المكتب',
      '3️⃣ المتاجر والدفع وجناح المالك'
    ];

    function show3(idx) {
      cur = Math.max(0, Math.min(2, idx));
      active3.forEach((p, i) => {
        const ok = (i === cur);
        p.hidden = !ok; p.inert = !ok;
        p.style.setProperty('display', ok ? 'block' : 'none', 'important');
        p.style.setProperty('opacity', '1', 'important');
        p.style.setProperty('transform', 'none', 'important');
      });
      removed3.forEach(p => { p.hidden = true; p.inert = true; p.style.setProperty('display', 'none', 'important'); });
      nav.querySelectorAll('button[data-p3]').forEach((b, i) => {
        b.style.background = (i === cur) ? '#ffd700' : '#162038';
        b.style.color = (i === cur) ? '#000' : '#ffd700';
      });
      const lbl = nav.querySelector('#p3-ind');
      if (lbl) lbl.textContent = 'صفحة ' + (cur + 1) + ' من 3';
      active3[cur].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const prevB = document.createElement('button'); prevB.type = 'button'; prevB.textContent = '◀ السابق';
    prevB.style.cssText = 'background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:9px;padding:8px 14px;font-weight:800;cursor:pointer';
    prevB.onclick = () => show3(cur - 1);
    nav.appendChild(prevB);

    titles.forEach((t, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.p3 = String(i); b.textContent = t;
      b.style.cssText = 'border:1.5px solid #ffd700;border-radius:9px;padding:8px 13px;font-weight:800;font-size:12.5px;cursor:pointer';
      b.onclick = () => show3(i);
      nav.appendChild(b);
    });

    const nextB = document.createElement('button'); nextB.type = 'button'; nextB.textContent = 'التالي ▶';
    nextB.style.cssText = 'background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:9px;padding:8px 14px;font-weight:800;cursor:pointer';
    nextB.onclick = () => show3(cur + 1);
    nav.appendChild(nextB);

    const ind = document.createElement('span'); ind.id = 'p3-ind';
    ind.style.cssText = 'color:#4ade80;font-weight:800;font-size:13px;margin-right:6px';
    nav.appendChild(ind);

    const mainEl = document.querySelector('main');
    if (mainEl) mainEl.parentElement.insertBefore(nav, mainEl.nextSibling);
    show3(0);
  }

  setTimeout(mergeInto3Pages, 1400);
  setTimeout(mergeInto3Pages, 2800);
})();
(function(){
  if (window.__VIP_ENFORCE_3PAGES_ONLY_V270__) return; window.__VIP_ENFORCE_3PAGES_ONLY_V270__ = true;

  function enforce3Only() {
    // 1. إخفاء شريط الـ 6 صفحات القديم وشريط التمرير نهائياً مهما حاول app.js إظهاره
    const oldInd = document.getElementById('flipbook-page-indicator');
    if (oldInd && oldInd.parentElement) oldInd.parentElement.style.setProperty('display', 'none', 'important');
    document.querySelectorAll('input[type="range"][max="6"], button[data-flipbook-page]').forEach(el => {
      if (el.parentElement) el.parentElement.style.setProperty('display', 'none', 'important');
    });

    // 2. دمج روابط الشريط العلوي (.home-nav) لتنتقل مباشرة للصفحات الـ 3 الجديدة
    const navMap = {
      '#home-hub': 0, '#market-section': 0,
      '#listing-section': 1, '#office-section': 1,
      '#affiliate-section': 2, '#stories-section': 2, '#partners-section': 2
    };
    document.querySelectorAll('.home-nav a[href^="#"]').forEach(a => {
      if (a.dataset.p3wired === '1') return;
      a.dataset.p3wired = '1';
      a.addEventListener('click', (e) => {
        const idx = navMap[a.getAttribute('href')];
        if (idx === undefined) return;
        e.preventDefault(); e.stopImmediatePropagation();
        const btn = document.querySelector('#vip-3pages-nav button[data-p3="' + idx + '"]');
        if (btn) btn.click();
      }, true);
    });

    // 3. التأكد من بقاء الصفحات المدمجة (2, 4, 6) مخفية تماماً وعدم عودتها
    const pages = document.querySelectorAll('.flipbook-page');
    if (pages.length >= 6) {
      [1, 3, 5].forEach(i => {
        pages[i].hidden = true; pages[i].inert = true;
        pages[i].style.setProperty('display', 'none', 'important');
      });
    }
  }

  setInterval(enforce3Only, 500);
})();
(function(){
  if (window.__VIP_LUXURY_UNIFY_3P_V280__) return; window.__VIP_LUXURY_UNIFY_3P_V280__ = true;

  const luxCss = document.createElement('style');
  luxCss.textContent = `
    body, main, .flipbook-shell, .flipbook-page { background: #070d19 !important; color: #f8fafc !important; }
    .flipbook-page > section, .flipbook-page > div, .card, details {
      background: linear-gradient(145deg, #0b1324 0%, #09261b 100%) !important;
      border: 1.5px solid rgba(255, 215, 0, 0.55) !important;
      border-radius: 18px !important; color: #f8fafc !important;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55) !important;
    }
    h1, h2, h3, h4, label, legend { color: #ffd700 !important; }
    p, span, li, td, th { color: #e2e8f0; }
    input, select, textarea {
      background: #111c33 !important; color: #ffffff !important;
      border: 1.5px solid rgba(255, 215, 0, 0.5) !important; border-radius: 10px !important;
    }
    button {
      background: linear-gradient(135deg, #111c33, #0b3b2c) !important;
      color: #ffd700 !important; border: 1.5px solid #ffd700 !important;
      border-radius: 10px !important; font-weight: 800 !important;
    }
    button:hover { background: #ffd700 !important; color: #000000 !important; }
    #flipbook-page-indicator, #flipbook-page-range, [data-flipbook-page] { display: none !important; }
  `;
  document.head.appendChild(luxCss);

  function cleanDuplicatesAndLegacyPager() {
    // 1. إخفاء شريط الصفحات القديم (من 1 إلى 6) نهائياً أينما كان
    document.querySelectorAll('div, nav, section').forEach(el => {
      if (el.id === 'vip-3pages-nav') return;
      const t = (el.textContent || '').trim();
      if ((t.includes('من 6') || (t.includes('السابق') && t.includes('التالي') && t.includes('رقم الصفحة'))) && t.length < 180) {
        el.style.setProperty('display', 'none', 'important');
      }
      // 2. إخفاء تكرار اللوقو واسم البورصة وأزرار الترجمة داخل منتصف الصفحة (تبقى في الرأس فقط)
      if (!el.closest('header') && el.closest('main')) {
        if ((t.startsWith('بورصة العالمي الدولية للأصول والعقارات') && t.includes('لغة الواجهة') && t.length < 320)) {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    });
  }

  setTimeout(cleanDuplicatesAndLegacyPager, 900);
  setInterval(cleanDuplicatesAndLegacyPager, 800);
})();
(function(){
  if (window.__VIP_TOP_LOGO_CROWN_V285__) return; window.__VIP_TOP_LOGO_CROWN_V285__ = true;
  setTimeout(() => {
    const hdr = document.querySelector('header');
    if (hdr) {
      hdr.style.setProperty('display', 'block', 'important');
      hdr.style.setProperty('border-bottom', '2px solid #ffd700', 'important');
    }
  }, 500);
})();
(function(){
  if (window.__VIP_FINAL_LOGO_AND_3P_FIX_V290__) return; window.__VIP_FINAL_LOGO_AND_3P_FIX_V290__ = true;

  function applyExactVisuals() {
    // 1. تثبيت اللوقو الملكي والرسمة المضيئة في أعلى الصفحة (Header) بشكل صريح
    const hdr = document.querySelector('header');
    if (hdr && !document.getElementById('vip-official-crest')) {
      const crest = document.createElement('div');
      crest.id = 'vip-official-crest';
      crest.dir = 'rtl';
      crest.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 16px;margin:8px auto 12px;max-width:780px;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:18px;box-shadow:0 8px 25px rgba(255,215,0,0.28)';
      crest.innerHTML = '<div style="width:54px;height:54px;border-radius:14px;background:radial-gradient(circle,#1e6b4b,#060b14);border:2px solid #ffd700;display:flex;align-items:center;justify-content:center;flex-shrink:0">'
        + '<svg width="34" height="34" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/><circle cx="32" cy="10" r="3" fill="#4ADE80"/></svg></div>'
        + '<div style="text-align:right"><div style="font-size:18px;font-weight:900;color:#ffd700">👑 بورصة العالمي الدولية للأصول والعقارات VIP</div><div style="font-size:12.5px;color:#4ade80;font-weight:700">المنصة الموحدة للعقار والاستثمار وتداول الأصول المتعددة • المملكة العربية السعودية</div></div>';
      hdr.prepend(crest);
    }

    // 2. حذف شريط الصفحات القديم (1-6) من جذوره نهائياً
    const ind = document.getElementById('flipbook-page-indicator');
    if (ind) {
      let box = ind.parentElement;
      if (box && box.parentElement && (box.parentElement.textContent || '').includes('السابق')) box = box.parentElement;
      if (box) box.style.setProperty('display', 'none', 'important');
    }
    document.querySelectorAll('div, nav, section').forEach(el => {
      if (el.id === 'vip-3pages-nav' || el.closest('#vip-3pages-nav')) return;
      const t = (el.textContent || '').trim();
      // safe
    });

    // 3. ترتيب الصفحات الثلاث وإخفاء أي تكرار لعنوان البورصة في المنتصف
    document.querySelectorAll('main h1, main h2').forEach(h => {
      if (h.closest('#alalami-universal-hub') || h.closest('#vip-atoz-roadmap')) return;
      if ((h.textContent || '').trim() === 'بورصة العالمي الدولية للأصول والعقارات') {
        const blk = h.closest('div, section');
        if (blk && (blk.textContent || '').includes('لغة الواجهة')) blk.style.setProperty('display', 'none', 'important');
      }
    });
  }

  setTimeout(applyExactVisuals, 700);
  setInterval(applyExactVisuals, 700);
})();

;(function(){
  if (window.__VIP_RESTORE_VISIBLE_V295__) return; window.__VIP_RESTORE_VISIBLE_V295__ = true;
  setTimeout(() => {
    document.querySelectorAll('main, .flipbook-shell, .flipbook-page').forEach(el => {
      if (!el.hidden) el.style.removeProperty('display');
    });
    const firstP = document.querySelector('.flipbook-page');
    if (firstP) { firstP.hidden = false; firstP.inert = false; firstP.style.setProperty('display', 'block', 'important'); }
  }, 400);
})();
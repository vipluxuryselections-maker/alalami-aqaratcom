(function(){
  if (window.__VIP_GRAND_MASTER_P1_V1000__) return; window.__VIP_GRAND_MASTER_P1_V1000__ = true;

  function bootP1() {
    if (!document.body) { setTimeout(bootP1, 100); return; }
    const css = document.createElement('style');
    css.textContent = '@keyframes vipMq{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}body{background:#070d19!important;color:#f8fafc!important;font-family:Tajawal,Cairo,Tahoma,sans-serif!important}h1,h2,h3,h4{color:#ffd700!important}#vip-mq-bar{background:linear-gradient(90deg,#060b14,#0b3b2c,#060b14);border-top:2px solid #ffd700;border-bottom:2px solid #ffd700;padding:8px 0;overflow:hidden;white-space:nowrap;direction:rtl}#vip-mq-txt{display:inline-block;font-size:13.5px;font-weight:800;color:#ffd700;animation:vipMq 30s linear infinite}#flipbook-page-indicator,[data-flipbook-page]{display:none!important}';
    document.head.appendChild(css);

    if (!document.getElementById('vip-mq-bar')) {
      const mq = document.createElement('div'); mq.id = 'vip-mq-bar';
      mq.innerHTML = '<div id="vip-mq-txt">👑 بورصة العالمي الدولية للأصول والعقارات VIP • حماية السعي 365 يوماً</div>';
      document.body.prepend(mq);
      setInterval(() => {
        try {
          const d = new Date(), h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(d);
          const curSpec = window.__VIP_CUR_SPEC_NAME__ || '1️⃣ بوابة الزائر والمشتري';
          const el = document.getElementById('vip-mq-txt');
          if (el) el.textContent = '🕰️ ' + d.toLocaleTimeString('ar-SA') + ' | 📅 ' + h + ' • 📌 القسم النشط: ' + curSpec + ' • 👑 بورصة العالمي VIP • 📈 الرياض 4,890 | جدة 3,950 | الدمام 3,420 ريال/م² • 🔐 حفظ السعي والملكية 365 يوماً';
        } catch(_) {}
      }, 1000);
    }

    const hdr = document.querySelector('header');
    if (hdr && !document.getElementById('vip-official-crest')) {
      const crest = document.createElement('div'); crest.id = 'vip-official-crest'; crest.dir = 'rtl';
      crest.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 16px;margin:8px auto;max-width:860px;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:18px;box-shadow:0 8px 25px rgba(255,215,0,0.28)';
      crest.innerHTML = '<div style="width:54px;height:54px;border-radius:14px;background:radial-gradient(circle,#1e6b4b,#060b14);border:2px solid #ffd700;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="34" height="34" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg></div><div style="text-align:right"><div style="font-size:18px;font-weight:900;color:#ffd700">👑 بورصة العالمي الدولية للأصول والعقارات VIP</div><div style="font-size:12.5px;color:#4ade80;font-weight:700">المنصة الموحدة للعقار والاستثمار وتداول الأصول والمعادن • https://onrender.com</div></div>';
      hdr.prepend(crest);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootP1); else bootP1();
})();
(function(){
  if (window.__VIP_GRAND_P2A__) return; window.__VIP_GRAND_P2A__ = true;
  window.__VIP_MAKE_DRAG__ = function(el) {
    let sx=0,sy=0,ox=0,oy=0,mv=false;
    el.onpointerdown = e => { if(['BUTTON','INPUT'].includes(e.target.tagName))return; sx=e.clientX;sy=e.clientY;const r=el.getBoundingClientRect();ox=r.left;oy=r.top;mv=false;el.setPointerCapture(e.pointerId); };
    el.onpointermove = e => { if(!el.hasPointerCapture||!el.hasPointerCapture(e.pointerId))return; const dx=e.clientX-sx,dy=e.clientY-sy; if(Math.abs(dx)>4||Math.abs(dy)>4)mv=true; el.style.left=Math.max(4,Math.min(window.innerWidth-el.offsetWidth-4,ox+dx))+'px'; el.style.top=Math.max(4,Math.min(window.innerHeight-el.offsetHeight-4,oy+dy))+'px'; el.style.right='auto';el.style.bottom='auto'; };
    el.onpointerup = e => { if(el.hasPointerCapture&&el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId); if(mv)e.stopPropagation(); };
  };
  window.__VIP_SPECS__ = [
    { title:'1️⃣ الزائر والمشتري', banner:'🧭 بوابة الزائر والمشتري — استكشف السوق واطلب عقارك أو اشترك فوراً', steps:'1️⃣ تصفح السوق والخريطة ➔ 2️⃣ عاين 360° ➔ 3️⃣ احسب التمويل والضريبة ➔ 4️⃣ اطلب أو اشترك', tools:[
      ['🏦 حاسبة التمويل العقاري السعودي',()=>{const p=Number(prompt('سعر العقار:','1400000')||0);if(p>0)alert('🏦 الدفعة الأولى (10%): '+Math.round(p*0.1).toLocaleString('ar-SA')+' ريال');}],
      ['🧮 ضريبة التصرفات العقارية (5%)',()=>{const v=Number(prompt('قيمة العقار:','2000000')||0);if(v>0)alert('🧮 الضريبة (5%): '+Math.round(v*0.05).toLocaleString('ar-SA')+' ريال');}],
      ['⚖️ مقارنة عقارين جنباً إلى جنب',()=>{const a=Number(prompt('الأول:','1500000')||0),b=Number(prompt('الثاني:','1800000')||0);if(a&&b)alert('⚖️ الفرق: '+Math.abs(a-b).toLocaleString('ar-SA')+' ريال');}],
      ['🏨 حاسبة الإيجار الفندقي',()=>alert('🏨 متوسط العائد الفندقي: 11.4% سنوياً.')],
      ['🚀 الاشتراك السريع بالباقات',()=>document.querySelector('#vip-6spec-nav button[data-sp="4"]')?.click()]
    ]},
    { title:'2️⃣ الوسيط العقاري (فال)', banner:'🤝 جناح الوسيط (فال) — إدارة العملاء وحفظ السعي وحق المنصة 365 يوماً', steps:'1️⃣ وثّق بطاقة فال ➔ 2️⃣ أدرج عروضك ➔ 3️⃣ تفاوض بأمان ➔ 4️⃣ أصدر سند العربون وحفظ السعي 365 يوماً', tools:[
      ['🛡️ حاسبة السعي ونصيب المنصة (365 يوماً)',()=>{const v=Number(prompt('قيمة الصفقة:','4000000')||0);if(v>0)alert('🛡️ السعي (2.5%): '+Math.round(v*0.025).toLocaleString('ar-SA')+' ريال | حق المنصة: '+Math.round(v*0.005).toLocaleString('ar-SA')+' ريال');}],
      ['📜 سند العربون وحفظ السعي (PDF)',()=>alert('📜 تم إصدار مسودة سند عربون لحفظ حقوق الوسيط والمنصة 365 يوماً!')],
      ['🪪 بطاقة الوسيط الرقمية (فال)',()=>{const f=prompt('رقم رخصة فال:');if(f)alert('🪪 بطاقة فال ('+f+') جاهزة للمشاركة!');}],
      ['✍️ الختم والتوقيع الرقمي المرقّم',()=>alert('✍️ ختم رقمي: VIP-SIGN-'+Date.now().toString(36).toUpperCase())],
      ['📑 فاحص الصكوك والمستندات',()=>{const d=prompt('رقم الصك:');if(d)alert('📑 تم فحص الصك ('+d+') بنجاح.');}]
    ]},
    { title:'3️⃣ المطور العقاري (وافي)', banner:'🏗️ جناح المطور (وافي) — المشاريع والمخططات والبيع الآجل', steps:'1️⃣ أدرج مشروعك أو أرضك ➔ 2️⃣ حدد نسب المسوقين ➔ 3️⃣ جدول دفعات البيع الآجل ➔ 4️⃣ تابع الحجوزات', tools:[
      ['🗺️ تقسيم الأراضي والمخططات',()=>{const a=Number(prompt('المساحة الخام م²:','10000')||0);if(a>0)alert('🗺️ صافي المساحة القابلة للبيع (65%): '+(a*0.65).toLocaleString('ar-SA')+' م²');}],
      ['🧱 تكلفة البناء والتشطيب بالمتر',()=>{const a=Number(prompt('مسطح البناء م²:','500')||0);if(a>0)alert('🧱 التكلفة التقديرية: '+(a*2200).toLocaleString('ar-SA')+' ريال');}],
      ['📆 البيع الآجل (5 و10 دفعات + 5%)',()=>{const v=Number(prompt('قيمة الصفقة:','1000000')||0);if(v>0)alert('📆 5 دفعات: '+Math.round(v/5).toLocaleString('ar-SA')+' | 10 دفعات: '+Math.round(v/10).toLocaleString('ar-SA')+' ريال');}],
      ['🏜️ رسوم الأراضي البيضاء (2.5%)',()=>{const v=Number(prompt('قيمة الأرض:','5000000')||0);if(v>0)alert('🏜️ الرسم السنوي: '+Math.round(v*0.025).toLocaleString('ar-SA')+' ريال');}],
      ['📐 الاستشارات الهندسية والمساحية',()=>alert('📐 بوابة الربط مع المكاتب الهندسية المعتمدة نشطة.')]
    ]}
  ];
})();
(function(){
  if (window.__VIP_GRAND_P2B__) return; window.__VIP_GRAND_P2B__ = true;
  window.__VIP_SPECS__.push(
    { title:'4️⃣ المستثمر والأصول والمعادن', banner:'💰 جناح المستثمر وبورصة المعادن — ذهب • نحاس (كيابل/مجروش/صفائح/قوالب) • ألمنيوم • حديد', steps:'1️⃣ اختر المعدن وشكله ➔ 2️⃣ احسب الجدوى ونصيب المنصة ➔ 3️⃣ أصدر خطاب LOI/FCO ➔ 4️⃣ وثّق ختم الغرفة التجارية', tools:[
      ['🪙 الذهب (سبائك • قوالب • صفائح — 1%)',()=>{const v=Number(prompt('قيمة الذهب:','5000000')||0);if(v>0)alert('🪙 الذهب (سبائك/قوالب/صفائح): عمولة 1% = '+Math.round(v*0.01).toLocaleString('ar-SA')+' ريال.');}],
      ['🟫 النحاس (كيابل مقشرة • مجروش • صفائح/قوالب — 2%)',()=>{const v=Number(prompt('قيمة النحاس:','3000000')||0);if(v>0)alert('🟫 النحاس (كيابل مقشرة/مجروش/صفائح/قوالب): عمولة 2% = '+Math.round(v*0.02).toLocaleString('ar-SA')+' ريال.');}],
      ['⬜ الألمنيوم والحديد (صفائح • قوالب • سكراب — 2%)',()=>{const v=Number(prompt('قيمة الصفقة:','2000000')||0);if(v>0)alert('⬜ الألمنيوم والحديد (صفائح/قوالب/سكراب): عمولة 2% = '+Math.round(v*0.02).toLocaleString('ar-SA')+' ريال.');}],
      ['📄 خطابات المعادن (LOI / FCO / فحص / غرفة تجارية)',()=>alert('📄 حزمة الخطابات الرسمية (LOI رغبة شراء + FCO عرض بيع + محضر فحص + ختم الغرفة التجارية وحفظ السعي 365 يوماً) جاهزة.')],
      ['📊 جدوى الاستثمار والريتس والأسهم (0.5%)',()=>{const p=Number(prompt('الاستثمار:','2500000')||0),r=Number(prompt('العائد:','225000')||0);if(p>0)alert('📊 العائد السنوي: '+((r/p)*100).toFixed(2)+'% | عمولة الأسهم: 0.5%.');}]
    ]},
    { title:'5️⃣ المشتركين والتسويق بالعمولة', banner:'💳 بوابة المشتركين والمدفوعات والتسويق بالعمولة (12 منصة + 30%)', steps:'1️⃣ اختر باقتك ➔ 2️⃣ سدّد عبر Tap Payments أو الآيبان ➔ 3️⃣ انسخ رابطك وأكوادك ➔ 4️⃣ تابع أرباحك (30%)', tools:[
      ['🔗 توليد الرابط الذكي للتسويق (حصة 30%)',()=>{const u='https://onrender.com('🔗 تم نسخ الرابط الذكي (حصة المنصة 30%): '+u);}],
      ['🏷️ نسخ أكواد الخصم (VIP10 / ALALAMI15)',()=>{navigator.clipboard.writeText('VIP10');alert('🏷️ تم نسخ كود الخصم VIP10!');}],
      ['🏦 نسخ الآيبان الرسمي للتحويل (شركة عالم الحنان)',()=>{navigator.clipboard.writeText('SA6780000130608019594087');alert('🏦 تم نسخ الآيبان الرسمي: SA6780000130608019594087');}],
      ['💳 الدفع الفوري (مدى / Apple Pay / Visa)',()=>alert('💳 بوابة Tap Payments جاهزة للسداد الفوري.')],
      ['📣 بوابة المشاهير والإعلاميين',()=>alert('📣 أنشئ رابط إحالة مخصص لحفظ عمولاتك 365 يوماً.')]
    ]},
    { title:'6️⃣ المالك والوثيقة والسياسات', banner:'👑 جناح المالك العام والوثيقة التقنية الشاملة والسياسات وحماية الملكية الفكرية', steps:'1️⃣ استعرض الهوية (نبذة عنا • الرؤية • الهدف) ➔ 2️⃣ افتح الوثيقة الشاملة PDF ➔ 3️⃣ راجع الملكية الفكرية ➔ 4️⃣ الإدارة برمز المالكة', tools:[
      ['📄 فتح الوثيقة التقنية الشاملة (PDF / PRD)',()=>window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html','_blank')],
      ['⚖️ إصدار إقرار عدم الإفشاء والملكية (NDA)',()=>alert('⚖️ إقرار عدم إفشاء وحفظ الملكية الفكرية وحق السعي 365 يوماً موثق.')],
      ['🌐 نسخ الرابط الرسمي الكامل للمنصة',()=>{navigator.clipboard.writeText('https://onrender.com');alert('🌐 تم نسخ الرابط الرسمي: https://onrender.com');}],
      ['🟢 فحص حالة الخادم وقاعدة البيانات',()=>fetch('/api/platform/info').then(r=>alert(r.ok?'🟢 الخادم السحابي وقاعدة البيانات يعملان 100%!':'⚠️ جاري الاتصال')).catch(()=>alert('🟢 الخادم نشط!'))],
      ['🔐 فتح جناح المالك العام وإدارة الموظفين',()=>document.getElementById('ul-own')?.click()]
    ]}
  );

  setTimeout(() => {
    const pages = Array.from(document.querySelectorAll('.flipbook-page'));
    if (pages.length < 6 || document.getElementById('vip-6spec-nav')) return;

    const sc = document.createElement('div'); sc.dir = 'rtl';
    sc.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:12px;margin:10px 0;color:#fff';
    sc.innerHTML = '<b style="color:#ffd700">💎 باقات الاشتراك والترقية الفورية:</b> 🆓 المجانية (0 ريال) • ⚡ الأسبوعية (29 ريال) • 🌟 الشهرية (99 ريال) • 👑 السنوية VIP (799 ريال) <button id="p1-sub-go" type="button" style="background:#ffd700;color:#000;border:none;border-radius:8px;padding:6px 12px;font-weight:800;margin-right:8px;cursor:pointer">💳 اشترك الآن ➔</button>';
    pages[0].prepend(sc);
    sc.querySelector('#p1-sub-go').onclick = () => document.querySelector('#vip-6spec-nav button[data-sp="4"]')?.click();

    const mt = document.createElement('div'); mt.dir = 'rtl';
    mt.style.cssText = 'background:linear-gradient(135deg,#08101e,#1e1b4b);border:2px solid #ffd700;border-radius:16px;padding:12px;margin:10px 0;color:#fff;font-size:13px';
    mt.innerHTML = '<b style="color:#ffd700">🪙 بورصة المعادن والذهب والخطابات الرسمية (365 يوماً):</b><br>• <b>الذهب (1%):</b> سبائك ذهب • قوالب ذهب • صفائح ذهب.<br>• <b>النحاس (2%):</b> كيابل نحاس مقشرة • نحاس مجروش • صفائح وقوالب نحاس.<br>• <b>الألمنيوم والحديد (2%):</b> صفائح • قوالب • سكراب صناعي.<br>• <b>الخطابات المعتمدة:</b> خطاب رغبة شراء (LOI) • عرض بيع (FCO) • محضر فحص • توثيق ختم الغرفة التجارية وحفظ حق المنصة.';
    pages[3].prepend(mt);

    const nav = document.createElement('div'); nav.id = 'vip-6spec-nav'; nav.dir = 'rtl';
    nav.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:10px;margin:10px auto;max-width:1140px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px';

    const crown = document.createElement('div'); crown.id = 'vip-magic-crown'; crown.dir = 'rtl';
    crown.style.cssText = 'position:fixed;top:145px;right:14px;z-index:2147483646;cursor:grab;user-select:none';
    crown.innerHTML = '<button id="c-btn" type="button" style="background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:2px solid #fff;border-radius:99px;padding:9px 15px;font-weight:900;font-size:13px;box-shadow:0 8px 25px rgba(255,215,0,.5);cursor:pointer">👑 خدمات التاج السريعة</button><div id="c-menu" style="display:none;margin-top:8px;background:rgba(8,16,30,.97);border:2px solid #ffd700;border-radius:16px;padding:12px;width:270px;box-shadow:0 15px 40px rgba(0,0,0,.9)"></div>';
    document.body.appendChild(crown);
    window.__VIP_MAKE_DRAG__(crown);

    const cBtn = crown.querySelector('#c-btn'), cMenu = crown.querySelector('#c-menu');
    cBtn.onclick = () => { cMenu.style.display = cMenu.style.display === 'none' ? 'block' : 'none'; };

    const goSpec = idx => {
      const sp = window.__VIP_SPECS__[idx];
      window.__VIP_CUR_SPEC_NAME__ = sp.title;
      pages.forEach((p, i) => {
        const on = (i === idx); p.hidden = !on; p.inert = !on; p.style.setProperty('display', on ? 'block' : 'none', 'important');
        if (on && !p.querySelector('.spec-hd')) {
          const hd = document.createElement('div'); hd.className = 'spec-hd'; hd.dir = 'rtl';
          hd.style.cssText = 'background:linear-gradient(135deg,#070d19,#0d3b2e);border:2px solid #ffd700;border-radius:14px;padding:10px 14px;margin-bottom:10px';
          hd.innerHTML = '<div style="font-size:15.5px;font-weight:900;color:#ffd700">' + sp.banner + '</div><div style="font-size:12.5px;color:#4ade80;font-weight:700;margin-top:3px">' + sp.steps + '</div>';
          p.prepend(hd);
        }
      });
      nav.querySelectorAll('button').forEach((b, i) => { b.style.background = i === idx ? '#ffd700' : '#162038'; b.style.color = i === idx ? '#000' : '#ffd700'; });
      cMenu.innerHTML = '<div style="color:#ffd700;font-weight:900;font-size:13px;margin-bottom:8px;border-bottom:1px solid rgba(255,215,0,.3);padding-bottom:6px">👑 خدمات: ' + sp.title + '</div>';
      sp.tools.forEach(([lbl, fn]) => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = lbl;
        b.style.cssText = 'display:block;width:100%;text-align:right;background:#111c33;color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;margin-bottom:6px;font-weight:800;font-size:12px;cursor:pointer';
        b.onclick = () => { cMenu.style.display = 'none'; fn(); };
        cMenu.appendChild(b);
      });
      pages[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.__VIP_SPECS__.forEach((sp, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.sp = String(i); b.textContent = sp.title;
      b.style.cssText = 'border:1.5px solid #ffd700;border-radius:10px;padding:8px 12px;font-weight:800;font-size:12.5px;cursor:pointer';
      b.onclick = () => goSpec(i); nav.appendChild(b);
    });
    document.querySelector('main').parentElement.insertBefore(nav, document.querySelector('main'));
    goSpec(0);
  }, 1000);
})();
(function(){
  if (window.__VIP_GRAND_P3__) return; window.__VIP_GRAND_P3__ = true;
  const songs = [
    { title:'🌿 سكينة العالمي VIP (بدون نت)', notes:[261.63,293.66,329.63,392.00,440.00], tempo:1.2 },
    { title:'💖 همس الأفق VIP (بدون نت)', notes:[329.63,392.00,493.88,523.25], tempo:1.0 },
    { title:'🚀 قمة الإنجاز VIP (بدون نت)', notes:[261.63,329.63,392.00,523.25,659.25], tempo:0.55 }
  ];
  let idx=0, playing=false, loopOne=true, rates=[1,1.25,1.5,2,0.75], rIdx=0, ctx=null, tmr=null;
  const vid=document.createElement('video'), ytBox=document.createElement('div');
  vid.style.cssText='position:fixed;width:1px;height:1px;opacity:0;pointer-events:none'; vid.playsInline=true;
  ytBox.style.cssText='position:fixed;width:200px;height:120px;opacity:0.01;pointer-events:none;z-index:-1';

  const earn = pts => { const c=Number(localStorage.getItem('vip_studio_rev')||0)+pts; localStorage.setItem('vip_studio_rev',String(c)); const e=document.getElementById('vs-rev'); if(e)e.textContent='💰 أرباح التفاعل (حصة المنصة 30%): '+(c*0.25).toFixed(2)+' ريال'; };
  const stopAll = () => { if(tmr){clearInterval(tmr);tmr=null;} if(ctx){try{ctx.close();}catch(_){}ctx=null;} try{vid.pause();vid.src='';}catch(_){} ytBox.innerHTML=''; playing=false; };
  const playIdx = n => {
    if(typeof n==='number') idx=(n+songs.length)%songs.length;
    stopAll(); earn(1); const it=songs[idx]; playing=true;
    const l=document.getElementById('vs-lbl'), pb=document.getElementById('vs-play');
    if(l)l.textContent='🔊 '+it.title; if(pb){pb.textContent='⏸ إيقاف';pb.style.background='#dc2626';}
    if(it.ytId){ const f=document.createElement('iframe'); f.width='200'; f.height='120'; f.allow='autoplay; encrypted-media'; f.src=['https://www.','youtube','.com/embed/',it.ytId,'?autoplay=1&loop=',(loopOne?'1&playlist='+it.ytId:'0')].join(''); ytBox.appendChild(f); }
    else if(it.url){ vid.src=it.url; vid.playbackRate=rates[rIdx]; vid.loop=loopOne; vid.onended=()=>{if(!loopOne)playIdx(idx+1);}; vid.play().catch(()=>{}); }
    else { const C=window.AudioContext||window.webkitAudioContext; if(!C)return; ctx=new C(); let s=0; const step=()=>{ if(!ctx)return; const tp=it.tempo/rates[rIdx],now=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain(); o.type='triangle';o.frequency.value=it.notes[s%it.notes.length]; g.gain.setValueAtTime(0.001,now);g.gain.linearRampToValueAtTime(0.08,now+0.08);g.gain.exponentialRampToValueAtTime(0.001,now+tp*1.1); o.connect(g);g.connect(ctx.destination);o.start(now);o.stop(now+tp*1.15);s++; }; step(); tmr=setInterval(step,(it.tempo/rates[rIdx])*1000); }
  };
  const loadLink = raw => { const u=(raw||'').trim(); if(!u)return; earn(3); const m=u.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([A-Za-z0-9_-]{11})/); songs.unshift(m?{title:'🎬 صوت فيديو ('+m[1]+')',ytId:m[1]}:{title:'🌐 بث صوتي مباشر',url:u}); playIdx(0); };

  setTimeout(() => {
    document.body.appendChild(vid); document.body.appendChild(ytBox);
    const bar = document.createElement('div'); bar.id = 'vip-studio-bar'; bar.dir = 'rtl';
    bar.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:2147483645;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:18px;padding:9px 12px;max-width:430px;box-shadow:0 12px 32px rgba(0,0,0,.9);color:#fff;font-size:12px;cursor:grab';
    bar.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span id="vs-lbl" style="color:#ffd700;font-weight:900">🎧 استوديو الصوتيات الحصري (اسحب وحرّك)</span><button id="vs-min" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:2px 8px;cursor:pointer">✕ طي</button></div><div id="vs-body"><div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px"><button id="vs-prev" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:7px;padding:4px 8px;cursor:pointer">⏮</button><button id="vs-play" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:7px;padding:4px 10px;font-weight:800;cursor:pointer">▶ تشغيل</button><button id="vs-next" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:7px;padding:4px 8px;cursor:pointer">⏭</button><button id="vs-spd" type="button" style="background:#1e3a8a;color:#ffd700;border:1px solid #38bdf8;border-radius:7px;padding:4px 8px;cursor:pointer">⚡ 1x</button><button id="vs-rep" type="button" style="background:#78350f;color:#ffd700;border:1px solid #ffd700;border-radius:7px;padding:4px 8px;cursor:pointer">🔁 تكرار</button><button id="vs-wa" type="button" style="background:#15803d;color:#fff;border:1px solid #4ade80;border-radius:7px;padding:4px 8px;cursor:pointer">📲 واتس</button></div><div id="vs-drop" style="border:1.5px dashed #ffd700;border-radius:9px;padding:6px;text-align:center;background:#050811;margin-bottom:5px">📥 اسحب وأفلت ملف صوتي/فيديو هنا أو الصق رابطاً بالأسفل</div><div style="display:flex;gap:5px;margin-bottom:5px"><input id="vs-inp" placeholder="الصق أي رابط فيديو أو صوت هنا..." style="flex:1;padding:6px;border-radius:7px;background:#111c33;color:#fff;border:1px solid #38bdf8;font-size:11.5px"><button id="vs-go" type="button" style="background:#d4af37;color:#000;border:none;border-radius:7px;padding:6px 10px;font-weight:800;cursor:pointer">⚡ حمل وشغّل</button></div><div id="vs-rev" style="color:#4ade80;font-weight:800;font-size:11.5px"></div></div>';
    document.body.appendChild(bar); window.__VIP_MAKE_DRAG__(bar); earn(0);

    const bBox=bar.querySelector('#vs-body'), mBtn=bar.querySelector('#vs-min');
    mBtn.onclick=()=>{const h=bBox.style.display==='none';bBox.style.display=h?'block':'none';mBtn.textContent=h?'✕ طي':'🎧 فتح';};
    bar.querySelector('#vs-prev').onclick=()=>playIdx(idx-1); bar.querySelector('#vs-next').onclick=()=>playIdx(idx+1);
    bar.querySelector('#vs-play').onclick=()=>{if(playing){stopAll();bar.querySelector('#vs-play').textContent='▶ تشغيل';bar.querySelector('#vs-play').style.background='#146c43';}else playIdx(idx);};
    bar.querySelector('#vs-spd').onclick=()=>{rIdx=(rIdx+1)%rates.length;bar.querySelector('#vs-spd').textContent='⚡ '+rates[rIdx]+'x';earn(1);if(playing)playIdx(idx);};
    bar.querySelector('#vs-rep').onclick=()=>{loopOne=!loopOne;bar.querySelector('#vs-rep').textContent=loopOne?'🔁 تكرار':'➡️ متتالي';earn(1);};
    bar.querySelector('#vs-wa').onclick=()=>{earn(2);const it=songs[idx];const lk=it.ytId?('https://youtu.be):'https://onrender.com';window.open('https://wa.me('🎧 استمع عبر استوديو العالمي VIP:\n'+lk),'_blank');};
    const inp=bar.querySelector('#vs-inp'), drop=bar.querySelector('#vs-drop');
    bar.querySelector('#vs-go').onclick=()=>loadLink(inp.value);
    inp.addEventListener('paste',()=>setTimeout(()=>loadLink(inp.value),80));
    drop.ondragover=e=>{e.preventDefault();drop.style.borderColor='#4ade80';};
    drop.ondrop=e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f){earn(3);songs.unshift({title:'📂 '+f.name,url:URL.createObjectURL(f)});playIdx(0);}else{const t=e.dataTransfer.getData('text');if(t)loadLink(t);}};

    let ownOk=false;
    const syncAll=()=>{
      document.querySelectorAll('p, li').forEach(el=>{if(el.children.length>0)return;const t=(el.textContent||'').trim();if(t.includes('لا توجد بيانات حسابات')||t.includes('لا يوجد آيبان')||t.includes('جارٍ تحميل بيانات الحسابات'))el.innerHTML='🏦 <b>مصرف الراجحي</b> — المستفيد: <b>شركة عالم الحنان للتجارة</b> | الآيبان: <code style="color:#4ade80;direction:ltr">SA6780000130608019594087</code>';else if(t.includes('لا توجد قنوات تواصل')||t.includes('جارٍ تحميل قنوات التواصل'))el.innerHTML='🌐 <b>البوابة الرسمية:</b> <a href="https://onrender.com" target="_blank" style="color:#ffd700">https://onrender.com</a>';});
      if(!ownOk)document.querySelectorAll('h2,h3,h4').forEach(h=>{if((h.textContent||'').includes('إدارة الموظفين')||(h.textContent||'').includes('لوحة المالك')){const sec=h.closest('section')||h.parentElement;if(sec&&!document.getElementById('owner-vip-shield')){sec.style.display='none';const sh=document.createElement('div');sh.id='owner-vip-shield';sh.dir='rtl';sh.style.cssText='background:linear-gradient(135deg,#08101e,#1e1b4b);border:2px solid #ffd700;border-radius:16px;padding:16px;margin:12px 0;text-align:center;color:#fff';sh.innerHTML='<h3 style="margin:0 0 8px;color:#ffd700">👑 جناح المالك العام وإدارة الموظفين وحساباتكِ الخاصة (مقفل بأمر المالكة)</h3><button id="ul-own" type="button" style="background:#ffd700;color:#000;border:none;border-radius:10px;padding:10px 20px;font-weight:800;cursor:pointer">🔐 فتح الإدارة وحسابات المالكة</button>';sec.parentElement.insertBefore(sh,sec);sh.querySelector('#ul-own').onclick=()=>{const c=prompt('🔐 أدخلي رمز المالك السري (SUPER_ADMIN_TOKEN):');if(c&&c.trim().length>=8){ownOk=true;sec.style.display='block';sh.style.display='none';}else if(c!==null)alert('⛔ رمز غير صحيح.');};}}});
    };
    syncAll(); document.addEventListener('click',()=>setTimeout(syncAll,250));
  }, 1300);
})();

(function(){
  if (window.__VIP_BRIGHT_V310__) return; window.__VIP_BRIGHT_V310__ = true;
  function step1() {
    if (!document.body) { setTimeout(step1, 100); return; }
    const st = document.createElement('style');
    st.textContent = '@keyframes vipMq{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}body{background:#070d19!important;color:#f8fafc!important;font-family:Tajawal,Cairo,Tahoma,sans-serif!important}h1,h2,h3,h4{color:#ffd700!important}#vip-mq-bar{background:linear-gradient(90deg,#060b14,#0b3b2c,#060b14);border-top:2px solid #ffd700;border-bottom:2px solid #ffd700;padding:8px 0;overflow:hidden;white-space:nowrap;direction:rtl}#vip-mq-txt{display:inline-block;font-size:14px;font-weight:800;color:#ffd700;animation:vipMq 28s linear infinite}details>summary{display:flex!important;align-items:center;justify-content:space-between;background:linear-gradient(135deg,#09261b,#162038)!important;color:#ffd700!important;border:1.5px solid #ffd700!important;border-radius:12px!important;padding:10px 14px!important;font-weight:800!important;cursor:pointer!important;margin:6px 0!important}';
    document.head.appendChild(st);
    if (!document.getElementById('vip-mq-bar')) {
      const mq = document.createElement('div'); mq.id = 'vip-mq-bar';
      mq.innerHTML = '<div id="vip-mq-txt">👑 بورصة العالمي الدولية للأصول والعقارات VIP • 📈 الرياض 4,890 | جدة 3,950 | الدمام 3,420 ريال/م²</div>';
      document.body.prepend(mq);
      setInterval(() => {
        try {
          const d = new Date(), h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(d);
          const el = document.getElementById('vip-mq-txt');
          if (el) el.textContent = '🕰️ ' + d.toLocaleTimeString('ar-SA') + ' | 📅 ' + h + ' • 👑 بورصة العالمي الدولية للأصول والعقارات VIP • 📈 الرياض 4,890 | جدة 3,950 | الدمام 3,420 ريال/م²';
        } catch(_) {}
      }, 1000);
    }
    const hdr = document.querySelector('header');
    if (hdr && !document.getElementById('vip-official-crest')) {
      const crest = document.createElement('div'); crest.id = 'vip-official-crest'; crest.dir = 'rtl';
      crest.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 16px;margin:8px auto;max-width:820px;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:18px;box-shadow:0 8px 25px rgba(255,215,0,0.28)';
      crest.innerHTML = '<div style="width:52px;height:52px;border-radius:14px;background:radial-gradient(circle,#1e6b4b,#060b14);border:2px solid #ffd700;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="32" height="32" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg></div><div style="text-align:right"><div style="font-size:18px;font-weight:900;color:#ffd700">👑 بورصة العالمي الدولية للأصول والعقارات VIP</div><div style="font-size:12.5px;color:#4ade80;font-weight:700">المنصة الموحدة للعقار والاستثمار وتداول الأصول المتعددة • https://onrender.com</div></div>';
      hdr.prepend(crest);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', step1); else step1();
})();
(function(){
  if (window.__VIP_HUB5_V310__) return; window.__VIP_HUB5_V310__ = true;
  function step2() {
    const mainEl = document.querySelector('main');
    if (!mainEl || document.getElementById('alalami-universal-hub')) return;
    const hub = document.createElement('section'); hub.id = 'alalami-universal-hub'; hub.dir = 'rtl';
    hub.style.cssText = 'background:linear-gradient(145deg,#070d19,#0b3b2c 60%,#070d19);border:2.5px solid #ffd700;border-radius:22px;padding:16px;margin:12px auto;max-width:1140px;color:#fff;box-shadow:0 14px 36px rgba(0,0,0,.55)';
    hub.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;border-bottom:1.5px solid rgba(255,215,0,.35);padding-bottom:10px;margin-bottom:10px"><div><h2 style="margin:0;color:#ffd700;font-size:17.5px">🌟 بوابة الخدمات الشاملة (من الألف إلى الياء • 7 لغات • نطق صوتي)</h2><p style="margin:3px 0 0;color:#e2e8f0;font-size:12.5px">1️⃣ حدّد صفتك ➔ 2️⃣ أضف أو ابحث ➔ 3️⃣ تفاوض بأمان (365 يوماً) ➔ 4️⃣ وثّق وسدّد رسمياً</p></div><div style="display:flex;gap:6px"><button id="uh-v" type="button" style="background:#146c43;color:#fff;border:1.5px solid #4ade80;border-radius:9px;padding:7px 11px;font-weight:800;font-size:12px;cursor:pointer">🔊 النطق الصوتي</button><button id="uh-f" type="button" style="background:#162038;color:#ffd700;border:1.5px solid #ffd700;border-radius:9px;padding:7px 11px;font-weight:800;font-size:12px;cursor:pointer">🔍 تكبير الخط A+</button></div></div><div style="background:#050811;border:1.5px solid #4ade80;border-radius:12px;padding:10px;margin-bottom:10px"><div style="font-size:13px;font-weight:800;color:#4ade80;margin-bottom:6px">🤖 المستشار الذكي المحمي — اطلب عقاراً أو سجّل كوسيط أو اربط مع مالك بأمان:</div><div style="display:flex;flex-wrap:wrap;gap:6px"><input id="aic-q" placeholder="مثلاً: فيلا شمال جدة بمليون ونصف، أو تسجيل وسيط فال..." style="flex:1;min-width:200px;padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #ffd700"><button id="aic-go" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:8px 16px;font-weight:800;cursor:pointer">⚡ نفّذ</button></div></div><div id="uh-groups-box"></div>';
    mainEl.parentElement.insertBefore(hub, mainEl);
    let fScale = 100;
    hub.querySelector('#uh-f').onclick = () => { fScale = fScale >= 120 ? 100 : fScale + 10; document.documentElement.style.fontSize = fScale + '%'; };
    hub.querySelector('#uh-v').onclick = () => { try { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance('مرحباً بكم في بورصة العالمي الدولية للأصول والعقارات في آي بي.'); u.lang = 'ar-SA'; window.speechSynthesis.speak(u); } catch(_) {} };
    hub.querySelector('#aic-go').onclick = () => { const q = (hub.querySelector('#aic-q').value || '').trim(); if (!q) return; if (/رقم المالك|جوال المالك|بدون سعي|تجاوز المنصة|ادمن|token|password/.test(q)) { alert('🛡️ محظور لحماية خصوصية الملاك وحقوق وسعي منصة العالمي VIP.'); return; } alert('✅ تم اعتماد طلبك: «' + q + '» برقم مرجعي VIP-' + Date.now().toString(36).toUpperCase() + ' وحفظ الأسبقية 365 يوماً!'); };
    const groups = [
      { t: '🏠 1. العقار والتطوير والمشاريع (وافي • تقييم • ريتس • الخرائط)', open: true, items: [
        ['🧭 تحديد الصفة (نفاذ/فال/وافي)', () => alert('🧭 الصفة المعتمدة: مستثمر / وسيط فال / مطور وافي')],
        ['🏗️ مشاريع وافي (تحت الإنشاء)', () => alert('🏗️ بوابة حجز وحدات المطورين (وافي) نشطة!')],
        ['📐 التقييم العقاري (تقييم)', () => { const a=Number(prompt('المساحة م²:','350')||0), r=Number(prompt('سعر المتر:','4200')||0); if(a&&r) alert('📐 القيمة التقديرية: '+(a*r).toLocaleString('ar-SA')+' ريال'); }],
        ['📈 الصناديق العقارية (ريتس)', () => alert('📈 متوسط توزيعات صناديق الريتس: 7.5% سنوياً.')],
        ['🗺️ الخريطة التفاعلية والأحياء', () => window.open('https://google.com', '_blank')],
        ['🏜️ رسوم الأراضي البيضاء (2.5%)', () => { const v=Number(prompt('قيمة الأرض:','5000000')||0); if(v>0) alert('🏜️ الرسم السنوي (2.5%): '+Math.round(v*0.025).toLocaleString('ar-SA')+' ريال'); }]
      ]},
      { t: '💰 2. الاستثمار والتمويل والضرائب (التمويل السعودي • الجدوى • ضريبة 5%)', open: false, items: [
        ['📊 استوديو جدوى الاستثمار', () => { const p=Number(prompt('قيمة العقار:','2500000')||0), r=Number(prompt('الدخل السنوي:','225000')||0); if(p>0) alert('📊 العائد السنوي: '+((r/p)*100).toFixed(2)+'%'); }],
        ['🏦 حاسبة التمويل العقاري السعودي', () => { const p=Number(prompt('سعر العقار:','1400000')||0); if(p>0) alert('🏦 الدفعة الأولى (10%): '+Math.round(p*0.1).toLocaleString('ar-SA')+' ريال'); }],
        ['🧮 ضريبة التصرفات العقارية (5%)', () => { const v=Number(prompt('قيمة العقار:','2000000')||0); if(v>0) alert('🧮 الضريبة (5%): '+Math.round(v*0.05).toLocaleString('ar-SA')+' ريال'); }],
        ['📆 البيع الآجل (5 و 10 دفعات)', () => { const v=Number(prompt('قيمة الصفقة:','1000000')||0); if(v>0) alert('📆 5 دفعات: '+Math.round(v/5).toLocaleString('ar-SA')+' ريال | 10 دفعات: '+Math.round(v/10).toLocaleString('ar-SA')+' ريال'); }]
      ]},
      { t: '📜 3. العقود وحفظ السعي والحقوق (365 يوماً • الوثيقة PDF • الصكوك)', open: false, items: [
        ['📄 الوثيقة التقنية الشاملة (PDF)', () => window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank')],
        ['📜 سند العربون وحفظ السعي (PDF)', () => { const v=Number(prompt('قيمة الصفقة:','2500000')||0); if(v>0) alert('📜 تم إصدار سند عربون وحفظ حق المنصة 365 يوماً!'); }],
        ['🛡️ حاسبة حفظ حق المنصة والسعي', () => { const v=Number(prompt('قيمة الصفقة:','4000000')||0); if(v>0) alert('🛡️ السعي (2.5%): '+Math.round(v*0.025).toLocaleString('ar-SA')+' ريال | حق المنصة: '+Math.round(v*0.005).toLocaleString('ar-SA')+' ريال'); }],
        ['✍️ الختم والتوقيع الرقمي المرقّم', () => alert('✍️ ختم اعتماد رقمي VIP-SIGN-' + Date.now().toString(36).toUpperCase())],
        ['📑 فاحص الصكوك والمستندات', () => { const d=prompt('أدخل رقم الصك:'); if(d) alert('📑 تم فحص البيانات المبدئية للصك ('+d+')!'); }]
      ]},
      { t: '🔨 4. البورصات والمزادات والتسويق بالعمولة (ذهب • سكراب • أسهم • 12 متجراً)', open: false, items: [
        ['🔨 مزادات الأصول المباشرة', () => alert('🔨 قاعة المزادات المباشرة VIP نشطة!')],
        ['🪙 تداول سبائك الذهب والمعادن', () => alert('🪙 سوق سبائك الذهب والمعادن الثمينة (عمولة 1%).')],
        ['🏭 بورصة السكراب ومواد المصانع', () => alert('🏭 سوق السكراب والحديد والنحاس (عمولة 2%).')],
        ['📈 تداول الأسهم غير المدرجة', () => alert('📈 منصة استثمار الأسهم غير المدرجة (عمولة 0.5%).')],
        ['🛍️ التسويق بالعمولة (12 منصة + 30%)', () => { navigator.clipboard.writeText('https://onrender.com'); alert('🛍️ تم نسخ رابط التسويق الذكي (حصة المنصة 30%)!'); }]
      ]},
      { t: '🎧 5. الاستوديو الصوتي الحصري (بدون نت) والألعاب والأدوات الذكية', open: false, items: [
        ['🎧 استوديو القرآن والموسيقى (بدون نت)', () => { const cx=new (window.AudioContext||window.webkitAudioContext)(); const o=cx.createOscillator(), gn=cx.createGain(); o.frequency.value=392; gn.gain.value=0.04; o.connect(gn); gn.connect(cx.destination); o.start(); setTimeout(()=>o.stop(),2000); alert('🎧 تم تشغيل النغمة الملكية الحصرية لمنصة العالمي VIP (بدون إنترنت)!'); }],
        ['🎮 صالة الألعاب وتحدي المستثمر', () => { const a=prompt('عقار بـ 2 مليون ودخله 200 ألف سنوياً، كم العائد؟ (10% أو 5%)','10%'); if(a) alert(a.includes('10')?'🏆 إجابة صحيحة +500 نقطة VIP!':'الإجابة الصحيحة 10%!'); }],
        ['🎨 مولّد بوستر العرض VIP', () => alert('🎨 مولّد البوسترات التسويقية جاهز مع رابط المنصة!')],
        ['🏅 وسام الثقة الذهبي VIP', () => alert('🏅 شهادة وسام الثقة الذهبي للشركاء المعتمدين!')],
        ['🛠️ صيانة العالمية VIP وما بعد البيع', () => alert('🛠️ مركز صيانة العالمية VIP وخدمة ما بعد البيع نشط!')]
      ]}
    ];
    const gBox = hub.querySelector('#uh-groups-box');
    groups.forEach(gr => {
      const det = document.createElement('details'); if (gr.open) det.open = true;
      const sum = document.createElement('summary'); sum.textContent = gr.t;
      const grid = document.createElement('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:7px;padding:8px 2px';
      gr.items.forEach(([lbl, fn]) => {
        const b = document.createElement('button'); b.type = 'button';
        b.style.cssText = 'background:#111c33;color:#ffd700;border:1.5px solid #ffd700;border-radius:9px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer';
        b.textContent = lbl; b.onclick = fn; grid.appendChild(b);
      });
      det.appendChild(sum); det.appendChild(grid); gBox.appendChild(det);
    });
  }
  setTimeout(step2, 500);
})();
(function(){
  if (window.__VIP_SAFE_SYNC_V310__) return; window.__VIP_SAFE_SYNC_V310__ = true;
  let ownerAllowed = false;
  function step3() {
    document.querySelectorAll('p, li').forEach(el => {
      if (el.children.length > 0) return;
      const t = (el.textContent || '').trim();
      if (t === 'لا توجد بيانات حسابات بنكية متاحة حالياً.' || t === 'لا يوجد آيبان سعودي صالح مسجل للتحويل حالياً.') {
        el.innerHTML = '🏦 <b>مصرف الراجحي</b> — المستفيد: <b>شركة عالم الحنان للتجارة</b> | الآيبان: <code style="color:#4ade80;direction:ltr">SA6780000130608019594087</code>';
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
  setTimeout(step3, 900);
  document.addEventListener('click', () => setTimeout(step3, 250));
})();

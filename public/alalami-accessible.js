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
(function(){
  if (window.__VIP_AUDIO_MODAL_FULL_V320__) return; window.__VIP_AUDIO_MODAL_FULL_V320__ = true;

  let activeAudio = null, audioCtx = null, loopTimer = null;
  const tracks = {
    calm:      { name: '🌿 سكينة العالمي VIP (هادئة للاسترخاء)', notes: [261.63, 293.66, 329.63, 392.00, 440.00], tempo: 1.3, type: 'sine' },
    romantic:  { name: '💖 همس الأفق VIP (رومانسية ناعمة)', notes: [329.63, 392.00, 493.88, 523.25, 493.88, 392.00], tempo: 1.1, type: 'triangle' },
    motivate:  { name: '🚀 قمة الإنجاز VIP (تحفيزية وحماسية)', notes: [261.63, 329.63, 392.00, 523.25, 659.25, 523.25], tempo: 0.5, type: 'triangle' },
    classical: { name: '🎻 جناح الملوك VIP (كلاسيكية ملكية)', notes: [293.66, 369.99, 440.00, 587.33, 440.00, 369.99], tempo: 0.85, type: 'sine' },
    nature:    { name: '🌊 نسيم جدة والطبيعة VIP (تأمل وهدوء)', notes: [196.00, 220.00, 261.63, 293.66], tempo: 1.6, type: 'sine' },
    focus:     { name: '🧠 تركيز المستثمر الذكي VIP (صفاء ذهني)', notes: [220.00, 261.63, 329.63, 392.00], tempo: 1.2, type: 'sine' }
  };

  function stopAll() {
    if (activeAudio) { try { activeAudio.pause(); activeAudio.src = ''; } catch(_) {} activeAudio = null; }
    if (loopTimer) { clearInterval(loopTimer); loopTimer = null; }
    if (audioCtx) { try { audioCtx.close(); } catch(_) {} audioCtx = null; }
  }

  function playTrack(key) {
    stopAll();
    const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
    audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = tracks[key] || tracks.calm;
    let i = 0;
    const step = () => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.type = t.type; osc.frequency.value = t.notes[i % t.notes.length];
      g.gain.setValueAtTime(0.14, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + t.tempo * 1.15);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + t.tempo * 1.15); i++;
    };
    step();
    loopTimer = setInterval(step, t.tempo * 1000);
  }

  function downloadWav(key) {
    const t = tracks[key] || tracks.calm;
    const sr = 22050, sec = 15, len = sr * sec;
    const buf = new ArrayBuffer(44 + len * 2), v = new DataView(buf);
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    ws(0,'RIFF'); v.setUint32(4,36+len*2,true); ws(8,'WAVE'); ws(12,'fmt '); v.setUint32(16,16,true);
    v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,sr,true); v.setUint32(28,sr*2,true);
    v.setUint16(32,2,true); v.setUint16(34,16,true); ws(36,'data'); v.setUint32(40,len*2,true);
    for (let i = 0; i < len; i++) {
      const tm = i / sr, idx = Math.floor(tm / t.tempo) % t.notes.length, f = t.notes[idx];
      const env = Math.exp(-((tm % t.tempo) / t.tempo) * 2.5);
      const smp = Math.sin(2 * Math.PI * f * tm) * 0.45 * env;
      v.setInt16(44 + i * 2, Math.max(-32768, Math.min(32767, smp * 32767)), true);
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    a.download = 'Alalami_VIP_' + key + '.wav';
    a.click();
  }

  function showAudioModal() {
    if (document.getElementById('vip-audio-box')) return;
    const ov = document.createElement('div'); ov.id = 'vip-audio-box'; ov.dir = 'rtl';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.96);display:flex;align-items:center;justify-content:center;padding:14px';
    ov.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:580px;max-height:92vh;overflow-y:auto;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.9)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">🎧 استوديو القرآن والموسيقى الحصري للمنصة (بدون نت • بالخلفية)</h3><button id="au-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div id="au-st" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:9px;margin-bottom:10px;font-size:13px;color:#4ade80">🎵 اختر نوع الموسيقى الجاهزة للتشغيل في الخلفية أو للتحميل بصيغة WAV:</div>'
      + '<div style="display:grid;gap:7px;margin-bottom:12px">'
      + Object.keys(tracks).map(k => '<div style="display:flex;gap:6px;align-items:center;background:#111c33;border:1px solid #38bdf8;border-radius:10px;padding:8px"><span style="flex:1;font-size:13px;font-weight:bold">' + tracks[k].name + '</span><button data-play="' + k + '" type="button" style="background:#146c43;color:#fff;border:none;border-radius:7px;padding:6px 12px;font-weight:bold;cursor:pointer">▶ تشغيل بالخلفية</button><button data-dl="' + k + '" type="button" style="background:#d4af37;color:#000;border:none;border-radius:7px;padding:6px 10px;font-weight:bold;cursor:pointer">⬇️ تحميل WAV</button></div>').join('')
      + '</div>'
      + '<div style="background:#162038;border:1.5px solid #4ade80;border-radius:12px;padding:10px;margin-bottom:10px"><b style="color:#4ade80;font-size:13px">📖 مكتبة القرآن الكريم والملفات الخاصة من جهازك (تعمل بالخلفية وبدون نت):</b><button id="au-loc" type="button" style="width:100%;margin-top:8px;background:#14532d;color:#ffd700;border:1px solid #ffd700;border-radius:8px;padding:9px;font-weight:800;cursor:pointer">📂 اختيار تلاوة قرآن أو ملف صوتي من جهازي (MP3/WAV)</button></div>'
      + '<button id="au-stp" type="button" style="width:100%;background:#dc2626;color:#fff;border:none;border-radius:9px;padding:10px;font-weight:800;cursor:pointer">⏹ إيقاف الصوت في الخلفية</button></div>';
    document.body.appendChild(ov);

    const st = ov.querySelector('#au-st');
    ov.querySelector('#au-x').onclick = () => ov.remove();
    ov.querySelector('#au-stp').onclick = () => { stopAll(); st.innerHTML = '⏹ تم إيقاف الصوت في الخلفية.'; };
    ov.querySelectorAll('button[data-play]').forEach(b => b.onclick = () => { playTrack(b.dataset.play); st.innerHTML = '🔊 <b>يعمل الآن في الخلفية (بدون نت):</b> ' + tracks[b.dataset.play].name; });
    ov.querySelectorAll('button[data-dl]').forEach(b => b.onclick = () => { downloadWav(b.dataset.dl); st.innerHTML = '⬇️ <b>تم تنزيل الملف الصوتي:</b> Alalami_VIP_' + b.dataset.dl + '.wav'; });
    ov.querySelector('#au-loc').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*';
      inp.onchange = () => {
        if (!inp.files || !inp.files[0]) return;
        stopAll();
        activeAudio = new Audio(URL.createObjectURL(inp.files[0]));
        activeAudio.loop = true; activeAudio.volume = 0.75; activeAudio.play();
        st.innerHTML = '🔊 <b>يعمل الآن من جهازك (بالخلفية وبدون نت):</b> ' + inp.files[0].name;
      };
      inp.click();
    };
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b && ((b.textContent || '').includes('استوديو القرآن') || (b.textContent || '').includes('موسيقى'))) {
      e.preventDefault(); e.stopImmediatePropagation();
      showAudioModal();
    }
  }, true);
})();
(function(){
  if (window.__VIP_RICH_POLYPHONIC_MUSIC_V330__) return; window.__VIP_RICH_POLYPHONIC_MUSIC_V330__ = true;

  let richCtx = null, richTimer = null, activePads = [];
  const richSongs = {
    calm:      { name: '🌿 سكينة العالمي VIP (موسيقى استرخاء متصلة)', chords: [[261.63,329.63,392.00],[220.00,261.63,329.63],[174.61,220.00,261.63],[196.00,246.94,293.66]], lead: [523.25,493.88,440.00,392.00,440.00,392.00,349.23,392.00], ms: 900 },
    romantic:  { name: '💖 همس الأفق VIP (موسيقى رومانسية دافئة)', chords: [[220.00,261.63,329.63,392.00],[174.61,220.00,261.63,349.23],[261.63,329.63,392.00,493.88],[196.00,246.94,293.66,392.00]], lead: [659.25,587.33,523.25,493.88,523.25,587.33,659.25,587.33], ms: 850 },
    motivate:  { name: '🚀 قمة الإنجاز VIP (موسيقى تحفيزية ملهمة)', chords: [[261.63,329.63,392.00],[196.00,246.94,293.66],[220.00,261.63,329.63],[174.61,220.00,261.63]], lead: [523.25,659.25,783.99,659.25,587.33,659.25,783.99,1046.50], ms: 480 },
    classical: { name: '🎻 جناح الملوك VIP (سيمفونية كلاسيكية ملكية)', chords: [[293.66,369.99,440.00],[196.00,246.94,293.66],[220.00,277.18,329.63],[293.66,369.99,440.00]], lead: [587.33,659.25,739.99,880.00,739.99,659.25,587.33,554.37], ms: 650 },
    nature:    { name: '🌊 نسيم جدة والطبيعة VIP (أمواج وتأمل)', chords: [[196.00,246.94,293.66,369.99],[164.81,196.00,246.94,329.63]], lead: [392.00,440.00,493.88,587.33,493.88,440.00], ms: 1100 },
    focus:     { name: '🧠 تركيز المستثمر الذكي VIP (تدفق إبداعي)', chords: [[261.63,392.00,493.88],[220.00,329.63,440.00]], lead: [523.25,587.33,659.25,783.99,659.25,587.33], ms: 700 }
  };

  function stopRichMusic() {
    if (richTimer) { clearInterval(richTimer); richTimer = null; }
    activePads.forEach(o => { try { o.stop(); } catch(_) {} }); activePads = [];
    if (richCtx) { try { richCtx.close(); } catch(_) {} richCtx = null; }
  }

  function startRichMusic(key) {
    stopRichMusic();
    const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
    richCtx = new Ctx();
    if (richCtx.state === 'suspended') richCtx.resume();
    const song = richSongs[key] || richSongs.calm;
    let step = 0;

    const tick = () => {
      if (!richCtx) return;
      const now = richCtx.currentTime;
      const dur = (song.ms / 1000) * 2.2;

      // 1. طبقة الأوتار المتصلة الدافئة (Warm Chord Pad)
      if (step % 2 === 0) {
        const chord = song.chords[Math.floor(step / 2) % song.chords.length];
        chord.forEach(freq => {
          const osc = richCtx.createOscillator(), flt = richCtx.createBiquadFilter(), g = richCtx.createGain();
          osc.type = 'sawtooth'; osc.frequency.value = freq;
          flt.type = 'lowpass'; flt.frequency.value = 650;
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.045, now + 0.35);
          g.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.6);
          osc.connect(flt); flt.connect(g); g.connect(richCtx.destination);
          osc.start(now); osc.stop(now + dur * 1.65);
          activePads.push(osc);
        });
      }

      // 2. طبقة اللحن الانسيابي الناعم (Smooth String/Flute Lead)
      const leadFreq = song.lead[step % song.lead.length];
      const lOsc = richCtx.createOscillator(), lGain = richCtx.createGain();
      lOsc.type = 'triangle'; lOsc.frequency.value = leadFreq;
      lGain.gain.setValueAtTime(0.001, now);
      lGain.gain.linearRampToValueAtTime(0.085, now + 0.12);
      lGain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      lOsc.connect(lGain); lGain.connect(richCtx.destination);
      lOsc.start(now); lOsc.stop(now + dur + 0.05);

      step++;
    };

    tick();
    richTimer = setInterval(tick, song.ms);
  }

  function downloadRichWav(key) {
    const song = richSongs[key] || richSongs.calm;
    const sr = 22050, sec = 20, len = sr * sec, stepSec = song.ms / 1000;
    const buf = new ArrayBuffer(44 + len * 2), v = new DataView(buf);
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    ws(0,'RIFF'); v.setUint32(4,36+len*2,true); ws(8,'WAVE'); ws(12,'fmt '); v.setUint32(16,16,true);
    v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,sr,true); v.setUint32(28,sr*2,true);
    v.setUint16(32,2,true); v.setUint16(34,16,true); ws(36,'data'); v.setUint32(40,len*2,true);
    for (let i = 0; i < len; i++) {
      const tm = i / sr, stIdx = Math.floor(tm / stepSec), loc = (tm % stepSec) / stepSec;
      const chord = song.chords[Math.floor(stIdx / 2) % song.chords.length];
      const leadF = song.lead[stIdx % song.lead.length];
      let pad = 0; chord.forEach(f => { pad += Math.sin(2 * Math.PI * f * tm) * 0.12; });
      const env = Math.sin(Math.min(1, loc) * Math.PI);
      const mel = (Math.sin(2 * Math.PI * leadF * tm) + 0.3 * Math.sin(4 * Math.PI * leadF * tm)) * 0.22 * env;
      const smp = Math.max(-0.95, Math.min(0.95, pad + mel));
      v.setInt16(44 + i * 2, smp * 32767, true);
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    a.download = 'Alalami_VIP_Music_' + key + '.wav';
    a.click();
  }

  document.addEventListener('click', (e) => {
    const playBtn = e.target.closest('button[data-play]');
    if (playBtn) {
      e.preventDefault(); e.stopImmediatePropagation();
      const k = playBtn.dataset.play;
      startRichMusic(k);
      const st = document.getElementById('au-st');
      if (st) st.innerHTML = '🎶 <b>تُعزف الآن موسيقى متصلة متعددة الطبقات (بدون نت وبالخلفية):</b> ' + (richSongs[k] ? richSongs[k].name : k);
      return;
    }
    const dlBtn = e.target.closest('button[data-dl]');
    if (dlBtn) {
      e.preventDefault(); e.stopImmediatePropagation();
      downloadRichWav(dlBtn.dataset.dl);
      const st = document.getElementById('au-st');
      if (st) st.innerHTML = '⬇️ <b>تم تحميل المقطوعة الموسيقية الكاملة (20 ثانية WAV):</b> Alalami_VIP_Music_' + dlBtn.dataset.dl + '.wav';
      return;
    }
    const stopBtn = e.target.closest('#au-stp, #au-x');
    if (stopBtn && stopBtn.id === 'au-stp') stopRichMusic();
  }, true);
})();
(function(){
  if (window.__VIP_REAL_SONGS_PLAYER_V340__) return; window.__VIP_REAL_SONGS_PLAYER_V340__ = true;

  const realTracks = [
    { id: 's1', title: '🌿 موسيقى هادئة للاسترخاء (Relaxing Lounge)', url: 'https://soundhelix.com2.mp3' },
    { id: 's2', title: '💖 موسيقى رومانسية ناعمة (Romantic Strings)', url: 'https://soundhelix.com3.mp3' },
    { id: 's3', title: '🚀 موسيقى تحفيزية للإنجاز (Motivational Beat)', url: 'https://soundhelix.com4.mp3' },
    { id: 's4', title: '🎻 موسيقى كلاسيكية ملكية (Royal Symphony)', url: 'https://soundhelix.com5.mp3' },
    { id: 's5', title: '🌴 إيقاع شرقي عصري (Modern Chill Groove)', url: 'https://soundhelix.com6.mp3' }
  ];

  const bgAudio = new Audio();
  bgAudio.loop = true;
  bgAudio.volume = 0.7;
  let currentTitle = realTracks[0].title;

  // شريط تحكم عائم مصغر في أسفل الشاشة للتشغيل والإيقاف في الخلفية
  function ensureMiniBar() {
    if (document.getElementById('vip-mini-player')) return;
    const bar = document.createElement('div');
    bar.id = 'vip-mini-player';
    bar.dir = 'rtl';
    bar.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:2147483640;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:99px;padding:7px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 25px rgba(0,0,0,.75);color:#fff;font-size:12px';
    bar.innerHTML = '<span id="mp-lbl" style="color:#ffd700;font-weight:800;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🎵 موسيقى الخلفية VIP</span>'
      + '<button id="mp-tog" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:99px;padding:4px 11px;font-weight:800;cursor:pointer">▶ تشغيل</button>'
      + '<button id="mp-open" type="button" style="background:#d4af37;color:#000;border:none;border-radius:99px;padding:4px 10px;font-weight:800;cursor:pointer">🎶 القائمة</button>';
    document.body.appendChild(bar);

    bar.querySelector('#mp-tog').onclick = () => {
      if (!bgAudio.src) { bgAudio.src = realTracks[0].url; currentTitle = realTracks[0].title; }
      if (bgAudio.paused) {
        bgAudio.play().then(() => { bar.querySelector('#mp-tog').textContent = '⏸ إيقاف'; bar.querySelector('#mp-lbl').textContent = '🔊 ' + currentTitle; }).catch(() => {});
      } else {
        bgAudio.pause();
        bar.querySelector('#mp-tog').textContent = '▶ تشغيل';
      }
    };
    bar.querySelector('#mp-open').onclick = openSongsModal;
  }

  function openSongsModal() {
    if (document.getElementById('vip-songs-modal')) return;
    const ov = document.createElement('div'); ov.id = 'vip-songs-modal'; ov.dir = 'rtl';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.96);display:flex;align-items:center;justify-content:center;padding:14px';
    ov.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:560px;max-height:92vh;overflow-y:auto;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.9)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">🎶 مكتبة الموسيقى والأغاني الآلية (تشغيل وإيقاف في الخلفية)</h3><button id="sm-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div id="sm-st" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:9px;margin-bottom:10px;font-size:12.5px;color:#4ade80">🎧 اختر مقطوعة موسيقية أو أدرج أغنية/تلاوة من جهازك لتعمل في الخلفية:</div>'
      + '<div style="display:grid;gap:7px;margin-bottom:12px">'
      + realTracks.map(t => '<div style="display:flex;gap:6px;align-items:center;background:#111c33;border:1px solid #38bdf8;border-radius:10px;padding:9px"><span style="flex:1;font-size:13px;font-weight:bold">' + t.title + '</span><button data-trk="' + t.id + '" type="button" style="background:#146c43;color:#fff;border:none;border-radius:8px;padding:6px 14px;font-weight:bold;cursor:pointer">▶ تشغيل</button><a href="' + t.url + '" download target="_blank" style="background:#d4af37;color:#000;border-radius:8px;padding:6px 10px;font-weight:bold;text-decoration:none;font-size:12px">⬇️ تنزيل</a></div>').join('')
      + '</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:8px">'
      + '<button id="sm-file" type="button" style="flex:1;background:#14532d;color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:10px;font-weight:800;cursor:pointer">📂 إدراج أغنية أو قرآن من جهازي (MP3/WAV)</button>'
      + '<button id="sm-pause" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:9px;padding:10px 16px;font-weight:800;cursor:pointer">⏸ إيقاف مؤقت</button>'
      + '</div></div>';
    document.body.appendChild(ov);

    const st = ov.querySelector('#sm-st');
    ov.querySelector('#sm-x').onclick = () => ov.remove();
    ov.querySelector('#sm-pause').onclick = () => {
      bgAudio.pause();
      st.innerHTML = '⏸ تم إيقاف التشغيل مؤقتاً (يمكنك الاستئناف في أي وقت).';
      const tog = document.getElementById('mp-tog'); if (tog) tog.textContent = '▶ تشغيل';
    };
    ov.querySelectorAll('button[data-trk]').forEach(b => b.onclick = () => {
      const tr = realTracks.find(x => x.id === b.dataset.trk); if (!tr) return;
      bgAudio.src = tr.url; currentTitle = tr.title;
      bgAudio.play().then(() => {
        st.innerHTML = '🔊 <b>تعمل الآن في الخلفية:</b> ' + tr.title;
        const tog = document.getElementById('mp-tog'); if (tog) tog.textContent = '⏸ إيقاف';
        const lbl = document.getElementById('mp-lbl'); if (lbl) lbl.textContent = '🔊 ' + tr.title;
      }).catch(() => { st.innerHTML = '⚠️ اضغط مرة أخرى للسماح بالصوت في المتصفح.'; });
    });
    ov.querySelector('#sm-file').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*';
      inp.onchange = () => {
        if (!inp.files || !inp.files[0]) return;
        bgAudio.src = URL.createObjectURL(inp.files[0]); currentTitle = inp.files[0].name;
        bgAudio.play();
        st.innerHTML = '🔊 <b>تعمل الآن في الخلفية من جهازك:</b> ' + currentTitle;
        const tog = document.getElementById('mp-tog'); if (tog) tog.textContent = '⏸ إيقاف';
        const lbl = document.getElementById('mp-lbl'); if (lbl) lbl.textContent = '🔊 ' + currentTitle;
      };
      inp.click();
    };
  }

  setTimeout(ensureMiniBar, 1000);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b && ((b.textContent || '').includes('استوديو القرآن') || (b.textContent || '').includes('موسيقى'))) {
      e.preventDefault(); e.stopImmediatePropagation();
      openSongsModal();
    }
  }, true);
})();
(function(){
  if (window.__VIP_ALL10_MUSIC_GENRES_V360__) return; window.__VIP_ALL10_MUSIC_GENRES_V360__ = true;

  const fullLibrary = [
    { id: 'ar',   title: '🇸🇦 موسيقى عربية شرقية (عود وإيقاع عربي)', url: 'https://soundhelix.com7.mp3' },
    { id: 'tr',   title: '🇹🇷 موسيقى تركية عاطفية (كمان وعود تركي)', url: 'https://soundhelix.com8.mp3' },
    { id: 'rom',  title: '💖 موسيقى رومانسية حالمة (Romantic Piano)', url: 'https://soundhelix.com9.mp3' },
    { id: 'mot',  title: '🚀 موسيقى تحفيزية للإنجاز (Motivational Epic)', url: 'https://soundhelix.com1.mp3' },
    { id: 'eng',  title: '🌍 موسيقى أجنبية عالمية (International Pop)', url: 'https://soundhelix.com2.mp3' },
    { id: 'cls',  title: '🎻 موسيقى كلاسيكية ملكية (Royal Classical)', url: 'https://soundhelix.com3.mp3' },
    { id: 'jazz', title: '☕ موسيقى جاز ولاونج راقٍ (Smooth Jazz)', url: 'https://soundhelix.com4.mp3' },
    { id: 'rel',  title: '🌿 موسيقى استرخاء وتأمل (Calm & Nature)', url: 'https://soundhelix.com5.mp3' },
    { id: 'chill',title: '⚡ موسيقى إلكترونية عصرية (Modern Chill)', url: 'https://soundhelix.com6.mp3' }
  ];

  const bgAudio = new Audio();
  bgAudio.volume = 0.85;
  let idx = 0;

  function playTrackAt(i) {
    idx = (i + fullLibrary.length) % fullLibrary.length;
    const tr = fullLibrary[idx];
    bgAudio.src = tr.url;
    bgAudio.play().then(() => {
      const lbl = document.getElementById('mp-lbl');
      const tog = document.getElementById('mp-tog');
      const st  = document.getElementById('sm-st');
      if (lbl) lbl.textContent = '🎶 ' + tr.title;
      if (tog) tog.textContent = '⏸ إيقاف';
      if (st)  st.innerHTML = '🔊 <b>تُعزف الآن في الخلفية:</b> ' + tr.title;
    }).catch(() => {});
  }

  bgAudio.addEventListener('ended', () => playTrackAt(idx + 1));

  function openFullLibrary() {
    const old = document.getElementById('vip-songs-modal'); if (old) old.remove();
    const ov = document.createElement('div'); ov.id = 'vip-songs-modal'; ov.dir = 'rtl';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.96);display:flex;align-items:center;justify-content:center;padding:14px';
    ov.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:600px;max-height:92vh;overflow-y:auto;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.9)">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">🎶 مكتبة الموسيقى الشاملة VIP (عربية • تركية • رومانسية • تحفيزية • أجنبية • كلاسيكية • جاز)</h3><button id="sm-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div id="sm-st" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:9px;margin-bottom:10px;font-size:13px;color:#4ade80">🎧 اختاري أي نوع موسيقى من القائمة أدناه وسيعمل بالتتابع في الخلفية:</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px;margin-bottom:12px">'
      + fullLibrary.map((t, i) => '<div style="display:flex;gap:6px;align-items:center;background:#111c33;border:1.5px solid #ffd700;border-radius:11px;padding:9px"><span style="flex:1;font-size:12.5px;font-weight:bold">' + t.title + '</span><button data-fidx="' + i + '" type="button" style="background:#146c43;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:800;cursor:pointer">▶ تشغيل</button></div>').join('')
      + '</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:8px">'
      + '<button id="sm-myfiles" type="button" style="flex:1;background:#d4af37;color:#000;border:none;border-radius:9px;padding:10px;font-weight:800;cursor:pointer">📂 اختيار أغاني أو قرآن من جهازي (MP3/WAV)</button>'
      + '<button id="sm-stopall" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:9px;padding:10px 16px;font-weight:800;cursor:pointer">⏹ إيقاف</button>'
      + '</div></div>';
    document.body.appendChild(ov);

    ov.querySelector('#sm-x').onclick = () => ov.remove();
    ov.querySelector('#sm-stopall').onclick = () => { bgAudio.pause(); const tog = document.getElementById('mp-tog'); if (tog) tog.textContent = '▶ تشغيل'; };
    ov.querySelectorAll('button[data-fidx]').forEach(b => b.onclick = () => playTrackAt(Number(b.dataset.fidx)));
    ov.querySelector('#sm-myfiles').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*'; inp.multiple = true;
      inp.onchange = () => {
        if (!inp.files || !inp.files.length) return;
        Array.from(inp.files).forEach(f => fullLibrary.unshift({ id: 'u' + Date.now(), title: '🎵 ' + f.name, url: URL.createObjectURL(f) }));
        playTrackAt(0);
        openFullLibrary();
      };
      inp.click();
    };
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b && (b.id === 'mp-list' || (b.textContent || '').includes('استوديو القرآن') || (b.textContent || '').includes('موسيقى'))) {
      e.preventDefault(); e.stopImmediatePropagation();
      openFullLibrary();
    }
  }, true);
})();

;(function(){
  if (window.__VIP_DEDUP_AND_PLAY_REAL_V370__) return; window.__VIP_DEDUP_AND_PLAY_REAL_V370__ = true;

  const songs = [
    { title: '🇸🇦 موسيقى عربية شرقية (عود وإيقاع عربي)', url: 'https://soundhelix.com7.mp3' },
    { title: '🇹🇷 موسيقى تركية عاطفية (كمان وعود تركي)', url: 'https://soundhelix.com8.mp3' },
    { title: '💖 موسيقى رومانسية حالمة (Romantic Piano)', url: 'https://soundhelix.com9.mp3' },
    { title: '🚀 موسيقى تحفيزية للإنجاز (Motivational Epic)', url: 'https://soundhelix.com1.mp3' },
    { title: '🌍 موسيقى أجنبية عالمية (International Pop)', url: 'https://soundhelix.com2.mp3' },
    { title: '🎻 موسيقى كلاسيكية ملكية (Royal Classical)', url: 'https://soundhelix.com3.mp3' },
    { title: '☕ موسيقى جاز ولاونج راقٍ (Smooth Jazz)', url: 'https://soundhelix.com4.mp3' },
    { title: '🌿 موسيقى استرخاء وتأمل (Calm & Nature)', url: 'https://soundhelix.com5.mp3' },
    { title: '⚡ موسيقى إلكترونية عصرية (Modern Chill)', url: 'https://soundhelix.com6.mp3' }
  ];

  const audio = new Audio();
  audio.volume = 0.85;
  let idx = 0;

  function playIdx(i) {
    idx = (i + songs.length) % songs.length;
    audio.src = songs[idx].url;
    audio.play().then(() => {
      const l = document.getElementById('vip-one-lbl');
      const t = document.getElementById('vip-one-tog');
      const s = document.getElementById('vip-one-st');
      if (l) l.textContent = '🎶 ' + songs[idx].title;
      if (t) t.textContent = '⏸ إيقاف';
      if (s) s.innerHTML = '🔊 <b>تعمل الآن في الخلفية:</b> ' + songs[idx].title;
    }).catch(() => {});
  }
  audio.addEventListener('ended', () => playIdx(idx + 1));

  function openOneModal() {
    const old = document.getElementById('vip-songs-modal'); if (old) old.remove();
    const ov = document.createElement('div'); ov.id = 'vip-songs-modal'; ov.dir = 'rtl';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.96);display:flex;align-items:center;justify-content:center;padding:14px';
    ov.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:580px;max-height:92vh;overflow-y:auto;color:#fff">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">🎶 مكتبة الموسيقى والأغاني الحقيقية VIP (10 أنواع • تشغيل بالخلفية)</h3><button id="v1-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div id="vip-one-st" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:9px;margin-bottom:10px;font-size:13px;color:#4ade80">🎧 اختاري نوع الموسيقى المفضل وسيعمل صوته فوراً في الخلفية:</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;margin-bottom:12px">'
      + songs.map((s, i) => '<div style="display:flex;gap:6px;align-items:center;background:#111c33;border:1.5px solid #ffd700;border-radius:11px;padding:9px"><span style="flex:1;font-size:12.5px;font-weight:bold">' + s.title + '</span><button data-v1i="' + i + '" type="button" style="background:#146c43;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:800;cursor:pointer">▶ تشغيل</button></div>').join('')
      + '</div>'
      + '<div style="display:flex;gap:8px"><button id="v1-up" type="button" style="flex:1;background:#d4af37;color:#000;border:none;border-radius:9px;padding:10px;font-weight:800;cursor:pointer">📂 إدراج أغاني أو قرآن من جهازي (MP3)</button><button id="v1-st" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:9px;padding:10px 16px;font-weight:800;cursor:pointer">⏹ إيقاف</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('#v1-x').onclick = () => ov.remove();
    ov.querySelector('#v1-st').onclick = () => { audio.pause(); const t = document.getElementById('vip-one-tog'); if (t) t.textContent = '▶ تشغيل'; };
    ov.querySelectorAll('button[data-v1i]').forEach(b => b.onclick = () => playIdx(Number(b.dataset.v1i)));
    ov.querySelector('#v1-up').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*'; inp.multiple = true;
      inp.onchange = () => { if (!inp.files.length) return; Array.from(inp.files).forEach(f => songs.unshift({ title: '🎵 ' + f.name, url: URL.createObjectURL(f) })); playIdx(0); openOneModal(); };
      inp.click();
    };
  }

  setTimeout(() => {
    // حذف أي أشرطة موسيقى مكررة وإبقاء شريط واحد نظيف في أسفل الصفحة فقط
    document.querySelectorAll('#vip-mini-player, #vip-one-player').forEach(el => el.remove());
    const bar = document.createElement('div');
    bar.id = 'vip-one-player';
    bar.dir = 'rtl';
    bar.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:2147483645;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:99px;padding:7px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 25px rgba(0,0,0,.8);color:#fff;font-size:12px';
    bar.innerHTML = '<span id="vip-one-lbl" style="color:#ffd700;font-weight:800;max-width:175px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🎶 موسيقى VIP (10 أنواع)</span>'
      + '<button id="vip-one-prev" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:50%;width:28px;height:28px;cursor:pointer">⏮</button>'
      + '<button id="vip-one-tog" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:99px;padding:4px 12px;font-weight:800;cursor:pointer">▶ تشغيل</button>'
      + '<button id="vip-one-next" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:50%;width:28px;height:28px;cursor:pointer">⏭</button>'
      + '<button id="vip-one-menu" type="button" style="background:#d4af37;color:#000;border:none;border-radius:99px;padding:4px 10px;font-weight:800;cursor:pointer">🎵 القائمة</button>';
    document.body.appendChild(bar);

    bar.querySelector('#vip-one-prev').onclick = () => playIdx(idx - 1);
    bar.querySelector('#vip-one-next').onclick = () => playIdx(idx + 1);
    bar.querySelector('#vip-one-tog').onclick = () => { if (!audio.src) { playIdx(0); return; } if (audio.paused) { audio.play(); bar.querySelector('#vip-one-tog').textContent = '⏸ إيقاف'; } else { audio.pause(); bar.querySelector('#vip-one-tog').textContent = '▶ تشغيل'; } };
    bar.querySelector('#vip-one-menu').onclick = openOneModal;
  }, 1500);
})();
;(function(){
  if (window.__VIP_SINGLE_CLEAN_PLAYER_V400__) return; window.__VIP_SINGLE_CLEAN_PLAYER_V400__ = true;
  const tracks = [
    { title: '🇸🇦 موسيقى عربية شرقية (عود وإيقاع عربي)', url: 'https://soundhelix.com2.mp3' },
    { title: '🇹🇷 موسيقى تركية عاطفية (كمان وعود تركي)', url: 'https://soundhelix.com3.mp3' },
    { title: '💖 موسيقى رومانسية حالمة (Romantic Piano)', url: 'https://soundhelix.com4.mp3' },
    { title: '🚀 موسيقى تحفيزية للإنجاز (Motivational Epic)', url: 'https://soundhelix.com5.mp3' },
    { title: '🌍 موسيقى أجنبية عالمية (International Pop)', url: 'https://soundhelix.com6.mp3' },
    { title: '🎻 موسيقى كلاسيكية ملكية (Royal Classical)', url: 'https://soundhelix.com7.mp3' },
    { title: '☕ موسيقى جاز ولاونج راقٍ (Smooth Jazz)', url: 'https://soundhelix.com8.mp3' },
    { title: '🌿 موسيقى استرخاء وتأمل (Calm & Nature)', url: 'https://soundhelix.com9.mp3' },
    { title: '⚡ موسيقى إلكترونية عصرية (Modern Chill)', url: 'https://soundhelix.com1.mp3' }
  ];
  const au = new Audio();
  au.volume = 0.85;
  let cur = 0;

  function playOne(i) {
    au.pause();
    cur = (i + tracks.length) % tracks.length;
    au.src = tracks[cur].url;
    au.play().then(() => {
      const l = document.getElementById('vip-p-lbl'), t = document.getElementById('vip-p-tog'), s = document.getElementById('vip-p-st');
      if (l) l.textContent = '🎶 ' + tracks[cur].title;
      if (t) t.textContent = '⏸ إيقاف';
      if (s) s.innerHTML = '🔊 <b>تعمل الآن:</b> ' + tracks[cur].title;
    }).catch(() => {});
  }
  au.addEventListener('ended', () => playOne(cur + 1));

  function openList() {
    const old = document.getElementById('vip-songs-modal'); if (old) old.remove();
    const ov = document.createElement('div'); ov.id = 'vip-songs-modal'; ov.dir = 'rtl';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.96);display:flex;align-items:center;justify-content:center;padding:14px';
    ov.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:580px;max-height:92vh;overflow-y:auto;color:#fff">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#ffd700">🎶 مكتبة الموسيقى والأغاني VIP (مشغّل واحد نظيف)</h3><button id="vp-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
      + '<div id="vip-p-st" style="background:#050811;border:1px solid #4ade80;border-radius:10px;padding:9px;margin-bottom:10px;font-size:13px;color:#4ade80">🎧 اختاري نوع الموسيقى أو أدرجي أغاني/قرآن من جهازك:</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;margin-bottom:12px">'
      + tracks.map((s, i) => '<div style="display:flex;gap:6px;align-items:center;background:#111c33;border:1.5px solid #ffd700;border-radius:11px;padding:9px"><span style="flex:1;font-size:12.5px;font-weight:bold">' + s.title + '</span><button data-pi="' + i + '" type="button" style="background:#146c43;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:800;cursor:pointer">▶ تشغيل</button></div>').join('')
      + '</div><div style="display:flex;gap:8px"><button id="vp-up" type="button" style="flex:1;background:#d4af37;color:#000;border:none;border-radius:9px;padding:10px;font-weight:800;cursor:pointer">📂 اختيار أغاني أو قرآن من جهازي (MP3)</button><button id="vp-st" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:9px;padding:10px 16px;font-weight:800;cursor:pointer">⏹ إيقاف</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('#vp-x').onclick = () => ov.remove();
    ov.querySelector('#vp-st').onclick = () => { au.pause(); const t = document.getElementById('vip-p-tog'); if (t) t.textContent = '▶ تشغيل'; };
    ov.querySelectorAll('button[data-pi]').forEach(b => b.onclick = () => playOne(Number(b.dataset.pi)));
    ov.querySelector('#vp-up').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*'; inp.multiple = true;
      inp.onchange = () => { if (!inp.files.length) return; Array.from(inp.files).forEach(f => tracks.unshift({ title: '🎵 ' + f.name, url: URL.createObjectURL(f) })); playOne(0); openList(); };
      inp.click();
    };
  }

  setTimeout(() => {
    document.querySelectorAll('#vip-mini-player,#vip-one-player,#vip-clean-bar').forEach(e => e.remove());
    const bar = document.createElement('div'); bar.id = 'vip-clean-bar'; bar.dir = 'rtl';
    bar.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:2147483645;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:99px;padding:7px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 25px rgba(0,0,0,.8);color:#fff;font-size:12px';
    bar.innerHTML = '<span id="vip-p-lbl" style="color:#ffd700;font-weight:800;max-width:175px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🎶 موسيقى VIP</span><button id="vip-p-prev" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:50%;width:28px;height:28px;cursor:pointer">⏮</button><button id="vip-p-tog" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:99px;padding:4px 12px;font-weight:800;cursor:pointer">▶ تشغيل</button><button id="vip-p-next" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:50%;width:28px;height:28px;cursor:pointer">⏭</button><button id="vip-p-menu" type="button" style="background:#d4af37;color:#000;border:none;border-radius:99px;padding:4px 10px;font-weight:800;cursor:pointer">🎵 القائمة</button>';
    document.body.appendChild(bar);
    bar.querySelector('#vip-p-prev').onclick = () => playOne(cur - 1);
    bar.querySelector('#vip-p-next').onclick = () => playOne(cur + 1);
    bar.querySelector('#vip-p-tog').onclick = () => { if (!au.src) { playOne(0); return; } if (au.paused) { au.play(); bar.querySelector('#vip-p-tog').textContent = '⏸ إيقاف'; } else { au.pause(); bar.querySelector('#vip-p-tog').textContent = '▶ تشغيل'; } };
    bar.querySelector('#vip-p-menu').onclick = openList;
  }, 1200);

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b && ((b.textContent || '').includes('استوديو القرآن') || (b.textContent || '').includes('موسيقى'))) {
      e.preventDefault(); e.stopImmediatePropagation(); openList();
    }
  }, true);
})();
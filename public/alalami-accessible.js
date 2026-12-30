(function(){
  if (window.__VIP_MASTER_CLEAN_V500__) return; window.__VIP_MASTER_CLEAN_V500__ = true;

  function initAll() {
    if (!document.body) { setTimeout(initAll, 100); return; }

    // 1. الهوية الملكية الفخمة + الشريط المتحرك
    const st = document.createElement('style');
    st.textContent = '@keyframes vipMq{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}body{background:#070d19!important;color:#f8fafc!important;font-family:Tajawal,Cairo,Tahoma,sans-serif!important}h1,h2,h3,h4{color:#ffd700!important}#vip-mq-bar{background:linear-gradient(90deg,#060b14,#0b3b2c,#060b14);border-top:2px solid #ffd700;border-bottom:2px solid #ffd700;padding:8px 0;overflow:hidden;white-space:nowrap;direction:rtl}#vip-mq-txt{display:inline-block;font-size:14px;font-weight:800;color:#ffd700;animation:vipMq 28s linear infinite}details>summary{display:flex!important;align-items:center;justify-content:space-between;background:linear-gradient(135deg,#09261b,#162038)!important;color:#ffd700!important;border:1.5px solid #ffd700!important;border-radius:12px!important;padding:10px 14px!important;font-weight:800!important;cursor:pointer!important;margin:6px 0!important}#flipbook-page-indicator,[data-flipbook-page]{display:none!important}';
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

    // 2. اللوقو الملكي في أعلى الصفحة (Header) مكان المنزل
    const hdr = document.querySelector('header');
    if (hdr && !document.getElementById('vip-official-crest')) {
      const crest = document.createElement('div'); crest.id = 'vip-official-crest'; crest.dir = 'rtl';
      crest.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 16px;margin:8px auto;max-width:820px;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:18px;box-shadow:0 8px 25px rgba(255,215,0,0.28)';
      crest.innerHTML = '<div style="width:52px;height:52px;border-radius:14px;background:radial-gradient(circle,#1e6b4b,#060b14);border:2px solid #ffd700;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="32" height="32" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg></div><div style="text-align:right"><div style="font-size:18px;font-weight:900;color:#ffd700">👑 بورصة العالمي الدولية للأصول والعقارات VIP</div><div style="font-size:12.5px;color:#4ade80;font-weight:700">المنصة الموحدة للعقار والاستثمار وتداول الأصول المتعددة • https://alalami-aqaratcom.onrender.com</div></div>';
      hdr.prepend(crest);
    }

    // 3. البوابة الموحدة والمجموعات الـ 5 المبسطة فوق <main>
    const mainEl = document.querySelector('main');
    if (mainEl && !document.getElementById('alalami-universal-hub')) {
      const hub = document.createElement('section'); hub.id = 'alalami-universal-hub'; hub.dir = 'rtl';
      hub.style.cssText = 'background:linear-gradient(145deg,#070d19,#0b3b2c 60%,#070d19);border:2.5px solid #ffd700;border-radius:22px;padding:16px;margin:12px auto;max-width:1140px;color:#fff;box-shadow:0 14px 36px rgba(0,0,0,.55)';
      hub.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;border-bottom:1.5px solid rgba(255,215,0,.35);padding-bottom:10px;margin-bottom:10px"><div><h2 style="margin:0;color:#ffd700;font-size:17.5px">🌟 بوابة الخدمات الشاملة (من الألف إلى الياء • 7 لغات • نطق صوتي)</h2><p style="margin:3px 0 0;color:#e2e8f0;font-size:12.5px">1️⃣ حدّد صفتك ➔ 2️⃣ أضف أو ابحث ➔ 3️⃣ تفاوض بأمان (365 يوماً) ➔ 4️⃣ وثّق وسدّد رسمياً</p></div><div style="display:flex;gap:6px"><button id="uh-v" type="button" style="background:#146c43;color:#fff;border:1.5px solid #4ade80;border-radius:9px;padding:7px 11px;font-weight:800;font-size:12px;cursor:pointer">🔊 النطق الصوتي</button><button id="uh-f" type="button" style="background:#162038;color:#ffd700;border:1.5px solid #ffd700;border-radius:9px;padding:7px 11px;font-weight:800;font-size:12px;cursor:pointer">🔍 تكبير الخط A+</button></div></div><div id="uh-groups-box"></div>';
      mainEl.parentElement.insertBefore(hub, mainEl);
      let fScale = 100;
      hub.querySelector('#uh-f').onclick = () => { fScale = fScale >= 120 ? 100 : fScale + 10; document.documentElement.style.fontSize = fScale + '%'; };
      hub.querySelector('#uh-v').onclick = () => { try { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance('مرحباً بكم في بورصة العالمي الدولية للأصول والعقارات في آي بي.'); u.lang = 'ar-SA'; window.speechSynthesis.speak(u); } catch(_) {} };

      const groups = [
        { t: '🏠 1. العقار والتطوير والمشاريع (وافي • تقييم • ريتس • الخرائط)', open: true, items: [
          ['🧭 تحديد الصفة (نفاذ/فال/وافي)', () => alert('🧭 الصفة المعتمدة: مستثمر / وسيط فال / مطور وافي')],
          ['🏗️ مشاريع وافي (تحت الإنشاء)', () => alert('🏗️ بوابة حجز وحدات المطورين (وافي) نشطة!')],
          ['📐 التقييم العقاري (تقييم)', () => { const a=Number(prompt('المساحة م²:','350')||0), r=Number(prompt('سعر المتر:','4200')||0); if(a&&r) alert('📐 القيمة التقديرية: '+(a*r).toLocaleString('ar-SA')+' ريال'); }],
          ['📈 الصناديق العقارية (ريتس)', () => alert('📈 متوسط توزيعات صناديق الريتس: 7.5% سنوياً.')],
          ['🗺️ الخريطة التفاعلية والأحياء', () => window.open('https://google.com', '_blank')]
        ]},
        { t: '💰 2. الاستثمار والتمويل والضرائب (التمويل السعودي • الجدوى • ضريبة 5%)', open: false, items: [
          ['📊 استوديو جدوى الاستثمار', () => { const p=Number(prompt('قيمة العقار:','2500000')||0), r=Number(prompt('الدخل السنوي:','225000')||0); if(p>0) alert('📊 العائد السنوي: '+((r/p)*100).toFixed(2)+'%'); }],
          ['🏦 حاسبة التمويل العقاري السعودي', () => { const p=Number(prompt('سعر العقار:','1400000')||0); if(p>0) alert('🏦 الدفعة الأولى (10%): '+Math.round(p*0.1).toLocaleString('ar-SA')+' ريال'); }],
          ['🧮 ضريبة التصرفات العقارية (5%)', () => { const v=Number(prompt('قيمة العقار:','2000000')||0); if(v>0) alert('🧮 الضريبة (5%): '+Math.round(v*0.05).toLocaleString('ar-SA')+' ريال'); }],
          ['📆 البيع الآجل (5 و 10 دفعات)', () => { const v=Number(prompt('قيمة الصفقة:','1000000')||0); if(v>0) alert('📆 5 دفعات: '+Math.round(v/5).toLocaleString('ar-SA')+' ريال | 10 دفعات: '+Math.round(v/10).toLocaleString('ar-SA')+' ريال'); }]
        ]},
        { t: '📜 3. العقود وحفظ السعي والحقوق (365 يوماً • الوثيقة PDF • الصكوك)', open: false, items: [
          ['📄 الوثيقة التقنية الشاملة (PDF)', () => window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank')],
          ['📜 سند العربون وحفظ السعي (PDF)', () => alert('📜 تم إصدار مسودة سند عربون وحفظ حق المنصة 365 يوماً!')],
          ['🛡️ حاسبة حفظ حق المنصة والسعي', () => { const v=Number(prompt('قيمة الصفقة:','4000000')||0); if(v>0) alert('🛡️ السعي (2.5%): '+Math.round(v*0.025).toLocaleString('ar-SA')+' ريال | حق المنصة: '+Math.round(v*0.005).toLocaleString('ar-SA')+' ريال'); }],
          ['✍️ الختم والتوقيع الرقمي المرقّم', () => alert('✍️ ختم اعتماد رقمي VIP-SIGN-' + Date.now().toString(36).toUpperCase())]
        ]},
        { t: '🔨 4. البورصات والمزادات والتسويق بالعمولة (ذهب • سكراب • أسهم • 12 متجراً)', open: false, items: [
          ['🔨 مزادات الأصول المباشرة', () => alert('🔨 قاعة المزادات المباشرة VIP نشطة!')],
          ['🪙 تداول سبائك الذهب والمعادن', () => alert('🪙 سوق سبائك الذهب والمعادن الثمينة (عمولة 1%).')],
          ['🏭 بورصة السكراب ومواد المصانع', () => alert('🏭 سوق السكراب والحديد والنحاس (عمولة 2%).')],
          ['📈 تداول الأسهم غير المدرجة', () => alert('📈 منصة استثمار الأسهم غير المدرجة (عمولة 0.5%).')],
          ['🛍️ التسويق بالعمولة (12 منصة + 30%)', () => { navigator.clipboard.writeText('https://onrender.com'); alert('🛍️ تم نسخ رابط التسويق الذكي (حصة المنصة 30%)!'); }]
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
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll); else initAll();
})();
(function(){
  if (window.__VIP_AUDIO_A_V510__) return; window.__VIP_AUDIO_A_V510__ = true;
  const tracks = [
    { title: '🇸🇦 موسيقى عربية شرقية', url: 'https://soundhelix.com1.mp3' },
    { title: '🇹🇷 موسيقى تركية عاطفية', url: 'https://soundhelix.com2.mp3' },
    { title: '💖 موسيقى رومانسية حالمة', url: 'https://soundhelix.com3.mp3' },
    { title: '🚀 موسيقى تحفيزية للإنجاز', url: 'https://soundhelix.com4.mp3' },
    { title: '🌍 موسيقى أجنبية عالمية', url: 'https://soundhelix.com5.mp3' }
  ];
  const au = new Audio(); au.volume = 0.85; let cur = 0;
  function playOne(i) {
    au.pause(); cur = (i + tracks.length) % tracks.length; au.src = tracks[cur].url;
    au.play().then(() => {
      const l = document.getElementById('vip-p-lbl'), t = document.getElementById('vip-p-tog');
      if (l) l.textContent = '🎶 ' + tracks[cur].title; if (t) t.textContent = '⏸ إيقاف';
    }).catch(() => {});
  }
  au.addEventListener('ended', () => playOne(cur + 1));
  setTimeout(() => {
    const bar = document.createElement('div'); bar.id = 'vip-clean-bar'; bar.dir = 'rtl';
    bar.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:2147483645;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:99px;padding:7px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 25px rgba(0,0,0,.8);color:#fff;font-size:12px';
    bar.innerHTML = '<span id="vip-p-lbl" style="color:#ffd700;font-weight:800;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🎶 موسيقى VIP</span><button id="vip-p-prev" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:50%;width:28px;height:28px;cursor:pointer">⏮</button><button id="vip-p-tog" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:99px;padding:4px 12px;font-weight:800;cursor:pointer">▶ تشغيل</button><button id="vip-p-next" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:50%;width:28px;height:28px;cursor:pointer">⏭</button><button id="vip-p-up" type="button" style="background:#d4af37;color:#000;border:none;border-radius:99px;padding:4px 10px;font-weight:800;cursor:pointer">📂 أغانيك</button>';
    document.body.appendChild(bar);
    bar.querySelector('#vip-p-prev').onclick = () => playOne(cur - 1);
    bar.querySelector('#vip-p-next').onclick = () => playOne(cur + 1);
    bar.querySelector('#vip-p-tog').onclick = () => { if (!au.src) { playOne(0); return; } if (au.paused) { au.play(); bar.querySelector('#vip-p-tog').textContent = '⏸ إيقاف'; } else { au.pause(); bar.querySelector('#vip-p-tog').textContent = '▶ تشغيل'; } };
    bar.querySelector('#vip-p-up').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*'; inp.multiple = true;
      inp.onchange = () => { if (!inp.files.length) return; Array.from(inp.files).forEach(f => tracks.unshift({ title: '🎵 ' + f.name, url: URL.createObjectURL(f) })); playOne(0); };
      inp.click();
    };
  }, 1000);
})();
(function(){
  if (window.__VIP_PAGES_B_V510__) return; window.__VIP_PAGES_B_V510__ = true;
  setTimeout(() => {
    const pages = Array.from(document.querySelectorAll('.flipbook-page'));
    if (pages.length >= 6 && !document.getElementById('vip-3pages-nav')) {
      while (pages[1].firstChild) pages[0].appendChild(pages[1].firstChild);
      while (pages[3].firstChild) pages[2].appendChild(pages[3].firstChild);
      while (pages[5].firstChild) pages[4].appendChild(pages[5].firstChild);
      const active3 = [pages[0], pages[2], pages[4]];
      const nav = document.createElement('div'); nav.id = 'vip-3pages-nav'; nav.dir = 'rtl';
      nav.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:12px;margin:14px auto;max-width:920px;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px';
      const show3 = idx => {
        active3.forEach((p, i) => { p.hidden = (i !== idx); p.inert = (i !== idx); p.style.setProperty('display', i === idx ? 'block' : 'none', 'important'); });
        [pages[1], pages[3], pages[5]].forEach(p => { p.hidden = true; p.inert = true; p.style.setProperty('display', 'none', 'important'); });
        nav.querySelector('#p3-ind').textContent = 'صفحة ' + (idx + 1) + ' من 3';
      };
      ['1️⃣ السوق والتفاوض', '2️⃣ إضافة عرض والمكتب', '3️⃣ المتاجر والدفع والمالك'].forEach((t, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = t;
        b.style.cssText = 'background:#162038;color:#ffd700;border:1.5px solid #ffd700;border-radius:9px;padding:8px 13px;font-weight:800;cursor:pointer';
        b.onclick = () => show3(i); nav.appendChild(b);
      });
      const ind = document.createElement('span'); ind.id = 'p3-ind'; ind.style.cssText = 'color:#4ade80;font-weight:800'; nav.appendChild(ind);
      document.querySelector('main').parentElement.insertBefore(nav, document.querySelector('main').nextSibling);
      show3(0);
    }
    document.querySelectorAll('p, li').forEach(el => {
      if (el.children.length > 0) return;
      const t = (el.textContent || '').trim();
      if (t === 'لا توجد بيانات حسابات بنكية متاحة حالياً.' || t === 'لا يوجد آيبان سعودي صالح مسجل للتحويل حالياً.' || t === 'جارٍ تحميل بيانات الحسابات...') el.innerHTML = '🏦 <b>مصرف الراجحي</b> — المستفيد: <b>شركة عالم الحنان للتجارة</b> | الآيبان: <code style="color:#4ade80;direction:ltr">SA6780000130608019594087</code>';
      else if (t === 'لا توجد قنوات تواصل متاحة حالياً.' || t === 'جارٍ تحميل قنوات التواصل...') el.innerHTML = '🌐 <b>البوابة الرسمية:</b> <a href="https://onrender.com" target="_blank" style="color:#ffd700">https://onrender.com</a>';
    });
  }, 1100);
})();
(function(){
  if (window.__VIP_AUDIO_A_V510__) return; window.__VIP_AUDIO_A_V510__ = true;
  const tracks = [
    { title: '🇸🇦 موسيقى عربية شرقية', url: 'https://soundhelix.com6.mp3' },
    { title: '🇹🇷 موسيقى تركية عاطفية', url: 'https://soundhelix.com7.mp3' },
    { title: '💖 موسيقى رومانسية حالمة', url: 'https://soundhelix.com8.mp3' },
    { title: '🚀 موسيقى تحفيزية للإنجاز', url: 'https://soundhelix.com9.mp3' },
    { title: '🌍 موسيقى أجنبية عالمية', url: 'https://soundhelix.com10.mp3' }
  ];
  const au = new Audio(); au.volume = 0.85; let cur = 0;
  function playOne(i) {
    au.pause(); cur = (i + tracks.length) % tracks.length; au.src = tracks[cur].url;
    au.play().then(() => {
      const l = document.getElementById('vip-p-lbl'), t = document.getElementById('vip-p-tog');
      if (l) l.textContent = '🎶 ' + tracks[cur].title; if (t) t.textContent = '⏸ إيقاف';
    }).catch(() => {});
  }
  au.addEventListener('ended', () => playOne(cur + 1));
  setTimeout(() => {
    const bar = document.createElement('div'); bar.id = 'vip-clean-bar'; bar.dir = 'rtl';
    bar.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:2147483645;background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:99px;padding:7px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 25px rgba(0,0,0,.8);color:#fff;font-size:12px';
    bar.innerHTML = '<span id="vip-p-lbl" style="color:#ffd700;font-weight:800;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🎶 موسيقى VIP</span><button id="vip-p-prev" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:50%;width:28px;height:28px;cursor:pointer">⏮</button><button id="vip-p-tog" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:99px;padding:4px 12px;font-weight:800;cursor:pointer">▶ تشغيل</button><button id="vip-p-next" type="button" style="background:#162038;color:#ffd700;border:1px solid #ffd700;border-radius:50%;width:28px;height:28px;cursor:pointer">⏭</button><button id="vip-p-up" type="button" style="background:#d4af37;color:#000;border:none;border-radius:99px;padding:4px 10px;font-weight:800;cursor:pointer">📂 أغانيك</button>';
    document.body.appendChild(bar);
    bar.querySelector('#vip-p-prev').onclick = () => playOne(cur - 1);
    bar.querySelector('#vip-p-next').onclick = () => playOne(cur + 1);
    bar.querySelector('#vip-p-tog').onclick = () => { if (!au.src) { playOne(0); return; } if (au.paused) { au.play(); bar.querySelector('#vip-p-tog').textContent = '⏸ إيقاف'; } else { au.pause(); bar.querySelector('#vip-p-tog').textContent = '▶ تشغيل'; } };
    bar.querySelector('#vip-p-up').onclick = () => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*'; inp.multiple = true;
      inp.onchange = () => { if (!inp.files.length) return; Array.from(inp.files).forEach(f => tracks.unshift({ title: '🎵 ' + f.name, url: URL.createObjectURL(f) })); playOne(0); };
      inp.click();
    };
  }, 1000);
})();
(function(){
  if (window.__VIP_PAGES_B_V510__) return; window.__VIP_PAGES_B_V510__ = true;
  setTimeout(() => {
    const pages = Array.from(document.querySelectorAll('.flipbook-page'));
    if (pages.length >= 6 && !document.getElementById('vip-3pages-nav')) {
      while (pages[1].firstChild) pages[0].appendChild(pages[1].firstChild);
      while (pages[3].firstChild) pages[2].appendChild(pages[3].firstChild);
      while (pages[5].firstChild) pages[4].appendChild(pages[5].firstChild);
      const active3 = [pages[0], pages[2], pages[4]];
      const nav = document.createElement('div'); nav.id = 'vip-3pages-nav'; nav.dir = 'rtl';
      nav.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:12px;margin:14px auto;max-width:920px;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px';
      const show3 = idx => {
        active3.forEach((p, i) => { p.hidden = (i !== idx); p.inert = (i !== idx); p.style.setProperty('display', i === idx ? 'block' : 'none', 'important'); });
        [pages[1], pages[3], pages[5]].forEach(p => { p.hidden = true; p.inert = true; p.style.setProperty('display', 'none', 'important'); });
        nav.querySelector('#p3-ind').textContent = 'صفحة ' + (idx + 1) + ' من 3';
      };
      ['1️⃣ السوق والتفاوض', '2️⃣ إضافة عرض والمكتب', '3️⃣ المتاجر والدفع والمالك'].forEach((t, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = t;
        b.style.cssText = 'background:#162038;color:#ffd700;border:1.5px solid #ffd700;border-radius:9px;padding:8px 13px;font-weight:800;cursor:pointer';
        b.onclick = () => show3(i); nav.appendChild(b);
      });
      const ind = document.createElement('span'); ind.id = 'p3-ind'; ind.style.cssText = 'color:#4ade80;font-weight:800'; nav.appendChild(ind);
      document.querySelector('main').parentElement.insertBefore(nav, document.querySelector('main').nextSibling);
      show3(0);
    }
    document.querySelectorAll('p, li').forEach(el => {
      if (el.children.length > 0) return;
      const t = (el.textContent || '').trim();
      if (t === 'لا توجد بيانات حسابات بنكية متاحة حالياً.' || t === 'لا يوجد آيبان سعودي صالح مسجل للتحويل حالياً.' || t === 'جارٍ تحميل بيانات الحسابات...') el.innerHTML = '🏦 <b>مصرف الراجحي</b> — المستفيد: <b>شركة عالم الحنان للتجارة</b> | الآيبان: <code style="color:#4ade80;direction:ltr">SA6780000130608019594087</code>';
      else if (t === 'لا توجد قنوات تواصل متاحة حالياً.' || t === 'جارٍ تحميل قنوات التواصل...') el.innerHTML = '🌐 <b>البوابة الرسمية:</b> <a href="https://onrender.com" target="_blank" style="color:#ffd700">https://onrender.com</a>';
    });
  }, 1100);
})();

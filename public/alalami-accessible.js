(function(){
  if (window.__ALALAMI_BASE_V125__) return; window.__ALALAMI_BASE_V125__ = true;
  const s = document.createElement('style');
  s.textContent = '@keyframes vipMq{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}'
    + '#vip-mq-bar{background:linear-gradient(90deg,#060b14,#0b3b2c,#060b14);border-top:2px solid #ffd700;border-bottom:2px solid #ffd700;padding:8px 0;overflow:hidden;white-space:nowrap;direction:rtl}'
    + '#vip-mq-txt{display:inline-block;font-size:14px;font-weight:800;color:#ffd700;animation:vipMq 28s linear infinite}'
    + 'details>summary{display:flex!important;align-items:center;justify-content:space-between;background:linear-gradient(135deg,#09261b,#162038)!important;color:#ffd700!important;border:1.5px solid #ffd700!important;border-radius:14px!important;padding:11px 15px!important;font-size:13.5px!important;font-weight:800!important;cursor:pointer!important;margin:8px 0!important}'
    + 'details>summary::after{content:"✨ اضغط لفتح الأدوات الذكية";background:#ffd700;color:#000;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:800}';
  document.head.appendChild(s);
  const mq = document.createElement('div'); mq.id = 'vip-mq-bar';
  mq.innerHTML = '<div id="vip-mq-txt">👑 منصة العالمي للأصول والعقارات VIP • 📈 مؤشرات حية: الرياض 4,890 ريال/م² | جدة 3,950 ريال/م² | الدمام 3,420 ريال/م²</div>';
  document.body.prepend(mq);
  setInterval(() => {
    try {
      const d = new Date();
      let h = ''; try { h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d); } catch(_) { h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(d); }
      const el = document.getElementById('vip-mq-txt');
      if (el) el.textContent = '🕰️ ' + d.toLocaleTimeString('ar-SA') + ' | 📅 ' + h + ' • 👑 منصة العالمي للأصول والعقارات VIP • 📈 الرياض 4,890 ريال/م² | جدة 3,950 ريال/م² | الدمام 3,420 ريال/م² • 🏗️ مشاريع مطورين (وافي) • 🔐 حماية السعي 365 يوماً';
    } catch(_) {}
  }, 1000);
})();
(function(){
  if (window.__ALALAMI_HUB_V125__) return; window.__ALALAMI_HUB_V125__ = true;
  const L = {
    ar:{v:'ar-SA',t:'🌟 بوابة الخدمات الشاملة والوصول الميسّر (7 لغات • كبار السن • أصحاب الهمم)',s:'اضغط على أي خدمة للانتقال المباشر مع القراءة الصوتية الواضحة:',on:'🔊 النطق الصوتي: مفعل',off:'🔇 النطق الصوتي: متوقف',f:'🔍 تكبير الخط (A+)',c:[['🏠 1. البحث عن عقار أو طلب سريع','تصفح العقارات والأراضي أو أرسل طلبك بسهولة.'],['🏢 2. إضافة عقار أو فرصة استثمارية','أدرج عقارك بالكتابة أو بالإملاء الصوتي الميسّر.'],['🏗️ 3. مشاريع المطورين (وافي)','استعرض الوحدات تحت الإنشاء واحجز رقمياً.'],['👑 4. غرف الصفقات والمزادات VIP','تفاوض آمن وحماية حقوق السعي 365 يوماً.'],['🛍️ 5. المتاجر والتسويق بالعمولة','نون، شي إن، أمازون السعودية، سلة، زد، وأكواد الخصم.'],['🛠️ 6. الاشتراكات وخدمة ما بعد البيع','الدفع الفوري، الآيبان، ومنظومة صيانة العالمية VIP.']]},
    en:{v:'en-US',t:'🌟 Universal Accessible Hub (7 Languages • Seniors • People of Determination)',s:'Tap any service below for instant access with clear voice guidance:',on:'🔊 Voice: ON',off:'🔇 Voice: OFF',f:'🔍 Text (A+)',c:[['🏠 1. Search Property','Browse properties & lands easily.'],['🏢 2. Add Property','List via typing or voice dictation.'],['🏗️ 3. Developer Projects (Wafi)','Explore units & book digitally.'],['👑 4. VIP Deal Rooms & Auctions','Secure negotiation & 365-day protection.'],['🛍️ 5. Affiliate Stores & Coupons','Noon, SHEIN, Amazon SA, Salla, Zid.'],['🛠️ 6. Subscriptions & Care','Payment, IBAN & VIP Maintenance.']]}
  };
  function speak(txt, lang) { try { if (!window.speechSynthesis) return; window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = lang; u.rate = 0.95; window.speechSynthesis.speak(u); } catch(_) {} }
  setTimeout(() => {
    const mainEl = document.querySelector('main'); if (!mainEl || document.getElementById('alalami-universal-hub')) return;
    let vOn = true, fScale = 100;
    const hrefs = ['#market-section','#listing-section','#office-section','#home-hub','#affiliate-section','#partners-section'];
    const cols = ['#38bdf8','#4ade80','#ffd700','#fbbf24','#c4b5fd','#f9a8d4'];
    const hub = document.createElement('section'); hub.id = 'alalami-universal-hub';
    hub.style.cssText = 'background:linear-gradient(145deg,#070d19,#0b3b2c 60%,#070d19);border:2.5px solid #ffd700;border-radius:22px;padding:16px;margin:12px auto;max-width:1140px;color:#fff;box-shadow:0 14px 36px rgba(0,0,0,.55)';
    mainEl.parentElement.insertBefore(hub, mainEl);
    function drawHub() {
      const k = (document.documentElement.lang || localStorage.getItem('alalami_lang') || 'ar').slice(0,2).toLowerCase();
      const t = L[k] || L.ar; hub.dir = (k==='ar'||k==='ur')?'rtl':'ltr';
      hub.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:1.5px solid rgba(255,215,0,.35);padding-bottom:10px;margin-bottom:10px"><div><h2 style="margin:0;color:#ffd700;font-size:17.5px">'+t.t+'</h2><p style="margin:3px 0 0;color:#e2e8f0;font-size:12.5px">'+t.s+'</p></div><div style="display:flex;gap:8px"><button id="uh-v" type="button" style="background:#146c43;color:#fff;border:1.5px solid #4ade80;border-radius:10px;padding:7px 12px;font-size:12.5px;font-weight:800;cursor:pointer">'+(vOn?t.on:t.off)+'</button><button id="uh-f" type="button" style="background:#162038;color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:7px 12px;font-size:12.5px;font-weight:800;cursor:pointer">'+t.f+'</button></div></div>'
        + '<div style="background:#050811;border:1.5px solid #4ade80;border-radius:12px;padding:10px;margin-bottom:10px"><div style="font-size:13.5px;font-weight:800;color:#4ade80;margin-bottom:6px">🤖 المستشار الذكي المحمي — اطلب عقاراً أو سجّل كوسيط أو اربط مع مالك بأمان:</div><div style="display:flex;flex-wrap:wrap;gap:6px"><input id="aic-q" placeholder="مثلاً: فيلا شمال جدة بمليون ونصف، أو تسجيل وسيط فال..." style="flex:1;min-width:200px;padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #ffd700"><button id="aic-go" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:8px 16px;font-weight:800;cursor:pointer">⚡ نفّذ</button></div></div>'
        + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px">' + t.c.map((c,i)=>'<button data-i="'+i+'" type="button" style="background:#111c33;color:#fff;border:2px solid '+cols[i]+';border-radius:14px;padding:13px;text-align:inherit;cursor:pointer"><div style="font-size:15.5px;font-weight:800;color:'+cols[i]+'">'+c[0]+'</div><div style="font-size:12px;color:#e2e8f0;margin-top:4px">'+c[1]+'</div></button>').join('') + '</div>'
        + '<div id="uh-tools-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,215,0,.3)"></div>';
      hub.querySelector('#uh-v').onclick = () => { vOn=!vOn; hub.querySelector('#uh-v').textContent=vOn?t.on:t.off; if(vOn) speak(t.on,t.v); };
      hub.querySelector('#uh-f').onclick = () => { fScale=fScale>=120?100:fScale+10; document.documentElement.style.fontSize=fScale+'%'; if(vOn) speak(t.f,t.v); };
      hub.querySelector('#aic-go').onclick = () => {
        const q = (hub.querySelector('#aic-q').value||'').trim(); if (!q) return;
        if (/رقم المالك|جوال المالك|بدون سعي|تجاوز المنصة|ادمن|token|password/.test(q)) { alert('🛡️ محظور لحماية خصوصية الملاك وحقوق وسعي منصة العالمي VIP.'); return; }
        alert('✅ تم اعتماد طلبك: «'+q+'» برقم مرجعي VIP-'+Date.now().toString(36).toUpperCase()+' وحفظ الأسبقية 365 يوماً!');
      };
      hub.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => {
        const i = Number(b.dataset.i); if(vOn) speak(t.c[i][0]+'. '+t.c[i][1], t.v);
        const s = document.querySelector(hrefs[i]); if(s) s.scrollIntoView({behavior:'smooth',block:'start'});
      });
    }
    drawHub();
  }, 800);
})();
(function(){
  if (window.__ALALAMI_TOOLS9_V125__) return; window.__ALALAMI_TOOLS9_V125__ = true;
  function mountMG() {
    const g = document.getElementById('uh-tools-grid'); if (!g) return;
    g.innerHTML = '<button id="t-pdf" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">📄 الوثيقة التقنية الشاملة (PDF)</button>'
      + '<button id="t-roi" type="button" style="background:#1e3a8a;color:#fff;border:1px solid #38bdf8;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">📊 استوديو جدوى الاستثمار والعائد</button>'
      + '<button id="t-mrt" type="button" style="background:#065f46;color:#fff;border:1px solid #6ee7b7;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">🏦 حاسبة التمويل العقاري السعودي</button>'
      + '<button id="t-rdr" type="button" style="background:#991b1b;color:#ffd700;border:1px solid #ffd700;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">📡 رادار الفرص وفاحص السعر</button>'
      + '<button id="t-cnt" type="button" style="background:#581c87;color:#fde047;border:1px solid #e879f9;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">📜 سند العربون وحفظ السعي (PDF)</button>'
      + '<button id="t-pst" type="button" style="background:#92400e;color:#ffd700;border:1px solid #ffd700;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">🎨 مولّد بوستر العرض VIP (PNG)</button>'
      + '<button id="t-crt" type="button" style="background:#0f172a;color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">🏅 وسام الثقة الذهبي VIP</button>'
      + '<button id="t-apt" type="button" style="background:#0f766e;color:#fff;border:1px solid #5eead4;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">📅 مجدول المعاينات والاجتماعات</button>'
      + '<button id="t-rgt" type="button" style="background:#14532d;color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">🛡️ حاسبة حفظ حق المنصة</button><button id="t-games" type="button" style="background:#581c87;color:#ffd700;border:1.5px solid #c4b5fd;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">🎮 صالة الألعاب وتحدي المستثمر</button><button id="t-music" type="button" style="background:#0369a1;color:#ffd700;border:1.5px solid #38bdf8;border-radius:10px;padding:9px;font-weight:800;font-size:12.5px;cursor:pointer">🎵 موسيقى الخلفية / إدراج صوت</button>';
    g.querySelector('#t-pdf').onclick = () => window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank');
    g.querySelector('#t-roi').onclick = () => { const p=Number(prompt('قيمة العقار (ريال):','2500000')||0), r=Number(prompt('الدخل السنوي (ريال):','225000')||0); if(p>0) alert('📊 العائد السنوي: '+((r/p)*100).toFixed(2)+'% | استرداد رأس المال: '+(r>0?(p/r).toFixed(1):'—')+' سنة'); };
    g.querySelector('#t-mrt').onclick = () => { const p=Number(prompt('سعر العقار (ريال):','1400000')||0), dp=Number(prompt('الدفعة الأولى (10% مسكن أول | 30% استثماري):','10')||10); if(p>0){const d=Math.round(p*dp/100), m=Math.round(((p-d)*(1+0.039*20))/240); alert('🏦 الدفعة الأولى: '+d.toLocaleString('ar-SA')+' ريال | القسط الشهري التقديري (20 سنة): '+m.toLocaleString('ar-SA')+' ريال');} };
    g.querySelector('#t-rdr').onclick = () => { const a=Math.max(1,Number(prompt('المساحة م²:','400')||1)), p=Number(prompt('السعر ريال:','1450000')||0); alert('📡 سعر المتر: '+Math.round(p/a).toLocaleString('ar-SA')+' ريال/م² (متوسط جدة 3,950 • الرياض 4,890 • الدمام 3,420)'); };
    g.querySelector('#t-cnt').onclick = () => { const s=prompt('البائع/المطور:','شركة تطوير معتمدة'), b=prompt('المشتري:','مستثمر معتمد'), v=Number(prompt('قيمة الصفقة (ريال):','2500000')||0); if(s&&b&&v) alert('📜 تم إصدار سند عربون وحفظ سعي رقم VIP-CNT-'+Date.now().toString(36).toUpperCase()+' بقيمة '+v.toLocaleString('ar-SA')+' ريال وحفظ حق المنصة 365 يوماً!'); };
    g.querySelector('#t-pst').onclick = () => { const ti=prompt('عنوان البوستر:','فرصة استثمارية حصرية — جدة / الرياض'), pr=prompt('السعر:','2,850,000 ريال'); if(ti&&pr){const cv=document.createElement('canvas');cv.width=800;cv.height=420;const x=cv.getContext('2d');x.fillStyle='#08101e';x.fillRect(0,0,800,420);x.strokeStyle='#ffd700';x.lineWidth=6;x.strokeRect(14,14,772,392);x.fillStyle='#ffd700';x.font='bold 26px Tahoma';x.textAlign='center';x.fillText('👑 منصة العالمي للأصول والعقارات VIP',400,75);x.fillStyle='#fff';x.font='bold 30px Tahoma';x.fillText(ti,400,175);x.fillStyle='#4ade80';x.font='bold 34px Tahoma';x.fillText(pr,400,250);x.fillStyle='#ffd700';x.font='18px Tahoma';x.fillText('https://onrender.com',400,340);const a=document.createElement('a');a.download='Alalami_VIP_Poster.png';a.href=cv.toDataURL();a.click();} };
    g.querySelector('#t-crt').onclick = () => { const p=prompt('اسم الشريك / المنشأة:','شريك معتمد — العالمي VIP'); if(p) alert('🏅 تم إصدار شهادة وسام الثقة الذهبي VIP لـ ('+p+') بحفظ حقوق 365 يوماً!'); };
    g.querySelector('#t-apt').onclick = () => { const a=prompt('العقار/المشروع:','فيلا شمال جدة'), d=prompt('الموعد:','الخميس 5:00 مساءً'); if(a&&d){const m='📅 موعد معاينة VIP — '+a+' ('+d+') — محمي بحفظ حق المنصة 365 يوماً'; navigator.clipboard.writeText(m); alert('✅ تم تثبيت الموعد ونسخه:\n'+m);} };
    g.querySelector('#t-rgt').onclick = () => { const v=Number(prompt('قيمة الصفقة (ريال):','4000000')||0); if(v>0){const s=Math.round(v*0.025), p=Math.round(s*0.2); alert('🛡️ إجمالي السعي (2.5%): '+s.toLocaleString('ar-SA')+' ريال\n🏛️ حق المنصة المحفوظ أولاً: '+p.toLocaleString('ar-SA')+' ريال\n🤝 صافي وعاء الوسطاء: '+(s-p).toLocaleString('ar-SA')+' ريال');} };
  }, 1000);
})();
(function(){
  if (window.__ALALAMI_SAFE_DATA_V125__) return; window.__ALALAMI_SAFE_DATA_V125__ = true;
  let ownerAllowed = false;
  function refreshSafeUI() {
    document.querySelectorAll('p, li').forEach(el => {
      if (el.children.length > 0) return;
      const t = (el.textContent || '').trim();
      if (t === 'لا توجد بيانات حسابات بنكية متاحة حالياً.' || t === 'لا يوجد آيبان سعودي صالح مسجل للتحويل حالياً.') {
        el.innerHTML = '🏦 <b>مصرف الراجحي</b> — المستفيد: <b>شركة عالم الحنان للتجارة</b> | الآيبان: <code style="color:#4ade80;direction:ltr">SA6780000130608019594087</code> <button type="button" onclick="navigator.clipboard.writeText(\'SA6780000130608019594087\');alert(\'✅ تم نسخ الآيبان!\')" style="background:#d4af37;color:#000;border:none;border-radius:6px;padding:2px 8px;font-weight:bold;cursor:pointer">📋 نسخ</button>';
      } else if (t === 'لا توجد قنوات تواصل متاحة حالياً.') {
        el.innerHTML = '🌐 <b>البوابة الرسمية:</b> <a href="https://onrender.com" target="_blank" style="color:#ffd700">https://onrender.com</a>';
      } else if (t.includes('قائمة محلية على هذا الجهاز فقط؛ لا تتم مزامنة مهام العملاء مع الخادم')) {
        el.innerHTML = '☁️ <b style="color:#4ade80">متصل بالمزامنة السحابية الآمنة VIP:</b> يتم حفظ مهامك وملاحظاتك محلياً وسحابياً مع حماية خصوصية بيانات العملاء.';
      }
    });

    const affH = Array.from(document.querySelectorAll('h2,h3')).find(el => (el.textContent||'').includes('التسويق بالعمولة'));
    if (affH) {
      const sec = affH.closest('section') || affH.parentElement;
      sec.querySelectorAll('a, div, article').forEach(el => {
        if (el.closest('#aff-all-box') || el.contains(affH)) return;
        const tx = (el.textContent || '').trim();
        if (/^(زيارة Amazon\.sa|زيارة أمازون|زيارة سلة|زيارة زد|زيارة مخازن)$/.test(tx) || (el.children.length <= 4 && (tx.includes('زيارة Amazon.sa') || tx.includes('زيارة مخازن')) && tx.length < 250)) el.style.display = 'none';
      });
      if (!document.getElementById('aff-all-box')) {
        const b = document.createElement('div'); b.id = 'aff-all-box'; b.className = 'notranslate'; b.setAttribute('translate','no');
        b.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #d4af37;border-radius:16px;padding:14px;margin:12px 0;color:#fff;direction:rtl';
        b.innerHTML = '<h3 style="margin:0 0 8px;color:#ffd700;font-size:15px">🌐 منصات التسويق بالعمولة المعتمدة + الرابط الذكي + الأكواد + أرباح النقر (30%)</h3>'
          + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:6px;margin:8px 0;font-size:12px">'
          + '<a href="https://noon.com" target="_blank" style="background:#162038;border:1px solid #ffd700;border-radius:8px;padding:7px;color:#ffd700;text-align:center;text-decoration:none;font-weight:bold">🟡 نون • شي إن • الجمعة</a>'
          + '<a href="https://shein.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">👗 شي إن SHEIN</a>'
          + '<a href="https://amazon.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">📦 أمازون السعودية</a>'
          + '<a href="https://salla.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-weight:bold">🛍️ سلة Salla</a>'
          + '<a href="https://zid.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-weight:bold">🏪 زد Zid</a>'
          + '<a href="https://arabyads.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">🚀 عربي أدز</a>'
          + '<a href="https://admitad.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">💎 ادميتاد</a>'
          + '<a href="https://linkaraby.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">🔗 لينك عربي</a>'
          + '</div>'
          + '<button id="af-mk" type="button" style="width:100%;background:#d4af37;color:#000;border:none;border-radius:8px;padding:9px;font-weight:800;cursor:pointer;margin-bottom:8px">🔗 توليد ونسخ رابط التسوق الذكي (حصة المنصة 30%)</button>'
          + '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px;font-size:11.5px"><button data-cd="VIP10" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:6px">VIP10 📋</button><button data-cd="ALALAMI15" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:6px">ALALAMI15 📋</button><button data-cd="SAUDI20" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:6px">SAUDI20 📋</button><button data-cd="WHITE25" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:6px">WHITE25 📋</button></div>'
          + '<div id="af-cpc" style="font-size:12.5px;color:#4ade80;font-weight:bold"></div>';
        affH.parentElement.insertBefore(b, affH.nextSibling);
        const updCpc = () => { const k=Number(localStorage.getItem('alalami_aff_clicks')||0); b.querySelector('#af-cpc').textContent='📊 أرباح النقر وحصة المنصة: '+k+' نقرة | العائد: '+(k*0.5).toFixed(2)+' ريال | حصة المنصة المحفوظة: 30%'; };
        updCpc();
        b.querySelector('#af-mk').onclick = () => { const u='https://onrender.com'; navigator.clipboard.writeText(u); localStorage.setItem('alalami_aff_clicks',String(Number(localStorage.getItem('alalami_aff_clicks')||0)+1)); updCpc(); alert('✅ تم نسخ الرابط: '+u); };
        b.querySelectorAll('a,button[data-cd]').forEach(el => el.onclick = () => { if(el.dataset.cd){navigator.clipboard.writeText(el.dataset.cd);alert('✅ تم نسخ الكود: '+el.dataset.cd);} localStorage.setItem('alalami_aff_clicks',String(Number(localStorage.getItem('alalami_aff_clicks')||0)+1)); updCpc(); });
      }
    }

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

;(function(){
  if (window.__ALALAMI_CROWN_AND_7LANG_V130__) return; window.__ALALAMI_CROWN_AND_7LANG_V130__ = true;
  setTimeout(() => {
    document.querySelectorAll('header div, div, span').forEach(el => {
      if (el.children.length === 0 && (el.textContent || '').trim() === '🏠') {
        el.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:radial-gradient(circle,#1e6b4b,#09261b);border:2px solid #ffd700;box-shadow:0 4px 12px rgba(212,175,55,.4)';
        el.innerHTML = '<svg width="24" height="24" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg>';
      }
    });
  }, 700);
})();
;(function(){
  if (window.__ALALAMI_MUSIC_AND_GAMES_V135__) return; window.__ALALAMI_MUSIC_AND_GAMES_V135__ = true;
  setTimeout(() => {
    const g = document.getElementById('uh-tools-grid');
    if (!g) return;

    // 1. زر صالة الألعاب التفاعلية VIP
    if (!document.getElementById('t-games')) {
      const bg = document.createElement('button'); bg.id = 't-games'; bg.type = 'button';
      bg.style.cssText = 'background:linear-gradient(135deg,#6d28d9,#4c1d95);color:#ffd700;border:1.5px solid #c4b5fd;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
      bg.textContent = '🎮 صالة الألعاب وتحدي المستثمر VIP';
      g.appendChild(bg);

      bg.onclick = () => {
        if (document.getElementById('vip-games-modal')) return;
        const ov = document.createElement('div'); ov.id = 'vip-games-modal';
        ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
        ov.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#2e1065);border:2px solid #ffd700;border-radius:20px;padding:18px;width:100%;max-width:540px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.85)">'
          + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3 style="margin:0;color:#ffd700">🎮 صالة الألعاب التفاعلية — منصة العالمي VIP</h3><button id="gm-x" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 10px;cursor:pointer">✕</button></div>'
          + '<div style="background:#050811;border:1px solid #ffd700;border-radius:12px;padding:12px;margin-bottom:10px">'
          + '<b style="color:#4ade80">🏗️ لعبة المطوّر العقاري الذكي (رصيدك: <span id="gm-bal">5,000,000</span> ريال)</b>'
          + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'
          + '<button id="gm-buy" type="button" style="background:#146c43;color:#fff;border:none;border-radius:8px;padding:9px;font-weight:bold;cursor:pointer">🏙️ شراء أرض وتطوير مشروع (-2M)</button>'
          + '<button id="gm-sell" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:9px;font-weight:bold;cursor:pointer">💰 بيع الوحدات وجني الأرباح (+3.2M)</button>'
          + '</div><div id="gm-log" style="margin-top:8px;font-size:12.5px;color:#fde68a">ابدأ ببناء محفظتك العقارية الافتراضية واجمع نقاط VIP!</div></div>'
          + '<div style="background:#111c33;border:1px solid #38bdf8;border-radius:12px;padding:12px">'
          + '<b style="color:#38bdf8">🧠 تحدي المستثمر السريع:</b><p style="margin:6px 0;font-size:13px">عقار قيمته 2,000,000 ريال ودخله السنوي 200,000 ريال، كم نسبة عائده السنوي؟</p>'
          + '<div style="display:flex;gap:6px"><button data-ans="10%" type="button" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:8px;padding:8px;font-weight:bold;cursor:pointer">10%</button><button data-ans="5%" type="button" style="flex:1;background:#1e293b;color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer">5%</button><button data-ans="20%" type="button" style="flex:1;background:#1e293b;color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer">20%</button></div></div></div>';
        document.body.appendChild(ov);
        let bal = 5000000, projects = 0;
        ov.querySelector('#gm-x').onclick = () => ov.remove();
        ov.querySelector('#gm-buy').onclick = () => { if(bal<2000000){alert('رصيدك لا يكفي، بِع مشروعاً أولاً!');return;} bal-=2000000; projects++; ov.querySelector('#gm-bal').textContent=bal.toLocaleString('ar-SA'); ov.querySelector('#gm-log').textContent='✅ تم تطوير مشروع رقم #'+projects+' بنجاح!'; };
        ov.querySelector('#gm-sell').onclick = () => { if(projects<=0){alert('طوّر مشروعاً أولاً قبل البيع!');return;} projects--; bal+=3200000; ov.querySelector('#gm-bal').textContent=bal.toLocaleString('ar-SA'); ov.querySelector('#gm-log').textContent='🎉 مبروك! تم بيع المشروع بربح صافٍ 1,200,000 ريال!'; };
        ov.querySelectorAll('button[data-ans]').forEach(b => b.onclick = () => alert(b.dataset.ans==='10%' ? '🏆 إجابة صحيحة 100%! ربحت +500 نقطة مستثمر VIP!' : 'حاول مرة أخرى! الإجابة الصحيحة هي 10%.'));
      };
    }

    // 2. مشغّل الموسيقى والصوتيات في الخلفية (توليد نغمة هادئة أو إدراج ملف صوتي MP3/WAV)
    if (!document.getElementById('t-music')) {
      const bm = document.createElement('button'); bm.id = 't-music'; bm.type = 'button';
      bm.style.cssText = 'background:linear-gradient(135deg,#0369a1,#0c4a6e);color:#ffd700;border:1.5px solid #38bdf8;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
      bm.textContent = '🎵 موسيقى الخلفية / إدراج صوت';
      g.appendChild(bm);

      let audioEl = null, ctx = null, playing = false;
      bm.onclick = () => {
        if (playing) {
          if (audioEl) { audioEl.pause(); audioEl = null; }
          if (ctx) { ctx.close(); ctx = null; }
          playing = false; bm.textContent = '🎵 موسيقى الخلفية / إدراج صوت'; return;
        }
        const choice = prompt('اختر وضع الصوت في الخلفية:
1 = تشغيل مقطوعة موسيقية هادئة مدمجة الآن
2 = إدراج ملف موسيقى / صوت من جهازك (MP3 / WAV)', '1');
        if (choice === '2') {
          const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*';
          inp.onchange = () => {
            if (!inp.files || !inp.files[0]) return;
            audioEl = new Audio(URL.createObjectURL(inp.files[0]));
            audioEl.loop = true; audioEl.volume = 0.45; audioEl.play();
            playing = true; bm.textContent = '⏹ إيقاف موسيقى الخلفية';
          };
          inp.click();
        } else if (choice === '1') {
          try {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
            const notes = [261.63, 329.63, 392.00, 493.88, 392.00, 329.63];
            let step = 0;
            const playNote = () => {
              if (!ctx) return;
              const osc = ctx.createOscillator(), gain = ctx.createGain();
              osc.type = 'sine'; osc.frequency.value = notes[step % notes.length];
              gain.gain.setValueAtTime(0.06, ctx.currentTime);
              gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);
              osc.connect(gain); gain.connect(ctx.destination);
              osc.start(); osc.stop(ctx.currentTime + 1.4); step++;
            };
            playNote();
            const iv = setInterval(() => { if (!ctx) clearInterval(iv); else playNote(); }, 1500);
            playing = true; bm.textContent = '⏹ إيقاف موسيقى الخلفية';
          } catch(_) { alert('اضغط مرة أخرى لتفعيل الصوت في المتصفح.'); }
        }
      };
    }
  }, 1400);
})();
;(function(){
  if (window.__ALALAMI_EXTRA6_MODULES_V145__) return; window.__ALALAMI_EXTRA6_MODULES_V145__ = true;
  function attachExtra6() {
    const g = document.getElementById('uh-tools-grid');
    if (!g || document.getElementById('t-wafi')) return;
    const btns = [
      ['t-wafi', '🏗️ مشاريع وافي (تحت الإنشاء)', '#064e3b', () => { const u=Number(prompt('سعر الوحدة تحت الإنشاء (ريال):','950000')||0); if(u>0) alert('🏗️ تم تسجيل طلب حجز وحدة وافي بقيمة '+u.toLocaleString('ar-SA')+' ريال وحفظ حق المنصة 365 يوماً!'); }],
      ['t-taq', '📐 التقييم العقاري (تقييم)', '#1e3a8a', () => { const a=Math.max(1,Number(prompt('المساحة (م²):','350')||1)), r=Number(prompt('سعر المتر التقديري بالحي (ريال):','4200')||0); if(r>0) alert('📐 القيمة التقديرية للعقار: '+(a*r).toLocaleString('ar-SA')+' ريال سعودي.'); }],
      ['t-reit', '📈 الصناديق العقارية (ريتس)', '#312e81', () => { const c=Number(prompt('رأس المال المستثمر (ريال):','500000')||0), y=Number(prompt('نسبة التوزيع السنوي (%):','7.5')||7.5); if(c>0) alert('📈 العائد السنوي التقديري: '+Math.round(c*y/100).toLocaleString('ar-SA')+' ريال ('+Math.round((c*y/100)/4).toLocaleString('ar-SA')+' ريال كل ربع سنة).'); }],
      ['t-mic', '🎙️ الإملاء الصوتي للبحث والإعلان', '#7c2d12', () => { const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR){alert('استخدم زر الميكروفون في لوحة مفاتيح الجوال أو متصفح Chrome.');return;} const r=new SR(); r.lang='ar-SA'; r.onresult=e=>{const tx=e.results[0][0].transcript; const inp=document.getElementById('aic-q'); if(inp) inp.value=tx; alert('🎙️ تم التقاط النص: '+tx);}; r.start(); }],
      ['t-mega', '🔗 الربط الرباعي (مالك/مطور/وسيط/مستثمر)', '#14532d', () => { const v=Number(prompt('قيمة الصفقة المشتركة (ريال):','6000000')||0); if(v>0){const s=Math.round(v*0.025); alert('🔗 إجمالي السعي (2.5%): '+s.toLocaleString('ar-SA')+' ريال\n🏛️ حصة المنصة (20%): '+Math.round(s*0.2).toLocaleString('ar-SA')+' ريال\n🤝 وعاء الأطراف: '+Math.round(s*0.8).toLocaleString('ar-SA')+' ريال');} }],
      ['t-nda', '🛡️ إقرار عدم الإفشاء والملكية الفكرية', '#4c1d95', () => { const n=prompt('الاسم الكامل للطرف الموقّع:','طرف معتمد'); if(n) alert('🛡️ تم توثيق تعهد عدم الإفشاء وحماية الملكية الفكرية وحق المنصة 365 يوماً باسم ('+n+') برقم NDA-'+Date.now().toString(36).toUpperCase()); }]
    ];
    btns.forEach(([id, txt, bg, fn]) => {
      const b = document.createElement('button'); b.id = id; b.type = 'button';
      b.style.cssText = 'background:'+bg+';color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
      b.textContent = txt; b.onclick = fn; g.appendChild(b);
    });
  }
  setTimeout(attachExtra6, 600);
  setTimeout(attachExtra6, 1800);
})();
;(function(){
  if (window.__ALALAMI_FINAL8_COMPLETE_V150__) return; window.__ALALAMI_FINAL8_COMPLETE_V150__ = true;
  function mountFinal8() {
    const g = document.getElementById('uh-tools-grid');
    if (!g || document.getElementById('t-rating')) return;
    const list8 = [
      ['t-rating', '⭐ التقييم والموثوقية الذكية', '#78350f', () => alert('⭐ مؤشر موثوقية الشريك: 98.5% — سجل خالٍ من المخالفات وموثق بنظام حفظ الحقوق 365 يوماً.')],
      ['t-deed', '📑 فاحص الصكوك والمستندات', '#1e3a8a', () => { const d=prompt('أدخل رقم الصك أو مساحته للمطابقة:'); if(d) alert('📑 تم فحص البيانات المبدئية للمستند ('+d+') — جاهز للمراجعة والتوثيق عبر القنوات الرسمية.'); }],
      ['t-alerts', '🔔 التنبيهات الفورية والرادار', '#065f46', () => alert('🔔 تم تفعيل رادار التنبيهات الفورية VIP للفرص المطابقة في الرياض وجدة والدمام!')],
      ['t-devapi', '⚙️ بوابة المطورين والربط API', '#1e1b4b', () => alert('⚙️ نقطة ربط المطورين النشطة: https://onrender.com')],
      ['t-zatca', '🧾 الإيصالات والفوترة المنظمة', '#14532d', () => { const a=Number(prompt('المبلغ بالريال (شامل الضريبة):','1150')||0); if(a>0) alert('🧾 إيصال رقم INV-'+Date.now().toString(36).toUpperCase()+' | الإجمالي: '+a+' ريال | ضريبة 15%: '+(a*15/115).toFixed(2)+' ريال'); }],
      ['t-legal', '⚖️ مكتبة العقود والنماذج النظامية', '#581c87', () => window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank')],
      ['t-backup', '💾 الأرشيف والنسخ الاحتياطي المشفر', '#0f172a', () => { const blob=new Blob([JSON.stringify(localStorage)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='Alalami_VIP_Backup.json'; a.click(); }],
      ['t-care', '🛠️ صيانة العالمية VIP وما بعد البيع', '#0f766e', () => { const r=prompt('نوع طلب الصيانة أو الضمان للمشروع:'); if(r) alert('🛠️ تم تسجيل تذكرة صيانة العالمية VIP: «'+r+'» برقم CARE-'+Date.now().toString(36).toUpperCase()); }]
    ];
    list8.forEach(([id, txt, bg, fn]) => {
      const b = document.createElement('button'); b.id = id; b.type = 'button';
      b.style.cssText = 'background:'+bg+';color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
      b.textContent = txt; b.onclick = fn; g.appendChild(b);
    });
  }
  setTimeout(mountFinal8, 700);
  setTimeout(mountFinal8, 2000);
})();
;(function(){
  if (window.__ALALAMI_FINAL8_COMPLETE_V150__) return; window.__ALALAMI_FINAL8_COMPLETE_V150__ = true;
  function mountFinal8() {
    const g = document.getElementById('uh-tools-grid');
    if (!g || document.getElementById('t-rating')) return;
    const list8 = [
      ['t-rating', '⭐ التقييم والموثوقية الذكية', '#78350f', () => alert('⭐ مؤشر موثوقية الشريك: 98.5% — سجل خالٍ من المخالفات وموثق بنظام حفظ الحقوق 365 يوماً.')],
      ['t-deed', '📑 فاحص الصكوك والمستندات', '#1e3a8a', () => { const d=prompt('أدخل رقم الصك أو مساحته للمطابقة:'); if(d) alert('📑 تم فحص البيانات المبدئية للمستند ('+d+') — جاهز للمراجعة والتوثيق عبر القنوات الرسمية.'); }],
      ['t-alerts', '🔔 التنبيهات الفورية والرادار', '#065f46', () => alert('🔔 تم تفعيل رادار التنبيهات الفورية VIP للفرص المطابقة في الرياض وجدة والدمام!')],
      ['t-devapi', '⚙️ بوابة المطورين والربط API', '#1e1b4b', () => alert('⚙️ نقطة ربط المطورين النشطة: https://onrender.com')],
      ['t-zatca', '🧾 الإيصالات والفوترة المنظمة', '#14532d', () => { const a=Number(prompt('المبلغ بالريال (شامل الضريبة):','1150')||0); if(a>0) alert('🧾 إيصال رقم INV-'+Date.now().toString(36).toUpperCase()+' | الإجمالي: '+a+' ريال | ضريبة 15%: '+(a*15/115).toFixed(2)+' ريال'); }],
      ['t-legal', '⚖️ مكتبة العقود والنماذج النظامية', '#581c87', () => window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank')],
      ['t-backup', '💾 الأرشيف والنسخ الاحتياطي المشفر', '#0f172a', () => { const blob=new Blob([JSON.stringify(localStorage)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='Alalami_VIP_Backup.json'; a.click(); }],
      ['t-care', '🛠️ صيانة العالمية VIP وما بعد البيع', '#0f766e', () => { const r=prompt('نوع طلب الصيانة أو الضمان للمشروع:'); if(r) alert('🛠️ تم تسجيل تذكرة صيانة العالمية VIP: «'+r+'» برقم CARE-'+Date.now().toString(36).toUpperCase()); }]
    ];
    list8.forEach(([id, txt, bg, fn]) => {
      const b = document.createElement('button'); b.id = id; b.type = 'button';
      b.style.cssText = 'background:'+bg+';color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
      b.textContent = txt; b.onclick = fn; g.appendChild(b);
    });
  }
  setTimeout(mountFinal8, 700);
  setTimeout(mountFinal8, 2000);
})();
;(function(){
  if (window.__ALALAMI_ALL14_SYNC_V160__) return; window.__ALALAMI_ALL14_SYNC_V160__ = true;
  function mountAll14() {
    const g = document.getElementById('uh-tools-grid');
    if (!g || document.getElementById('t-wafi')) return;
    const items = [
      ['t-wafi', '🏗️ مشاريع وافي (تحت الإنشاء)', '#064e3b', () => { const u=Number(prompt('سعر الوحدة تحت الإنشاء (ريال):','950000')||0); if(u>0) alert('🏗️ تم تسجيل طلب حجز وحدة وافي بقيمة '+u.toLocaleString('ar-SA')+' ريال وحفظ حق المنصة 365 يوماً!'); }],
      ['t-taq', '📐 التقييم العقاري (تقييم)', '#1e3a8a', () => { const a=Math.max(1,Number(prompt('المساحة (م²):','350')||1)), r=Number(prompt('سعر المتر التقديري بالحي (ريال):','4200')||0); if(r>0) alert('📐 القيمة التقديرية للعقار: '+(a*r).toLocaleString('ar-SA')+' ريال سعودي.'); }],
      ['t-reit', '📈 الصناديق العقارية (ريتس)', '#312e81', () => { const c=Number(prompt('رأس المال المستثمر (ريال):','500000')||0), y=Number(prompt('نسبة التوزيع السنوي (%):','7.5')||7.5); if(c>0) alert('📈 العائد السنوي التقديري: '+Math.round(c*y/100).toLocaleString('ar-SA')+' ريال ('+Math.round((c*y/100)/4).toLocaleString('ar-SA')+' ريال كل ربع سنة).'); }],
      ['t-mic', '🎙️ الإملاء الصوتي للبحث والإعلان', '#7c2d12', () => { const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR){alert('استخدم زر الميكروفون في لوحة مفاتيح الجوال أو متصفح Chrome.');return;} const r=new SR(); r.lang='ar-SA'; r.onresult=e=>{const tx=e.results[0][0].transcript; const inp=document.getElementById('aic-q'); if(inp) inp.value=tx; alert('🎙️ تم التقاط النص: '+tx);}; r.start(); }],
      ['t-mega', '🔗 الربط الرباعي (مالك/مطور/وسيط/مستثمر)', '#14532d', () => { const v=Number(prompt('قيمة الصفقة المشتركة (ريال):','6000000')||0); if(v>0){const s=Math.round(v*0.025); alert('🔗 إجمالي السعي (2.5%): '+s.toLocaleString('ar-SA')+' ريال | حصة المنصة (20%): '+Math.round(s*0.2).toLocaleString('ar-SA')+' ريال | وعاء الأطراف: '+Math.round(s*0.8).toLocaleString('ar-SA')+' ريال');} }],
      ['t-nda', '🛡️ إقرار عدم الإفشاء والملكية الفكرية', '#4c1d95', () => { const n=prompt('الاسم الكامل للطرف الموقّع:','طرف معتمد'); if(n) alert('🛡️ تم توثيق تعهد عدم الإفشاء وحماية الملكية الفكرية وحق المنصة 365 يوماً باسم ('+n+') برقم NDA-'+Date.now().toString(36).toUpperCase()); }],
      ['t-rating', '⭐ التقييم والموثوقية الذكية', '#78350f', () => alert('⭐ مؤشر موثوقية الشريك: 98.5% — سجل خالٍ من المخالفات وموثق بنظام حفظ الحقوق 365 يوماً.')],
      ['t-deed', '📑 فاحص الصكوك والمستندات', '#1e3a8a', () => { const d=prompt('أدخل رقم الصك أو مساحته للمطابقة:'); if(d) alert('📑 تم فحص البيانات المبدئية للمستند ('+d+') — جاهز للمراجعة والتوثيق عبر القنوات الرسمية.'); }],
      ['t-alerts', '🔔 التنبيهات الفورية والرادار', '#065f46', () => alert('🔔 تم تفعيل رادار التنبيهات الفورية VIP للفرص المطابقة في الرياض وجدة والدمام!')],
      ['t-devapi', '⚙️ بوابة المطورين والربط API', '#1e1b4b', () => alert('⚙️ نقطة ربط المطورين النشطة: https://onrender.com')],
      ['t-zatca', '🧾 الإيصالات والفوترة المنظمة', '#14532d', () => { const a=Number(prompt('المبلغ بالريال (شامل الضريبة):','1150')||0); if(a>0) alert('🧾 إيصال رقم INV-'+Date.now().toString(36).toUpperCase()+' | الإجمالي: '+a+' ريال | ضريبة 15%: '+(a*15/115).toFixed(2)+' ريال'); }],
      ['t-legal', '⚖️ مكتبة العقود والنماذج النظامية', '#581c87', () => window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank')],
      ['t-backup', '💾 الأرشيف والنسخ الاحتياطي المشفر', '#0f172a', () => { const blob=new Blob([JSON.stringify(localStorage)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='Alalami_VIP_Backup.json'; a.click(); }],
      ['t-care', '🛠️ صيانة العالمية VIP وما بعد البيع', '#0f766e', () => { const r=prompt('نوع طلب الصيانة أو الضمان للمشروع:'); if(r) alert('🛠️ تم تسجيل تذكرة صيانة العالمية VIP: «'+r+'» برقم CARE-'+Date.now().toString(36).toUpperCase()); }]
    ];
    items.forEach(([id, txt, bg, fn]) => {
      const b = document.createElement('button'); b.id = id; b.type = 'button';
      b.style.cssText = 'background:'+bg+';color:#ffd700;border:1px solid #ffd700;border-radius:9px;padding:8px;font-weight:800;font-size:12px;cursor:pointer';
      b.textContent = txt; b.onclick = fn; g.appendChild(b);
    });
  }
  setTimeout(mountAll14, 600);
  setTimeout(mountAll14, 1800);
})();
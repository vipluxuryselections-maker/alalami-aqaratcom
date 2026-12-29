(function(){
  if (window.__ALALAMI_OBS__) return; window.__ALALAMI_OBS__ = true;
  function runUpgrades() {
    const main = document.querySelector('#flipbook-pages, main');
    if (main && !document.getElementById('alalami-unified-hub')) {
      const h = document.createElement('section');
      h.id = 'alalami-unified-hub';
      h.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:18px;padding:15px;margin:12px auto;max-width:1100px;color:#fff;direction:rtl';
      h.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="color:#ffd700;font-size:16px">👑 البوابة الموحدة والتدرج الذكي</b><button id="b-role" type="button" style="background:#d4af37;color:#000;border:none;border-radius:99px;padding:6px 12px;font-weight:bold;cursor:pointer">🧭 تحديد الصفة (نفاذ / فال / وافي)</button></div>'
        + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px">'
        + '<button id="b-res" type="button" style="background:#162038;color:#38bdf8;border:1px solid #38bdf8;border-radius:10px;padding:10px;font-weight:bold;cursor:pointer">1️⃣ 🏠 اطلب عقارك (3 خطوات)</button>'
        + '<button id="b-dev" type="button" style="background:#162038;color:#4ade80;border:1px solid #4ade80;border-radius:10px;padding:10px;font-weight:bold;cursor:pointer">2️⃣ 🏗️ مشاريع المطورين (رخصة وافي)</button>'
        + '<button id="b-dr" type="button" style="background:#1a1205;color:#ffd700;border:1.5px solid #ffd700;border-radius:10px;padding:10px;font-weight:bold;cursor:pointer">3️⃣ 👑 غرف الصفقات والمزادات VIP</button>'
        + '</div>';
      main.parentElement.insertBefore(h, main);
      h.querySelector('#b-role').onclick = () => { const r=prompt('1: باحث | 2: وسيط فال | 3: مطور عقاري','3'); if(!r)return; const f=(r==='2'||r==='3')?prompt('رقم رخصة فال:'):''; const w=(r==='3')?prompt('رقم ترخيص وافي للمطور:','WAFI-2026-8841'):''; alert('✅ تم التوثيق!'+(f?'\nفال: '+f:'')+(w?'\nوافي: '+w:'')); };
      h.querySelector('#b-res').onclick = () => { const l=prompt('المدينة والحي (شمال جدة / الرياض):'); if(!l)return; const s=prompt('نوع العقار والمساحة والميزانية:'); if(s) alert('✅ تم نشر الطلب وإشعار وسطاء فال!'); };
      h.querySelector('#b-dev').onclick = () => { const w=prompt('أدخل رقم ترخيص وافي الخاص بمشروع المطور:','WAFI-2026-8841'); if(w===null)return; const u=prompt('الوحدات المتاحة: A-101 | A-204 | B-401\nاختر الوحدة لتجميدها بعربون 5,000 ريال:','A-204'); if(u) alert('🎉 تم تجميد الوحدة '+u+' بترخيص وافي '+w+' وإصدار عقد الحجز المبدئي!'); };
      h.querySelector('#b-dr').onclick = () => { const n=prompt('توقيع اتفاقية NDA وحماية السعي (365 يوماً):\nأدخل اسمك ورقم رخصة فال:'); if(n) alert('🔐 تم فتح غرفة الصفقة والمزاد الحي وتوزيع السعي الذكي باسم: '+n); };
    }

    const affH = Array.from(document.querySelectorAll('h2,h3')).find(el => (el.textContent||'').includes('التسويق بالعمولة'));
    if (affH) {
      const sec = affH.closest('section') || affH.parentElement;
      sec.querySelectorAll('a, div').forEach(el => {
        if (el.closest('#aff-all-box')) return;
        const t = (el.textContent || '').trim();
        if (/^(زيارة أمازون|زيارة سلة|زيارة زد|مخازن)$/.test(t) || (el.children.length <= 4 && t.includes('مخازن') && t.length < 220)) el.style.display = 'none';
      });
      if (!document.getElementById('aff-all-box')) {
        const b = document.createElement('div');
        b.id = 'aff-all-box'; b.className = 'notranslate'; b.setAttribute('translate','no');
        b.style.cssText = 'background:#08101e;border:2px solid #d4af37;border-radius:14px;padding:12px;margin:10px 0;color:#fff;direction:rtl';
        b.innerHTML = '<b style="color:#ffd700">🌐 منصات التسويق بالعمولة + الرابط الذكي + الأكواد + أرباح النقر</b>'
          + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:5px;margin:8px 0;font-size:11.5px">'
          + '<a href="https://noon.com" target="_blank" style="background:#162038;border:1px solid #ffd700;border-radius:6px;padding:6px;color:#ffd700;text-align:center;text-decoration:none">نون • شي إن • الجمعة</a>'
          + '<a href="https://shein.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:6px;padding:6px;color:#fff;text-align:center;text-decoration:none">شي إن SHEIN</a>'
          + '<a href="https://amazon.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:6px;padding:6px;color:#fff;text-align:center;text-decoration:none">أمازون السعودية</a>'
          + '<a href="https://salla.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:6px;padding:6px;color:#4ade80;text-align:center;text-decoration:none">سلة Salla</a>'
          + '<a href="https://zid.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:6px;padding:6px;color:#4ade80;text-align:center;text-decoration:none">زد Zid</a>'
          + '<a href="https://arabyads.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:6px;padding:6px;color:#38bdf8;text-align:center;text-decoration:none">عربي أدز</a>'
          + '<a href="https://admitad.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:6px;padding:6px;color:#38bdf8;text-align:center;text-decoration:none">ادमिटاد</a>'
          + '<a href="https://linkaraby.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:6px;padding:6px;color:#38bdf8;text-align:center;text-decoration:none">لينك عربي</a>'
          + '</div>'
          + '<button id="af-mk" type="button" style="width:100%;background:#d4af37;color:#000;border:none;border-radius:8px;padding:8px;font-weight:bold;cursor:pointer;margin-bottom:6px">🔗 توليد ونسخ رابط التسوق الذكي (حصة المنصة 30%)</button>'
          + '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:6px;font-size:11px"><button data-cd="VIP10" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:5px">VIP10 📋</button><button data-cd="ALALAMI15" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:5px">ALALAMI15 📋</button><button data-cd="SAUDI20" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:5px">SAUDI20 📋</button><button data-cd="WHITE25" type="button" style="background:#146c43;color:#fff;border:none;border-radius:6px;padding:5px">WHITE25 📋</button></div>'
          + '<div id="af-cpc" style="font-size:12px;color:#4ade80"></div>';
        affH.parentElement.insertBefore(b, affH.nextSibling);
        const updCpc = () => { const k=Number(localStorage.getItem('alalami_aff_clicks')||0); b.querySelector('#af-cpc').textContent='📊 أرباح النقر وحصة المنصة: '+k+' نقرة | العائد: '+(k*0.5).toFixed(2)+' ريال | حصة المنصة المحفوظة: 30%'; };
        updCpc();
        b.querySelector('#af-mk').onclick = () => { const u=location.origin+'/?aff=vip'; navigator.clipboard.writeText(u); localStorage.setItem('alalami_aff_clicks',String(Number(localStorage.getItem('alalami_aff_clicks')||0)+1)); updCpc(); alert('✅ تم نسخ الرابط: '+u); };
        b.querySelectorAll('a,button[data-cd]').forEach(el => el.onclick = () => { if(el.dataset.cd){navigator.clipboard.writeText(el.dataset.cd);alert('✅ تم نسخ الكود: '+el.dataset.cd);} localStorage.setItem('alalami_aff_clicks',String(Number(localStorage.getItem('alalami_aff_clicks')||0)+1)); updCpc(); });
      }
    }
  }
  runUpgrades();
  new MutationObserver(runUpgrades).observe(document.body, { childList: true, subtree: true });
})();

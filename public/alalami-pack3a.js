(function(){
  if (window.__ALALAMI_PACK3A__) return; window.__ALALAMI_PACK3A__ = true;
  function mountAff(){
    const affH = Array.from(document.querySelectorAll('h2,h3')).find(el => (el.textContent||'').includes('التسويق بالعمولة'));
    if (!affH || document.getElementById('aff-all-box')) return;
    document.querySelectorAll('h3,h4,div').forEach(c => { if(c.children.length<5 && (c.innerText||'').includes('مخازن') && c.innerText.length<180) c.style.display='none'; });
    const box = document.createElement('div');
    box.id = 'aff-all-box'; box.className = 'notranslate'; box.setAttribute('translate','no');
    box.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #d4af37;border-radius:16px;padding:14px;margin:12px 0;color:#fff;direction:rtl';
    box.innerHTML = '<h3 style="margin:0 0 8px;color:#ffd700">🌐 منصات التسويق بالعمولة + الرابط الذكي + الأكواد + أرباح النقر</h3>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;margin-bottom:10px;font-size:12px">'
      + '<a href="https://noon.com" target="_blank" style="background:#162038;border:1px solid #ffd700;border-radius:8px;padding:7px;color:#ffd700;text-align:center;text-decoration:none;font-weight:bold">🟡 نون • شي إن • الجمعة البيضاء</a>'
      + '<a href="https://shein.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">👗 شي إن SHEIN</a>'
      + '<a href="https://amazon.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">📦 أمازون السعودية</a>'
      + '<a href="https://salla.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-weight:bold">🛍️ سلة Salla</a>'
      + '<a href="https://zid.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-weight:bold">🏪 زد Zid</a>'
      + '<a href="https://arabyads.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">🚀 عربي أدز</a>'
      + '<a href="https://admitad.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">💎 ادميتاد</a>'
      + '<a href="https://linkaraby.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-weight:bold">🔗 لينك عربي</a>'
      + '<a href="https://namshi.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">👟 نمشي</a>'
      + '<a href="https://niceonesa.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">💄 نايس ون</a>'
      + '<a href="https://iherb.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-weight:bold">🌿 آي هيرب</a>'
      + '<a href="https://aliexpress.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-weight:bold">🛒 علي إكسبريس</a>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;margin-bottom:8px">'
      + '<select id="af-st" style="padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37"><option value="noon">نون</option><option value="shein">شي إن</option><option value="amazon">أمازون السعودية</option><option value="salla">سلة</option><option value="zid">زد</option><option value="arabyads">عربي أدز</option><option value="admitad">ادमिटاد</option></select>'
      + '<input id="af-nm" placeholder="اسم المسوّق" style="padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
      + '<input id="af-sl" type="number" value="1000" style="padding:7px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
      + '</div>'
      + '<div id="af-sp" style="background:#050811;border:1px solid #334155;border-radius:8px;padding:7px;font-size:12px;margin-bottom:8px"></div>'
      + '<button id="af-mk" type="button" style="width:100%;background:#d4af37;color:#000;border:none;border-radius:8px;padding:8px;font-weight:800;cursor:pointer;margin-bottom:8px">🔗 توليد ونسخ رابط التسوق الذكي</button>'
      + '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px;font-size:11px">'
      + '<button data-cd="VIP10" type="button" style="background:#146c43;color:#fff;border:1px solid #ffd700;border-radius:6px;padding:5px">نون: VIP10 📋</button>'
      + '<button data-cd="ALALAMI15" type="button" style="background:#146c43;color:#fff;border:1px solid #ffd700;border-radius:6px;padding:5px">شي إن: ALALAMI15 📋</button>'
      + '<button data-cd="SAUDI20" type="button" style="background:#146c43;color:#fff;border:1px solid #ffd700;border-radius:6px;padding:5px">أمازون: SAUDI20 📋</button>'
      + '<button data-cd="WHITE25" type="button" style="background:#146c43;color:#fff;border:1px solid #ffd700;border-radius:6px;padding:5px">الجمعة: WHITE25 📋</button>'
      + '</div>'
      + '<div id="af-cpc" style="background:#050811;border:1px solid #ffd700;border-radius:8px;padding:7px;font-size:12px;color:#4ade80"></div>';
    affH.parentElement.insertBefore(box, affH.nextSibling);
    const c1 = () => { const s=Number(box.querySelector('#af-sl').value||0), c=Math.round(s*0.1), p=Math.round(c*0.3); box.querySelector('#af-sp').innerHTML='💰 العمولة (10%): <b style="color:#ffd700">'+c+' ريال</b> | 🤝 ربح المسوّق: <b style="color:#4ade80">'+(c-p)+' ريال</b> | 🏛️ حصة المنصة (30%): <b>'+p+' ريال</b>'; };
    const c2 = () => { const k=Number(localStorage.getItem('alalami_aff_clicks')||0); box.querySelector('#af-cpc').innerHTML='📊 أرباح النقر وحصة المنصة: <b>'+k+' نقرة</b> | العائد: <b>'+(k*0.5).toFixed(2)+' ريال</b> | حصة المنصة المحفوظة: <b>30%</b>'; };
    box.querySelector('#af-sl').oninput = c1; c1(); c2();
    box.querySelector('#af-mk').onclick = () => { const u=location.origin+'/?aff='+box.querySelector('#af-st').value+'&p='+encodeURIComponent(box.querySelector('#af-nm').value||'vip'); navigator.clipboard.writeText(u); localStorage.setItem('alalami_aff_clicks',String(Number(localStorage.getItem('alalami_aff_clicks')||0)+1)); c2(); alert('✅ تم نسخ الرابط: '+u); };
    box.querySelectorAll('a,button[data-cd]').forEach(el => el.onclick = () => { if(el.dataset.cd){navigator.clipboard.writeText(el.dataset.cd);alert('✅ تم نسخ الكود: '+el.dataset.cd);} localStorage.setItem('alalami_aff_clicks',String(Number(localStorage.getItem('alalami_aff_clicks')||0)+1)); c2(); });
  }
  setTimeout(mountAff, 1000); setTimeout(mountAff, 2800);
})();

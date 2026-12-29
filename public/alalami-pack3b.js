(function(){
  if (window.__ALALAMI_PACK3B__) return; window.__ALALAMI_PACK3B__ = true;
  function mountPayAndPdf(){
    const payH = Array.from(document.querySelectorAll('h2,h3,h4')).find(h => (h.textContent||'').includes('الاشتراكات والباقات') || (h.textContent||'').includes('Tap Payments'));
    if (payH && !document.getElementById('alalami-pay-iban-card')) {
      const pCard = document.createElement('div');
      pCard.id = 'alalami-pay-iban-card';
      pCard.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:14px;margin:12px 0;color:#fff;direction:rtl';
      pCard.innerHTML = '<h4 style="margin:0 0 8px;color:#ffd700">💳 الدفع الفوري (Tap Payments) والتحويل البنكي (IBAN)</h4>'
        + '<div style="background:#050811;border:1px solid #d4af37;border-radius:10px;padding:10px;margin-bottom:10px;font-size:12.5px">🏦 البنك: <b id="bk-n">البنك المعتمد</b> | 👑 المستفيد: <b id="bk-h">منصة العالمي VIP</b><br>🔢 الآيبان: <code id="bk-i" style="color:#4ade80;font-weight:800">SA0000000000000000000000</code> <button id="cp-ib" type="button" style="background:#d4af37;color:#000;border:none;border-radius:6px;padding:4px 10px;font-weight:bold;cursor:pointer">📋 نسخ الآيبان</button> <button id="cf-tr" type="button" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px 10px;font-weight:bold;cursor:pointer">📩 تأكيد التحويل</button></div>'
        + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px"><button data-a="29" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:8px;padding:8px;font-weight:bold">أسبوعية 29 ريال</button><button data-a="99" type="button" style="background:#146c43;color:#fff;border:1px solid #4ade80;border-radius:8px;padding:8px;font-weight:bold">شهرية 99 ريال</button><button data-a="799" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:8px;font-weight:bold">سنوية 799 ريال</button></div>';
      payH.parentElement.insertBefore(pCard, payH.nextSibling);
      fetch('/api/platform/info').then(r=>r.json()).then(d=>{ if(d&&d.iban){pCard.querySelector('#bk-n').textContent=d.bankName||'البنك المعتمد';pCard.querySelector('#bk-h').textContent=d.bankHolder||'منصة العالمي VIP';pCard.querySelector('#bk-i').textContent=d.iban;} }).catch(()=>{});
      pCard.querySelector('#cp-ib').onclick = () => { navigator.clipboard.writeText(pCard.querySelector('#bk-i').textContent); alert('✅ تم نسخ الآيبان!'); };
      pCard.querySelector('#cf-tr').onclick = () => { const nm=prompt('اسم المحوّل:'); if(nm){navigator.clipboard.writeText('تأكيد حوالة بنكية — المحوّل: '+nm); alert('✅ تم نسخ تأكيد الحوالة! أرسله الآن في الدعم الفني أو واتساب.');} };
      pCard.querySelectorAll('button[data-a]').forEach(b => b.onclick = async () => {
        const res = await fetch('/api/payments/create-charge',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount:Number(b.dataset.a),currency:'SAR'})});
        const j = await res.json(); const u = j&&(j.transaction&&j.transaction.url||j.url);
        if(u) location.href=u; else alert('⚠️ تأكدي من مفاتيح Tap في Render.');
      });
    }
    const tray = document.getElementById('alalami-magic-tray');
    if (tray && !document.getElementById('btn-doc-pdf')) {
      const bp = document.createElement('button'); bp.id='btn-doc-pdf'; bp.type='button'; bp.className='alalami-pulse-btn';
      bp.style.cssText='width:235px;padding:11px;border-radius:50px;border:2px solid #ffd700;color:#fff;font-weight:800;font-size:13px';
      bp.textContent='📄 وثيقة النظام والاتفاقيات (PDF)';
      bp.onclick = e => { e.stopPropagation(); window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html','_blank'); };
      tray.appendChild(bp);
    }
  }
  setTimeout(mountPayAndPdf, 1100); setTimeout(mountPayAndPdf, 2900);
})();

(function(){
  if (window.__AFF_ALL_IN_ONE__) return; window.__AFF_ALL_IN_ONE__ = true;
  function mountAffAll(){
    const h = Array.from(document.querySelectorAll('h2,h3')).find(el => (el.textContent||'').includes('التسويق بالعمولة'));
    if (!h || document.getElementById('aff-all-box')) return;
    document.querySelectorAll('h3,h4,div').forEach(c => { if(c.children.length<5 && (c.innerText||'').includes('مخازن') && c.innerText.length<180) c.style.display='none'; });
    const box = document.createElement('div');
    box.id = 'aff-all-box'; box.className = 'notranslate'; box.setAttribute('translate','no');
    box.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #d4af37;border-radius:18px;padding:15px;margin:12px 0;color:#fff;direction:rtl';
    box.innerHTML = '<h3 style="margin:0 0 10px;color:#ffd700">🌐 منصات التسويق بالعمولة + الرابط الذكي + الأكواد + أرباح النقر</h3>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;margin-bottom:12px">'
      + '<a href="https://noon.com" target="_blank" style="background:#162038;border:1px solid #ffd700;border-radius:8px;padding:7px;color:#ffd700;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">🟡 نون • شي إن • الجمعة البيضاء</a>'
      + '<a href="https://shein.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">👗 شي إن SHEIN</a>'
      + '<a href="https://amazon.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">📦 أمازون السعودية</a>'
      + '<a href="https://salla.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">🛍️ سلة Salla</a>'
      + '<a href="https://zid.sa" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">🏪 زد Zid</a>'
      + '<a href="https://arabyads.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">🚀 عربي أدز</a>'
      + '<a href="https://admitad.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">💎 ادميتاد</a>'
      + '<a href="https://linkaraby.com" target="_blank" style="background:#162038;border:1px solid #38bdf8;border-radius:8px;padding:7px;color:#38bdf8;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">🔗 لينك عربي</a>'
      + '<a href="https://namshi.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">👟 نمشي</a>'
      + '<a href="https://niceonesa.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">💄 نايس ون</a>'
      + '<a href="https://iherb.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#4ade80;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">🌿 آي هيرب</a>'
      + '<a href="https://aliexpress.com" target="_blank" style="background:#162038;border:1px solid #475569;border-radius:8px;padding:7px;color:#fff;text-align:center;text-decoration:none;font-size:12px;font-weight:bold">🛒 علي إكسبريس</a>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px;margin-bottom:10px">'
      + '<select id="af-st" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37"><option value="noon">نون</option><option value="shein">شي إن</option><option value="amazon">أمازون السعودية</option><option value="salla">سلة</option><option value="zid">زد</option><option value="arabyads">عربي أدز</option><option value="admitad">ادमिटاد</option><option value="namshi">نمشي</option><option value="iherb">آي هيرب</option></select>'
      + '<input id="af-nm" placeholder="اسم المسوّق / المشهور" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
      + '<input id="af-sl" type="number" value="1000" placeholder="المبيعات (ريال)" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569">'
      + '</div>'
      + '<div id="af-sp" style="background:#050811;border:1px solid #334155;border-radius:8px;padding:8px;font-size:12px;margin-bottom:8px"></div>'
      + '<button id="af-mk" type="button" style="width:100%;background:#d4af37;color:#000;border:none;border-radius:8px;padding:9px;font-weight:800;cursor:pointer;margin-bottom:10px">🔗 توليد ونسخ رابط التسوق الذكي المحمي</button>'
      + '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px;text-align:center;font-size:11.5px">'
      + '<button data-cd="VIP10" type="button" style="background:#146c43;color:#fff;border:1px solid #ffd700;border-radius:8px;padding:6px;cursor:pointer">نون: <b>VIP10</b> 📋</button>'
      + '<button data-cd="ALALAMI15" type="button" style="background:#146c43;color:#fff;border:1px solid #ffd700;border-radius:8px;padding:6px;cursor:pointer">شي إن: <b>ALALAMI15</b> 📋</button>'
      + '<button data-cd="SAUDI20" type="button" style="background:#146c43;color:#fff;border:1px solid #ffd700;border-radius:8px;padding:6px;cursor:pointer">أمازون: <b>SAUDI20</b> 📋</button>'
      + '<button data-cd="WHITE25" type="button" style="background:#146c43;color:#fff;border:1px solid #ffd700;border-radius:8px;padding:6px;cursor:pointer">الجمعة: <b>WHITE25</b> 📋</button>'
      + '</div>'
      + '<div id="af-cpc" style="background:#050811;border:1px solid #ffd700;border-radius:8px;padding:8px;font-size:12px;color:#4ade80"></div>';
    h.parentElement.insertBefore(box, h.nextSibling);
    const calc = () => {
      const s = Number(box.querySelector('#af-sl').value||0), c = Math.round(s*0.1), p = Math.round(c*0.3);
      box.querySelector('#af-sp').innerHTML = '💰 العمولة (10%): <b style="color:#ffd700">'+c+' ريال</b> | 🤝 ربح المسوّق (70%): <b style="color:#4ade80">'+(c-p)+' ريال</b> | 🏛️ حصة المنصة (30%): <b>'+p+' ريال</b>';
    };
    const cpc = () => {
      const k = Number(localStorage.getItem('alalami_aff_clicks')||0);
      box.querySelector('#af-cpc').innerHTML = '📊 أرباح النقر وحصة المنصة: <b>'+k+' نقرة</b> | عائد النقرات: <b>'+(k*0.5).toFixed(2)+' ريال</b> | حصة المنصة المحفوظة: <b>30%</b>';
    };
    box.querySelector('#af-sl').oninput = calc; calc(); cpc();
    box.querySelector('#af-mk').onclick = () => {
      const u = location.origin + '/?aff=' + box.querySelector('#af-st').value + '&p=' + encodeURIComponent(box.querySelector('#af-nm').value||'vip');
      navigator.clipboard.writeText('🛍️ تسوّق عبر منصة العالمي VIP:\n' + u);
      localStorage.setItem('alalami_aff_clicks', String(Number(localStorage.getItem('alalami_aff_clicks')||0)+1)); cpc();
      alert('✅ تم نسخ الرابط الذكي:\n' + u);
    };
    box.querySelectorAll('a,button[data-cd]').forEach(el => el.onclick = () => {
      if (el.dataset.cd) { navigator.clipboard.writeText(el.dataset.cd); alert('✅ تم نسخ كود الخصم: ' + el.dataset.cd); }
      localStorage.setItem('alalami_aff_clicks', String(Number(localStorage.getItem('alalami_aff_clicks')||0)+1)); cpc();
    });
  }
  setTimeout(mountAffAll, 900); setTimeout(mountAffAll, 2600);
})();
(function(){
  const p = new URLSearchParams(location.search);
  if (p.get('aff') || p.get('ref')) {
    localStorage.setItem('alalami_aff_clicks', String(Number(localStorage.getItem('alalami_aff_clicks') || 0) + 1));
  }
  setTimeout(() => {
    document.querySelectorAll('#aff-all-box a').forEach(a => {
      const u = new URL(a.href);
      u.searchParams.set('utm_source', 'alalami_vip');
      u.searchParams.set('ref', 'alalami_aqarat');
      a.href = u.toString();
    });
  }, 1500);
})();
(function(){
  if (window.__ALALAMI_ADSENSE_PUBLISHER_V42__) return;
  window.__ALALAMI_ADSENSE_PUBLISHER_V42__ = true;

  // 1. حقن شفرة Google AdSense تلقائياً عند حفظ معرّف الناشر (ca-pub-...)
  const savedPubId = localStorage.getItem('alalami_adsense_pub_id');
  if (savedPubId && /^ca-pub-\d+$/.test(savedPubId)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://googlesyndication.com' + savedPubId;
    s.crossOrigin = 'anonymous';
    document.head.appendChild(s);
  }

  // 2. إضافة أزرار [إعدادات أرباح AdSense ومعرّفات الناشر] و[وثيقة النظام PDF] في الكرة الزجاجية السحرية
  setTimeout(() => {
    const tray = document.getElementById('alalami-magic-tray');
    if (!tray || document.getElementById('alalami-ads-mgr-btn')) return;

    const btnAds = document.createElement('button');
    btnAds.id = 'alalami-ads-mgr-btn';
    btnAds.type = 'button';
    btnAds.className = 'alalami-pulse-btn';
    btnAds.style.cssText = 'width:235px;padding:11px;border-radius:50px;border:2px solid #4ade80;color:#fff;font-weight:800;font-size:13px;cursor:pointer';
    btnAds.textContent = '💰 ربط AdSense ومعرّفات الناشر';
    btnAds.onclick = (e) => {
      e.stopPropagation();
      const curAd = localStorage.getItem('alalami_adsense_pub_id') || '';
      const newAd = prompt('أدخل معرّف ناشر Google AdSense الخاص بك (مثال: ca-pub-1234567890123456):', curAd);
      if (newAd !== null) {
        localStorage.setItem('alalami_adsense_pub_id', newAd.trim());
        alert('✅ تم حفظ معرّف Google AdSense بنجاح! سيبدأ احتساب أرباح النقرات والظهور فور تفعيل حسابك في AdSense.');
      }
      const curAff = localStorage.getItem('alalami_custom_aff_tag') || 'alalami_aqarat';
      const newAff = prompt('أدخل معرّف الإحالة الموحد الخاص بك (أمازون / نون / عربي أدز / ادميتاد):', curAff);
      if (newAff !== null && newAff.trim()) {
        localStorage.setItem('alalami_custom_aff_tag', newAff.trim());
        alert('✅ تم ربط جميع روابط المتاجر في المنصة بمعرّفك الخاص: ' + newAff.trim());
      }
    };

    const btnPdf = document.createElement('button');
    btnPdf.id = 'alalami-pdf-doc-btn';
    btnPdf.type = 'button';
    btnPdf.className = 'alalami-pulse-btn';
    btnPdf.style.cssText = 'width:235px;padding:11px;border-radius:50px;border:2px solid #ffd700;color:#fff;font-weight:800;font-size:13px;cursor:pointer';
    btnPdf.textContent = '📄 وثيقة النظام والاتفاقيات (PDF)';
    btnPdf.onclick = (e) => {
      e.stopPropagation();
      window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html', '_blank', 'noopener,noreferrer');
    };

    tray.appendChild(btnAds);
    tray.appendChild(btnPdf);
  }, 1300);

  // تحديث الروابط بمعرّف الناشر المخصص إن وُجد
  setTimeout(() => {
    const tag = localStorage.getItem('alalami_custom_aff_tag');
    if (!tag) return;
    document.querySelectorAll('#aff-all-box a').forEach(a => {
      try {
        const u = new URL(a.href);
        u.searchParams.set('ref', tag);
        u.searchParams.set('tag', tag);
        a.href = u.toString();
      } catch(_) {}
    });
  }, 1800);
})();
(function(){
  if (window.__ALALAMI_PAYMENTS_AND_IBAN_V43__) return;
  window.__ALALAMI_PAYMENTS_AND_IBAN_V43__ = true;

  function mountPaymentAndIbanHub() {
    const headings = Array.from(document.querySelectorAll('h2,h3,h4'));
    const payH = headings.find(h => (h.textContent || '').includes('الاشتراكات والباقات') || (h.textContent || '').includes('Tap Payments'));
    if (!payH || document.getElementById('alalami-pay-iban-card')) return;

    const savedBank = JSON.parse(localStorage.getItem('alalami_bank_details') || '{"bank":"مصرف الراجحي / البنك الأهلي السعودي","holder":"منصة العالمي للأصول والعقارات VIP","iban":"SA0000000000000000000000"}');

    const card = document.createElement('div');
    card.id = 'alalami-pay-iban-card';
    card.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:16px;margin:12px 0;color:#fff;direction:rtl;box-shadow:0 10px 26px rgba(0,0,0,.45)';
    card.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">'
      + '<h4 style="margin:0;color:#ffd700">💳 بوابة الدفع الفوري (Tap Payments) والتحويل البنكي المباشر (IBAN)</h4>'
      + '<button id="edit-iban-btn" type="button" style="background:#162038;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:5px 10px;font-size:11.5px;font-weight:bold;cursor:pointer">⚙️ تحديث بيانات الآيبان</button>'
      + '</div>'
      + '<div style="background:#050811;border:1px solid #d4af37;border-radius:12px;padding:12px;margin-bottom:12px;font-size:12.5px;line-height:1.8">'
      + '<div>🏦 <b>البنك المعتمد:</b> <span id="bk-name">' + savedBank.bank + '</span></div>'
      + '<div>👑 <b>اسم المستفيد:</b> <span id="bk-holder">' + savedBank.holder + '</span></div>'
      + '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px">'
      + '<span>🔢 <b>رقم الآيبان (IBAN):</b> <code id="bk-iban" style="color:#4ade80;font-size:14px;font-weight:800;direction:ltr">' + savedBank.iban + '</code></span>'
      + '<button id="copy-iban-btn" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:5px 12px;font-weight:800;font-size:12px;cursor:pointer">📋 نسخ الآيبان</button>'
      + '</div>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px">'
      + '<button data-plan="weekly" data-amt="29" type="button" style="background:linear-gradient(135deg,#146c43,#0b3b2c);color:#fff;border:1.5px solid #4ade80;border-radius:10px;padding:10px;font-weight:800;font-size:12px;cursor:pointer">💳 دفع الأسبوعية (29 ريال)</button>'
      + '<button data-plan="monthly" data-amt="99" type="button" style="background:linear-gradient(135deg,#146c43,#0b3b2c);color:#fff;border:1.5px solid #4ade80;border-radius:10px;padding:10px;font-weight:800;font-size:12px;cursor:pointer">💳 دفع الشهرية (99 ريال)</button>'
      + '<button data-plan="yearly" data-amt="799" type="button" style="background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:1.5px solid #ffd700;border-radius:10px;padding:10px;font-weight:800;font-size:12px;cursor:pointer">👑 دفع السنوية VIP (799 ريال)</button>'
      + '</div>';

    payH.parentElement.insertBefore(card, payH.nextSibling);

    // نسخ الآيبان بضغطة واحدة
    card.querySelector('#copy-iban-btn').onclick = () => {
      const ibanVal = card.querySelector('#bk-iban').textContent.trim();
      navigator.clipboard.writeText(ibanVal);
      const b = card.querySelector('#copy-iban-btn');
      b.textContent = '✅ تم نسخ الآيبان!';
      setTimeout(() => { b.textContent = '📋 نسخ الآيبان'; }, 2200);
    };

    // تحديث بيانات الآيبان للمالك
    card.querySelector('#edit-iban-btn').onclick = () => {
      const bank = prompt('أدخل اسم البنك السعودي:', card.querySelector('#bk-name').textContent);
      if (bank === null) return;
      const holder = prompt('أدخل اسم المستفيد / المنشأة:', card.querySelector('#bk-holder').textContent);
      if (holder === null) return;
      const iban = prompt('أدخل رقم الآيبان السعودي (يبدأ بـ SA):', card.querySelector('#bk-iban').textContent);
      if (!iban) return;
      const obj = { bank: bank.trim(), holder: holder.trim(), iban: iban.trim().toUpperCase() };
      localStorage.setItem('alalami_bank_details', JSON.stringify(obj));
      card.querySelector('#bk-name').textContent = obj.bank;
      card.querySelector('#bk-holder').textContent = obj.holder;
      card.querySelector('#bk-iban').textContent = obj.iban;
      alert('✅ تم تحديث وحفظ بيانات الآيبان البنكي بنجاح!');
    };

    // ربط أزرار الدفع الفوري بـ Tap Payments API على الخادم
    card.querySelectorAll('button[data-amt]').forEach(btn => {
      btn.onclick = async () => {
        const amt = Number(btn.dataset.amt);
        const plan = btn.dataset.plan;
        const name = prompt('أدخل الاسم الكامل لإيصال الدفع:', 'عميل العالمي VIP') || 'عميل العالمي VIP';
        const email = prompt('أدخل البريد الإلكتروني لإرسال الفاتورة:', 'client@alalami-vip.com') || 'client@alalami-vip.com';
        const phone = prompt('أدخل رقم الجوال السعودي (05xxxxxxxx):', '0500000000') || '0500000000';
        btn.disabled = true;
        const origTxt = btn.textContent;
        btn.textContent = '⏳ جارٍ التحويل لبوابة Tap الآمنة...';
        try {
          const res = await fetch('/api/payments/create-charge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: amt, currency: 'SAR', plan: plan, customer: { first_name: name, email: email, phone: { country_code: '966', number: phone.replace(/^0/, '') } } })
          });
          const data = await res.json();
          const payUrl = (data && (data.transaction && data.transaction.url || data.url || data.checkoutUrl));
          if (payUrl) {
            window.location.href = payUrl;
          } else {
            alert('⚠️ استجابة بوابة Tap: ' + (data.error || data.message || 'تأكدي من صحة أسماء المتغيرات TAP_SECRET_KEY و TAP_PUBLIC_KEY و TAP_MERCHANT_ID في Render ثم أعيدي تشغيل الخدمة (Manual Deploy).'));
          }
        } catch (err) {
          alert('⚠️ تعذر الاتصال بالخادم حالياً: ' + err.message);
        } finally {
          btn.disabled = false;
          btn.textContent = origTxt;
        }
      };
    });
  }

  setTimeout(mountPaymentAndIbanHub, 1000);
  setTimeout(mountPaymentAndIbanHub, 2700);
})();
(function(){
  if (window.__ALALAMI_PAYMENTS_AND_IBAN_V43__) return;
  window.__ALALAMI_PAYMENTS_AND_IBAN_V43__ = true;

  function mountPaymentAndIbanHub() {
    const headings = Array.from(document.querySelectorAll('h2,h3,h4'));
    const payH = headings.find(h => (h.textContent || '').includes('الاشتراكات والباقات') || (h.textContent || '').includes('Tap Payments'));
    if (!payH || document.getElementById('alalami-pay-iban-card')) return;

    const savedBank = JSON.parse(localStorage.getItem('alalami_bank_details') || '{"bank":"مصرف الراجحي / البنك الأهلي السعودي","holder":"منصة العالمي للأصول والعقارات VIP","iban":"SA0000000000000000000000"}');

    const card = document.createElement('div');
    card.id = 'alalami-pay-iban-card';
    card.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:16px;margin:12px 0;color:#fff;direction:rtl;box-shadow:0 10px 26px rgba(0,0,0,.45)';
    card.innerHTML = ''
      + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">'
      + '<h4 style="margin:0;color:#ffd700">💳 بوابة الدفع الفوري (Tap Payments) والتحويل البنكي المباشر (IBAN)</h4>'
      + '<button id="edit-iban-btn" type="button" style="background:#162038;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:5px 10px;font-size:11.5px;font-weight:bold;cursor:pointer">⚙️ تحديث بيانات الآيبان</button>'
      + '</div>'
      + '<div style="background:#050811;border:1px solid #d4af37;border-radius:12px;padding:12px;margin-bottom:12px;font-size:12.5px;line-height:1.8">'
      + '<div>🏦 <b>البنك المعتمد:</b> <span id="bk-name">' + savedBank.bank + '</span></div>'
      + '<div>👑 <b>اسم المستفيد:</b> <span id="bk-holder">' + savedBank.holder + '</span></div>'
      + '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px">'
      + '<span>🔢 <b>رقم الآيبان (IBAN):</b> <code id="bk-iban" style="color:#4ade80;font-size:14px;font-weight:800;direction:ltr">' + savedBank.iban + '</code></span>'
      + '<button id="copy-iban-btn" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:5px 12px;font-weight:800;font-size:12px;cursor:pointer">📋 نسخ الآيبان</button>'
      + '</div>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px">'
      + '<button data-plan="weekly" data-amt="29" type="button" style="background:linear-gradient(135deg,#146c43,#0b3b2c);color:#fff;border:1.5px solid #4ade80;border-radius:10px;padding:10px;font-weight:800;font-size:12px;cursor:pointer">💳 دفع الأسبوعية (29 ريال)</button>'
      + '<button data-plan="monthly" data-amt="99" type="button" style="background:linear-gradient(135deg,#146c43,#0b3b2c);color:#fff;border:1.5px solid #4ade80;border-radius:10px;padding:10px;font-weight:800;font-size:12px;cursor:pointer">💳 دفع الشهرية (99 ريال)</button>'
      + '<button data-plan="yearly" data-amt="799" type="button" style="background:linear-gradient(135deg,#d4af37,#b45309);color:#000;border:1.5px solid #ffd700;border-radius:10px;padding:10px;font-weight:800;font-size:12px;cursor:pointer">👑 دفع السنوية VIP (799 ريال)</button>'
      + '</div>';

    payH.parentElement.insertBefore(card, payH.nextSibling);

    // نسخ الآيبان بضغطة واحدة
    card.querySelector('#copy-iban-btn').onclick = () => {
      const ibanVal = card.querySelector('#bk-iban').textContent.trim();
      navigator.clipboard.writeText(ibanVal);
      const b = card.querySelector('#copy-iban-btn');
      b.textContent = '✅ تم نسخ الآيبان!';
      setTimeout(() => { b.textContent = '📋 نسخ الآيبان'; }, 2200);
    };

    // تحديث بيانات الآيبان للمالك
    card.querySelector('#edit-iban-btn').onclick = () => {
      const bank = prompt('أدخل اسم البنك السعودي:', card.querySelector('#bk-name').textContent);
      if (bank === null) return;
      const holder = prompt('أدخل اسم المستفيد / المنشأة:', card.querySelector('#bk-holder').textContent);
      if (holder === null) return;
      const iban = prompt('أدخل رقم الآيبان السعودي (يبدأ بـ SA):', card.querySelector('#bk-iban').textContent);
      if (!iban) return;
      const obj = { bank: bank.trim(), holder: holder.trim(), iban: iban.trim().toUpperCase() };
      localStorage.setItem('alalami_bank_details', JSON.stringify(obj));
      card.querySelector('#bk-name').textContent = obj.bank;
      card.querySelector('#bk-holder').textContent = obj.holder;
      card.querySelector('#bk-iban').textContent = obj.iban;
      alert('✅ تم تحديث وحفظ بيانات الآيبان البنكي بنجاح!');
    };

    // ربط أزرار الدفع الفوري بـ Tap Payments API على الخادم
    card.querySelectorAll('button[data-amt]').forEach(btn => {
      btn.onclick = async () => {
        const amt = Number(btn.dataset.amt);
        const plan = btn.dataset.plan;
        const name = prompt('أدخل الاسم الكامل لإيصال الدفع:', 'عميل العالمي VIP') || 'عميل العالمي VIP';
        const email = prompt('أدخل البريد الإلكتروني لإرسال الفاتورة:', 'client@alalami-vip.com') || 'client@alalami-vip.com';
        const phone = prompt('أدخل رقم الجوال السعودي (05xxxxxxxx):', '0500000000') || '0500000000';
        btn.disabled = true;
        const origTxt = btn.textContent;
        btn.textContent = '⏳ جارٍ التحويل لبوابة Tap الآمنة...';
        try {
          const res = await fetch('/api/payments/create-charge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: amt, currency: 'SAR', plan: plan, customer: { first_name: name, email: email, phone: { country_code: '966', number: phone.replace(/^0/, '') } } })
          });
          const data = await res.json();
          const payUrl = (data && (data.transaction && data.transaction.url || data.url || data.checkoutUrl));
          if (payUrl) {
            window.location.href = payUrl;
          } else {
            alert('⚠️ استجابة بوابة Tap: ' + (data.error || data.message || 'تأكدي من صحة أسماء المتغيرات TAP_SECRET_KEY و TAP_PUBLIC_KEY و TAP_MERCHANT_ID في Render ثم أعيدي تشغيل الخدمة (Manual Deploy).'));
          }
        } catch (err) {
          alert('⚠️ تعذر الاتصال بالخادم حالياً: ' + err.message);
        } finally {
          btn.disabled = false;
          btn.textContent = origTxt;
        }
      };
    });
  }

  setTimeout(mountPaymentAndIbanHub, 1000);
  setTimeout(mountPaymentAndIbanHub, 2700);
})();
(function(){
  if (window.__ALALAMI_RECEIPT_SENDER_V44__) return;
  window.__ALALAMI_RECEIPT_SENDER_V44__ = true;

  setTimeout(async () => {
    const card = document.getElementById('alalami-pay-iban-card');
    if (!card) return;

    // 1. جلب بيانات الآيبان الرسمية من الخادم إن كانت مضافة في Render
    try {
      const r = await fetch('/api/platform/info');
      const info = await r.json();
      if (info && info.iban && /^SA\d{22}$/i.test(info.iban.replace(/\s+/g, ''))) {
        card.querySelector('#bk-name').textContent = info.bankName || 'البنك المعتمد';
        card.querySelector('#bk-holder').textContent = info.bankHolder || 'منصة العالمي للأصول والعقارات VIP';
        card.querySelector('#bk-iban').textContent = info.iban.replace(/\s+/g, '').toUpperCase();
      }
    } catch(_) {}

    // 2. إضافة زر "تأكيد التحويل وإرسال الإيصال" للعميل
    if (!document.getElementById('send-receipt-btn')) {
      const btn = document.createElement('button');
      btn.id = 'send-receipt-btn';
      btn.type = 'button';
      btn.style.cssText = 'width:100%;margin-top:10px;background:linear-gradient(135deg,#0284c7,#1e3a8a);color:#fff;border:1.5px solid #38bdf8;border-radius:10px;padding:10px;font-weight:800;font-size:12.5px;cursor:pointer';
      btn.textContent = '📩 تم التحويل؟ اضغط هنا لتأكيد الحوالة وإرسال الإيصال';
      card.appendChild(btn);

      btn.onclick = () => {
        const payer = prompt('أدخل اسم المحوّل كما يظهر في الإيصال البنكي:');
        if (!payer) return;
        const plan = prompt('اختر الباقة أو الخدمة المحوّل لها (أسبوعية 29 / شهرية 99 / سنوية 799 / عربون وحدة):', 'شهرية 99 ريال');
        if (!plan) return;
        const refNum = prompt('أدخل رقم العملية / المرجع البنكي (اختياري):') || ('TRF-' + Date.now().toString(36).toUpperCase());
        const msg = '✅ طلب تفعيل باقة / تأكيد حوالة بنكية — منصة العالمي VIP\n'
          + '• اسم المحوّل: ' + payer + '\n'
          + '• الباقة / الخدمة: ' + plan + '\n'
          + '• رقم المرجع: ' + refNum + '\n'
          + '• الآيبان المحوّل إليه: ' + card.querySelector('#bk-iban').textContent.trim();
        navigator.clipboard.writeText(msg);
        alert('✅ تم تسجيل طلب التفعيل ونسخ بيانات الحوالة بنجاح!\nيمكنك الآن لصقها وإرسال صورة الإيصال مباشرةً في الدعم الفني أو واتساب الإدارة لتفعيل حسابك فوراً.');
        const supBtn = document.getElementById('alalami-v8-sup') || document.getElementById('alalami-magic-orb');
        if (supBtn) supBtn.click();
      };
    }
  }, 1500);
})();

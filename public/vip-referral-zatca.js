(function(){
  if (document.getElementById("vipReferralAndZatcaSection")) return;

  var refCode = localStorage.getItem("vip_my_ref_code") || ("VIP-" + Math.random().toString(36).substring(2, 7).toUpperCase());
  localStorage.setItem("vip_my_ref_code", refCode);
  var refLink = location.origin + "/?ref=" + refCode;
  var points = Number(localStorage.getItem("vip_reward_points") || 150);

  var box = document.createElement("section");
  box.id = "vipReferralAndZatcaSection";
  box.style.cssText = "max-width:980px;margin:18px auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px;";
  box.innerHTML = `
    <div style="background:#0b162c;border:1.5px solid #d4af37;border-radius:16px;padding:18px;color:#fff;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="margin:0;color:#f3d266;font-size:18px;">🎁 برنامج الشركاء ونقاط المكافآت (VIP Points)</h3>
        <span style="background:rgba(212,175,55,0.2);color:#f3d266;padding:3px 10px;border-radius:12px;font-size:12.5px;font-weight:bold;">رصيدك: <span id="vipPointsVal">${points}</span> نقطة</span>
      </div>
      <p style="margin:0 0 10px;font-size:13px;color:#cbd5e1;">شارك رابطك الخاص مع الوسطاء والمستثمرين؛ واحصل على <strong>100 نقطة</strong> لكل تسجيل لتمييز إعلاناتك مجاناً:</p>
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <input id="vipMyRefLinkInput" type="text" readonly value="${refLink}" style="flex:1;padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#86efac;font-size:13px;direction:ltr;">
        <button type="button" id="vipCopyRefBtn" style="background:#d4af37;color:#0b162c;border:none;border-radius:8px;padding:9px 14px;font-weight:bold;cursor:pointer;">📋 نسخ</button>
      </div>
      <button type="button" id="vipRedeemPointsBtn" style="width:100%;background:rgba(34,197,94,0.18);color:#86efac;border:1px solid #22c55e;border-radius:8px;padding:8px;font-weight:bold;cursor:pointer;font-size:13px;">⭐ استبدال 100 نقطة لترقية إعلان إلى VIP مميز</button>
    </div>

    <div style="background:#0b162c;border:1.5px solid #60a5fa;border-radius:16px;padding:18px;color:#fff;">
      <h3 style="margin:0 0 8px;color:#93c5fd;font-size:18px;">🧾 إصدار فاتورة ضريبية مبسطة / سند قبض (QR)</h3>
      <p style="margin:0 0 10px;font-size:13px;color:#cbd5e1;">باسم <strong>شركة عالم الحنان للتجارة</strong> — لرسوم الاشتراكات أو توثيق السعي:</p>
      <div style="display:grid;gap:8px;">
        <input id="vipInvClient" type="text" placeholder="اسم العميل أو المنشأة المستفيدة" style="padding:9px;border-radius:8px;border:1px solid #60a5fa;background:#132342;color:#fff;">
        <input id="vipInvService" type="text" value="اشتراك باقة VIP / رسوم توثيق وساطة" style="padding:9px;border-radius:8px;border:1px solid #60a5fa;background:#132342;color:#fff;">
        <input id="vipInvAmount" type="number" placeholder="المبلغ الإجمالي شامل الضريبة (ريال)" style="padding:9px;border-radius:8px;border:1px solid #60a5fa;background:#132342;color:#fff;">
        <button type="button" id="vipPrintZatcaBtn" style="background:#60a5fa;color:#091428;border:none;border-radius:8px;padding:10px;font-weight:bold;cursor:pointer;">🖨️ إصدار وطباعة الفاتورة / السند مع QR</button>
      </div>
    </div>
  `;

  var matchSec = document.getElementById("vipSmartMatchingSection") || document.body;
  if (matchSec && matchSec.parentNode && matchSec !== document.body) matchSec.parentNode.insertBefore(box, matchSec.nextSibling);
  else document.body.appendChild(box);

  document.getElementById("vipCopyRefBtn").onclick = function(){
    navigator.clipboard.writeText(refLink).catch(function(){});
    alert("✅ تم نسخ رابط الدعوة الخاص بك:\n" + refLink);
  };

  document.getElementById("vipRedeemPointsBtn").onclick = function(){
    if (points < 100) { alert("⚠️ تحتاج إلى 100 نقطة على الأقل للاستبدال."); return; }
    points -= 100;
    localStorage.setItem("vip_reward_points", String(points));
    document.getElementById("vipPointsVal").textContent = points;
    alert("🎉 تم استبدال 100 نقطة بنجاح وتفعيل شارة الترويج المميز (VIP Featured)!");
  };

  document.getElementById("vipPrintZatcaBtn").onclick = function(){
    var client = document.getElementById("vipInvClient").value || "عميل البورصة الموقر";
    var srvName = document.getElementById("vipInvService").value || "خدمات منصة العالمي للأصول والعقارات";
    var total = Number(document.getElementById("vipInvAmount").value || 0);
    if (!total) { alert("⚠️ أدخل المبلغ أولاً."); return; }
    var net = (total / 1.15).toFixed(2);
    var vat = (total - net).toFixed(2);
    var invNo = "INV-" + Date.now().toString().slice(-7);
    var now = new Date().toLocaleString("ar-SA");
    var qrData = encodeURIComponent("AlAlami VIP | Inv:" + invNo + " | Total:" + total + " SAR | VAT:" + vat);
    var qrImg = "https://qrserver.com" + qrData;

    var w = window.open("", "_blank");
    w.document.write(`
      <html dir="rtl" lang="ar"><head><title>فاتورة ضريبية مبسطة ${invNo}</title>
      <style>body{font-family:Tahoma,Arial,sans-serif;padding:30px;color:#111;} .card{max-width:650px;margin:auto;border:2px solid #0b162c;border-radius:12px;padding:24px;} h2{text-align:center;color:#0b162c;margin-top:0;} table{width:100%;border-collapse:collapse;margin:16px 0;} td,th{border:1px solid #cbd5e1;padding:10px;text-align:right;} .qr{text-align:center;margin-top:16px;}</style>
      </head><body><div class="card">
      <h2>فاتورة ضريبية مبسطة / سند إلكتروني</h2>
      <p><strong>المُصدر:</strong> شركة عالم الحنان للتجارة — منصة VIP البورصة العالمية</p>
      <p><strong>رقم الفاتورة:</strong> ${invNo} | <strong>التاريخ:</strong> ${now}</p>
      <p><strong>اسم العميل:</strong> ${client}</p>
      <table><tr><th>البيان</th><th>الصافي</th><th>ضريبة القيمة المضافة (15%)</th><th>الإجمالي</th></tr>
      <tr><td>${srvName}</td><td>${net} ريال</td><td>${vat} ريال</td><td><strong>${total.toFixed(2)} ريال</strong></td></tr></table>
      <div class="qr"><img src="${qrImg}" alt="QR Code"><div style="font-size:12px;color:#475569;margin-top:6px;">رمز التحقق الإلكتروني للفاتورة</div></div>
      </div><script>window.onload=function(){window.print();};<\/script></body></html>
    `);
    w.document.close();
  };
})();

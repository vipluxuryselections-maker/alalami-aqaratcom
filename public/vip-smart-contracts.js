(function(){
  if (document.getElementById("vipSmartContractSection")) return;

  var sec = document.createElement("section");
  sec.id = "vipSmartContractSection";
  sec.style.cssText = "max-width:980px;margin:18px auto;padding:18px;background:#091428;border:1.5px solid #d4af37;border-radius:16px;color:#fff;";
  sec.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
      <h3 style="margin:0;color:#f3d266;font-size:19px;">📜 مُولّد العقود والاتفاقيات الذكي (حفظ حق 365 يوماً وتوزيع السعي)</h3>
      <span style="font-size:12px;color:#cbd5e1;">مسودة رسمية قابلة للطباعة والحفظ بصيغة PDF</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">
      <select id="vipDocType" style="padding:10px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
        <option value="commission">اتفاقية وساطة وتوزيع سعي بين الأطراف</option>
        <option value="protection">خطاب تعريف عميل وحفظ حق وسيط (365 يوماً)</option>
        <option value="nda">اتفاقية عدم إفشاء وحماية بيانات صفقة (NDA)</option>
      </select>
      <input id="vipDocFirstParty" type="text" placeholder="اسم الطرف الأول (المالك / الوسيط المباشر)" style="padding:10px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
      <input id="vipDocSecondParty" type="text" placeholder="اسم الطرف الثاني (المشتري / الوسيط المشارك)" style="padding:10px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
      <input id="vipDocDealTitle" type="text" placeholder="وصف العقار أو الصفقة والمدينة" style="padding:10px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
      <input id="vipDocDealPrice" type="number" placeholder="قيمة الصفقة التقديرية (ريال)" style="padding:10px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
      <input id="vipDocSaeiPct" type="text" value="2.5%" placeholder="نسبة السعي المتفق عليها" style="padding:10px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
    </div>
    <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;">
      <button type="button" id="vipGenerateContractBtn" style="background:#d4af37;color:#091428;border:none;border-radius:10px;padding:11px 20px;font-weight:bold;cursor:pointer;">🖨️ توليد وطباعة الاتفاقية / حفظ PDF</button>
    </div>
  `;

  var seedSec = document.getElementById("vipSeedDealsSection") || document.body;
  if (seedSec && seedSec.parentNode && seedSec !== document.body) seedSec.parentNode.insertBefore(sec, seedSec.nextSibling);
  else document.body.appendChild(sec);

  document.getElementById("vipGenerateContractBtn").addEventListener("click", function(){
    var type = document.getElementById("vipDocType").value;
    var p1 = document.getElementById("vipDocFirstParty").value || "الطرف الأول (يُكتب الاسم)";
    var p2 = document.getElementById("vipDocSecondParty").value || "الطرف الثاني (يُكتب الاسم)";
    var deal = document.getElementById("vipDocDealTitle").value || "العقار / الأصل المحدد بالمنصة";
    var price = Number(document.getElementById("vipDocDealPrice").value || 0).toLocaleString("en-US");
    var pct = document.getElementById("vipDocSaeiPct").value || "2.5%";
    var ref = "DOC-" + Date.now().toString().slice(-6);
    var dateStr = new Date().toLocaleDateString("ar-SA");

    var titles = {
      commission: "اتفاقية وساطة وتوزيع سعي عقاري وتجاري",
      protection: "خطاب تعريف عميل وحفظ حق وسيط لمدة (365) يوماً",
      nda: "اتفاقية سرية معلومات وعدم تجاوز أطراف (NDA)"
    };

    var win = window.open("", "_blank");
    win.document.write(`
      <html dir="rtl" lang="ar"><head><title>${titles[type]}</title>
      <style>body{font-family:Tahoma,Arial,sans-serif;padding:36px;line-height:1.9;color:#111;} .box{border:2px solid #0b162c;padding:24px;border-radius:12px;} h1{color:#0b162c;text-align:center;border-bottom:2px solid #d4af37;padding-bottom:10px;} .meta{display:flex;justify-content:space-between;background:#f8fafc;padding:10px;border-radius:8px;margin-bottom:16px;font-weight:bold;} .signs{display:flex;justify-content:space-between;margin-top:40px;}</style>
      </head><body><div class="box">
      <h1>${titles[type]}</h1>
      <div class="meta"><span>الرقم المرجعي: ${ref}</span><span>التاريخ: ${dateStr}</span><span>منصة VIP البورصة العالمية</span></div>
      <p>تم الاتفاق والتراضي بين كل من:</p>
      <p><strong>الطرف الأول:</strong> ${p1}</p>
      <p><strong>الطرف الثاني:</strong> ${p2}</p>
      <p><strong>بشأن الصفقة / العقار:</strong> ${deal}</p>
      <p><strong>القيمة التقديرية للصفقة:</strong> ${price} ريال سعودي | <strong>نسبة السعي المتفق عليها:</strong> ${pct}</p>
      <p><strong>البنود الملزمة:</strong> يلتزم الأطراف بعدم تجاوز الطرف الوسيط أو المنصة في إتمام هذه الصفقة أو أي صفقة مرتبطة بها لمدة <strong>365 يوماً</strong> من تاريخ هذا المستند، وتُوزع حصص السعي فور الإفراغ أو السداد حسب النسب المثبتة. يُعد هذا المستند مسودة تنظيمية إلكترونية صادرة عبر منصة العالمي للأصول والعقارات.</p>
      <div class="signs"><div><strong>توقيع الطرف الأول:</strong><br>...........................</div><div><strong>توقيع الطرف الثاني:</strong><br>...........................</div></div>
      </div><script>window.print();<\/script></body></html>
    `);
    win.document.close();
  });
})();

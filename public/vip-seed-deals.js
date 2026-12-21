(function(){
  if (document.getElementById("vipSeedDealsSection")) return;

  var deals = [
    { id: "VIP-101", cat: "عقار — أرض خام", city: "الرياض — حي النرجس", area: "12,500 م²", price: 37500000, meter: "3,000 ريال/م²", roi: "نمو رأسمالي 18%", badge: "مباشر مع المالك" },
    { id: "VIP-102", cat: "تطوير عقاري — مشروع سكني", city: "جدة — أبحر الشمالية", area: "4,800 م²", price: 19200000, meter: "4,000 ريال/م²", roi: "عائد متوقع 14.5%", badge: "فرصة مطور" },
    { id: "VIP-103", cat: "عقار — دور وفيلا مودرن", city: "أبها — حي المنسك", area: "620 م²", price: 2450000, meter: "3,950 ريال/م²", roi: "جاهز للسكن/الاستثمار", badge: "معاينة 360°" },
    { id: "VIP-104", cat: "أصول — سبائك ذهب سويسري", city: "جدة — مركز الأصول", area: "25 كجم (عيار 24)", price: 8125000, meter: "سعر البورصة الحي", roi: "تحوّط وسيولة فورية", badge: "معتمد" },
    { id: "VIP-105", cat: "استثمار — مجمع تجاري مدر للدخل", city: "الدمام — الشاطئ", area: "3,200 م²", price: 22000000, meter: "دخل سنوي 2.1M", roi: "عائد سنوي 9.5%", badge: "عقد إلزامي" },
    { id: "VIP-106", cat: "أصول صناعية — سكراب حديد ونحاس", city: "ينبع / الجبيل الصناعية", area: "5,000 طن", price: 11500000, meter: "2,300 ريال/طن", roi: "توريد فوري", badge: "صفقة كميات" }
  ];

  var sec = document.createElement("section");
  sec.id = "vipSeedDealsSection";
  sec.style.cssText = "max-width:980px;margin:18px auto;padding:18px;background:#0b162c;border:1.5px solid #d4af37;border-radius:16px;color:#fff;";
  sec.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">' +
    '<h3 style="margin:0;color:#f3d266;font-size:19px;">🏆 أبرز الفرص والصفقات المتاحة الآن في البورصة</h3>' +
    '<span style="font-size:12.5px;color:#86efac;background:rgba(34,197,94,0.15);padding:4px 10px;border-radius:14px;">محدّثة لحظياً — قابلة للتفاوض وحساب السعي</span>' +
    '</div>' +
    '<div id="vipSeedGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;"></div>';

  var cleanBar = document.getElementById("vipCleanPortalToggle") || document.getElementById("vipWelcomeDecisionHero");
  if (cleanBar && cleanBar.parentNode) cleanBar.parentNode.insertBefore(sec, cleanBar.nextSibling);
  else document.body.insertBefore(sec, document.body.firstChild);

  var grid = document.getElementById("vipSeedGrid");
  deals.forEach(function(d){
    var card = document.createElement("div");
    card.style.cssText = "background:#132342;border:1px solid rgba(212,175,55,0.45);border-radius:12px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;";
    card.innerHTML =
      '<div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '<span style="font-size:12px;background:#d4af37;color:#0b162c;font-weight:bold;padding:2px 8px;border-radius:8px;">' + d.badge + '</span>' +
          '<span style="font-size:12px;color:#94a3b8;">' + d.id + '</span>' +
        '</div>' +
        '<div style="font-weight:bold;font-size:15.5px;color:#fff;margin-bottom:4px;">' + d.cat + '</div>' +
        '<div style="font-size:13.5px;color:#cbd5e1;">📍 ' + d.city + ' | 📐 ' + d.area + '</div>' +
        '<div style="font-size:16px;font-weight:bold;color:#f3d266;margin-top:6px;">💰 ' + d.price.toLocaleString("en-US") + ' ريال <span style="font-size:12px;color:#94a3b8;">(' + d.meter + ')</span></div>' +
        '<div style="font-size:12.5px;color:#86efac;margin-top:3px;">📈 ' + d.roi + '</div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-top:6px;">' +
        '<button type="button" class="vip-seed-calc" data-price="' + d.price + '" data-title="' + d.cat + ' - ' + d.city + '" style="flex:1;background:#d4af37;color:#0b162c;border:none;border-radius:8px;padding:8px;font-weight:bold;cursor:pointer;font-size:13px;">🧮 احسب السعي</button>' +
        '<button type="button" class="vip-seed-ask" data-id="' + d.id + '" data-title="' + d.cat + ' - ' + d.city + '" style="flex:1;background:#22c55e;color:#052e16;border:none;border-radius:8px;padding:8px;font-weight:bold;cursor:pointer;font-size:13px;">💬 تفاوض مباشر</button>' +
      '</div>';
    grid.appendChild(card);
  });

  grid.addEventListener("click", function(e){
    var calcBtn = e.target.closest(".vip-seed-calc");
    if (calcBtn) {
      var p = calcBtn.getAttribute("data-price");
      var t = calcBtn.getAttribute("data-title");
      var valInput = document.querySelector("input[placeholder*='قيمة الصفقة'], input[id*='price'], input[id*='amount']");
      if (valInput) { valInput.value = p; valInput.dispatchEvent(new Event("input", { bubbles: true })); }
      alert("✅ تم نقل صفقة (" + t + ") بقيمة " + Number(p).toLocaleString("en-US") + " ريال إلى حاسبة السعي لتوزيع الحصص.");
    }
    var askBtn = e.target.closest(".vip-seed-ask");
    if (askBtn) {
      var id = askBtn.getAttribute("data-id");
      var title = askBtn.getAttribute("data-title");
      alert("🟢 تم فتح طلب ربط مباشر للصفقة (" + id + " : " + title + ").\nتم تسجيل مرجع الحماية الخاص بك لدى المنصة.");
    }
  });
})();

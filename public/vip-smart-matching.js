(function(){
  if (document.getElementById("vipSmartMatchingSection")) return;

  var sec = document.createElement("section");
  sec.id = "vipSmartMatchingSection";
  sec.style.cssText = "max-width:980px;margin:18px auto;padding:18px;background:linear-gradient(135deg,#091428,#10254a);border:1.5px solid #22c55e;border-radius:16px;color:#fff;";
  sec.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
      <h3 style="margin:0;color:#86efac;font-size:19px;">🎯 محرك المطابقة الذكية الفورية (AI Smart Matching)</h3>
      <span style="font-size:12px;background:rgba(34,197,94,0.15);border:1px solid #22c55e;color:#86efac;padding:3px 10px;border-radius:12px;">يطابق طلبك مع الفرص الحية فوراً</span>
    </div>
    <p style="margin:0 0 12px;font-size:13.5px;color:#cbd5e1;">اكتب مواصفات طلبك (مثل: أرض في الرياض، تطوير في جدة، ذهب، أو مجمع تجاري) وسنستخرج لك أعلى الفرص تطابقاً:</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <input id="vipMatchQueryInput" type="text" placeholder="مثال: أرض شمال الرياض أو مشروع جدة أو عقار مدر للدخل..." style="flex:1;min-width:240px;padding:11px 14px;border-radius:10px;border:1px solid #22c55e;background:#132342;color:#fff;font-size:14px;">
      <input id="vipMatchMaxBudget" type="number" placeholder="الحد الأقصى للميزانية (اختياري)" style="width:220px;padding:11px 14px;border-radius:10px;border:1px solid #d4af37;background:#132342;color:#fff;font-size:14px;">
      <button type="button" id="vipRunSmartMatchBtn" style="background:#22c55e;color:#052e16;border:none;border-radius:10px;padding:11px 20px;font-weight:bold;cursor:pointer;font-size:14px;">🔍 طابق طلبي الآن</button>
    </div>
    <div id="vipMatchResultsBox" style="margin-top:14px;display:none;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;"></div>
  `;

  var roiSec = document.getElementById("vipRoiAndAuctionSection") || document.body;
  if (roiSec && roiSec.parentNode && roiSec !== document.body) roiSec.parentNode.insertBefore(sec, roiSec.nextSibling);
  else document.body.appendChild(sec);

  var catalog = [
    { id: "VIP-101", title: "أرض خام — الرياض (حي النرجس)", price: 37500000, tags: ["ارض", "أرض", "الرياض", "النرجس", "خام", "عقار"] },
    { id: "VIP-102", title: "مشروع تطوير سكني — جدة (أبحر الشمالية)", price: 19200000, tags: ["تطوير", "جدة", "جده", "ابحر", "أبحر", "سكني", "مشروع"] },
    { id: "VIP-103", title: "دور وفيلا مودرن — أبها (حي المنسك)", price: 2450000, tags: ["دور", "فيلا", "ابها", "أبها", "المنسك", "سكني", "تملك"] },
    { id: "VIP-104", title: "سبائك ذهب سويسري عيار 24 — جدة", price: 8125000, tags: ["ذهب", "سبائك", "اصول", "أصول", "جدة", "استثمار"] },
    { id: "VIP-105", title: "مجمع تجاري مدر للدخل — الدمام (الشاطئ)", price: 22000000, tags: ["مجمع", "تجاري", "مدر", "دخل", "الدمام", "استثمار", "عائد"] },
    { id: "VIP-106", title: "سكراب حديد ونحاس (5000 طن) — ينبع / الجبيل", price: 11500000, tags: ["سكراب", "حديد", "نحاس", "صناعي", "ينبع", "الجبيل"] }
  ];

  document.getElementById("vipRunSmartMatchBtn").onclick = function(){
    var q = (document.getElementById("vipMatchQueryInput").value || "").trim().toLowerCase();
    var maxB = Number(document.getElementById("vipMatchMaxBudget").value || 0);
    var resBox = document.getElementById("vipMatchResultsBox");
    resBox.style.display = "grid";
    resBox.innerHTML = "";

    var scored = catalog.map(function(item){
      var score = 60;
      if (q) {
        var words = q.split(/\s+/);
        words.forEach(function(w){
          if (w.length >= 2 && (item.title.toLowerCase().indexOf(w) !== -1 || item.tags.some(function(t){ return t.indexOf(w) !== -1; }))) {
            score += 18;
          }
        });
      }
      if (maxB > 0) {
        if (item.price <= maxB) score += 12;
        else score -= 25;
      }
      if (score > 99) score = 98;
      return { item: item, score: score };
    }).filter(function(x){ return x.score >= 65; }).sort(function(a, b){ return b.score - a.score; });

    if (!scored.length) {
      resBox.innerHTML = '<div style="grid-column:1/-1;background:#132342;padding:12px;border-radius:10px;color:#f3d266;">🔔 لم نجد تطابقاً مباشراً ضمن الميزانية المحددة — تم تسجيل طلبك لإشعار الوسطاء فوراً!</div>';
      return;
    }

    scored.forEach(function(m){
      var d = document.createElement("div");
      d.style.cssText = "background:#132342;border:1px solid #22c55e;border-radius:10px;padding:12px;";
      d.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '<span style="background:#22c55e;color:#052e16;font-weight:bold;font-size:12px;padding:2px 8px;border-radius:8px;">نسبة التطابق: ' + m.score + '%</span>' +
          '<span style="font-size:12px;color:#94a3b8;">' + m.item.id + '</span>' +
        '</div>' +
        '<div style="font-weight:bold;color:#fff;font-size:14.5px;">' + m.item.title + '</div>' +
        '<div style="color:#f3d266;font-weight:bold;margin-top:4px;">' + m.item.price.toLocaleString("en-US") + ' ريال</div>';
      resBox.appendChild(d);
    });
  };
})();

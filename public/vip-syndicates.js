(function(){
  if (document.getElementById("vipSyndicatesSection")) return;

  var syndicates = [
    { id: "SYN-01", title: "محفظة تطوير أبراج سكنية — جدة (أبحر الشمالية)", total: 20000000, sharePrice: 200000, totalShares: 100, soldShares: 74, expectedRoi: "16.5% سنوياً", duration: "18 شهراً" },
    { id: "SYN-02", title: "محفظة استحواذ مجمع تجاري — الرياض (حي الملقا)", total: 30000000, sharePrice: 300000, totalShares: 100, soldShares: 82, expectedRoi: "11.2% توزيع ربع سنوي", duration: "36 شهراً" }
  ];

  var sec = document.createElement("section");
  sec.id = "vipSyndicatesSection";
  sec.style.cssText = "max-width:980px;margin:18px auto;padding:20px;background:linear-gradient(135deg,#070f20,#112244);border:1.5px solid #d4af37;border-radius:16px;color:#fff;";
  sec.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">' +
    '<h3 style="margin:0;color:#f3d266;font-size:19px;">🏛️ المحافظ الاستثمارية المشتركة (المساهمة بالحصص في الصفقات الكبرى)</h3>' +
    '<span style="font-size:12px;background:rgba(212,175,55,0.18);color:#f3d266;padding:4px 10px;border-radius:12px;">استثمار تشاركي موثق بالعقود الذكية</span>' +
    '</div><div id="vipSyndicatesGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:14px;"></div>';

  var target = document.getElementById("vipSeedDealsSection") || document.body;
  if (target && target.parentNode && target !== document.body) target.parentNode.insertBefore(sec, target.nextSibling);
  else document.body.appendChild(sec);

  function renderSyndicates(){
    var grid = document.getElementById("vipSyndicatesGrid");
    grid.innerHTML = "";
    syndicates.forEach(function(s, idx){
      var pct = Math.min(100, Math.round((s.soldShares / s.totalShares) * 100));
      var rem = s.totalShares - s.soldShares;
      var card = document.createElement("div");
      card.style.cssText = "background:#132342;border:1px solid rgba(212,175,55,0.45);border-radius:12px;padding:15px;";
      card.innerHTML =
        '<div style="font-weight:bold;font-size:15.5px;color:#fff;margin-bottom:6px;">' + s.title + '</div>' +
        '<div style="font-size:13px;color:#cbd5e1;">إجمالي المحفظة: <strong>' + s.total.toLocaleString("en-US") + ' ريال</strong> | قيمة الحصة: <strong style="color:#f3d266;">' + s.sharePrice.toLocaleString("en-US") + ' ريال</strong></div>' +
        '<div style="font-size:13px;color:#86efac;margin-top:4px;">📈 العائد المتوقع: ' + s.expectedRoi + ' | ⏳ المدة: ' + s.duration + '</div>' +
        '<div style="margin:10px 0 6px;background:#091428;border-radius:10px;height:12px;overflow:hidden;border:1px solid #d4af37;">' +
          '<div style="width:' + pct + '%;background:linear-gradient(90deg,#22c55e,#d4af37);height:100%;"></div>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;font-size:12px;color:#94a3b8;margin-bottom:10px;">' +
          '<span>تمت تغطية ' + pct + '% (' + s.soldShares + ' حصة)</span><span>المتبقي: ' + rem + ' حصة</span>' +
        '</div>' +
        '<button type="button" class="vip-join-syn-btn" data-idx="' + idx + '" style="width:100%;background:#d4af37;color:#091428;border:none;border-radius:8px;padding:9px;font-weight:bold;cursor:pointer;">🤝 حجز حصص في هذه المحفظة</button>';
      grid.appendChild(card);
    });
  }

  document.getElementById("vipSyndicatesGrid").addEventListener("click", function(e){
    var btn = e.target.closest(".vip-join-syn-btn");
    if (!btn) return;
    var s = syndicates[Number(btn.getAttribute("data-idx"))];
    var count = Number(prompt("كم عدد الحصص التي ترغب بحجزها في (" + s.title + ")؟\nقيمة الحصة الواحدة: " + s.sharePrice.toLocaleString("en-US") + " ريال", "1") || 0);
    if (count > 0 && (s.soldShares + count) <= s.totalShares) {
      s.soldShares += count;
      var totalCost = (count * s.sharePrice).toLocaleString("en-US");
      var ref = "SYN-" + Math.floor(10000 + Math.random() * 90000);
      var refs = JSON.parse(localStorage.getItem("vip_user_wallet_refs") || "[]");
      refs.push(ref + " (" + count + " حصص)");
      localStorage.setItem("vip_user_wallet_refs", JSON.stringify(refs));
      renderSyndicates();
      alert("✅ تم حجز (" + count + ") حصة بإجمالي (" + totalCost + " ريال) بنجاح!\nتم حفظ المرجع (" + ref + ") في محفظتك الرقمية.");
    }
  });

  renderSyndicates();
})();

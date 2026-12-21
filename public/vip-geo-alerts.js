(function(){
  if (document.getElementById("vipGeoAlertBar")) return;
  var bar = document.createElement("div");
  bar.id = "vipGeoAlertBar";
  bar.style.cssText = "background:#0b162c;border:1px solid #d4af37;border-radius:12px;padding:12px 16px;margin:12px auto;max-width:980px;color:#fff;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;";
  bar.innerHTML = '<div style="font-weight:bold;color:#f3d266;">🔔 تنبيهات الطلبات الفورية حسب المدينة والنوع (للوسطاء والمشتركين):</div>' +
    '<input id="vipGeoCitiesInput" type="text" placeholder="اكتب المدن (مثل: الرياض، بيشة، أبها، جدة)" style="flex:1;min-width:210px;padding:8px 10px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">' +
    '<select id="vipGeoPurposeSelect" style="padding:8px 10px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">' +
      '<option value="all">الكل (إيجار + تملك/بيع + استثمار)</option>' +
      '<option value="إيجار">طلبات الإيجار فقط</option>' +
      '<option value="بيع,شراء">طلبات التملك والشراء فقط</option>' +
    '</select>' +
    '<button id="vipSaveGeoAlertsBtn" type="button" style="background:#d4af37;color:#0b162c;font-weight:bold;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;">تفعيل تنبيهات منطقتي</button>';

  var target = document.querySelector("main") || document.body;
  target.insertBefore(bar, target.firstChild);

  var saved = JSON.parse(localStorage.getItem("vip_geo_prefs") || "{}");
  if (saved.cities) document.getElementById("vipGeoCitiesInput").value = saved.cities.join("، ");
  if (saved.purpose) document.getElementById("vipGeoPurposeSelect").value = saved.purpose;

  document.getElementById("vipSaveGeoAlertsBtn").addEventListener("click", async function(){
    var rawCities = document.getElementById("vipGeoCitiesInput").value;
    var cities = rawCities.split(/[,،\s]+/).map(function(s){ return s.trim(); }).filter(Boolean);
    var pVal = document.getElementById("vipGeoPurposeSelect").value;
    var purposes = pVal === "all" ? ["إيجار","بيع","شراء","استثمار"] : pVal.split(",");
    localStorage.setItem("vip_geo_prefs", JSON.stringify({ cities: cities, purpose: pVal }));

    if ("Notification" in window && Notification.permission !== "granted") {
      await Notification.requestPermission().catch(function(){});
    }
    var token = localStorage.getItem("vip_fcm_token") || ("web_" + Math.random().toString(36).slice(2) + Date.now());
    localStorage.setItem("vip_fcm_token", token);

    await fetch("/api/notifications/subscribe-geo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: token, cities: cities, purposes: purposes })
    }).catch(function(){});
    alert("✅ تم تفعيل تنبيهات الطلبات الفورية لمدن: " + (cities.length ? cities.join("، ") : "جميع مدن المملكة"));
  });

  document.addEventListener("submit", function(e){
    var form = e.target;
    if (!form) return;
    var titleEl = form.querySelector("#listingTitle, input[name='title']");
    var cityEl = form.querySelector("#listingCity, #listingDistrict, select[name='city']");
    var purpEl = form.querySelector("#listingPurpose, select[name='purpose']");
    if (titleEl && titleEl.value) {
      fetch("/api/notifications/broadcast-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: titleEl.value,
          city: cityEl ? cityEl.value : "",
          purpose: purpEl ? purpEl.value : "طلب"
        })
      }).catch(function(){});
    }
  }, true);
})();

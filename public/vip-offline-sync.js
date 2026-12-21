(function(){
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/vip-sw.js").catch(function(){});
  }
  var banner = document.createElement("div");
  banner.id = "vipOfflineStatusBanner";
  banner.style.cssText = "display:none;position:fixed;bottom:14px;left:14px;right:14px;z-index:9999;background:#991b1b;color:#fff;padding:12px 16px;border-radius:12px;text-align:center;font-weight:bold;box-shadow:0 8px 20px rgba(0,0,0,0.35);";
  banner.textContent = "📡 لا يوجد اتصال بالإنترنت حالياً — تم تفعيل الوضع المحلي، وسيتم حفظ ومزامنة بياناتك تلقائياً فور عودة الشبكة.";
  document.body.appendChild(banner);

  function syncQueue() {
    var q = JSON.parse(localStorage.getItem("vip_offline_queue") || "[]");
    if (!q.length || !navigator.onLine) return;
    var item = q.shift();
    fetch(item.url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item.body) })
      .then(function(){ localStorage.setItem("vip_offline_queue", JSON.stringify(q)); syncQueue(); })
      .catch(function(){});
  }

  window.addEventListener("offline", function(){ banner.style.display = "block"; });
  window.addEventListener("online", function(){ banner.style.display = "none"; syncQueue(); });
  if (!navigator.onLine) banner.style.display = "block";
  else syncQueue();
})();

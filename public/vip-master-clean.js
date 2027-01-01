(function(){
  if(window.__VIP_ONE_CLEAN__)return; window.__VIP_ONE_CLEAN__=true;
  if("serviceWorker" in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});});}
  var st=document.createElement("style");
  st.textContent="#vip-grouped-hub,#vip-3pages-nav,#vip-official-crest,#vip-luxury-crown-dock,#flipbook-page-indicator,[data-flipbook-page],#vip-smart-pin-bar,#vip-music-dock,#vip-audio-bar{display:none!important}.flipbook-page button,.flipbook-page a.btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;min-height:40px!important;padding:8px 14px!important;border-radius:12px!important;border:1.5px solid gold!important;background:linear-gradient(135deg,rgb(7,30,25),rgb(13,59,46))!important;color:gold!important;font-weight:800!important;font-size:13px!important;cursor:pointer!important;margin:4px!important}";
  document.head.appendChild(st);
  setInterval(function(){
    document.querySelectorAll("div,section,nav").forEach(function(el){
      if(el.closest(".flipbook-page")||el.closest("header")||el.id==="vip-royal-footer"||el.id==="v6-clean-nav"||el.id==="vip-top-center-bar")return;
      var t=(el.textContent||"").trim();
      if(el.offsetHeight<130&&((t.indexOf("السابق")===0&&t.indexOf("رقم الصفحة")!==-1)||t.indexOf("أضفها للخيارات الذكية")!==-1||t.indexOf("موسيقى VIP")===0))el.remove();
    });
  },600);
})();

(function(){
  if(window.__VIP_2027_READY__)return; window.__VIP_2027_READY__=true;
  if("serviceWorker" in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});});}
  var activeIdx=0;
  function mk(t,c,x,p){var d=document.createElement(t);if(c)d.style.cssText=c;if(x)d.textContent=x;if(p)p.appendChild(d);return d;}
  function boot(){
    if(!document.body){setTimeout(boot,100);return;}
    var st=mk("style","","",document.head);
    st.textContent="#vip-grouped-hub,#vip-grouped-hub-disabled,#vip-3pages-nav,#vip-official-crest,#vip-luxury-crown-dock,#flipbook-page-indicator,#flipbook-page-indicator-disabled,[data-flipbook-page],#vip-smart-pin-bar,#vip-smart-pin-bar-disabled,#vip-music-dock,#vip-audio-bar{display:none!important}.flipbook-page button,.flipbook-page a.btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;min-height:40px!important;padding:8px 14px!important;border-radius:12px!important;border:1.5px solid gold!important;background:linear-gradient(135deg,rgb(7,30,25),rgb(13,59,46))!important;color:gold!important;font-weight:800!important;font-size:13px!important;cursor:pointer!important;margin:4px!important}.vip-acc-summary{list-style:none!important;cursor:pointer!important;background:linear-gradient(135deg,rgb(7,30,25),rgb(13,59,46))!important;color:gold!important;border:1.5px solid gold!important;border-radius:12px!important;padding:11px 16px!important;font-weight:900!important;font-size:14px!important;margin:8px 0!important;display:flex!important;justify-content:space-between!important;align-items:center!important}.vip-acc-summary::-webkit-details-marker{display:none!important}";
    var bar=mk("div","position:sticky;top:0;z-index:2147483001;background:rgba(4,16,13,.98);border-bottom:1.5px solid gold;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;width:100%;padding:8px","",null);
    bar.id="vip-top-center-bar"; bar.dir="rtl";
    var seen={};
    document.querySelectorAll("button,a").forEach(function(b){
      var tx=(b.textContent||"").replace(/\s+/g," ").trim();
      if(tx.indexOf("الدفتر التفاعلي")!==-1||tx.indexOf("تفعيل تنبيهات الجوال")!==-1||tx.indexOf("دعوة عميل / تاجر للمنصة")!==-1){
        if(!seen[tx]){seen[tx]=true;b.style.cssText="display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;height:40px!important;min-width:170px!important;padding:0 14px!important;border-radius:12px!important;border:1.5px solid gold!important;background:linear-gradient(135deg,rgb(7,30,25),rgb(13,59,46))!important;color:gold!important;font-weight:800!important;font-size:13px!important;cursor:pointer!important";bar.appendChild(b);}
      }
    });
    var stBtn=mk("button","display:inline-flex;align-items:center;justify-content:center;gap:6px;height:40px;min-width:170px;padding:0 14px;border-radius:12px;border:1.5px solid gold;background:linear-gradient(135deg,rgb(7,30,25),rgb(13,59,46));color:gold;font-weight:800;font-size:13px;cursor:pointer","🎵 استوديو الموسيقى",bar);
    stBtn.type="button"; var pl=false,cx=null,tm=null;
    stBtn.onclick=function(){if(pl){clearInterval(tm);if(cx)cx.close();pl=false;stBtn.textContent="🎵 استوديو الموسيقى";}else{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;cx=new C();var n=[261.6,329.6,392,523.2],k=0;tm=setInterval(function(){var w=cx.currentTime,o=cx.createOscillator(),g=cx.createGain();o.frequency.value=n[k++%4];g.gain.setValueAtTime(.06,w);g.gain.exponentialRampToValueAtTime(.001,w+.8);o.connect(g);g.connect(cx.destination);o.start(w);o.stop(w+.85);},900);pl=true;stBtn.textContent="⏸ إيقاف الموسيقى";}};
    document.body.insertBefore(bar,document.body.firstChild);
    var roles=["1️⃣ الزائر والمشتري","2️⃣ الوسيط (فال)","3️⃣ المطور (وافي)","4️⃣ المستثمر والمعادن","5️⃣ المشتركين والتسويق","6️⃣ المالك والوثيقة"];
    var nav=mk("div","position:sticky;top:56px;z-index:2147483000;background:rgba(6,28,23,.98);border-bottom:2px solid gold;display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:6px;width:100%;padding:8px","",null);
    nav.id="v6-clean-nav"; nav.dir="rtl";
    roles.forEach(function(r,i){var b=mk("button","border:1.5px solid gold;border-radius:10px;padding:8px;font-weight:900;font-size:12.5px;cursor:pointer",r,nav);b.onclick=function(){activeIdx=i;var orig=document.querySelector("[data-flipbook-page=\""+(i+1)+"\"]");if(orig)orig.click();sync();};});
    bar.parentElement.insertBefore(nav,bar.nextSibling);
    function sync(){
      var pages=Array.from(document.querySelectorAll(".flipbook-page"));
      pages.forEach(function(p,k){if(k===activeIdx){p.removeAttribute("hidden");p.removeAttribute("inert");p.style.setProperty("display","block","important");}else{p.style.setProperty("display","none","important");}});
      Array.from(nav.children).forEach(function(b,k){b.style.background=k===activeIdx?"gold":"rgb(12,38,32)";b.style.color=k===activeIdx?"black":"gold";});
    }
    var ft=mk("footer","background:linear-gradient(135deg,rgb(4,16,13),rgb(11,59,44));border-top:2px solid gold;color:white;text-align:center;padding:20px;margin-top:20px;font-size:13px","",document.body);
    ft.id="vip-royal-footer"; ft.dir="rtl";
    ft.innerHTML="<div style=\"color:gold;font-weight:900;font-size:16px\">👑 بورصة العالمي الدولية للأصول والعقارات VIP — إحدى منصات شركة عالم الحنان للتجارة</div><div style=\"color:lemonchiffon;margin-top:6px\">حماية السعي وحق المنصة 365 يوماً • <a href=\"/Alalami_VIP_Master_PRD_UserFlow_NDA.html\" target=\"_blank\" style=\"color:gold;font-weight:900\">📄 الوثيقة التقنية الشاملة PDF</a></div>";
    setInterval(function(){
      sync();
      document.querySelectorAll(".flipbook-page").forEach(function(pg){
        var secs=Array.from(pg.querySelectorAll("section,div.card,div.panel")).filter(function(el){return !el.closest("details")&&el.querySelector("h2,h3")&&el.offsetHeight>130;});
        secs.forEach(function(sec,i){if(i<3)return;var h=sec.querySelector("h2,h3");var t=(h.textContent||"").trim();var det=document.createElement("details");det.dir="rtl";det.style.margin="8px 0";var sum=document.createElement("summary");sum.className="vip-acc-summary";sum.textContent="▼  "+t;det.appendChild(sum);sec.parentNode.insertBefore(det,sec);det.appendChild(sec);});
      });
      document.querySelectorAll("div,section,nav,aside").forEach(function(el){
        if(el.closest("#vip-top-center-bar")||el.closest("#v6-clean-nav")||el.closest(".flipbook-page")||el.closest("header")||el.id==="vip-royal-footer"||el.id==="vip-welcome-gate")return;
        var t=(el.textContent||"").trim();
        if(el.offsetHeight<1500&&(t.indexOf("بوابة الخدمات الشاملة")===0||t.indexOf("أضفها للخيارات الذكية")!==-1||(t.indexOf("السابق")===0&&t.indexOf("رقم الصفحة")!==-1)))el.remove();
      });
    },500);
    sync();
  }
  setTimeout(boot,800);
})();

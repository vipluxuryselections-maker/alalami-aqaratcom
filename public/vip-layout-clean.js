(function(){
  if(window.__VIP_NATIVE_DETAILS__)return; window.__VIP_NATIVE_DETAILS__=true;
  var activeIdx=0;
  function mk(t,c,x,p){var d=document.createElement(t);if(c)d.style.cssText=c;if(x)d.textContent=x;if(p)p.appendChild(d);return d;}
  function boot(){
    if(!document.body){setTimeout(boot,100);return;}
    var bar=mk("div","","",null); bar.id="vip-top-center-bar"; bar.dir="rtl";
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
    var nav=mk("div","","",null); nav.id="v6-clean-nav"; nav.dir="rtl";
    roles.forEach(function(r,i){var b=mk("button","border:1.5px solid gold;border-radius:10px;padding:8px;font-weight:900;font-size:12.5px;cursor:pointer",r,nav);b.onclick=function(){activeIdx=i;var orig=document.querySelector("[data-flipbook-page=\""+(i+1)+"\"]");if(orig)orig.click();sync();};});
    bar.parentElement.insertBefore(nav,bar.nextSibling);
    function sync(){
      var pages=Array.from(document.querySelectorAll(".flipbook-page"));
      pages.forEach(function(p,k){if(k===activeIdx){p.removeAttribute("hidden");p.removeAttribute("inert");p.style.setProperty("display","block","important");}else{p.style.setProperty("display","none","important");}});
      Array.from(nav.children).forEach(function(b,k){b.style.background=k===activeIdx?"gold":"rgb(12,38,32)";b.style.color=k===activeIdx?"black":"gold";});
    }
    setTimeout(function(){
      document.querySelectorAll(".flipbook-page").forEach(function(pg){
        var secs=Array.from(pg.querySelectorAll("section,div.card,div.panel")).filter(function(el){return el.querySelector("h2,h3")&&el.offsetHeight>140;});
        secs.forEach(function(sec,idx){
          if(idx<3||sec.dataset.nativeAcc)return; sec.dataset.nativeAcc="1";
          var h=sec.querySelector("h2,h3"); var title=(h.textContent||"").trim();
          var det=document.createElement("details"); det.dir="rtl";
          var sum=document.createElement("summary"); sum.className="vip-acc-summary"; sum.textContent="▼  "+title;
          det.appendChild(sum);
          sec.parentNode.insertBefore(det,sec);
          det.appendChild(sec);
        });
      });
    },1600);
    setInterval(sync,500); sync();
  }
  setTimeout(boot,1000);
})();
(function(){setInterval(function(){document.querySelectorAll(".flipbook-page").forEach(function(pg){var list=Array.from(pg.querySelectorAll("section,article,div.card,div.panel,div.box")).filter(function(el){return !el.closest("details")&&el.querySelector("h2,h3")&&el.offsetHeight>120&&el.offsetWidth>260;});list.forEach(function(sec,idx){if(idx<3||sec.dataset.vDet)return;sec.dataset.vDet="1";var h=sec.querySelector("h2,h3");var title=(h.textContent||"").replace(/\s+/g," ").trim();if(title.length>52)title=title.slice(0,52)+"...";var det=document.createElement("details");det.dir="rtl";det.style.cssText="margin:8px 0!important;width:100%!important";var sum=document.createElement("summary");sum.className="vip-acc-summary";sum.textContent="▼  "+title;det.appendChild(sum);sec.parentNode.insertBefore(det,sec);det.appendChild(sec);});});},1200);})();
(function(){setInterval(function(){document.querySelectorAll("div,section,aside,footer").forEach(function(el){if(el.closest("#vip-top-center-bar")||el.closest("#v6-clean-nav")||el.closest("header")||el.id==="vip-royal-footer")return;var t=(el.textContent||"").trim();if((t.indexOf("بوابة الخدمات الشاملة")===0||t.indexOf("vip-legacy")!==-1||t.indexOf("أضفها للخيارات الذكية")!==-1||t.indexOf("السابق")===0&&t.indexOf("رقم الصفحة")!==-1)&&el.offsetHeight<1600)el.remove();});},300);})();

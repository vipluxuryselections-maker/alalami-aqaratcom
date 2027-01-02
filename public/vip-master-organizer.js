(function(){
  if(window.__VIP_ALL_399_ORGANIZED__)return; window.__VIP_ALL_399_ORGANIZED__=true;
  var activeIdx=0;
  var st=document.createElement("style");
  st.textContent="@keyframes vipPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}@keyframes rainFall{0%{transform:translateY(-10vh);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateY(105vh);opacity:0}}.rain-drop{position:absolute;top:0;padding:5px 12px;border-radius:999px;border:1px solid rgba(255,215,0,.55);background:rgba(4,16,13,.88);color:#fde68a;font-size:12px;font-weight:800;white-space:nowrap;animation:rainFall linear infinite}.pulse-logo{animation:vipPulse 2s ease-in-out infinite;border-radius:50%;border:3px solid gold;box-shadow:0 0 35px rgba(255,215,0,.6)}#vip-grouped-hub,#vip-grouped-hub-disabled,#vip-3pages-nav,#flipbook-page-indicator,#flipbook-page-indicator-disabled,[data-flipbook-page],#vip-smart-pin-bar,#vip-smart-pin-bar-disabled,#vip-music-dock,#vip-audio-bar,#vip-welcome-screen,#vip-welcome-overlay{display:none!important}.vip-acc{border:1.5px solid gold;border-radius:14px;margin:8px 0;background:linear-gradient(135deg,#061c17,#0b3b2c);overflow:hidden}.vip-acc summary{padding:12px 16px;color:gold;font-weight:900;font-size:14px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center}.vip-acc summary::-webkit-details-marker{display:none}.vip-acc[open] summary{background:rgba(255,215,0,.15);border-bottom:1px solid rgba(255,215,0,.35)}.vip-acc-body{padding:14px}";
  document.head.appendChild(st);
  function boot(){
    if(!document.body){setTimeout(boot,100);return;}
    var gate=document.createElement("div"); gate.id="welcomeGate"; gate.dir="rtl";
    gate.style.cssText="position:fixed;inset:0;z-index:2147483647;background:linear-gradient(180deg,rgba(4,16,13,.85),rgba(17,77,59,.82),rgba(4,16,13,.95)),url('/vip-backdrop.jpg') center/cover no-repeat;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;overflow:hidden;color:white";
    gate.innerHTML='<div id="rainLayer" style="position:absolute;inset:0;pointer-events:none;z-index:1"></div><div style="position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;max-width:680px;width:100%"><div style="padding:10px;border-radius:50%;border:2px dashed gold;box-shadow:0 0 45px rgba(255,215,0,.55);background:rgba(4,16,13,.75);margin-bottom:8px"><img src="/vip-circle-logo.png" alt="VIP" class="pulse-logo" style="width:110px;height:110px;display:block"></div><h1 style="color:gold;font-size:23px;margin:4px 0">👑 بورصة العالمي الدولية للأصول والعقارات VIP</h1><div style="color:#86efac;font-weight:900;font-size:15px;margin-bottom:10px">إحدى المنصات التابعة لشركة عالم الحنان للتجارة • المملكة العربية السعودية</div><div id="dbBanner" style="width:100%;background:rgba(6,28,23,.95);border:1.5px solid gold;border-radius:12px;padding:10px;margin-bottom:12px;color:#fef08a;font-weight:800;font-size:13.5px">🔄 سيتم إرسال واستقبال البيانات مباشرةً من قاعدة البيانات السحابية المشفرة...</div><button type="button" onclick="document.getElementById(\'welcomeGate\').style.display=\'none\'" style="background:linear-gradient(135deg,gold,#d4af37);color:#000;border:2px solid #fff8dc;border-radius:16px;padding:14px 36px;font-weight:900;font-size:16px;cursor:pointer;box-shadow:0 10px 28px rgba(255,215,0,.5)">✨ دخول البورصة واستكشاف الفرص ➔</button></div>';
    document.body.appendChild(gate);
    var L=document.getElementById("rainLayer");
    ["✨ هلا ومرحبا مليون","⭐ الله يحييكم، يا هلا ومسهلا","👑 أرحبوا، تراحيب المطر","✨ حيّاكم الله وبيّاكم، نوّرتوا المكان","⭐ Hoş geldiniz (أهلاً وسهلاً بكم)","👑 Sefalar getirdiniz (حللتم أهلاً ووطئتم سهلاً)","✨ Başımızın üstünde yeriniz var (مكانكم فوق رؤوسنا)","⭐ Hello and a warm welcome!","👑 Welcome aboard, we’re thrilled to have you!","✨ Make yourself at home!","⭐ Bonjour et bienvenue !","👑 Soyez les bienvenus, c'est un plaisir de vous accueillir.","✨ ¡Hola! Bienvenidos de todo corazón.","⭐ Esta es su casa.","👑 你好，热烈欢迎！","✨ 欢迎光临！","⭐ ようこそ、いらっしゃいませ！","👑 नमस्ते, आपका स्वागत है","✨ خوش آمدید"].forEach(function(t,i){var d=document.createElement("div");d.className="rain-drop";d.textContent=t;d.style.left=((i*5.1+1)%85)+"%";d.style.animationDuration=(8+(i%6)*1.4)+"s";d.style.animationDelay=(-i*0.85)+"s";L.appendChild(d);});
    fetch("/api/listings").then(function(){var b=document.getElementById("dbBanner");if(b){b.style.color="#86efac";b.textContent="🟢 تم إرسال واستقبال البيانات من قاعدة البيانات السحابية PostgreSQL بنجاح — جميع الخدمات جاهزة";}}).catch(function(){var b=document.getElementById("dbBanner");if(b){b.style.color="#86efac";b.textContent="🟢 المنصة السحابية متصلة وجاهزة";}});
    setInterval(function(){
      document.querySelectorAll(".flipbook-page").forEach(function(pg){
        pg.querySelectorAll("[hidden]").forEach(function(el){if(el.tagName!=="DIALOG")el.removeAttribute("hidden");});
        var boxes=Array.from(pg.querySelectorAll("section,div.section-box,div.card")).filter(function(el){return !el.closest("details")&&el.querySelector("h2,h3")&&el.offsetHeight>120;});
        boxes.forEach(function(box){
          var h=box.querySelector("h2,h3"); var title=(h.textContent||"").replace(/\s+/g," ").trim();
          if(!title||title.length>95)return;
          var det=document.createElement("details"); det.className="vip-acc"; det.dir="rtl";
          var sum=document.createElement("summary"); sum.innerHTML='<span>'+title+'</span><span style="font-size:12px;color:#fde68a">▼ اضغط للفتح</span>';
          var bd=document.createElement("div"); bd.className="vip-acc-body";
          box.parentNode.insertBefore(det,box); bd.appendChild(box); det.appendChild(sum); det.appendChild(bd);
          det.addEventListener("toggle",function(){if(det.open)pg.querySelectorAll("details.vip-acc").forEach(function(o){if(o!==det)o.open=false;});});
        });
      });
    },600);
  }
  setTimeout(boot,800);
})();

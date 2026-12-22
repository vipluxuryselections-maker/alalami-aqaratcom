(function(){
  if (window.__vipMasterLoaded) return;
  window.__vipMasterLoaded = true;

  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://googleapis.com";
  document.head.appendChild(link);

  var st = document.createElement("style");
  st.textContent = `
    body, button, input, select, textarea { font-family: 'Cairo', Tahoma, sans-serif !important; }
    #vipMasterBrandHeader {
      max-width: 980px; margin: 12px auto; padding: 18px 20px;
      background: linear-gradient(135deg, #050b18 0%, #0e2244 65%, #183466 100%);
      border: 2px solid #d4af37; border-radius: 18px; color: #fff;
      box-shadow: 0 14px 36px rgba(0,0,0,0.45);
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;
    }
    .vip-brand-logo-box {
      width: 64px; height: 64px; border-radius: 16px; border: 2px solid #f3d266;
      overflow: hidden; background: #091428; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .vip-brand-logo-box img { width: 100%; height: 100%; object-fit: cover; }
    .vip-lang-pills { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 8px; }
    .vip-lpill { background: rgba(255,255,255,0.1); color: #f3d266; border: 1px solid rgba(212,175,55,0.5); border-radius: 8px; padding: 4px 10px; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .vip-lpill:hover, .vip-lpill.active { background: #d4af37; color: #050b18; }
  `;
  document.head.appendChild(st);

  var header = document.createElement("div");
  header.id = "vipMasterBrandHeader";
  header.innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;">
      <div class="vip-brand-logo-box">
        <img src="/vip-official-logo.png?v=512" alt="شعار بورصة العالمي" onerror="this.parentElement.innerHTML='<strong style=color:#f3d266;font-size:20px>VIP</strong>'">
      </div>
      <div>
        <div style="font-size:11.5px;color:#f3d266;font-weight:700;">ALALAMI GLOBAL EXCHANGE • البورصة العالمية ستيشن</div>
        <h1 style="margin:2px 0;font-size:20px;font-weight:800;color:#fff;">بورصة العالمي الدولية للأصول والعقارات</h1>
        <div style="font-size:13px;color:#cbd5e1;">إحدى منصات <strong>شركة عالم الحنان للتجارة</strong> — المملكة العربية السعودية</div>
        <div class="vip-lang-pills">
          <button type="button" class="vip-lpill active" data-vip-lang="ar">العربية</button>
          <button type="button" class="vip-lpill" data-vip-lang="en">English</button>
          <button type="button" class="vip-lpill" data-vip-lang="fr">Français</button>
          <button type="button" class="vip-lpill" data-vip-lang="es">Español</button>
          <button type="button" class="vip-lpill" data-vip-lang="tr">Türkçe</button>
          <button type="button" class="vip-lpill" data-vip-lang="ur">اردو</button>
          <button type="button" class="vip-lpill" data-vip-lang="zh-CN">中文</button>
        </div>
      </div>
    </div>
    <div>
      <span style="display:inline-block;background:rgba(34,197,94,0.18);border:1px solid #22c55e;color:#86efac;padding:6px 14px;border-radius:20px;font-size:13px;font-weight:700;">🟢 منصة معتمدة ومتصلة مباشرة</span>
    </div>
  `;

  document.body.insertBefore(header, document.body.firstChild);

  var gtDiv = document.createElement("div");
  gtDiv.id = "google_translate_element";
  gtDiv.style.cssText = "position:fixed;top:-999px;left:-999px;";
  document.body.appendChild(gtDiv);

  window.googleTranslateElementInit = function() {
    if (window.google && google.translate) {
      new google.translate.TranslateElement({ pageLanguage: "ar", includedLanguages: "ar,en,fr,es,tr,ur,zh-CN", autoDisplay: false }, "google_translate_element");
    }
  };
  var gtScript = document.createElement("script");
  gtScript.src = "https://google.com";
  document.head.appendChild(gtScript);

  header.querySelectorAll(".vip-lpill").forEach(function(btn){
    btn.addEventListener("click", function(){
      var lang = btn.getAttribute("data-vip-lang");
      header.querySelectorAll(".vip-lpill").forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      document.documentElement.dir = (lang === "ar" || lang === "ur") ? "rtl" : "ltr";
      if (lang === "ar") {
        document.cookie = "googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
        location.reload();
        return;
      }
      document.cookie = "googtrans=/ar/" + lang + ";path=/";
      var combo = document.querySelector(".goog-te-combo");
      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event("change"));
      } else {
        location.reload();
      }
    });
  });
})();
(function(){
  function applyOfficialGraphics(){
    var hdr = document.getElementById("vipMasterBrandHeader");
    if (hdr) {
      hdr.style.backgroundImage = "linear-gradient(135deg, rgba(5,11,24,0.88) 0%, rgba(14,34,68,0.84) 65%, rgba(24,52,102,0.88) 100%), url('/vip-featured-banner.png?v=1')";
      hdr.style.backgroundSize = "cover";
      hdr.style.backgroundPosition = "center";
    }
    var img = document.querySelector(".vip-brand-logo-box img");
    if (img) img.src = "/vip-official-logo.png?v=999";
    var fav = document.querySelector("link[rel*='icon']");
    if (fav) fav.href = "/vip-official-logo.png?v=999";
  }
  setTimeout(applyOfficialGraphics, 300);
  setTimeout(applyOfficialGraphics, 1200);
})();
(function(){
  function fixTopLayoutOrder(){
    var origHeader = document.querySelector("header");
    var brandHub = document.getElementById("vipMasterBrandHeader");
    var accountBar = document.getElementById("vipUnifiedAccountBar");
    var welcomeHero = document.getElementById("vipWelcomeDecisionHero");
    var cleanBar = document.getElementById("vipCleanPortalToggle");

    if (origHeader && origHeader.parentNode) {
      var refNode = origHeader.nextSibling;
      [brandHub, accountBar, welcomeHero, cleanBar].forEach(function(el){
        if (el) origHeader.parentNode.insertBefore(el, refNode);
      });
    }
  }
  setTimeout(fixTopLayoutOrder, 400);
  setTimeout(fixTopLayoutOrder, 1300);
})();

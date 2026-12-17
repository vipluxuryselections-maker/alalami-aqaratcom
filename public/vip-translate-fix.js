(function(){
  var map = {"English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","zh":"zh-CN","العربية":"ar","ar":"ar"};

  var div = document.createElement("div");
  div.id = "google_translate_element";
  div.style.cssText = "position:fixed;bottom:-200px;left:0;opacity:0;pointer-events:none;";
  document.body.appendChild(div);

  window.googleTranslateElementInit = function() {
    new google.translate.TranslateElement({
      pageLanguage: "ar",
      includedLanguages: "ar,en,fr,es,tr,ur,zh-CN",
      autoDisplay: false
    }, "google_translate_element");
  };

  var s = document.createElement("script");
  s.src = "https://google.com";
  document.head.appendChild(s);

  function triggerGoogleTranslate(langCode) {
    if (!langCode) return;
    document.documentElement.dir = (langCode === "ar" || langCode === "ur") ? "rtl" : "ltr";
    var cookieVal = "/ar/" + langCode;
    document.cookie = "googtrans=" + cookieVal + ";path=/";
    document.cookie = "googtrans=" + cookieVal + ";domain=" + location.hostname + ";path=/";
    var combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = langCode;
      combo.dispatchEvent(new Event("change"));
    } else if (langCode !== "ar") {
      location.reload();
    } else {
      document.cookie = "googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
      location.reload();
    }
  }

  document.addEventListener("change", function(e) {
    if (e.target && e.target.tagName === "SELECT" && !e.target.classList.contains("goog-te-combo")) {
      var v = e.target.value;
      var t = e.target.options[e.target.selectedIndex] ? e.target.options[e.target.selectedIndex].text.trim() : "";
      if (map[v] || map[t]) triggerGoogleTranslate(map[v] || map[t]);
    }
  }, true);

  document.addEventListener("click", function(e) {
    var el = e.target.closest("button, a, [data-lang]");
    if (!el) return;
    var tx = el.textContent.trim();
    var dl = el.getAttribute("data-lang");
    if (map[tx] || map[dl]) triggerGoogleTranslate(map[tx] || map[dl]);
  }, true);
})();

(function () {
  var cache = JSON.parse(localStorage.getItem("vip_tr_cache") || "{}");
  var activeLang = localStorage.getItem("vip_active_lang") || "ar";

  function applyTexts(lang, map) {
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar" || lang === "ur") ? "rtl" : "ltr";
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._ar) n._ar = n.nodeValue;
      var k = n._ar.trim();
      if (lang === "ar") { n.nodeValue = n._ar; continue; }
      if (k && map[k]) n.nodeValue = n._ar.replace(k, map[k]);
    }
    document.querySelectorAll("option, input[placeholder], textarea[placeholder]").forEach(function (el) {
      var isOpt = el.tagName === "OPTION";
      if (!el.dataset.ar) el.dataset.ar = isOpt ? el.textContent : el.placeholder;
      var k = el.dataset.ar.trim();
      var val = (lang === "ar") ? el.dataset.ar : (map[k] || el.dataset.ar);
      if (isOpt) el.textContent = val; else el.placeholder = val;
    });
  }

  window.runVipTranslate = function (lang) {
    activeLang = lang;
    localStorage.setItem("vip_active_lang", lang);
    if (lang === "ar") { applyTexts("ar", {}); return; }
    cache[lang] = cache[lang] || {};
    var missing = [];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._ar) n._ar = n.nodeValue;
      var k = n._ar.trim();
      if (k && /[\u0600-\u06FF]/.test(k) && !cache[lang][k] && missing.indexOf(k) === -1) missing.push(k);
    }
    document.querySelectorAll("option, input[placeholder], textarea[placeholder]").forEach(function (el) {
      var isOpt = el.tagName === "OPTION";
      if (!el.dataset.ar) el.dataset.ar = isOpt ? el.textContent : el.placeholder;
      var k = el.dataset.ar.trim();
      if (k && /[\u0600-\u06FF]/.test(k) && !cache[lang][k] && missing.indexOf(k) === -1) missing.push(k);
    });
    applyTexts(lang, cache[lang]);
    if (!missing.length) return;
    fetch("/api/vip-translate-v2", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texts: missing, targetLang: lang })
    }).then(function (r) { return r.json(); }).then(function (d) {
      var list = d.translations || [];
      missing.forEach(function (src, i) { if (list[i]) cache[lang][src] = list[i]; });
      localStorage.setItem("vip_tr_cache", JSON.stringify(cache));
      applyTexts(lang, cache[lang]);
    }).catch(function () {});
  };

  function detectLang(str) {
    var s = (str || "").trim().toLowerCase();
    if (s === "en" || s === "english") return "en";
    if (s === "fr" || s === "français" || s === "francais") return "fr";
    if (s === "es" || s === "español" || s === "espanol") return "es";
    if (s === "tr" || s === "türkçe" || s === "turkce") return "tr";
    if (s === "ur" || s === "اردو") return "ur";
    if (s === "zh" || s === "中文") return "zh";
    if (s === "ar" || s === "العربية") return "ar";
    return "";
  }

  document.addEventListener("change", function (e) {
    if (e.target && e.target.tagName === "SELECT") {
      var opt = e.target.options[e.target.selectedIndex];
      var l = detectLang(e.target.value) || detectLang(opt ? opt.text : "");
      if (l) window.runVipTranslate(l);
    }
  }, true);

  document.addEventListener("click", function (e) {
    var el = e.target.closest("button, a, [data-lang]");
    if (!el) return;
    var l = detectLang(el.getAttribute("data-lang")) || detectLang(el.textContent);
    if (l) { e.preventDefault(); window.runVipTranslate(l); }
    else if (activeLang !== "ar") setTimeout(function () { window.runVipTranslate(activeLang); }, 250);
  }, true);

  setTimeout(function () { if (activeLang !== "ar") window.runVipTranslate(activeLang); }, 600);
})();

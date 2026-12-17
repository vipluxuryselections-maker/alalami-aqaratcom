(function(){
  var cache = JSON.parse(localStorage.getItem("vip_full_tr_v4") || "{}");
  var langMap = {"English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh","zh":"zh","العربية":"ar","ar":"ar"};

  function getActiveLang(){
    return localStorage.getItem("vip_active_lang") || "ar";
  }

  function applyCache(lang){
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar" || lang === "ur") ? "rtl" : "ltr";
    var m = cache[lang] || {};
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while((n = w.nextNode())){
      var p = n.parentElement;
      if(!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if(!n._arRaw) n._arRaw = n.nodeValue;
      var orig = n._arRaw;
      if(lang === "ar"){ n.nodeValue = orig; continue; }
      var trimmed = orig.trim();
      if(trimmed && m[trimmed]){
        n.nodeValue = orig.replace(trimmed, m[trimmed]);
      }
    }
    document.querySelectorAll("option, input[placeholder], textarea[placeholder], input[type='button'], input[type='submit']").forEach(function(el){
      var isOpt = el.tagName === "OPTION";
      var isVal = el.tagName === "INPUT" && (el.type === "button" || el.type === "submit");
      if(!el.dataset.arRaw) el.dataset.arRaw = isOpt ? el.textContent : (isVal ? el.value : el.placeholder);
      var orig = el.dataset.arRaw;
      var trimmed = orig.trim();
      var out = (lang === "ar") ? orig : (m[trimmed] ? orig.replace(trimmed, m[trimmed]) : orig);
      if(isOpt) el.textContent = out;
      else if(isVal) el.value = out;
      else el.placeholder = out;
    });
  }

  async function translateVisiblePage(lang){
    if(!lang) return;
    localStorage.setItem("vip_active_lang", lang);
    if(lang === "ar"){ applyCache("ar"); return; }
    cache[lang] = cache[lang] || {};
    applyCache(lang);

    var missing = [];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while((n = w.nextNode())){
      var p = n.parentElement;
      if(!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if(!n._arRaw) n._arRaw = n.nodeValue;
      var t = n._arRaw.trim();
      if(t && /[\u0600-\u06FF]/.test(t) && !cache[lang][t] && missing.indexOf(t) === -1) missing.push(t);
    }
    document.querySelectorAll("option, input[placeholder], textarea[placeholder]").forEach(function(el){
      var isOpt = el.tagName === "OPTION";
      if(!el.dataset.arRaw) el.dataset.arRaw = isOpt ? el.textContent : el.placeholder;
      var t = el.dataset.arRaw.trim();
      if(t && /[\u0600-\u06FF]/.test(t) && !cache[lang][t] && missing.indexOf(t) === -1) missing.push(t);
    });

    if(!missing.length) return;
    for(var i = 0; i < missing.length; i += 40){
      var chunk = missing.slice(i, i + 40);
      try {
        var res = await fetch("/api/vip-translate-v2", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({ texts: chunk, targetLang: lang })
        });
        var data = await res.json();
        var list = data.translations || [];
        chunk.forEach(function(src, idx){
          if(list[idx] && list[idx] !== src) cache[lang][src] = list[idx];
        });
        localStorage.setItem("vip_full_tr_v4", JSON.stringify(cache));
        applyCache(lang);
      } catch(e){}
    }
  }

  window.runVipTranslate = translateVisiblePage;

  document.addEventListener("change", function(e){
    if(e.target && e.target.tagName === "SELECT"){
      var v = e.target.value;
      var t = e.target.options[e.target.selectedIndex] ? e.target.options[e.target.selectedIndex].text.trim() : "";
      if(langMap[v] || langMap[t]) translateVisiblePage(langMap[v] || langMap[t]);
    }
  }, true);

  document.addEventListener("click", function(e){
    var el = e.target.closest("button, a, [data-lang]");
    if(!el) return;
    var tx = el.textContent.trim();
    var dl = el.getAttribute("data-lang");
    if(langMap[tx] || langMap[dl]){
      translateVisiblePage(langMap[tx] || langMap[dl]);
    } else if(getActiveLang() !== "ar"){
      setTimeout(function(){ translateVisiblePage(getActiveLang()); }, 300);
    }
  }, true);

  var timer;
  var obs = new MutationObserver(function(){
    var g = getActiveLang();
    if(g === "ar") return;
    clearTimeout(timer);
    timer = setTimeout(function(){ translateVisiblePage(g); }, 450);
  });
  obs.observe(document.body, { childList: true, subtree: true });

  setTimeout(function(){
    var g = getActiveLang();
    if(g && g !== "ar") translateVisiblePage(g);
  }, 500);
})();

cd C:\Users\acer\Desktop\Al_Alami_Aqarat\smart_aqarat_app\aqarat_app ; @'
(function(){
  if (window.__vipFixAllPagesV2) return;
  window.__vipFixAllPagesV2 = true;

  var st = document.createElement("style");
  st.textContent = "#vipRootAll2027{position:relative;z-index:10;display:block!important;visibility:visible!important;}.pagination,.page-nav,[class*=pager],[class*=pagination]{position:relative!important;margin:18px auto!important;display:flex!important;justify-content:center!important;align-items:center!important;gap:8px!important;flex-wrap:wrap!important;clear:both!important;z-index:5!important;}#vipEmergencyClose{position:fixed;top:14px;left:14px;z-index:999999;background:#dc2626;color:#fff;border:2px solid #fff;border-radius:30px;padding:7px 14px;font-weight:bold;font-size:12.5px;cursor:pointer;display:none;box-shadow:0 4px 15px rgba(0,0,0,0.5);}";
  document.head.appendChild(st);

  var closeBtn = document.createElement("button");
  closeBtn.id = "vipEmergencyClose";
  closeBtn.textContent = "✕ إغلاق النافذة";
  closeBtn.onclick = function(){
    document.querySelectorAll("[role=dialog],.modal,.modal-backdrop,.overlay,[id*=modal],[class*=modal]").forEach(function(el){
      if (el.id !== "vipRootAll2027" && !el.closest("#vipRootAll2027")) {
        el.setAttribute("hidden",""); el.style.display = "none";
      }
    });
    document.body.style.overflow = "auto";
    closeBtn.style.display = "none";
  };
  document.body.appendChild(closeBtn);
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeBtn.click(); });

  setInterval(function(){
    var root = document.getElementById("vipRootAll2027");
    if (root && root.style.display === "none") root.style.display = "block";
    var hasModal = false;
    document.querySelectorAll("[role=dialog],.modal,.overlay,[id*=modal]").forEach(function(el){
      if (el.id !== "vipRootAll2027" && !el.closest("#vipRootAll2027") && !el.hasAttribute("hidden") && getComputedStyle(el).display !== "none" && el.offsetHeight > 80) hasModal = true;
    });
    closeBtn.style.display = hasModal ? "block" : "none";
  }, 500);

  var lm = { "English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","zh":"zh-CN","zh-CN":"zh-CN","العربية":"ar","ar":"ar" };
  var tc = JSON.parse(localStorage.getItem("vip_tr_full27") || "{}");

  function applyTr(g){
    document.documentElement.dir = (g === "ar" || g === "ur") ? "rtl" : "ltr";
    var m = tc[g] || {}, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._orig) n._orig = n.nodeValue;
      if (g === "ar") { n.nodeValue = n._orig; continue; }
      var t = n._orig.trim();
      if (t && m[t]) n.nodeValue = n._orig.replace(t, m[t]);
    }
  }

  async function runTr(g){
    if (!g) return;
    localStorage.setItem("vip_active_lang", g);
    if (g === "ar") { applyTr("ar"); return; }
    tc[g] = tc[g] || {};
    applyTr(g);
    var ms = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._orig) n._orig = n.nodeValue;
      var t = n._orig.trim();
      if (t && /[\u0600-\u06FF]/.test(t) && !tc[g][t] && ms.indexOf(t) === -1) ms.push(t);
    }
    for (var i = 0; i < ms.length; i += 15) {
      var ch = ms.slice(i, i + 15);
      await Promise.all(ch.map(async function(tx){
        try {
          var u = ["https://googleapis.com","sl=ar","tl="+g,"dt=t","q="+encodeURIComponent(tx)].join(String.fromCharCode(38));
          var r = await fetch(u);
          var d = await r.json();
          var o = (d && d[0]) ? d[0].map(function(x){ return x[0]; }).join("") : tx;
          if (o && o !== tx) tc[g][tx] = o;
        } catch(e){}
      }));
      localStorage.setItem("vip_tr_full27", JSON.stringify(tc));
      applyTr(g);
    }
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest("button,a,[data-vip-lang],[data-lang]");
    if (!b) return;
    var k = b.getAttribute("data-vip-lang") || b.getAttribute("data-lang") || b.textContent.trim();
    if (lm[k]) { runTr(lm[k]); return; }
    var a = localStorage.getItem("vip_active_lang");
    if (a && a !== "ar") setTimeout(function(){ runTr(a); }, 350);
  }, true);

  var obs = new MutationObserver(function(){
    var g = localStorage.getItem("vip_active_lang");
    if (g && g !== "ar") runTr(g);
  });
  obs.observe(document.body, { childList: true, subtree: true });
})();
'@ | Add-Content -Encoding UTF8 "public\vip-master-bundle.js" ; node --check public/vip-master-bundle.js ; git add public/vip-master-bundle.js ; git commit -m "Fix modal close button, pagination alignment, persistent logo/banner across all 6 pages, and 7-lang translation" ; git push origin main

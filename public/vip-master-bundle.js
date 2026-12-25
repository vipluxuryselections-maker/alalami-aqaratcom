(function(){
  if (window.__vipOkAll2027) return;
  window.__vipOkAll2027 = true;

  var p = localStorage.getItem("vip_owner_phone") || "966500349313";
  var st = document.createElement("style");
  st.textContent = ".goog-te-banner-frame,.skiptranslate,#goog-gt-tt{display:none!important}body{top:0!important}.vip-box{max-width:980px;margin:14px auto;padding:18px;background:linear-gradient(135deg,#060e1f,#102447);border:1.5px solid #d4af37;border-radius:16px;color:#fff}.vip-inp{padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;font-size:13px}.vip-btn{background:#d4af37;color:#050b18;border:none;border-radius:8px;padding:9px 16px;font-weight:bold;cursor:pointer}.vip-lp{background:rgba(255,255,255,0.1);color:#f3d266;border:1px solid #d4af37;padding:4px 10px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:bold}";
  document.head.appendChild(st);

  setInterval(function(){
    document.querySelectorAll("label,select,div").forEach(function(el){
      if (el.id === "vipRoot2027" || el.closest("#vipRoot2027")) return;
      var t = (el.textContent || "").trim();
      if (t === "لغة الواجهة" || (el.tagName === "SELECT" && t.indexOf("العربية") !== -1 && t.indexOf("English") !== -1)) {
        el.style.setProperty("display", "none", "important");
      }
    });
  }, 800);

  var gt = document.createElement("div"); gt.id = "google_translate_element"; gt.style.display = "none"; document.body.appendChild(gt);
  window.googleTranslateElementInit = function(){
    if (window.google && window.google.translate) new window.google.translate.TranslateElement({ pageLanguage: "ar", includedLanguages: "ar,en,fr,es,tr,ur,zh-CN", autoDisplay: false }, "google_translate_element");
  };
  var sc = document.createElement("script");
  sc.src = "https://" + ["translate", "google", "com"].join(".") + "/translate_a/element.js?cb=googleTranslateElementInit";
  document.head.appendChild(sc);

  function goLang(c){
    document.documentElement.dir = (c === "ar" || c === "ur") ? "rtl" : "ltr";
    var cb = document.querySelector(".goog-te-combo");
    if (cb) { cb.value = c; cb.dispatchEvent(new Event("change")); }
    else { document.cookie = "googtrans=/ar/" + c + "; path=/"; location.reload(); }
  }

  function showVIP(){
    if (document.getElementById("vipRoot2027")) return;
    var r = document.createElement("div"); r.id = "vipRoot2027";
    r.innerHTML =
      '<div class="vip-box" style="background:linear-gradient(135deg,rgba(5,11,24,0.88),rgba(14,34,68,0.84)),url(/vip-featured-banner.png?v=2027) center/cover">' +
        '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">' +
          '<img src="/vip-official-logo.png?v=2027" style="width:68px;height:68px;border-radius:16px;border:2px solid #f3d266">' +
          '<div>' +
            '<div style="font-size:12px;color:#f3d266;font-weight:bold">ALALAMI GLOBAL EXCHANGE • البورصة العالمية ستيشن</div>' +
            '<h2 style="margin:2px 0;font-size:19px">بورصة العالمي الدولية للأصول والعقارات</h2>' +
            '<div style="font-size:13px;color:#cbd5e1">إحدى منصات <strong>شركة عالم الحنان للتجارة</strong> — عقارات، أراضٍ خام، تطوير، أسهم، سبائك ذهب، معادن، وإيجار المنفعة</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' +
              '<button type="button" class="vip-lp" data-gl="ar">العربية</button>' +
              '<button type="button" class="vip-lp" data-gl="en">English</button>' +
              '<button type="button" class="vip-lp" data-gl="fr">Français</button>' +
              '<button type="button" class="vip-lp" data-gl="es">Español</button>' +
              '<button type="button" class="vip-lp" data-gl="tr">Türkçe</button>' +
              '<button type="button" class="vip-lp" data-gl="ur">اردو</button>' +
              '<button type="button" class="vip-lp" data-gl="zh-CN">中文</button>' +
              '<button type="button" id="vReadAll" class="vip-lp" style="border-color:#38bdf8;color:#38bdf8">🔊 قراءة الصفحة لذوي الهمم</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="position:fixed;bottom:14px;right:14px;z-index:99999;display:flex;gap:8px">' +
        '<button type="button" id="vWa" class="vip-btn" style="background:#25cd66;border-radius:30px">💬 واتساب</button>' +
        '<button type="button" id="vTel" class="vip-btn" style="border-radius:30px">📞 اتصال</button>' +
      '</div>';

    var h = document.querySelector("header");
    if (h && h.parentNode) h.parentNode.insertBefore(r, h.nextSibling);
    else document.body.insertBefore(r, document.body.firstChild);

    r.querySelectorAll("[data-gl]").forEach(function(b){ b.onclick = function(){ goLang(b.getAttribute("data-gl")); }; });
    document.getElementById("vWa").onclick = function(){ window.open("https://" + "wa.me/" + p, "_blank"); };
    document.getElementById("vTel").onclick = function(){ location.href = "tel:+" + p; };
    document.getElementById("vReadAll").onclick = function(){
      window.speechSynthesis.cancel();
      var tx = Array.from(document.querySelectorAll("h1,h2,h3,p,button")).map(function(e){ return (e.textContent || "").trim(); }).filter(function(t){ return t.length > 2 && t.length < 220; }).join(". ");
      var u = new SpeechSynthesisUtterance(tx); u.lang = "ar-SA"; window.speechSynthesis.speak(u);
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showVIP);
  else showVIP(); setTimeout(showVIP, 300);
})();
(function(){
  if (window.__vipLangIsolated2027) return;
  window.__vipLangIsolated2027 = true;

  function applyCookieLang(code){
    var curPage = localStorage.getItem("vip_saved_page");
    if (code === "ar") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = "googtrans=/ar/ar; path=/;";
    } else {
      document.cookie = "googtrans=/ar/" + code + "; path=/;";
    }
    var cb = document.querySelector(".goog-te-combo");
    if (cb) {
      cb.value = code;
      cb.dispatchEvent(new Event("change"));
      setTimeout(function(){
        var cb2 = document.querySelector(".goog-te-combo");
        if (cb2 && cb2.value !== code) location.reload();
      }, 400);
    } else {
      location.reload();
    }
  }

  document.addEventListener("pointerdown", function(e){
    var btn = e.target.closest("[data-gl]");
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    applyCookieLang(btn.getAttribute("data-gl"));
  }, true);

  document.addEventListener("click", function(e){
    var btn = e.target.closest("[data-gl]");
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
})();
(function(){
  if (window.__vipFixPage2To6) return;
  window.__vipFixPage2To6 = true;

  function fixAll(){
    document.querySelectorAll("label, span, div, p").forEach(function(el){
      if (el.children.length === 0 && (el.textContent || "").trim() === "لغة الواجهة") {
        el.style.setProperty("display", "none", "important");
        if (el.parentElement && el.parentElement.children.length <= 2) el.parentElement.style.setProperty("display", "none", "important");
      }
    });

    var vipRoot = document.getElementById("vipRoot2027") || document.getElementById("vipRootClean2027");
    var hdr = document.querySelector("header");
    if (vipRoot) {
      vipRoot.style.setProperty("display", "block", "important");
      if (hdr && hdr.parentNode && vipRoot.previousElementSibling !== hdr) hdr.parentNode.insertBefore(vipRoot, hdr.nextSibling);
    }

    var bars = Array.from(document.querySelectorAll("div, nav, section")).filter(function(el){
      if (el.id === "vipRoot2027" || el.closest("#vipRoot2027")) return false;
      var t = (el.textContent || "").trim();
      return t.indexOf("صفحة") !== -1 && t.indexOf("من 6") !== -1 && el.querySelectorAll("button").length >= 6 && el.offsetHeight < 180;
    });
    if (bars.length > 0) {
      var b = bars.at(0);
      b.style.cssText = "display:flex!important;justify-content:center!important;align-items:center!important;gap:8px!important;flex-wrap:wrap!important;margin:30px auto 95px auto!important;padding:12px!important;background:#091428!important;border:1.5px solid #d4af37!important;border-radius:14px!important;max-width:650px!important;width:94%!important;";
      if (document.body.lastElementChild !== b) document.body.appendChild(b);
      for (var i = 1; i < bars.length; i++) bars.at(i).style.setProperty("display", "none", "important");
    }
  }
  fixAll();
  setInterval(fixAll, 700);
})();
(function(){
  if (window.__vipWafiLeadCapture2027) return;
  window.__vipWafiLeadCapture2027 = true;

  function addLeadForm(){
    var grid = document.getElementById("devProjectsGrid");
    if (!grid || document.getElementById("vipWafiLeadBox")) return;

    var box = document.createElement("div");
    box.id = "vipWafiLeadBox";
    box.style.cssText = "background:#091428;border:1.5px solid #22c55e;border-radius:12px;padding:14px;margin-top:12px;";
    box.innerHTML =
      '<div style="color:#86efac;font-weight:bold;font-size:13.5px;margin-bottom:6px;">🔑 تسجيل عميل مهتم (مباشر أو عبر وسيط — عمولة 3% / تقاسم 1.5% لكل طرف مع حفظ الحق 365 يوماً | مرخص فال)</div>' +
      '<div class="vip-grid" style="margin-bottom:8px;">' +
        '<input id="wlClientName" class="vip-inp" placeholder="اسم العميل المهتم (ثلاثي)">' +
        '<input id="wlClientPhone" class="vip-inp" placeholder="رقم جوال العميل (05xxxxxxxx)">' +
        '<input id="wlProject" class="vip-inp" placeholder="اسم المشروع أو المدينة (الرياض / جدة)">' +
        '<input id="wlBrokerName" class="vip-inp" placeholder="اسم الوسيط المسجِّل (اختياري لحفظ حصته 1.5%)">' +
      '</div>' +
      '<button type="button" id="wlSubmitBtn" class="vip-btn" style="background:#25cd66;color:#052e16;">📲 إرسال وتثبيت العميل فوراً (حفظ حق 365 يوم)</button>';

    grid.parentNode.appendChild(box);

    document.getElementById("wlSubmitBtn").onclick = function(){
      var cn = document.getElementById("wlClientName").value.trim();
      var cp = document.getElementById("wlClientPhone").value.trim();
      var pj = document.getElementById("wlProject").value.trim();
      var br = document.getElementById("wlBrokerName").value.trim() || "عميل مباشر للمنصة (3% للمنصة)";
      if (!cn || !cp) { alert("يرجى إدخال اسم العميل ورقم جواله لتثبيت الأسبقية."); return; }
      var p = localStorage.getItem("vip_owner_phone") || "966500349313";
      var msg = "📌 تثبيت عميل بيع على الخارطة (حفظ حق 365 يوم):\n• العميل: " + cn + "\n• الجوال: " + cp + "\n• المشروع: " + (pj || "مشاريع التطوير") + "\n• المسجِّل: " + br;
      window.open("https://" + "wa.me/" + p + "?text=" + encodeURIComponent(msg), "_blank");
    };
  }

  addLeadForm();
  setInterval(addLeadForm, 1200);
})();
(function(){
  if (window.__vipInstantDict2027) return;
  window.__vipInstantDict2027 = true;

  var D = {
    en: {
      "بورصة العالمي الدولية للأصول والعقارات": "Al-Alami International Real Estate & Assets Exchange",
      "منصة الأصول والعقارات": "Real Estate & Assets Platform",
      "متصل بالخادم السحابي": "Connected to Cloud Server",
      "الدفتر التفاعلي": "Interactive Ledger",
      "تنبيهات الجوال مفعلة": "Mobile Alerts Active",
      "دعوة عميل / تاجر للمنصة": "Invite Client / Merchant",
      "السابق": "Previous", "التالي": "Next", "رقم الصفحة": "Page Number",
      "الرئيسية والترابط الحي": "Home & Live Partnership",
      "مركز الترابط الحي والملخص السريع": "Live Partnership Hub & Quick Summary",
      "بوابة المطورين والبيع على الخارطة (وافي) — رحلة تملك متكاملة": "Developers & Off-Plan (Wafi) Portal — Complete Journey",
      "خريطة الطلبات العكسية والبحث الخليجي الشامل": "Reverse Demand Map & GCC Search",
      "مكتبة النماذج القياسية والآليات التنفيذية": "Standard Contracts & Execution Library",
      "واتساب مباشر": "Direct WhatsApp", "اتصال": "Call", "واتساب": "WhatsApp",
      "حفظ": "Save", "إغلاق": "Close", "بحث": "Search", "شراء": "Buy", "بيع": "Sell", "إيجار": "Rent"
    },
    fr: { "بورصة العالمي الدولية للأصول والعقارات": "Bourse Internationale Al-Alami Immobilier & Actifs", "السابق": "Précédent", "التالي": "Suivant", "واتساب مباشر": "WhatsApp Direct", "اتصال": "Appeler" },
    es: { "بورصة العالمي الدولية للأصول والعقارات": "Bolsa Internacional Al-Alami Inmobiliaria y Activos", "السابق": "Anterior", "التالي": "Siguiente", "واتساب مباشر": "WhatsApp Directo", "اتصال": "Llamar" },
    tr: { "بورصة العالمي الدولية للأصول والعقارات": "Al-Alami Uluslararası Gayrimenkul ve Varlık Borsası", "السابق": "Önceki", "التالي": "Sonraki", "واتساب مباشر": "Doğrudan WhatsApp", "اتصال": "Ara" },
    ur: { "بورصة العالمي الدولية للأصول والعقارات": "العالمی انٹرنیشنل رئیل اسٹیٹ اینڈ ایسیٹس ایکسچینج", "السابق": "پچھلا", "التالي": "اگلا", "واتساب مباشر": "براہ راست واٹس ایپ", "اتصال": "کال کریں" },
    "zh-CN": { "بورصة العالمي الدولية للأصول والعقارات": "Al-Alami 国际房地产与资产交易所", "السابق": "上一页", "التالي": "下一页", "واتساب مباشر": "直接 WhatsApp", "اتصال": "致电" }
  };

  function swapLang(code){
    document.documentElement.dir = (code === "ar" || code === "ur") ? "rtl" : "ltr";
    var map = D[code] || {};
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._arOrig) n._arOrig = n.nodeValue;
      if (code === "ar") { n.nodeValue = n._arOrig; continue; }
      var out = n._arOrig;
      Object.keys(map).forEach(function(k){ if (out.indexOf(k) !== -1) out = out.split(k).join(map[k]); });
      n.nodeValue = out;
    }
  }

  document.addEventListener("pointerdown", function(e){
    var b = e.target.closest("[data-gl]");
    if (!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    var c = b.getAttribute("data-gl");
    localStorage.setItem("vip_lang_choice", c);
    swapLang(c);
  }, true);
})();

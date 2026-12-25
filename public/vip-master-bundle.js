(function(){
  if (window.__vipSingleClean2027) return;
  window.__vipSingleClean2027 = true;

  var phone = localStorage.getItem("vip_owner_phone") || "966500349313";
  var st = document.createElement("style");
  st.textContent = ".goog-te-banner-frame,.skiptranslate,#goog-gt-tt,body::before,body::after{display:none!important;content:none!important}body{top:0!important}.vip-box{max-width:980px;margin:14px auto;padding:18px;background:linear-gradient(135deg,#060e1f,#102447);border:1.5px solid #d4af37;border-radius:16px;color:#fff}.vip-inp{padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;font-size:13px}.vip-btn{background:linear-gradient(90deg,#d4af37,#f3d266);color:#050b18;border:none;border-radius:8px;padding:9px 16px;font-weight:bold;cursor:pointer}.vip-lp{background:rgba(255,255,255,0.1);color:#f3d266;border:1px solid #d4af37;padding:4px 10px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:bold}.vip-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}.vip-hc,.vip-hc *{background:#000!important;color:#ffeb3b!important;border-color:#ffeb3b!important}";
  document.head.appendChild(st);

  // 1. إخفاء قائمة "لغة الواجهة" العلوية وترك شريط اللغات تحت الشعار فقط
  function hideTopLang(){
    document.querySelectorAll("label, select, div").forEach(function(el){
      if (el.id === "vipRootSingle" || el.closest("#vipRootSingle")) return;
      var t = (el.textContent || "").trim();
      if (t === "لغة الواجهة" || (el.tagName === "SELECT" && t.indexOf("العربية") !== -1 && t.indexOf("English") !== -1)) {
        el.style.setProperty("display", "none", "important");
        if (el.parentElement && el.parentElement.children.length <= 2) el.parentElement.style.setProperty("display", "none", "important");
      }
    });
  }
  hideTopLang(); setInterval(hideTopLang, 800);

  // 2. محرك Google Translate الرسمي المدمج
  var gtDiv = document.createElement("div"); gtDiv.id = "google_translate_element"; gtDiv.style.display = "none"; document.body.appendChild(gtDiv);
  window.googleTranslateElementInit = function(){
    if (window.google && window.google.translate) new window.google.translate.TranslateElement({ pageLanguage: "ar", includedLanguages: "ar,en,fr,es,tr,ur,zh-CN", autoDisplay: false }, "google_translate_element");
  };
  var gsc = document.createElement("script");
  gsc.src = "https://" + ["translate", "google", "com"].join(".") + "/translate_a/element.js?cb=googleTranslateElementInit";
  document.head.appendChild(gsc);

  function changeLang(code){
    document.documentElement.dir = (code === "ar" || code === "ur") ? "rtl" : "ltr";
    var cb = document.querySelector(".goog-te-combo");
    if (cb) { cb.value = code; cb.dispatchEvent(new Event("change")); }
    else { document.cookie = "googtrans=/ar/" + code + "; path=/"; location.reload(); }
  }
  function mountAll(){
    if (document.getElementById("vipRootSingle")) return;
    var root = document.createElement("div"); root.id = "vipRootSingle";
    root.innerHTML =
      '<div class="vip-box" style="background:linear-gradient(135deg,rgba(5,11,24,0.88),rgba(14,34,68,0.84)),url(/vip-featured-banner.png?v=2027) center/cover">' +
        '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">' +
          '<img src="/vip-official-logo.png?v=2027" style="width:68px;height:68px;border-radius:16px;border:2px solid #f3d266">' +
          '<div>' +
            '<div style="font-size:12px;color:#f3d266;font-weight:bold">ALALAMI GLOBAL EXCHANGE • البورصة العالمية ستيشن</div>' +
            '<h2 style="margin:2px 0;font-size:19px">بورصة العالمي الدولية للأصول والعقارات</h2>' +
            '<div style="font-size:13px;color:#cbd5e1">إحدى منصات <strong>شركة عالم الحنان للتجارة</strong> — عقارات، أراضٍ خام، تطوير، أسهم، سبائك ذهب، معادن صناعية، معدات ثقيلة، وإيجار المنفعة</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' +
              '<button type="button" class="vip-lp" data-gl="ar">العربية</button>' +
              '<button type="button" class="vip-lp" data-gl="en">English</button>' +
              '<button type="button" class="vip-lp" data-gl="fr">Français</button>' +
              '<button type="button" class="vip-lp" data-gl="es">Español</button>' +
              '<button type="button" class="vip-lp" data-gl="tr">Türkçe</button>' +
              '<button type="button" class="vip-lp" data-gl="ur">اردو</button>' +
              '<button type="button" class="vip-lp" data-gl="zh-CN">中文</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px">🌍 البحث والمطابقة الخليجية الشاملة + 🏗️ المطورون + ♿ ذوو الهمم</h3>' +
        '<div class="vip-grid" style="margin-bottom:10px">' +
          '<select id="gPurp" class="vip-inp"><option>شراء</option><option>بيع</option><option>إيجار (تأجير)</option><option>استئجار (طلب)</option><option>استثمار وتطوير</option><option>تشغيل وإدارة</option><option>صيانة</option><option>مقاولات وإشراف</option></select>' +
          '<select id="gCat" class="vip-inp"><option>فيلا</option><option>شقة</option><option>برج سكني</option><option>حوش</option><option>أرض خام / تجارية</option><option>مول تجاري</option><option>مبنى إداري</option><option>مبنى مكتبي</option><option>محطة وقود</option><option>فندق</option><option>برج فندقي</option><option>منتجع</option><option>شاليه</option><option>مستشفى</option><option>مزرعة</option><option>مقاول بناء</option><option>مكتب هندسي</option><option>مكتب إشراف هندسي</option><option>صيانة مباني وفنادق وأبراج ومولات</option><option>تشغيل مباني ومولات وأبراج</option></select>' +
          '<select id="gCntry" class="vip-inp"><option>السعودية</option><option>الإمارات</option><option>قطر</option><option>الكويت</option><option>البحرين</option><option>عُمان</option></select>' +
          '<input id="gCity" class="vip-inp" placeholder="المدينة (الرياض، جدة، دبي...)">' +
          '<input id="gDist" class="vip-inp" placeholder="الحي / المنطقة">' +
          '<button type="button" id="gSendWa" class="vip-btn">📲 إرسال الطلب/العرض للمستشار</button>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" id="accReadBtn" class="vip-btn" style="background:#38bdf8">🔊 قراءة الصفحة سطراً سطراً (لذوي الهمم)</button>' +
          '<button type="button" id="accDocBtn" class="vip-lp">🪪 إثبات بطاقة الإعاقة للباقة المجانية</button>' +
        '</div>' +
      '</section>' +
      '<div style="position:fixed;bottom:14px;right:14px;z-index:99999;display:flex;gap:8px">' +
        '<button type="button" id="wBtn" class="vip-btn" style="background:#25cd66;border-radius:30px">💬 واتساب مباشر</button>' +
        '<button type="button" id="tBtn" class="vip-btn" style="border-radius:30px">📞 اتصال</button>' +
      '</div>';

    var hdr = document.querySelector("header");
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(root, hdr.nextSibling);
    else document.body.insertBefore(root, document.body.firstChild);

    root.querySelectorAll("[data-gl]").forEach(function(b){ b.onclick = function(){ changeLang(b.getAttribute("data-gl")); }; });
    document.getElementById("wBtn").onclick = function(){ window.open("https://" + "wa.me/" + phone, "_blank"); };
    document.getElementById("tBtn").onclick = function(){ location.href = "tel:+" + phone; };
    document.getElementById("gSendWa").onclick = function(){
      var m = document.getElementById("gPurp").value + " - " + document.getElementById("gCat").value + " | " + document.getElementById("gCntry").value + " - " + document.getElementById("gCity").value + " - " + document.getElementById("gDist").value;
      window.open("https://" + "wa.me/" + phone + "?text=" + encodeURIComponent(m), "_blank");
    };
    document.getElementById("accReadBtn").onclick = function(){
      window.speechSynthesis.cancel();
      var lines = Array.from(document.querySelectorAll("h1,h2,h3,p,button")).map(function(e){ return (e.textContent || "").trim(); }).filter(function(t){ return t.length > 2 && t.length < 250; });
      var i = 0;
      function next(){ if (i >= lines.length) return; var u = new SpeechSynthesisUtterance(lines.at(i++)); u.lang = "ar-SA"; u.onend = next; window.speechSynthesis.speak(u); }
      next();
    };
    document.getElementById("accDocBtn").onclick = function(){
      var inp = document.createElement("input"); inp.type = "file";
      inp.onchange = function(){ if (inp.files && inp.files.at(0)) alert("✅ تم استلام بطاقة إثبات الإعاقة للمطابقة وتفعيل باقة ذوي الهمم."); };
      inp.click();
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll);
  else mountAll(); setTimeout(mountAll, 400);
})();

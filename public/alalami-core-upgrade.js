(function () {
  if (window.__ALALAMI_UPGRADE_V2__) return;
  window.__ALALAMI_UPGRADE_V2__ = true;

  let isReading = false;

  function detectActiveLanguage() {
    const cookieMatch = document.cookie.match(/googtrans=\/[a-zA-Z-]+\/([a-zA-Z-]+)/);
    if (cookieMatch && cookieMatch[1]) {
      const c = cookieMatch[1].toLowerCase();
      if (c.startsWith("zh")) return "zh";
      return c.split("-")[0];
    }
    const saved = localStorage.getItem("alalami_lang");
    if (saved) return saved;
    const htmlLang = (document.documentElement.lang || "ar").toLowerCase();
    if (htmlLang.startsWith("zh")) return "zh";
    return htmlLang.split("-")[0] || "ar";
  }

  function getFloatingStopBtn() {
    let stopBtn = document.getElementById("alalami-floating-stop-speech");
    if (!stopBtn) {
      stopBtn = document.createElement("button");
      stopBtn.id = "alalami-floating-stop-speech";
      stopBtn.style.cssText = [
        "display:none",
        "position:fixed",
        "top:16px",
        "left:16px",
        "z-index:100001",
        "background:#b00020",
        "color:#fff",
        "border:2px solid #fff",
        "border-radius:50px",
        "padding:10px 18px",
        "font-weight:700",
        "font-size:14px",
        "box-shadow:0 6px 20px rgba(0,0,0,.35)",
        "cursor:pointer",
        "font-family:inherit"
      ].join(";");
      stopBtn.textContent = "⏹ إيقاف الصوت | Stop Audio";
      stopBtn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        stopSpeech();
      };
      document.body.appendChild(stopBtn);
    }
    return stopBtn;
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.pause();
      window.speechSynthesis.cancel();
    }
    isReading = false;
    const stopBtn = getFloatingStopBtn();
    stopBtn.style.display = "none";

    document.querySelectorAll("[data-alalami-read-btn='1']").forEach((btn) => {
      const lang = detectActiveLanguage();
      btn.textContent = lang === "ar" ? "🔊 قراءة الصفحة" : "🔊 Read Page";
    });
  }

  function pickVoiceForLang(bcp47) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = bcp47.split("-")[0].toLowerCase();
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === bcp47.toLowerCase()) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function startOrStopSpeech(btnEl) {
    if (!("speechSynthesis" in window)) {
      alert("المتصفح لا يدعم القراءة الصوتية.");
      return;
    }

    if (isReading || window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      stopSpeech();
      return;
    }

    const lang = detectActiveLanguage();
    const langMap = {
      ar: "ar-SA",
      en: "en-US",
      fr: "fr-FR",
      es: "es-ES",
      tr: "tr-TR",
      ur: "ur-PK",
      zh: "zh-CN"
    };
    const bcp47 = langMap[lang] || "ar-SA";

    const root = document.querySelector("main") || document.body;
    const cleanText = (root.innerText || "")
      .replace(/⏹ إيقاف الصوت \| Stop Audio/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 4000);

    if (!cleanText) return;

    window.speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = bcp47;
    const matchedVoice = pickVoiceForLang(bcp47);
    if (matchedVoice) utter.voice = matchedVoice;
    utter.rate = 1.0;

    utter.onstart = function () {
      isReading = true;
      getFloatingStopBtn().style.display = "block";
      if (btnEl) {
        btnEl.textContent = lang === "ar" ? "⏹ إيقاف القراءة" : "⏹ Stop Reading";
      }
    };
    utter.onend = stopSpeech;
    utter.onerror = stopSpeech;

    isReading = true;
    getFloatingStopBtn().style.display = "block";
    if (btnEl) {
      btnEl.textContent = lang === "ar" ? "⏹ إيقاف القراءة" : "⏹ Stop Reading";
    }
    window.speechSynthesis.speak(utter);
  }

  function bindCleanSpeechButtons() {
    document.querySelectorAll("button, a, [role='button']").forEach((el) => {
      if (el.dataset.alalamiReadBtn === "1") return;
      const t = (el.textContent || "").trim();
      if (/^(?:🔊\s*)?(?:قراءة الصفحة|Read Page|Lire la page|Leer página|Sayfayı Oku|صفحہ پڑھیں|朗读页面)$/i.test(t)) {
        const cleanBtn = el.cloneNode(true);
        cleanBtn.dataset.alalamiReadBtn = "1";
        cleanBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          startOrStopSpeech(cleanBtn);
        });
        el.parentNode.replaceChild(cleanBtn, el);
      }
    });
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = function () {
      window.speechSynthesis.getVoices();
    };
  }
  window.addEventListener("beforeunload", stopSpeech);

  const LANG_BUTTONS = {
    "العربية": "ar",
    "English": "en",
    "Français": "fr",
    "Español": "es",
    "Türkçe": "tr",
    "اردو": "ur",
    "中文": "zh"
  };

  function triggerAutoPageTranslate(targetLang) {
    stopSpeech();
    localStorage.setItem("alalami_lang", targetLang);

    const isRTL = targetLang === "ar" || targetLang === "ur";
    document.documentElement.lang = targetLang;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";

    if (targetLang === "ar") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      const gtFrame = document.querySelector("iframe.goog-te-banner-frame");
      if (gtFrame && gtFrame.contentDocument) {
        const restoreBtn = gtFrame.contentDocument.querySelector("button[id*='restore']");
        if (restoreBtn) restoreBtn.click();
      }
      const sel = document.querySelector("select.goog-te-combo");
      if (sel) {
        sel.value = "ar";
        sel.dispatchEvent(new Event("change"));
      }
      return;
    }

    const mapGT = { en: "en", fr: "fr", es: "es", tr: "tr", ur: "ur", zh: "zh-CN" };
    const code = mapGT[targetLang] || targetLang;
    document.cookie = "googtrans=/ar/" + code + "; path=/";

    const selectEl = document.querySelector("select.goog-te-combo");
    if (selectEl) {
      selectEl.value = code;
      selectEl.dispatchEvent(new Event("change"));
      return;
    }

    if (!document.getElementById("google_translate_element")) {
      const div = document.createElement("div");
      div.id = "google_translate_element";
      div.style.display = "none";
      document.body.appendChild(div);

      window.googleTranslateElementInit = function () {
        new window.google.translate.TranslateElement(
          { pageLanguage: "ar", includedLanguages: "en,fr,es,tr,ur,zh-CN", autoDisplay: false },
          "google_translate_element"
        );
        setTimeout(() => {
          const sel = document.querySelector("select.goog-te-combo");
          if (sel) {
            sel.value = code;
            sel.dispatchEvent(new Event("change"));
          }
        }, 700);
      };

      const s = document.createElement("script");
      s.src = "https://google.com";
      document.head.appendChild(s);
    }
  }

  document.addEventListener("click", function (e) {
    const el = e.target.closest("button, a, [role='button'], option");
    if (!el) return;
    const label = (el.textContent || "").trim();
    if (LANG_BUTTONS[label]) {
      triggerAutoPageTranslate(LANG_BUTTONS[label]);
    }
  }, true);

  function initSmartImporter() {
    bindCleanSpeechButtons();
    if (document.getElementById("alalami-smart-importer-btn")) return;

    const SAUDI_CITIES = [
      "الرياض","جدة","مكة","مكة المكرمة","المدينة","المدينة المنورة",
      "الدمام","الخبر","الظهران","الطائف","تبوك","بريدة","عنيزة",
      "حائل","أبها","خميس مشيط","جازان","نجران","الباحة","سكاكا",
      "عرعر","الجبيل","ينبع","الأحساء","الهفوف","القطيف","نيوم",
      "العلا","الدرعية","الخرج","رابغ","ثول","أبحر","حفر الباطن"
    ];

    const ASSET_TYPES = [
      { key: "أرض خام", words: ["أرض خام","ارض خام","خام","مخطط"] },
      { key: "أرض", words: ["أرض","ارض","قطعة","بلك","بلوك","أراضي"] },
      { key: "فيلا", words: ["فيلا","فلة","فله","فلل","دوبلكس","قصر"] },
      { key: "شقة", words: ["شقة","شقه","شقق","رووف","ملحق","استوديو"] },
      { key: "عمارة", words: ["عمارة","عماره","عمائر","مبنى"] },
      { key: "فندق", words: ["فندق","فندقي","شقق فندقية","منتجع"] },
      { key: "برج", words: ["برج","أبراج","ابراج","مكتبي"] },
      { key: "مزرعة", words: ["مزرعة","مزرعه","استراحة","استراحه","شاليه"] },
      { key: "مستودع", words: ["مستودع","مستودعات","هنجر","ورشة","مصنع"] },
      { key: "محطة وقود", words: ["محطة","محطه","وقود"] },
      { key: "سبائك ذهب", words: ["ذهب","سبائك","سبيكة","معادن ثمينة"] },
      { key: "أسهم شركات", words: ["أسهم","اسهم","حصص","شركة استثمارية"] },
      { key: "سكراب ومعادن", words: ["سكراب","حديد","نحاس","ألمنيوم","كيابل"] }
    ];

    function parseArabicNumber(text) {
      const clean = text.replace(/[,،\s]/g, "");
      const m = clean.match(/(\d+(?:\.\d+)?)/);
      if (!m) return 0;
      let val = parseFloat(m[1]);
      if (/مليار/.test(text)) val *= 1e9;
      else if (/مليون/.test(text)) val *= 1e6;
      else if (/ألف|الف|الاف|آلاف/.test(text)) val *= 1e3;
      if (/ونص|ونصف/.test(text)) {
        if (/مليون/.test(text)) val += 500000;
        else if (/مليار/.test(text)) val += 500000000;
        else if (/ألف|الف/.test(text)) val += 500;
      }
      return Math.round(val);
    }

    function parseSingleListing(rawBlock) {
      const text = rawBlock.trim();
      if (!text || text.length < 8) return null;

      const isRequest = /(مطلوب|نبحث عن|رغبة شراء|مستثمر يبحث|طلب جاد|مشتري مباشر|نرغب في)/.test(text);
      const isRent = /(للإيجار|للايجار|إيجار|ايجار|تأجير)/.test(text);
      const isInvest = /(استثمار|مساهمة|تطوير مشترك|شراكة)/.test(text);


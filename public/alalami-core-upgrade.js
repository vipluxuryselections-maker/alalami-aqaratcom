(function () {
  if (window.__ALALAMI_UPGRADE_LOADED__) return;
  window.__ALALAMI_UPGRADE_LOADED__ = true;

  let isReading = false;
  let currentLang = localStorage.getItem("alalami_lang") || "ar";

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    isReading = false;
    document.querySelectorAll("button, a, [role='button']").forEach((el) => {
      if (el.dataset.originalReadLabel) {
        el.textContent = el.dataset.originalReadLabel;
      }
    });
  }

  function toggleReadAloud(btnEl) {
    if (!("speechSynthesis" in window)) {
      alert("المتصفح الحالي لا يدعم القراءة الصوتية.");
      return;
    }
    if (isReading || window.speechSynthesis.speaking) {
      stopSpeech();
      return;
    }

    if (!btnEl.dataset.originalReadLabel) {
      btnEl.dataset.originalReadLabel = btnEl.textContent.trim();
    }

    const langMap = {
      ar: "ar-SA",
      en: "en-US",
      fr: "fr-FR",
      es: "es-ES",
      tr: "tr-TR",
      ur: "ur-PK",
      zh: "zh-CN"
    };

    const mainText = (document.querySelector("main") || document.body).innerText
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 3500);

    const utter = new SpeechSynthesisUtterance(mainText);
    utter.lang = langMap[currentLang] || "ar-SA";
    utter.rate = 1.0;

    utter.onstart = () => {
      isReading = true;
      btnEl.textContent = currentLang === "ar" ? "⏹ إيقاف القراءة" : "⏹ Stop Reading";
    };
    utter.onend = () => stopSpeech();
    utter.onerror = () => stopSpeech();

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  }

  document.addEventListener("click", function (e) {
    const target = e.target.closest("button, a, [role='button']");
    if (!target) return;
    const txt = target.textContent.trim();
    if (/قراءة الصفحة|إيقاف القراءة|Read Page|Stop Reading/i.test(txt)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      toggleReadAloud(target);
    }
  }, true);

  window.addEventListener("beforeunload", stopSpeech);

  const DICT = {
    "بورصة العالمي الدولية للأصول والعقارات": {
      en: "Al-Alami International Real Estate & Asset Exchange",
      fr: "Bourse Internationale Al-Alami de l'Immobilier et des Actifs",
      es: "Bolsa Internacional Al-Alami de Bienes Raíces y Activos",
      tr: "Al-Alami Uluslararası Gayrimenkul ve Varlık Borsası",
      ur: "العالمی انٹرنیشنل رئیل اسٹیٹ اینڈ ایسیٹ ایکسچینج",
      zh: "Al-Alami 国际房地产与资产交易所"
    },
    "منصة الأصول والعقارات": {
      en: "Real Estate & Multi-Asset Platform",
      fr: "Plateforme Immobilière et Multi-Actifs",
      es: "Plataforma Inmobiliaria y Multiactivos",
      tr: "Gayrimenkul ve Çoklu Varlık Platformu",
      ur: "رئیل اسٹیٹ اور اثاثہ جات پلیٹ فارم",
      zh: "房地产与多资产平台"
    },
    "الرئيسية": { en: "Home", fr: "Accueil", es: "Inicio", tr: "Ana Sayfa", ur: "ہوم", zh: "首页" },
    "إضافة إعلان": { en: "Add Listing", fr: "Ajouter une annonce", es: "Publicar anuncio", tr: "İlan Ekle", ur: "اشتہار شامل کریں", zh: "发布信息" },
    "المنتجات والتسويق بالعمولة": { en: "Products & Affiliate", fr: "Produits & Affiliation", es: "Productos y Afiliados", tr: "Ürünler ve Satış Ortaklığı", ur: "مصنوعات اور افیلی ایٹ", zh: "产品与联盟营销" },
    "قصص VIP": { en: "VIP Stories", fr: "Stories VIP", es: "Historias VIP", tr: "VIP Hikayeler", ur: "وی آئی پی اسٹوریز", zh: "VIP 动态" },
    "السوق": { en: "Marketplace", fr: "Marché", es: "Mercado", tr: "Pazar", ur: "مارکیٹ", zh: "交易市场" },
    "المكتب والدفتر": { en: "Office & Ledger", fr: "Bureau & Registre", es: "Oficina y Registro", tr: "Ofis ve Defter", ur: "آفس اور لیجر", zh: "办公室与账本" },
    "الشركاء والتمويل": { en: "Partners & Finance", fr: "Partenaires & Finance", es: "Socios y Finanzas", tr: "Ortaklar ve Finans", ur: "شراکت دار اور فنانس", zh: "合作伙伴与融资" },
    "الوظائف": { en: "Careers", fr: "Carrières", es: "Empleos", tr: "Kariyer", ur: "ملازمتیں", zh: "招聘信息" },
    "بوابة الموظفين": { en: "Staff Portal", fr: "Portail Employés", es: "Portal de Empleados", tr: "Personel Portalı", ur: "اسٹاف پورٹل", zh: "员工门户" },
    "دعوة جهات الاتصال": { en: "Invite Contacts", fr: "Inviter des contacts", es: "Invitar contactos", tr: "Kişileri Davet Et", ur: "رابطوں کو مدعو کریں", zh: "邀请联系人" },
    "تواصل معنا": { en: "Contact Us", fr: "Contactez-nous", es: "Contáctenos", tr: "İletişim", ur: "رابطہ کریں", zh: "联系我们" },
    "قراءة الصفحة": { en: "Read Page", fr: "Lire la page", es: "Leer página", tr: "Sayfayı Oku", ur: "صفحہ پڑھیں", zh: "朗读页面" },
    "الوضع النهاري": { en: "Day Mode", fr: "Mode Jour", es: "Modo Día", tr: "Gündüz Modu", ur: "ڈے موڈ", zh: "日间模式" },
    "الوضع الليلي": { en: "Night Mode", fr: "Mode Nuit", es: "Modo Noche", tr: "Gece Modu", ur: "نائٹ موڈ", zh: "夜间模式" },
    "حفظ في الدفتر": { en: "Save to Ledger", fr: "Enregistrer", es: "Guardar", tr: "Deftere Kaydet", ur: "لیجر میں محفوظ کریں", zh: "保存到账本" },
    "حسابي": { en: "My Account", fr: "Mon Compte", es: "Mi Cuenta", tr: "Hesabım", ur: "میرا اکاؤنٹ", zh: "我的账户" },
    "الكل": { en: "All", fr: "Tout", es: "Todo", tr: "Tümü", ur: "سب", zh: "全部" },
    "الطلبات": { en: "Requests", fr: "Demandes", es: "Solicitudes", tr: "Talepler", ur: "درخواستیں", zh: "求购需求" },
    "الإعلانات": { en: "Listings", fr: "Annonces", es: "Anuncios", tr: "İlanlar", ur: "اشتہارات", zh: "挂牌信息" }
  };

  const LANG_BUTTONS = {
    "العربية": "ar",
    "English": "en",
    "Français": "fr",
    "Español": "es",
    "Türkçe": "tr",
    "اردو": "ur",
    "中文": "zh"
  };

  const originalTextMap = new WeakMap();

  function triggerAutoPageTranslate(targetLang) {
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
        }, 800);
      };

      const s = document.createElement("script");
      s.src = "https://google.com";
      document.head.appendChild(s);
    }
  }

  function applyInstantTranslation(lang) {
    stopSpeech();
    currentLang = lang;
    localStorage.setItem("alalami_lang", lang);

    const isRTL = (lang === "ar" || lang === "ur");
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) continue;

      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, raw);
      }
      const origRaw = originalTextMap.get(node);
      const origTrimmed = origRaw.trim();

      if (lang === "ar") {
        node.nodeValue = origRaw;
      } else if (DICT[origTrimmed] && DICT[origTrimmed][lang]) {
        node.nodeValue = origRaw.replace(origTrimmed, DICT[origTrimmed][lang]);
      }
    }

    if (lang !== "ar") {
      triggerAutoPageTranslate(lang);
    } else {
      const gtFrame = document.querySelector("iframe.goog-te-banner-frame");
      if (gtFrame) {
        const restoreBtn = gtFrame.contentDocument && gtFrame.contentDocument.querySelector("button[id*='restore']");
        if (restoreBtn) restoreBtn.click();
      }
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    }
  }

  document.addEventListener("click", function (e) {
    const el = e.target.closest("button, a, [role='button'], option");
    if (!el) return;
    const label = el.textContent.trim();
    if (LANG_BUTTONS[label]) {
      applyInstantTranslation(LANG_BUTTONS[label]);
    }
  }, true);

  function initSmartImporter() {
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

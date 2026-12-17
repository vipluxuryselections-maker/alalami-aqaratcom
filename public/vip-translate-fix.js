(function () {
  var dict = {
    en: {
      "بورصة العالمي الدولية للأصول والعقارات": "AlAlami Global Assets & Real Estate Exchange",
      "منصة الأصول والعقارات": "Assets & Real Estate Platform",
      "متصل بالخادم السحابي": "Connected to Cloud Server",
      "الدفتر التفاعلي": "Interactive Ledger",
      "تنبيهات الجوال مفعلة": "Mobile Alerts Active",
      "تفعيل تنبيهات الجوال": "Enable Mobile Alerts",
      "دعوة عميل / تاجر للمنصة": "Invite Client / Merchant",
      "لغة الواجهة": "Interface Language",
      "السابق": "Previous",
      "التالي": "Next",
      "رقم الصفحة": "Page Number",
      "صفحة 1 من 6": "Page 1 of 6",
      "الرئيسية والترابط الحي": "Home & Live Partnership Hub",
      "ابدأ من مركز الترابط السريع، ثم استكشف بقية صفحات المنصة عند الحاجة.": "Start from the Quick Partnership Hub, then explore other platform pages as needed.",
      "مركز الترابط الحي والملخص السريع": "Live Partnership Hub & Quick Summary",
      "اختر العلاقة، ثم وزّع النسب من المتبقي بعد تثبيت نصيب المنصة والمالك. هذا ملخص حسابي محلي، وليس عقداً أو اعتماداً أو تحصيلاً.": "Select a relationship, then distribute shares from the remainder after platform and owner allocations.",
      "العلاقة والفرصة": "Relationship & Opportunity",
      "الحصص والأطراف": "Shares & Parties",
      "ملخص وانتقال": "Summary & Action",
      "العلاقة بين الأطراف": "Party Relationship",
      "مالك ⇄ مالك": "Owner ⇄ Owner",
      "مالك ⇄ مستثمر": "Owner ⇄ Investor",
      "مالك ⇄ مطور": "Owner ⇄ Developer",
      "وسيط ⇄ مالك": "Broker ⇄ Owner",
      "وسيط ⇄ وسيط": "Broker ⇄ Broker",
      "وسيط ⇄ مستثمر": "Broker ⇄ Investor",
      "وسيط ⇄ مطور": "Broker ⇄ Developer",
      "وسيط ⇄ شركات": "Broker ⇄ Companies",
      "وسيط ⇄ مسوق بعقد وساطة إضافي": "Broker ⇄ Marketer (Sub-Brokerage)",
      "مطور ⇄ مسوقين بنسب": "Developer ⇄ Commission Marketers",
      "شركات ⇄ مسوقين بنسب": "Companies ⇄ Commission Marketers",
      "وسيط ⇄ جميع الأطراف": "Broker ⇄ All Parties",
      "جميع الأطراف معاً": "All Parties Together",
      "مسار التسويق": "Marketing Track",
      "عروض تسويق بنسب من الوسطاء": "Commission Marketing Offers from Brokers",
      "خيارات متاحة": "Available Options",
      "خيارات وأدوات متقدمة": "Advanced Options & Tools",
      "الرئيسية": "Home",
      "إضافة إعلان": "Add Listing",
      "المنتجات والتسويق بالعمولة": "Products & Affiliate",
      "قصص VIP": "VIP Stories",
      "السوق": "Marketplace",
      "المكتب والدفتر": "Office & Ledger",
      "الشركاء والتمويل": "Partners & Finance",
      "الوظائف": "Careers",
      "بوابة الموظفين": "Staff Portal",
      "دعوة جهات الاتصال": "Invite Contacts",
      "تواصل معنا": "Contact Us",
      "حفظ في الدفتر": "Save to Ledger",
      "حسابي": "My Account",
      "الاشتراكات والباقات": "Subscriptions & Plans"
    }
  };

  function runVipTranslate(lang) {
    if (!lang) return;
    localStorage.setItem("vip_active_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar" || lang === "ur") ? "rtl" : "ltr";
    var map = dict[lang] || {};
    var keys = Object.keys(map).sort(function (a, b) { return b.length - a.length; });
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var p = node.parentElement;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!node._arOrig) node._arOrig = node.nodeValue;
      var txt = node._arOrig;
      if (lang === "ar") { node.nodeValue = txt; continue; }
      for (var i = 0; i < keys.length; i++) {
        if (txt.indexOf(keys[i]) !== -1) txt = txt.split(keys[i]).join(map[keys[i]]);
      }
      node.nodeValue = txt;
    }
    document.querySelectorAll("option").forEach(function (opt) {
      if (!opt.dataset.arOrig) opt.dataset.arOrig = opt.textContent;
      var txt = opt.dataset.arOrig;
      if (lang === "ar") { opt.textContent = txt; return; }
      for (var i = 0; i < keys.length; i++) {
        if (txt.indexOf(keys[i]) !== -1) txt = txt.split(keys[i]).join(map[keys[i]]);
      }
      opt.textContent = txt;
    });
  }

  window.runVipTranslate = runVipTranslate;

  document.addEventListener("change", function (e) {
    var sel = e.target;
    if (sel && sel.tagName === "SELECT") {
      var val = (sel.value || "").toLowerCase();
      var lbl = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text.trim() : "";
      if (val === "en" || lbl === "English") runVipTranslate("en");
      else if (val === "ar" || lbl === "العربية") runVipTranslate("ar");
      else if (val === "fr" || lbl === "Français") runVipTranslate("fr");
      else if (val === "es" || lbl === "Español") runVipTranslate("es");
      else if (val === "tr" || lbl === "Türkçe") runVipTranslate("tr");
      else if (val === "ur" || lbl === "اردو") runVipTranslate("ur");
      else if (val === "zh" || lbl === "中文") runVipTranslate("zh");
    }
  }, true);

  document.addEventListener("click", function (e) {
    var el = e.target.closest("button, a, [data-lang]");
    if (!el) return;
    var dl = (el.getAttribute("data-lang") || "").toLowerCase();
    var tx = el.textContent.trim();
    if (dl === "en" || tx === "English") runVipTranslate("en");
    else if (dl === "ar" || tx === "العربية") runVipTranslate("ar");
  }, true);

  setTimeout(function () {
    var saved = localStorage.getItem("vip_active_lang");
    if (saved && saved !== "ar") runVipTranslate(saved);
  }, 600);
})();

(function () {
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

    const pathType = isRequest ? "طلب عقاري أو استثماري" : "إعلان عقاري أو أصل";
    const purpose = isRequest ? "شراء" : isRent ? "إيجار" : isInvest ? "استثمار" : "بيع";

    let category = "عقار";
    let assetType = "عقار";
    for (const item of ASSET_TYPES) {
      if (item.words.some((w) => text.includes(w))) {
        assetType = item.key;
        if (["سبائك ذهب","أسهم شركات","سكراب ومعادن"].includes(item.key)) category = "أصل أو منشأة";
        break;
      }
    }

    let city = "";
    for (const c of SAUDI_CITIES) {
      if (text.includes(c)) { city = c; break; }
    }

    let district = "";
    const distMatch = text.match(/(?:حي|مخطط)\s+([^\n،,\-–—]{2,25})/);
    if (distMatch) district = distMatch[1].trim();

    let area = "";
    const areaMatch = text.match(/(?:المساحة|مساحة|مساحتها|المساحه)?\s*(\d[\d,،.]*\s*(?:مليون|ألف|الف)?)\s*(?:م2|م²|متر|م\b)/i);
    if (areaMatch) {
      const parsedArea = parseArabicNumber(areaMatch[1]);
      if (parsedArea > 0) area = parsedArea.toString();
    }

    let price = "";
    const priceMatch = text.match(/(?:السعر|بسعر|الحد|حد|سوم|السوم|المطلوب|بقيمة|بـ)\s*[:\-]?\s*(\d[\d,،.]*\s*(?:مليار|مليون|ألف|الف)?(?:\s*ونص|\s*ونصف)?)/i);
    if (priceMatch) {
      const parsedPrice = parseArabicNumber(priceMatch[1]);
      if (parsedPrice > 0) price = parsedPrice.toString();
    }

    let phone = "";
    const phoneMatch = text.match(/(?:\+?966|00966|0)?5\d{8}/);
    if (phoneMatch) phone = phoneMatch[0].replace(/\s+/g, "");

    const firstLine = text.split("\n").map((l) => l.trim()).find((l) => l.length > 4) || "";
    const autoTitle = firstLine.length <= 70
      ? firstLine
      : (isRequest ? "مطلوب " : "عرض ") + assetType + (city ? " في " + city : "") + (district ? " - حي " + district : "");

    return { pathType, category, assetType, purpose, title: autoTitle, price, area, city, district, phone, rawText: text };
  }

  function splitBulkListings(fullText) {
    const blocks = fullText
      .split(/\n\s*(?:[-=─_]{3,}|[•*🔹🔸✅📍📢🏠🏢]{2,}|\n)\s*\n?/)
      .map((b) => b.trim())
      .filter((b) => b.length >= 10);
    if (blocks.length <= 1) {
      const single = parseSingleListing(fullText);
      return single ? [single] : [];
    }
    return blocks.map(parseSingleListing).filter(Boolean);
  }

  function fillMainForm(item) {
    const allInputs = Array.from(document.querySelectorAll("input, textarea, select"));
    const setField = (keywords, value) => {
      if (!value) return;
      for (const el of allInputs) {
        const labelText = [
          el.placeholder, el.name, el.id, el.getAttribute("aria-label"),
          el.closest("label")?.innerText, el.previousElementSibling?.innerText
        ].filter(Boolean).join(" ");

        if (keywords.some((k) => labelText.includes(k))) {
          if (el.tagName === "SELECT") {
            const opt = Array.from(el.options).find((o) => o.text.includes(value) || o.value.includes(value));
            if (opt) el.value = opt.value;
          } else {
            el.value = value;
          }
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
          break;
        }
      }
    };

    setField(["مسار الإضافة","مسار"], item.pathType);
    setField(["نوع السجل"], item.category);
    setField(["التصنيف","نوع العقار"], item.assetType);
    setField(["الغرض"], item.purpose);
    setField(["عنوان الإعلان","عنوان","المشروع"], item.title);
    setField(["السعر","قيمة الصفقة"], item.price);
    setField(["المساحة"], item.area);
    setField(["المدينة","المحافظة","الموقع"], item.city);
    setField(["الحي"], item.district);
    setField(["رقم التواصل","الجوال","الهاتف"], item.phone);
    setField(["المحلل الذكي","تفاصيل","وصف"], item.rawText);
  }

  async function publishToBackend(item) {
    const endpoints = ["/api/listings", "/api/records", "/api/opportunities"];
    const payload = {
      pathType: item.pathType,
      type: item.pathType.includes("طلب") ? "request" : "listing",
      recordType: item.category,
      category: item.assetType,
      purpose: item.purpose,
      title: item.title,
      price: Number(item.price) || 0,
      area: item.area,
      city: item.city,
      district: item.district,
      phone: item.phone,
      description: item.rawText,
      source: "whatsapp_smart_importer"
    };
    for (const url of endpoints) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) return true;
      } catch (_) {}
    }
    return false;
  }

  const style = document.createElement("style");
  style.textContent = `
    #alalami-smart-importer-btn {
      position: fixed; bottom: 82px; left: 16px; z-index: 9998;
      background: linear-gradient(135deg, #0b3b2c, #146c43);
      color: #fff; border: 2px solid #d4af37; border-radius: 50px;
      padding: 11px 18px; font-weight: 700; font-size: 14px;
      box-shadow: 0 6px 20px rgba(0,0,0,0.28); cursor: pointer;
      display: flex; align-items: center; gap: 8px; font-family: inherit;
    }
    #alalami-smart-modal {
      display: none; position: fixed; inset: 0; z-index: 10000;
      background: rgba(0,0,0,0.68); align-items: center; justify-content: center;
      padding: 14px; direction: rtl;
    }
    #alalami-smart-modal.open { display: flex; }
    .alalami-box {
      background: #fff; color: #111; width: 100%; max-width: 680px;
      max-height: 90vh; overflow-y: auto; border-radius: 18px;
      border: 2px solid #d4af37; padding: 18px; box-shadow: 0 12px 35px rgba(0,0,0,0.35);
    }
    .alalami-tabs { display: flex; gap: 8px; margin: 12px 0; }
    .alalami-tab {
      flex: 1; padding: 10px; border-radius: 10px; border: 1px solid #ccc;
      background: #f5f5f5; font-weight: 700; cursor: pointer;
    }
    .alalami-tab.active { background: #0b3b2c; color: #fff; border-color: #d4af37; }
    .alalami-textarea {
      width: 100%; min-height: 140px; border: 1.5px solid #bbb; border-radius: 12px;
      padding: 12px; font-size: 14px; font-family: inherit; box-sizing: border-box;
    }
    .alalami-action {
      background: #0b3b2c; color: #fff; border: none; border-radius: 10px;
      padding: 11px 16px; font-weight: 700; cursor: pointer; margin-top: 8px;
    }
    .alalami-action.gold { background: #b8860b; }
    .alalami-card {
      border: 1px solid #d4af37; background: #faf8f2; border-radius: 12px;
      padding: 12px; margin-top: 10px; font-size: 13px;
    }
  `;
  document.head.appendChild(style);

  const btn = document.createElement("button");
  btn.id = "alalami-smart-importer-btn";
  btn.innerHTML = "📋 استيراد ذكي (واتساب / صورة)";
  document.body.appendChild(btn);

  const modal = document.createElement("div");
  modal.id = "alalami-smart-modal";
  modal.innerHTML = `
    <div class="alalami-box">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h3 style="margin:0;color:#0b3b2c;">⚡ المستورد الذكي للعروض والطلبات (واتساب + صور)</h3>
        <button id="alalami-close-modal" style="border:none;background:#eee;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:bold;">✕</button>
      </div>
      <div class="alalami-tabs">
        <button class="alalami-tab active" data-tab="whatsapp">💬 لصق نص واتساب (فردي أو جماعي)</button>
        <button class="alalami-tab" data-tab="image">🖼️ قراءة من صورة / بروشور عقاري</button>
      </div>
      <div id="tab-whatsapp">


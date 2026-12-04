'use strict';

const apiStatus = document.getElementById('api-status');
const assetType = document.getElementById('asset-type');
const assetPrice = document.getElementById('asset-price');
const estimate = document.getElementById('saei-live-view');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input-field');
const sendButton = document.getElementById('send-message');
const chatLog = document.getElementById('chat-box-msgs');
const complianceForm = document.getElementById('compliance-form');
const complianceSubmit = document.getElementById('compliance-submit');
const complianceResult = document.getElementById('compliance-result');
const contractModal = document.getElementById('contract-modal');
const contractText = document.getElementById('contract-text');
const acceptContractButton = document.getElementById('accept-contract');
const cancelContractButton = document.getElementById('cancel-contract');
const complianceAssetType = document.getElementById('asset-type-flex');
const bankAccountsView = document.getElementById('bank-accounts-view');
const contactsView = document.getElementById('contacts-view');
const listingForm = document.getElementById('listing-form');
const listingKind = document.getElementById('listing-kind');
const listingCategory = document.getElementById('listing-category');
const customCategoryField = document.getElementById('custom-category-field');
const customCategory = document.getElementById('custom-category');
const listingSubmit = document.getElementById('listing-submit');
const listingStatus = document.getElementById('listing-status');
const listingResults = document.getElementById('listing-results');
const refreshListingsButton = document.getElementById('refresh-listings');
const listingPath = document.getElementById('listing-path');
const listingContactPhone = document.getElementById('listing-contact-phone');
const listingContactConsent = document.getElementById('listing-contact-consent');
const listingText = document.getElementById('listing-text');
const parserStatus = document.getElementById('parser-status');
const mapPreview = document.getElementById('map-preview');
const mediaInput = document.getElementById('listing-media');
const mediaDropZone = document.getElementById('media-drop-zone');
const mediaPreview = document.getElementById('media-preview');
const careerForm = document.getElementById('career-form');
const careerSubmit = document.getElementById('career-submit');
const careerStatus = document.getElementById('career-status');
const marketSort = document.getElementById('listing-sort');
const partnersList = document.getElementById('partners-list');
const mortgageForm = document.getElementById('mortgage-form');
const mortgageResult = document.getElementById('mortgage-result');
const weatherRegionSelect = document.getElementById('weather-region');
const weatherProvinceSelect = document.getElementById('weather-province');
const weatherCitySelect = document.getElementById('weather-city');
const weatherLocationSearch = document.getElementById('weather-location-search');
const listingRegionSelect = document.getElementById('listing-region');
const listingProvinceSelect = document.getElementById('listing-province');
const listingCitySelect = document.getElementById('listing-city');
const listingLocationSearch = document.getElementById('listing-location-search');
const marketLocationSelect = document.getElementById('market-location');
let pendingCompliancePayload = null;
let modalPreviousFocus = null;
let activeContractAsset = null;
let ledgerItems = [];
let selectedMarketFilter = 'all';
let selectedMarketType = '';
let selectedMarketLocation = '';
let marketOriginCoordinates = null;
let smartSearchCriteria = null;
let assistantTarget = null;
let voiceRecognition = null;
let mediaObjectUrls = [];
let selectedMediaFiles = [];
let pendingMediaListingId = null;
let pendingMediaPanorama = false;
let pendingMediaUploadToken = null;
let accessibilityScale = 1;
let staffAccessToken = null;
let superAdminAccessToken = '';
let weatherRequestSequence = 0;
let saudiLocalities = [];
let currentUiLanguage = 'ar';
let hijriPartsFormatter = null;
let currentDealSharePolicy = null;
let liveRoomId = null;
let liveSocket = null;
let statusSocket = null;
let apiHealthAvailable = false;
let apiHealthChecked = false;
let statusSocketConnected = false;
let statusSocketChecked = false;
let liveLocalStream = null;
const livePeerConnections = new Map();
let panoramaYaw = 0;
let panoramaPitch = 0;
let panoramaRenderer = null;
let storyItems = [];
let activeStoryGroup = [];
let activeStoryIndex = 0;
let storyProgressTimer = null;
let storyProgressStartedAt = 0;
let storyProgressRemainingMs = 8000;
let storyProgressAnimation = null;
let productImageFiles = [];
let productImageUrls = [];
let smartNotifications = [];
let notificationAudioContext = null;
let nudgeAudioContext = null;
let dealNudgeDismissTimer = null;
let activeNotificationFilter = 'all';
let marketFeedLoaded = false;
let pendingMarketListings = [];
let recentMarketListings = [];
let flipbookCurrentPage = 1;
let knownLedgerIds = null;
const favoriteStorageKey = 'aqarat-favorite-listings';
let favoriteIds = new Set();
try {
  const savedFavorites = JSON.parse(localStorage.getItem(favoriteStorageKey) || '[]');
  if (Array.isArray(savedFavorites)) {
    favoriteIds = new Set(savedFavorites.map(String));
  }
} catch (error) {
  console.warn('Could not read locally saved favorites:', error);
}
const rates = {
  realestate_sale: 0.01,
  realestate_rent: 0.05,
  stocks: 0.005,
  gold: 0.01,
  scrap: 0.02,
};
const listingCategories = Object.freeze({
  'real-estate': [
    'فلل',
    'أراضي',
    'أراضي خام',
    'مخططات',
    'شقق',
    'دور',
    'كمباوند',
    'أبراج',
    'قصور',
    'عمائر',
    'فنادق',
    'محلات',
    'أسواق تجارية',
    'مولات تجارية',
    'مكاتب إدارية',
    'شركات',
    'استراحات',
    'مزارع',
    'مستودعات',
    'مصانع',
    'محطات وقود',
    'مشاريع قائمة',
  ],
  asset: [
    'أسهم',
    'ذهب',
    'معادن ثمينة',
    'فضة',
    'نحاس',
    'حديد',
    'سكراب',
    'ألمنيوم',
    'مستودع',
    'مصنع',
    'محطة وقود',
    'مشروع قائم',
    'بضائع مستوردة',
  ],
});

function getSaudiLocalityRecord(region, province, locality) {
  const [name, latitude, longitude] = Array.isArray(locality)
    ? locality
    : [locality.name, locality.latitude, locality.longitude];
  return {
    name: String(name || ''),
    latitude: Number(latitude),
    longitude: Number(longitude),
    region: region.name,
    province: province.name,
    label: `${region.name} / ${province.name} / ${name || ''}`,
  };
}

function addSelectOption(select, value, label, dataset = {}) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  Object.assign(option.dataset, dataset);
  select.append(option);
}

function populateGeographyPicker(regionSelect, provinceSelect, citySelect, onChange) {
  const regions = window.SAUDI_REGIONS;
  if (!Array.isArray(regions) || regions.length === 0) {
    throw new Error('بيانات المناطق الجغرافية غير متاحة.');
  }

  regionSelect.replaceChildren();
  for (const region of regions) addSelectOption(regionSelect, region.name, region.name);

  const updateProvinceOptions = () => {
    const region = regions.find((entry) => entry.name === regionSelect.value);
    provinceSelect.replaceChildren();
    for (const province of region?.provinces ?? []) {
      addSelectOption(provinceSelect, province.name, province.name);
    }
    updateCityOptions();
  };
  const updateCityOptions = () => {
    const region = regions.find((entry) => entry.name === regionSelect.value);
    const province = region?.provinces.find((entry) => entry.name === provinceSelect.value);
    citySelect.replaceChildren();
    for (const city of province?.localities ?? []) {
      const locality = getSaudiLocalityRecord(region, province, city);
      addSelectOption(citySelect, locality.name, locality.name, {
        latitude: String(locality.latitude),
        longitude: String(locality.longitude),
        region: region.name,
        province: province.name,
      });
    }
    if (citySelect.options.length > 0) citySelect.selectedIndex = 0;
    onChange?.();
  };

  regionSelect.addEventListener('change', updateProvinceOptions);
  provinceSelect.addEventListener('change', updateCityOptions);
  citySelect.addEventListener('change', () => onChange?.());
  regionSelect.selectedIndex = 0;
  updateProvinceOptions();
}

function initializeGeography() {
  const syncListingLocation = () => {
    const selectedCity = listingCitySelect.selectedOptions[0];
    if (selectedCity) {
      document.getElementById('listing-location').value = selectedCity.value;
      document.getElementById('listing-latitude').value = selectedCity.dataset.latitude;
      document.getElementById('listing-longitude').value = selectedCity.dataset.longitude;
    }
  };
  populateGeographyPicker(
    listingRegionSelect,
    listingProvinceSelect,
    listingCitySelect,
    syncListingLocation,
  );
  populateGeographyPicker(
    weatherRegionSelect,
    weatherProvinceSelect,
    weatherCitySelect,
    updateWeather,
  );

  saudiLocalities = window.SAUDI_REGIONS.flatMap((region) =>
    region.provinces.flatMap((province) =>
      province.localities.map((locality) => getSaudiLocalityRecord(region, province, locality)),
    ),
  );
  const locationOptions = document.getElementById('saudi-location-options');
  const seenLocationOptions = new Set();
  for (const locality of saudiLocalities) {
    for (const value of [locality.label, locality.name, locality.province, locality.region]) {
      if (seenLocationOptions.has(value)) continue;
      seenLocationOptions.add(value);
      addSelectOption(locationOptions, value, value);
    }
  }

  const selectMatchingLocation = (searchValue, regionSelect, provinceSelect, citySelect) => {
    const query = searchValue.trim();
    if (!query) return false;
    const locality = saudiLocalities.find((entry) =>
      entry.label === query || entry.name === query,
    );
    if (locality) {
      regionSelect.value = locality.region;
      regionSelect.dispatchEvent(new Event('change'));
      provinceSelect.value = locality.province;
      provinceSelect.dispatchEvent(new Event('change'));
      citySelect.value = locality.name;
      citySelect.dispatchEvent(new Event('change'));
      return true;
    }

    const province = window.SAUDI_REGIONS
      .flatMap((region) => region.provinces.map((entry) => ({ region, entry })))
      .find(({ entry }) => entry.name === query);
    if (province) {
      regionSelect.value = province.region.name;
      regionSelect.dispatchEvent(new Event('change'));
      provinceSelect.value = province.entry.name;
      provinceSelect.dispatchEvent(new Event('change'));
      return true;
    }

    const region = window.SAUDI_REGIONS.find((entry) => entry.name === query);
    if (region) {
      regionSelect.value = region.name;
      regionSelect.dispatchEvent(new Event('change'));
      return true;
    }
    return false;
  };
  listingLocationSearch.addEventListener('input', () => {
    selectMatchingLocation(
      listingLocationSearch.value,
      listingRegionSelect,
      listingProvinceSelect,
      listingCitySelect,
    );
  });
  weatherLocationSearch.addEventListener('input', () => {
    selectMatchingLocation(
      weatherLocationSearch.value,
      weatherRegionSelect,
      weatherProvinceSelect,
      weatherCitySelect,
    );
  });
}

function updateListingCategories() {
  const categories = listingCategories[listingKind.value];
  listingCategory.replaceChildren();
  for (const category of categories) {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    listingCategory.append(option);
  }
  const otherOption = document.createElement('option');
  otherOption.value = '__other__';
  otherOption.textContent = 'أخرى — اكتب التصنيف';
  listingCategory.append(otherOption);
  updateCustomCategoryVisibility();
}

function updateCustomCategoryVisibility() {
  const isCustom = listingCategory.value === '__other__';
  customCategoryField.hidden = !isCustom;
  customCategory.required = isCustom;
  if (!isCustom) {
    customCategory.value = '';
  }
}

function normalizeSearchText(value) {
  return normalizeArabicDigits(String(value || ''))
    .toLocaleLowerCase('ar')
    .replace(/[إأآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[\u064B-\u065F\u0670]/g, '');
}

function parseSmartSearch(value) {
  let text = normalizeSearchText(value);
  let minPrice = null;
  let maxPrice = null;
  const numericBudget = text.match(/(اقل من|دون|تحت|بحد اقصي|اكثر من|فوق|اعلي من)\s*([\d,]+)\s*(مليار|مليون|الف|ريال)?/);
  if (numericBudget) {
    const multiplier = { مليار: 1e9, مليون: 1e6, الف: 1e3, ريال: 1 }[numericBudget[3]] || 1;
    const amount = Number(numericBudget[2].replace(/,/g, '')) * multiplier;
    if (Number.isFinite(amount)) {
      if (/^(اقل من|دون|تحت|بحد اقصي)$/.test(numericBudget[1])) maxPrice = amount;
      else minPrice = amount;
      text = text.replace(numericBudget[0], ' ');
    }
  } else if (/(اقل من|دون|تحت|بحد اقصي)/.test(text)) {
    if (text.includes('مليار')) maxPrice = 1e9;
    else if (text.includes('مليون')) maxPrice = 1e6;
    else if (text.includes('الف')) maxPrice = 1e3;
    if (maxPrice !== null) text = text.replace(/مليار|مليون|الف/g, ' ');
  }
  text = text.replace(/باقل من|اقل من|باكثر من|اكثر من|بحد اقصي|دون|تحت|فوق|اعلي من/g, ' ');

  const ignored = new Set([
    'في', 'من', 'على', 'عن', 'و', 'لل', 'اريد', 'ابحث', 'ابحثلي',
    'اعرض', 'عرض', 'سعر', 'ريال', 'اقل', 'اكثر', 'من', 'دون', 'تحت',
    'فوق', 'بحد', 'اقصي', 'اعلي', 'عقار', 'عقارات', 'مطلوب', 'للبيع',
    'للشراء', 'ايجار', 'استثمار',
  ]);
  const terms = [...new Set(text.split(/[^\u0600-\u06FFa-z0-9]+/i)
    .map((term) => term.replace(/^(?:لل|ال|و)/, '').replace(/[هة]$/, ''))
    .filter((term) => term.length > 1 && !ignored.has(term)))]
  .map((term) => ({
    alternatives: term === 'ارض' || term === 'اراضي' ? ['ارض', 'اراضي'] : [term],
  }));
  return { terms, minPrice, maxPrice };
}

function applySmartSearch() {
  const input = document.getElementById('ai-search-input');
  const status = document.getElementById('ai-search-status');
  const query = input.value.trim();
  if (!query) {
    smartSearchCriteria = null;
    status.textContent = 'أدخل وصفاً أو موقعاً أو ميزانية للبحث في الإعلانات المحمّلة.';
    renderLedgerListings();
    return;
  }
  smartSearchCriteria = parseSmartSearch(query);
  selectedMarketLocation = '';
  marketLocationSelect.value = '';
  renderLedgerListings();
  const budgets = [
    smartSearchCriteria.minPrice !== null ? `من ${smartSearchCriteria.minPrice} ريال` : '',
    smartSearchCriteria.maxPrice !== null ? `حتى ${smartSearchCriteria.maxPrice} ريال` : '',
  ].filter(Boolean).join('، ');
  status.textContent = `تم تطبيق تصفية محلية تقريبية${budgets ? ` (${budgets})` : ''}. النتائج من قاعدة البيانات الحالية وليست توصية استثمارية.`;
  document.getElementById('listing-section').scrollIntoView({ behavior: 'smooth' });
}

function updateSearchSuggestions() {
  const suggestions = document.getElementById('ai-search-suggestions');
  const values = new Set();
  for (const item of ledgerItems) {
    for (const value of [item.title, item.location, item.asset_category]) {
      if (value) values.add(String(value));
    }
  }
  suggestions.replaceChildren();
  for (const value of [...values].slice(0, 100)) addSelectOption(suggestions, value, value);
}

function fillAssistantTarget(value) {
  if (!(assistantTarget instanceof HTMLInputElement || assistantTarget instanceof HTMLTextAreaElement || assistantTarget instanceof HTMLSelectElement)) {
    document.getElementById('assistant-status').textContent = 'حدد حقلاً نصياً أو قائمة في القسم المصرح لك باستخدامه أولاً.';
    return false;
  }
  if (assistantTarget instanceof HTMLInputElement && ['password', 'file', 'hidden', 'checkbox', 'radio'].includes(assistantTarget.type)) {
    document.getElementById('assistant-status').textContent = 'لا يُسمح بالإملاء في حقول الأسرار أو الملفات أو الأوامر الحساسة.';
    return false;
  }
  if (assistantTarget instanceof HTMLSelectElement) {
    const option = [...assistantTarget.options].find((entry) =>
      normalizeSearchText(entry.textContent) === normalizeSearchText(value),
    );
    if (!option) {
      document.getElementById('assistant-status').textContent = 'لم يطابق النص المنطوق أي خيار متاح في القائمة.';
      return false;
    }
    assistantTarget.value = option.value;
  } else {
    assistantTarget.value = value.slice(0, Number(assistantTarget.maxLength) > 0 ? assistantTarget.maxLength : 2000);
  }
  assistantTarget.dispatchEvent(new Event('input', { bubbles: true }));
  assistantTarget.dispatchEvent(new Event('change', { bubbles: true }));
  document.getElementById('assistant-status').textContent = 'تم ملء الحقل المحدد؛ راجع المحتوى قبل الإرسال.';
  return true;
}

function handleAssistantTranscript(value) {
  const text = value.trim();
  if (!text) return;
  const searchCommand = text.match(/^(?:ابحث|بحث|اعرض نتائج البحث عن)\s+(.+)$/);
  if (searchCommand) {
    document.getElementById('ai-search-input').value = searchCommand[1];
    applySmartSearch();
    document.getElementById('assistant-status').textContent = 'تم تشغيل البحث المحلي؛ راجع النتائج قبل أي إجراء.';
    return;
  }
  const sectionCommands = [
    ['الإعلانات', 'listing-section'],
    ['العقارات', 'listing-section'],
    ['المنتجات', 'affiliate-section'],
    ['التسويق بالعمولة', 'affiliate-section'],
    ['الدردشة', 'chat-heading'],
    ['البث', 'live-section'],
    ['الموظفين', 'staff-section'],
  ];
  const normalized = normalizeSearchText(text);
  const destination = sectionCommands.find(([phrase]) => normalized.includes(normalizeSearchText(phrase)));
  if (/^(افتح|انتقل|اذهب)/.test(normalized) && destination) {
    document.getElementById(destination[1]).scrollIntoView({ behavior: 'smooth' });
    document.getElementById('assistant-status').textContent = 'تم الانتقال داخل الصفحة فقط. لا تُنفّذ الأوامر الإدارية أو المالية صوتياً.';
    return;
  }
  fillAssistantTarget(text);
}

function setupAiAssistant() {
  const panel = document.getElementById('ai-assistant');
  const transcript = document.getElementById('assistant-transcript');
  const voiceButton = document.getElementById('assistant-voice');
  const openButton = document.getElementById('ai-assistant-open');
  document.addEventListener('focusin', (event) => {
    if (!panel.contains(event.target) && event.target instanceof HTMLElement) {
      assistantTarget = event.target;
    }
  });
  const openAssistant = () => {
    panel.hidden = false;
    transcript.focus();
  };
  openButton.addEventListener('click', openAssistant);
  document.getElementById('assistant-close').addEventListener('click', () => {
    panel.hidden = true;
    openButton.focus();
  });
  document.getElementById('assistant-fill-active').addEventListener('click', () =>
    handleAssistantTranscript(transcript.value),
  );
  document.getElementById('ai-search-apply').addEventListener('click', applySmartSearch);
  document.getElementById('ai-search-input').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      applySmartSearch();
    }
  });
  document.getElementById('ai-search-input').addEventListener('input', updateSearchSuggestions);
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      document.getElementById('ai-search-input').focus();
    } else if (event.altKey && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      openAssistant();
    }
  });
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    voiceButton.disabled = true;
    voiceButton.title = 'الإملاء الصوتي غير مدعوم في هذا المتصفح.';
  } else {
    voiceRecognition = new SpeechRecognition();
    voiceRecognition.lang = 'ar-SA';
    voiceRecognition.interimResults = false;
    voiceRecognition.maxAlternatives = 1;
    voiceRecognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      transcript.value = spoken;
      handleAssistantTranscript(spoken);
    };
    voiceRecognition.onerror = (event) => {
      document.getElementById('assistant-status').textContent =
        `تعذر الإملاء الصوتي (${event.error}); تحقق من إذن الميكروفون.`;
    };
    voiceRecognition.onend = () => {
      voiceButton.disabled = false;
      voiceButton.textContent = 'بدء الإملاء الصوتي';
    };
    voiceButton.addEventListener('click', () => {
      voiceButton.disabled = true;
      voiceButton.textContent = 'جارٍ الاستماع...';
      document.getElementById('assistant-status').textContent = 'يستمع المتصفح بعد إذنك؛ لا يُرفع الصوت إلى الخادم.';
      voiceRecognition.start();
    });
  }

  const handle = document.getElementById('assistant-drag-handle');
  let drag = null;
  handle.addEventListener('pointerdown', (event) => {
    if (event.target.closest('button')) return;
    const rect = panel.getBoundingClientRect();
    drag = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const left = Math.max(8, Math.min(window.innerWidth - panel.offsetWidth - 8, drag.left + event.clientX - drag.x));
    const top = Math.max(8, Math.min(window.innerHeight - panel.offsetHeight - 8, drag.top + event.clientY - drag.y));
    panel.style.left = `${left}px`;
    panel.style.top = `${top}px`;
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
  });
  handle.addEventListener('pointerup', () => { drag = null; });
  handle.addEventListener('pointercancel', () => { drag = null; });
}

function renderLedgerListings() {
  listingResults.replaceChildren();
  const filtered = ledgerItems.filter((item) => {
    if (smartSearchCriteria) {
      const searchable = normalizeSearchText([
        item.title,
        item.location,
        item.asset_category,
        item.item_type,
        item.deal_type,
        item.owner_type,
      ].filter(Boolean).join(' '));
      if (!smartSearchCriteria.terms.every((term) =>
        term.alternatives.some((alternative) => searchable.includes(alternative)),
      )) return false;
      const price = Number(item.price || 0);
      if (smartSearchCriteria.minPrice !== null && price < smartSearchCriteria.minPrice) return false;
      if (smartSearchCriteria.maxPrice !== null && price > smartSearchCriteria.maxPrice) return false;
    }
    if (
      selectedMarketLocation &&
      !String(item.location || '').includes(selectedMarketLocation)
    ) return false;
    if (selectedMarketType) {
      const categories = listingCategories[selectedMarketType];
      if (categories && !categories.includes(String(item.asset_category || ''))) return false;
    }
    const type = String(item.item_type || '');
    switch (selectedMarketFilter) {
      case 'request':
        return type.includes('طلب');
      case 'listing':
        return type.includes('إعلان');
      case 'broker':
        return type.includes('وسيط') || String(item.owner_type || '').includes('وسيط');
      case 'owner':
        return type.includes('مالك') || String(item.owner_type || '').includes('مالك');
      case 'developer':
        return type.includes('مطور') || String(item.owner_type || '').includes('مطور');
      case 'broker-deal':
        return (type.includes('صفقة') || type.includes('فرصة')) &&
          (type.includes('وسيط') || String(item.owner_type || '').includes('وسيط') || Boolean(item.co_broker_name));
      case 'opportunity':
        return type.includes('فرصة') || type.includes('صفقة');
      case 'featured':
        return item.is_featured === true;
      case 'favorites':
        return favoriteIds.has(String(item.id));
      default:
        break;
    }
    return true;
  });

  const sorters = {
    newest: (a, b) => new Date(b.created_at) - new Date(a.created_at),
    oldest: (a, b) => new Date(a.created_at) - new Date(b.created_at),
    serious: (a, b) => Number(b.seriousness_score || 0) - Number(a.seriousness_score || 0),
    'investment-first': (a, b) =>
      Number(String(b.deal_type || '').includes('استثمار')) -
      Number(String(a.deal_type || '').includes('استثمار')),
    'price-desc': (a, b) => Number(b.price || 0) - Number(a.price || 0),
    'price-asc': (a, b) => Number(a.price || 0) - Number(b.price || 0),
    'area-desc': (a, b) => Number(b.area || 0) - Number(a.area || 0),
    'area-asc': (a, b) => Number(a.area || 0) - Number(b.area || 0),
    'most-recommended': (a, b) => Number(b.recommendations_count || 0) - Number(a.recommendations_count || 0),
    'interactions-desc': (a, b) => Number(b.interactions_count || 0) - Number(a.interactions_count || 0),
    'city-asc': (a, b) => String(a.location || '').localeCompare(String(b.location || ''), 'ar'),
    'category-asc': (a, b) => String(a.asset_category || '').localeCompare(String(b.asset_category || ''), 'ar'),
    nearest: (a, b) => {
      const distance = (item) => {
        const latitude = Number(item.latitude);
        const longitude = Number(item.longitude);
        if (!marketOriginCoordinates || !Number.isFinite(latitude) || !Number.isFinite(longitude)) {
          return Number.POSITIVE_INFINITY;
        }
        const radians = (degrees) => degrees * Math.PI / 180;
        const [originLatitude, originLongitude] = marketOriginCoordinates;
        const deltaLatitude = radians(latitude - originLatitude);
        const deltaLongitude = radians(longitude - originLongitude);
        const haversine =
          Math.sin(deltaLatitude / 2) ** 2 +
          Math.cos(radians(originLatitude)) * Math.cos(radians(latitude)) *
          Math.sin(deltaLongitude / 2) ** 2;
        return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
      };
      return distance(a) - distance(b);
    },
  };
  filtered.sort(sorters[marketSort.value] || sorters.newest);
  if (filtered.length === 0) {
    const emptyState = document.createElement('p');
    emptyState.className = 'muted';
    emptyState.textContent = selectedMarketFilter === 'favorites'
      ? 'لم تضف إعلانات إلى المفضلة على هذا الجهاز بعد.'
      : 'لا توجد نتائج مطابقة لهذا التصنيف.';
    listingResults.append(emptyState);
    renderOfficeDashboard();
    return;
  }

  const formatPrice = new Intl.NumberFormat('ar-SA', { maximumFractionDigits: 2 });
  for (const item of filtered) {
    const card = document.createElement('article');
    card.className = 'listing-card';
    const favorite = document.createElement('button');
    favorite.className = 'favorite-button';
    favorite.type = 'button';
    favorite.setAttribute('aria-label', 'إضافة إلى المفضلة');
    favorite.setAttribute('aria-pressed', String(favoriteIds.has(String(item.id))));
    favorite.textContent = '♥';
    favorite.addEventListener('click', () => {
      const id = String(item.id);
      if (favoriteIds.has(id)) favoriteIds.delete(id);
      else favoriteIds.add(id);
      try {
        localStorage.setItem(favoriteStorageKey, JSON.stringify([...favoriteIds]));
      } catch (error) {
        console.error('Could not save favorites on this device:', error);
      }
      renderLedgerListings();
    });

    const badge = document.createElement('span');
    badge.className = 'listing-kind-badge';
    badge.textContent = [
      item.item_type || 'سجل',
      item.asset_category || 'تصنيف غير محدد',
      item.deal_type || 'غرض غير محدد',
    ].join(' • ');
    const badges = document.createElement('div');
    badges.className = 'v7-tabs';
    if (Number(item.seriousness_score || 0) >= 8) {
      const seriousBadge = document.createElement('span');
      seriousBadge.className = 'listing-kind-badge';
      seriousBadge.textContent = '👑 طلب جاد';
      badges.append(seriousBadge);
    }
    if (item.subscribers_only === true || item.subscribersOnly === true) {
      const subscriberBadge = document.createElement('span');
      subscriberBadge.className = 'listing-kind-badge';
      subscriberBadge.textContent = '🔑 للمشتركين فقط';
      badges.append(subscriberBadge);
    }
    const title = document.createElement('h4');
    title.textContent = item.title || 'إعلان بدون عنوان';
    const location = document.createElement('p');
    location.textContent = `الموقع: ${item.location || 'غير محدد'}`;
    const price = document.createElement('p');
    price.textContent = `السعر: ${formatPrice.format(Number(item.price) || 0)} ريال`;
    const area = document.createElement('p');
    area.textContent = `المساحة: ${formatPrice.format(Number(item.area) || 0)} م²`;
    const createdAt = item.created_at ? new Date(item.created_at) : null;
    const createdDate = document.createElement('time');
    if (createdAt && Number.isFinite(createdAt.getTime())) {
      createdDate.dateTime = createdAt.toISOString();
      createdDate.textContent = `تاريخ التسجيل: ${formatDualDate(createdAt)}`;
    }
    const contactNote = document.createElement('p');
    contactNote.className = 'footnote';
    contactNote.textContent = 'بيانات التواصل خاصة؛ لا تُعرض قبل تسجيل الدخول والتحقق من الصلاحيات.';
    card.append(favorite, badge);
    if (badges.childElementCount > 0) card.append(badges);
    card.append(title, location, price, area);
    if (createdDate.textContent) card.append(createdDate);
    card.append(contactNote);
    for (const media of item.media || []) {
      const mediaUrl = `/api/listing-media/${encodeURIComponent(media.id)}`;
      if (media.isPanorama && media.contentType.startsWith('image/')) {
        const panorama = document.createElement('button');
        panorama.type = 'button';
        panorama.className = 'tool-button';
        panorama.textContent = `عرض بانوراما 360°: ${media.fileName}`;
        panorama.addEventListener('click', () => openPanorama(mediaUrl, media.fileName));
        card.append(panorama);
      } else if (media.contentType.startsWith('video/')) {
        const video = document.createElement('video');
        video.controls = true;
        video.preload = 'metadata';
        video.src = mediaUrl;
        video.setAttribute('aria-label', media.fileName);
        card.append(video);
      } else if (media.contentType.startsWith('image/')) {
        const image = document.createElement('img');
        image.src = mediaUrl;
        image.alt = media.fileName;
        image.loading = 'lazy';
        image.className = 'listing-media-thumb';
        card.append(image);
      } else {
        const fileLink = document.createElement('a');
        fileLink.href = mediaUrl;
        fileLink.textContent = `تنزيل ${media.fileName}`;
        fileLink.rel = 'noopener';
        card.append(fileLink);
      }
    }
    const livePreview = document.createElement('button');
    livePreview.type = 'button';
    livePreview.className = 'tool-button';
    livePreview.textContent = 'إنشاء رابط معاينة حية';
    livePreview.addEventListener('click', () => createLiveRoom());
    card.append(livePreview);
    listingResults.append(card);
  }
  renderOfficeDashboard();
}

function getMarketItemKind(item) {
  const type = String(item.item_type || '').toLowerCase();
  if (type.includes('طلب')) return 'request';
  if (type.includes('إعلان') || type.includes('عرض')) return 'offer';
  return '';
}

function areMarketItemsMatching(first, second) {
  const firstKind = getMarketItemKind(first);
  const secondKind = getMarketItemKind(second);
  if (!firstKind || !secondKind || firstKind === secondKind) return false;
  const firstLocation = normalizeSearchText(String(first.location || ''));
  const secondLocation = normalizeSearchText(String(second.location || ''));
  const locationMatches = Boolean(
    firstLocation && secondLocation &&
    (firstLocation.includes(secondLocation) || secondLocation.includes(firstLocation)),
  );
  const firstCategory = normalizeSearchText(String(first.asset_category || ''));
  const secondCategory = normalizeSearchText(String(second.asset_category || ''));
  const categoryMatches = Boolean(
    firstCategory && secondCategory &&
    (firstCategory.includes(secondCategory) || secondCategory.includes(firstCategory)),
  );
  return locationMatches || categoryMatches;
}

function matchesMarketNotificationPreferences(item) {
  if (selectedMarketLocation && !String(item.location || '').includes(selectedMarketLocation)) return false;
  if (selectedMarketType) {
    const categories = listingCategories[selectedMarketType];
    if (categories && !categories.includes(String(item.asset_category || ''))) return false;
  }
  if (smartSearchCriteria) {
    const searchable = normalizeSearchText([
      item.title, item.location, item.asset_category, item.item_type, item.deal_type, item.owner_type,
    ].filter(Boolean).join(' '));
    if (!smartSearchCriteria.terms.every((term) =>
      term.alternatives.some((alternative) => searchable.includes(alternative)),
    )) return false;
    const price = Number(item.price || 0);
    if (smartSearchCriteria.minPrice !== null && price < smartSearchCriteria.minPrice) return false;
    if (smartSearchCriteria.maxPrice !== null && price > smartSearchCriteria.maxPrice) return false;
  }
  const type = String(item.item_type || '');
  switch (selectedMarketFilter) {
    case 'request': return type.includes('طلب');
    case 'listing': return type.includes('إعلان');
    case 'broker': return type.includes('وسيط') || String(item.owner_type || '').includes('وسيط');
    case 'owner': return type.includes('مالك') || String(item.owner_type || '').includes('مالك');
    case 'developer': return type.includes('مطور') || String(item.owner_type || '').includes('مطور');
    case 'broker-deal':
      return (type.includes('صفقة') || type.includes('فرصة')) &&
        (type.includes('وسيط') || String(item.owner_type || '').includes('وسيط') ||
          Boolean(item.co_broker_name));
    case 'opportunity': return type.includes('فرصة') || type.includes('صفقة');
    case 'featured': return item.is_featured === true;
    case 'favorites': return favoriteIds.has(String(item.id));
    default: return true;
  }
}

function handleIncomingMarketListing(item) {
  if (!item || item.id === undefined || typeof item.item_type !== 'string') return;
  if (!marketFeedLoaded) {
    if (pendingMarketListings.length < 50) pendingMarketListings.push(item);
    return;
  }
  const id = String(item.id);
  const alreadyAlerted = readV7Storage(v7StorageKeys.marketAlerted, []);
  if (Array.isArray(alreadyAlerted) && alreadyAlerted.includes(id)) return;
  const match = [...ledgerItems, ...recentMarketListings].find((existing) =>
    String(existing.id) !== id && areMarketItemsMatching(item, existing),
  );
  recentMarketListings = [
    item,
    ...recentMarketListings.filter((listing) => String(listing.id) !== id),
  ].slice(0, 100);
  void loadLedgerListings();
  if (!match && !matchesMarketNotificationPreferences(item)) return;
  writeV7Storage(
    v7StorageKeys.marketAlerted,
    [...(Array.isArray(alreadyAlerted) ? alreadyAlerted : []), id].slice(-300),
  );
  notifySmartEvent(
    'market',
    'عرض أو طلب جديد يطابق فرصة في السوق',
    `${item.title || 'سجل جديد'} — ${item.location || item.asset_category || 'تفاصيل السوق'}`,
    '#market-section',
    `market-${id}`,
  );
}

async function loadLedgerListings() {
  try {
    const response = await fetch('/api/ledger', {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true || !Array.isArray(data.items)) {
      throw new Error(
        data?.message || `تعذر تحميل السجلات (HTTP ${response.status}).`,
      );
    }

    const storedKnownIds = readV7Storage(v7StorageKeys.knownLedgerIds, null);
    const previousIds = knownLedgerIds ||
      (Array.isArray(storedKnownIds) ? storedKnownIds : null);
    const currentIds = data.items.map((item) => String(item.id));
    if (previousIds) {
      const previous = new Set(previousIds);
      for (const item of data.items) {
        const id = String(item.id);
        if (!previous.has(id) && matchesMarketNotificationPreferences(item)) {
          notifySmartEvent(
            'market',
            `${item.item_type || 'فرصة'} جديدة`,
            `${item.title || 'إعلان جديد'} — ${item.location || 'موقع غير محدد'}`,
            '#market-section',
            `market-${id}`,
          );
        }
      }
    }
    knownLedgerIds = currentIds;
    writeV7Storage(v7StorageKeys.knownLedgerIds, currentIds);
    ledgerItems = data.items;
    marketFeedLoaded = true;
    updateSearchSuggestions();
    renderLedgerListings();
    for (const pendingItem of pendingMarketListings.splice(0)) {
      handleIncomingMarketListing(pendingItem);
    }
  } catch (error) {
    console.error('Ledger listing request failed:', error);
    const errorMessage = document.createElement('p');
    errorMessage.className = 'listing-status';
    errorMessage.dataset.state = 'error';
    errorMessage.textContent =
      error instanceof TypeError
        ? 'تعذر الاتصال بالخادم؛ لم يتم تحميل سجلات محلية بديلة.'
        : error.message;
    listingResults.replaceChildren(errorMessage);
    renderOfficeDashboard();
  }
}

async function submitListing(event) {
  event.preventDefault();
  if (listingSubmit.disabled) return;
  if (pendingMediaListingId !== null) {
    listingStatus.textContent = 'أعد رفع وسائط الإعلان المحفوظ قبل إضافة إعلان آخر.';
    listingStatus.dataset.state = 'error';
    return;
  }

  const category = listingCategory.value === '__other__'
    ? customCategory.value.trim()
    : listingCategory.value;
  if (!category) {
    listingStatus.textContent = 'أدخل التصنيف المخصص قبل الحفظ.';
    listingStatus.dataset.state = 'error';
    return;
  }

  listingSubmit.disabled = true;
  listingStatus.textContent = 'جارٍ حفظ الإعلان في قاعدة البيانات...';
  listingStatus.dataset.state = 'pending';
  try {
    const response = await fetch('/api/ledger/add', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
          itemType: listingPath.value,
        status: 'جديد',
        title: document.getElementById('listing-title').value.trim(),
        assetCategory: category,
        dealType: document.getElementById('listing-deal-type').value,
        price: Number(document.getElementById('listing-price').value),
        area: Number(document.getElementById('listing-area').value || 0),
        location: document.getElementById('listing-location').value.trim(),
        latitude: document.getElementById('listing-latitude').value
          ? Number(document.getElementById('listing-latitude').value)
          : undefined,
        longitude: document.getElementById('listing-longitude').value
          ? Number(document.getElementById('listing-longitude').value)
          : undefined,
        ownerType: document.getElementById('listing-owner-type').value.trim(),
        contactPhone: listingContactPhone.value.trim() || undefined,
        contactConsent: listingContactConsent.checked,
      }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(
        data?.message || `تعذر حفظ الإعلان (HTTP ${response.status}).`,
      );
    }
    const savedMediaFiles = selectedMediaFiles.slice();
    if (
      savedMediaFiles.length &&
      (!Number.isSafeInteger(Number(data.item?.id)) ||
        Number(data.item.id) < 1 ||
        typeof data.mediaUploadToken !== 'string')
    ) {
      throw new Error('حُفظ الإعلان، لكن بيانات رفع الوسائط غير متاحة.');
    }
    pendingMediaListingId = savedMediaFiles.length ? data.item?.id : null;
    pendingMediaUploadToken = savedMediaFiles.length ? data.mediaUploadToken : null;
    pendingMediaPanorama = document.getElementById('listing-panorama').checked;
    listingForm.reset();
    listingText.value = '';
    document.getElementById('listing-latitude').value = '';
    document.getElementById('listing-longitude').value = '';
    mapPreview.replaceChildren();
    mapPreview.hidden = true;
    updateListingCategories();
    if (pendingMediaListingId !== null) {
      document.getElementById('media-upload-retry').hidden = false;
      try {
        await uploadSelectedMedia(
          pendingMediaListingId,
          pendingMediaPanorama,
          pendingMediaUploadToken,
        );
        pendingMediaListingId = null;
        pendingMediaPanorama = false;
        pendingMediaUploadToken = null;
        document.getElementById('media-upload-retry').hidden = true;
        clearMediaPreview();
        listingStatus.textContent = `${data.message || 'تم حفظ الإعلان.'} وتم حفظ الوسائط في قاعدة البيانات.`;
        listingStatus.dataset.state = 'success';
      } catch (mediaError) {
        console.error('Listing media upload failed after listing save:', mediaError);
        listingStatus.textContent = `تم حفظ الإعلان، لكن تعذر رفع الوسائط: ${mediaError.message} استخدم زر إعادة الرفع.`;
        listingStatus.dataset.state = 'error';
      }
    } else {
      clearMediaPreview();
      listingStatus.textContent = data.message || 'تم حفظ الإعلان.';
      listingStatus.dataset.state = 'success';
    }
    await loadLedgerListings();
  } catch (error) {
    console.error('Ledger listing save failed:', error);
    listingStatus.textContent =
      error instanceof TypeError
        ? 'تعذر الاتصال بالخادم؛ لم يتم حفظ الإعلان.'
        : error.message;
    listingStatus.dataset.state = 'error';
  } finally {
    listingSubmit.disabled = false;
  }
}

async function retryListingMediaUpload() {
  if (
    pendingMediaListingId === null ||
    !pendingMediaUploadToken ||
    selectedMediaFiles.length === 0
  ) return;
  const retryButton = document.getElementById('media-upload-retry');
  retryButton.disabled = true;
  listingStatus.textContent = 'جارٍ إعادة رفع الوسائط...';
  listingStatus.dataset.state = 'pending';
  try {
    await uploadSelectedMedia(
      pendingMediaListingId,
      pendingMediaPanorama,
      pendingMediaUploadToken,
    );
    pendingMediaListingId = null;
    pendingMediaPanorama = false;
    pendingMediaUploadToken = null;
    retryButton.hidden = true;
    clearMediaPreview();
    listingStatus.textContent = 'تم رفع الوسائط للإعلان المحفوظ.';
    listingStatus.dataset.state = 'success';
    await loadLedgerListings();
  } catch (error) {
    console.error('Listing media retry failed:', error);
    listingStatus.textContent = error instanceof TypeError
      ? 'تعذر الاتصال بالخادم؛ أعد المحاولة لاحقاً.'
      : error.message;
    listingStatus.dataset.state = 'error';
  } finally {
    retryButton.disabled = false;
  }
}

function normalizeArabicDigits(value) {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٫٬،]/g, (separator) => separator === '٫' ? '.' : ',');
}

function extractMapUrl(text) {
  const candidate = text.match(/https?:\/\/[^\s<>"']+/i)?.[0]?.replace(/[),،.]+$/, '');
  if (!candidate) return null;
  try {
    const url = new URL(candidate);
    const isAllowedHost = [
      'maps.app.goo.gl',
      'maps.google.com',
      'www.google.com',
      'google.com',
    ].includes(url.hostname.toLowerCase());
    return url.protocol === 'https:' && isAllowedHost ? url.href : null;
  } catch {
    return null;
  }
}

function extractMapCoordinates(text) {
  const coordinatePatterns = [
    /![34]d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/i,
    /@(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/,
    /(?:[?&](?:q|query|destination)=)(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/i,
    /(-?\d{1,2}\.\d+)\s*[,،]\s*(-?\d{1,3}\.\d+)/,
  ];
  for (const pattern of coordinatePatterns) {
    const match = text.match(pattern);
    if (!match) continue;
    const latitude = Number(match[1]);
    const longitude = Number(match[2]);
    if (
      Number.isFinite(latitude) &&
      Number.isFinite(longitude) &&
      latitude >= 16 &&
      latitude <= 33 &&
      longitude >= 34 &&
      longitude <= 56
    ) {
      return { latitude, longitude };
    }
  }
  return null;
}

function selectLocationFromText(text) {
  const regions = window.SAUDI_REGIONS;
  const localityMatch = [...saudiLocalities]
    .sort((a, b) => b.name.length - a.name.length)
    .find((locality) => locality.name && text.includes(locality.name));
  if (localityMatch) {
    listingRegionSelect.value = localityMatch.region;
    listingRegionSelect.dispatchEvent(new Event('change'));
    listingProvinceSelect.value = localityMatch.province;
    listingProvinceSelect.dispatchEvent(new Event('change'));
    listingCitySelect.value = localityMatch.name;
    listingCitySelect.dispatchEvent(new Event('change'));
    return localityMatch.name;
  }

  const provinceMatch = regions
    .flatMap((region) => region.provinces.map((province) => ({ region, province })))
    .sort((a, b) => b.province.name.length - a.province.name.length)
    .find(({ province }) => text.includes(province.name));
  if (provinceMatch) {
    listingRegionSelect.value = provinceMatch.region.name;
    listingRegionSelect.dispatchEvent(new Event('change'));
    listingProvinceSelect.value = provinceMatch.province.name;
    listingProvinceSelect.dispatchEvent(new Event('change'));
    document.getElementById('listing-latitude').value = '';
    document.getElementById('listing-longitude').value = '';
    return provinceMatch.province.name;
  }

  const regionMatch = regions.find((region) => text.includes(region.name));
  if (regionMatch) {
    listingRegionSelect.value = regionMatch.name;
    listingRegionSelect.dispatchEvent(new Event('change'));
    document.getElementById('listing-latitude').value = '';
    document.getElementById('listing-longitude').value = '';
    return regionMatch.name;
  }
  return null;
}

function analyzeListingText() {
  const text = normalizeArabicDigits(listingText.value.trim());
  if (!text) {
    parserStatus.textContent = 'الصق نص الإعلان أولاً.';
    return;
  }

  const filled = [];
  const categoryMatches = [
    ...listingCategories['real-estate'].map((value) => ({ value, kind: 'real-estate' })),
    ...listingCategories.asset.map((value) => ({ value, kind: 'asset' })),
    { value: 'أراضي', match: 'أرض', kind: 'real-estate' },
    { value: 'فلل', match: 'فيلا', kind: 'real-estate' },
    { value: 'عمائر', match: 'عمارة', kind: 'real-estate' },
    { value: 'شقق', match: 'شقة', kind: 'real-estate' },
  ].sort((a, b) => b.value.length - a.value.length);
  const category = categoryMatches.find(({ value, match }) => text.includes(match || value));
  if (category) {
    listingKind.value = category.kind;
    updateListingCategories();
    listingCategory.value = category.value;
    updateCustomCategoryVisibility();
    filled.push('التصنيف');
  }

  const purpose = [
    ['إيجار', /إيجار|للإيجار|للايجار/],
    ['شراء', /شراء|مطلوب\s+(?:شراء|عقار|أرض)/],
    ['استثمار', /استثمار|استثماري/],
    ['بيع', /بيع|للبيع/],
  ].find(([, pattern]) => pattern.test(text));
  if (purpose) {
    document.getElementById('listing-deal-type').value = purpose[0];
    filled.push('الغرض');
  }

  const priceMatches = [...text.matchAll(/([\d,]+(?:\.\d+)?)\s*(مليار|مليون|ألف|الف|ريال)/g)];
  const priceMatch = priceMatches.find((match) => match[2] !== 'ريال') || priceMatches[0];
  if (priceMatch) {
    const amount = Number(priceMatch[1].replace(/,/g, ''));
    const multiplier = { مليار: 1e9, مليون: 1e6, ألف: 1e3, الف: 1e3, ريال: 1 }[priceMatch[2]];
    if (Number.isFinite(amount * multiplier) && amount * multiplier <= 9999999999999.99) {
      document.getElementById('listing-price').value = String(amount * multiplier);
      filled.push('السعر');
    }
  }

  const areaMatch = text.match(/([\d,]+(?:\.\d+)?)\s*(?:متر(?:\s+مربع)?|م²|م2)/);
  if (areaMatch) {
    const area = Number(areaMatch[1].replace(/,/g, ''));
    if (Number.isFinite(area) && area <= 9999999999999.99) {
      document.getElementById('listing-area').value = String(area);
      filled.push('المساحة');
    }
  }

  const city = selectLocationFromText(text);
  if (city) {
    document.getElementById('listing-location').value = city;
    filled.push('المدينة');
  }

  const phoneMatch = text.match(/(?:\+?966|00966)?[\s-]*0?5(?:[\s-]*\d){8}/);
  if (phoneMatch) {
    let phone = phoneMatch[0].replace(/[\s-]/g, '');
    if (phone.startsWith('00966')) phone = `+966${phone.slice(5)}`;
    else if (phone.startsWith('966')) phone = `+${phone}`;
    listingContactPhone.value = phone;
    listingContactConsent.required = true;
    filled.push('رقم التواصل');
  }

  const title = text.split(/\r?\n/).map((line) => line.trim()).find(Boolean);
  if (title && !document.getElementById('listing-title').value.trim()) {
    document.getElementById('listing-title').value = title.slice(0, 200);
    filled.push('العنوان');
  }

  const mapUrl = extractMapUrl(text);
  const coordinates = extractMapCoordinates(text);
  mapPreview.replaceChildren();
  if (mapUrl) {
    const link = document.createElement('a');
    link.href = mapUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'فتح موقع الإعلان في خرائط Google';
    mapPreview.append(link);
    filled.push('رابط الخريطة');
  }
  if (coordinates) {
    document.getElementById('listing-latitude').value = String(coordinates.latitude);
    document.getElementById('listing-longitude').value = String(coordinates.longitude);
    const pin = document.createElement('a');
    pin.href = `https://www.google.com/maps?q=${coordinates.latitude},${coordinates.longitude}`;
    pin.target = '_blank';
    pin.rel = 'noopener noreferrer';
    pin.textContent = `دبوس الموقع: ${coordinates.latitude}, ${coordinates.longitude}`;
    mapPreview.append(pin);
    filled.push('إحداثيات الموقع');
  }
  mapPreview.hidden = mapPreview.childElementCount === 0;

  parserStatus.textContent = filled.length
    ? `تحليل محلي تقريبي؛ راجع القيم قبل الحفظ. تم تعبئة: ${filled.join('، ')}.`
    : 'لم أتعرف على حقول مدعومة. يمكنك إدخالها يدوياً.';
}

function clearMediaPreview() {
  for (const objectUrl of mediaObjectUrls) URL.revokeObjectURL(objectUrl);
  mediaObjectUrls = [];
  selectedMediaFiles = [];
  mediaPreview.replaceChildren();
  mediaInput.value = '';
}

function showMediaPreview(files) {
  const fileList = [...files];
  clearMediaPreview();
  const allowedTypes = new Set([
    'image/jpeg', 'image/png', 'image/webp', 'image/gif',
    'video/mp4', 'video/webm', 'video/quicktime', 'application/pdf',
  ]);
  const validFiles = fileList.filter((file) =>
    allowedTypes.has(file.type) && file.size > 0 && file.size <= 3 * 1024 * 1024
  ).slice(0, 5);
  selectedMediaFiles = validFiles;
  if (validFiles.length !== fileList.length) {
    parserStatus.textContent = 'تم تجاهل ملفات غير مدعومة أو أكبر من 3 ميغابايت؛ الحد الأقصى 5 ملفات.';
  }

  for (const file of validFiles) {
    const figure = document.createElement('figure');
    let preview;
    if (file.type === 'application/pdf') {
      preview = document.createElement('span');
      preview.textContent = 'ملف PDF';
    } else {
      const objectUrl = URL.createObjectURL(file);
      mediaObjectUrls.push(objectUrl);
      preview = document.createElement(file.type.startsWith('video/') ? 'video' : 'img');
      preview.src = objectUrl;
    }
    if (preview instanceof HTMLVideoElement) {
      preview.controls = true;
      preview.preload = 'metadata';
    } else if (preview instanceof HTMLImageElement) {
      preview.alt = file.name;
    }
    const caption = document.createElement('figcaption');
    caption.textContent = file.name;
    figure.append(preview, caption);
    mediaPreview.append(figure);
  }
}

function fileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        reject(new Error(`تعذر قراءة الملف ${file.name}.`));
        return;
      }
      resolve(reader.result.slice(reader.result.indexOf(',') + 1));
    };
    reader.onerror = () => reject(new Error(`تعذر قراءة الملف ${file.name}.`));
    reader.readAsDataURL(file);
  });
}

async function uploadSelectedMedia(listingId, isPanorama, uploadToken) {
  const files = await Promise.all(selectedMediaFiles.map(async (file) => ({
    name: file.name,
    contentType: file.type,
    data: await fileAsBase64(file),
  })));
  const response = await fetch('/api/listing-media', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${uploadToken}`,
    },
    body: JSON.stringify({ listingId, files, isPanorama }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || data?.success !== true) {
    throw new Error(data?.message || `تعذر رفع الوسائط (HTTP ${response.status}).`);
  }
  return data.media;
}

function openPanorama(url, title) {
  const dialog = document.getElementById('panorama-dialog');
  const image = document.getElementById('panorama-image');
  image.alt = `صورة بانورامية: ${title}`;
  image.hidden = true;
  document.getElementById('panorama-canvas').hidden = false;
  panoramaYaw = 0;
  panoramaPitch = 0;
  image.onload = () => {
    try {
      panoramaRenderer ??= createPanoramaRenderer(
        document.getElementById('panorama-canvas'),
      );
      panoramaRenderer.setImage(image);
      panoramaRenderer.draw(panoramaYaw, panoramaPitch);
    } catch (error) {
      console.error('Panorama renderer initialization failed:', error);
      document.getElementById('panorama-canvas').hidden = true;
      image.hidden = false;
      image.style.transform = 'translateX(0px)';
      image.dataset.offset = '0';
    }
  };
  image.onerror = () => {
    image.hidden = false;
    document.getElementById('panorama-canvas').hidden = true;
  };
  image.src = url;
  dialog.showModal();
}

function createPanoramaRenderer(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) throw new Error('WebGL is unavailable.');

  const compileShader = (type, source) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Unable to allocate a panorama shader.');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(message || 'Panorama shader compilation failed.');
    }
    return shader;
  };
  const vertexShader = compileShader(
    gl.VERTEX_SHADER,
    'attribute vec2 a_position; varying vec2 v_uv; void main(){ v_uv=a_position*0.5+0.5; gl_Position=vec4(a_position,0.0,1.0); }',
  );
  const fragmentShader = compileShader(
    gl.FRAGMENT_SHADER,
    'precision mediump float; varying vec2 v_uv; uniform sampler2D u_image; uniform vec2 u_resolution; uniform float u_yaw; uniform float u_pitch; void main(){ float aspect=u_resolution.x/u_resolution.y; vec3 ray=normalize(vec3((v_uv.x*2.0-1.0)*aspect,(1.0-v_uv.y*2.0),1.15)); float cy=cos(u_yaw); float sy=sin(u_yaw); ray=vec3(ray.x*cy+ray.z*sy,ray.y,-ray.x*sy+ray.z*cy); float cp=cos(u_pitch); float sp=sin(u_pitch); ray=vec3(ray.x,ray.y*cp-ray.z*sp,ray.y*sp+ray.z*cp); float u=fract(0.5+atan(ray.x,ray.z)/6.28318530718); float v=0.5-asin(clamp(ray.y,-1.0,1.0))/3.14159265359; gl_FragColor=texture2D(u_image,vec2(u,v)); }',
  );
  const program = gl.createProgram();
  if (!program) throw new Error('Unable to allocate a panorama program.');
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || 'Panorama shader linking failed.');
  }
  gl.useProgram(program);

  const positionAttribute = gl.getAttribLocation(program, 'a_position');
  const positionBuffer = gl.createBuffer();
  const texture = gl.createTexture();
  if (positionAttribute < 0 || !positionBuffer || !texture) {
    throw new Error('Unable to initialize the panorama renderer.');
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(positionAttribute);
  gl.vertexAttribPointer(positionAttribute, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  return {
    setImage(image) {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    },
    draw(yaw, pitch) {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(canvas.clientWidth * pixelRatio));
      const height = Math.max(1, Math.floor(canvas.clientHeight * pixelRatio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.useProgram(program);
      gl.uniform1i(gl.getUniformLocation(program, 'u_image'), 0);
      gl.uniform2f(gl.getUniformLocation(program, 'u_resolution'), width, height);
      gl.uniform1f(gl.getUniformLocation(program, 'u_yaw'), yaw);
      gl.uniform1f(gl.getUniformLocation(program, 'u_pitch'), pitch);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}

async function submitCareerApplication(event) {
  event.preventDefault();
  if (careerSubmit.disabled) return;
  const resumeFile = document.getElementById('career-resume').files[0];
  if (
    resumeFile &&
    (resumeFile.type !== 'application/pdf' || resumeFile.size > 2 * 1024 * 1024)
  ) {
    careerStatus.textContent = 'السيرة الذاتية يجب أن تكون PDF وألا تتجاوز 2 ميغابايت.';
    careerStatus.dataset.state = 'error';
    return;
  }
  careerSubmit.disabled = true;
  careerStatus.textContent = 'جارٍ إرسال الطلب إلى الخادم...';
  careerStatus.dataset.state = 'pending';
  try {
    const resume = resumeFile
      ? {
          name: resumeFile.name,
          contentType: resumeFile.type,
          data: await fileAsBase64(resumeFile),
        }
      : undefined;
    const response = await fetch('/api/careers/apply', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: document.getElementById('career-name').value.trim(),
        email: document.getElementById('career-email').value.trim(),
        phone: document.getElementById('career-phone').value.trim(),
        role: document.getElementById('career-role').value,
        note: document.getElementById('career-note').value.trim(),
        resume,
        privacyConsent: document.getElementById('career-consent').checked,
      }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(data?.message || `تعذر إرسال الطلب (HTTP ${response.status}).`);
    }
    careerStatus.textContent = data.emailNotificationSent
      ? `تم حفظ الطلب${data.resumeReceived ? ' والسيرة الذاتية' : ''} وإرسال إشعار البريد.`
      : `تم حفظ الطلب${data.resumeReceived ? ' والسيرة الذاتية' : ''} في قاعدة البيانات؛ إشعار البريد غير مهيأ حالياً.`;
    careerStatus.dataset.state = 'success';
    careerForm.reset();
  } catch (error) {
    console.error('Career application failed:', error);
    careerStatus.textContent = error instanceof TypeError
      ? 'تعذر الاتصال بالخادم؛ لم يتم إرسال الطلب.'
      : error.message;
    careerStatus.dataset.state = 'error';
  } finally {
    careerSubmit.disabled = false;
  }
}

async function submitStaffAccount(event) {
  event.preventDefault();
  const status = document.getElementById('staff-admin-status');
  superAdminAccessToken = document.getElementById('super-admin-token').value;
  const permissions = Object.fromEntries(
    [...document.querySelectorAll('[name="staff-permission"]')].map((checkbox) => [
      checkbox.value,
      checkbox.checked,
    ]),
  );
  status.textContent = 'جارٍ إنشاء حساب الموظف...';
  status.dataset.state = 'pending';
  try {
    const response = await fetch('/api/admin/staff-users', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'x-super-admin-token': superAdminAccessToken,
      },
      body: JSON.stringify({
        username: document.getElementById('staff-username').value.trim(),
        fullName: document.getElementById('staff-name').value.trim(),
        password: document.getElementById('staff-password').value,
        permissions,
      }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(data?.message || `تعذر إنشاء الموظف (HTTP ${response.status}).`);
    }
    status.textContent = `تم إنشاء حساب ${data.staff.full_name} بصلاحياته المحددة.`;
    status.dataset.state = 'success';
    document.getElementById('staff-create-form').reset();
    await loadStaffUsers();
  } catch (error) {
    console.error('Staff account creation failed:', error);
    status.textContent = error instanceof TypeError
      ? 'تعذر الاتصال بالخادم.'
      : error.message;
    status.dataset.state = 'error';
  }
}

async function loadStaffUsers() {
  const results = document.getElementById('staff-admin-results');
  const status = document.getElementById('staff-admin-status');
  if (!superAdminAccessToken) {
    status.textContent = 'أدخل رمز المالك الأعلى أولاً.';
    status.dataset.state = 'error';
    return;
  }
  try {
    const response = await fetch('/api/admin/staff-users', {
      headers: { Accept: 'application/json', 'x-super-admin-token': superAdminAccessToken },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true || !Array.isArray(data.staff)) {
      throw new Error(data?.message || `تعذر تحميل الموظفين (HTTP ${response.status}).`);
    }
    results.replaceChildren();
    for (const staff of data.staff) {
      const card = document.createElement('article');
      card.className = 'partner-card';
      const name = document.createElement('h4');
      name.textContent = `${staff.full_name} (@${staff.username})`;
      const detail = document.createElement('p');
      const permissions = Object.entries(staff.permissions || {})
        .filter(([, enabled]) => enabled)
        .map(([permission]) => permission)
        .join('، ') || 'بدون صلاحيات تشغيلية';
      detail.textContent = `الصلاحيات: ${permissions} · ${staff.is_active ? 'نشط' : 'موقوف'}`;
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'tool-button';
      toggle.textContent = staff.is_active ? 'إيقاف الحساب' : 'إعادة تفعيل الحساب';
      toggle.addEventListener('click', async () => {
        try {
          const updateResponse = await fetch(`/api/admin/staff-users/${encodeURIComponent(staff.id)}`, {
            method: 'PATCH',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
              'x-super-admin-token': superAdminAccessToken,
            },
            body: JSON.stringify({ isActive: !staff.is_active }),
          });
          const updateData = await updateResponse.json().catch(() => null);
          if (!updateResponse.ok || updateData?.success !== true) {
            throw new Error(updateData?.message || 'تعذر تحديث الحساب.');
          }
          await loadStaffUsers();
        } catch (error) {
          console.error('Staff status update failed:', error);
          status.textContent = error.message;
          status.dataset.state = 'error';
        }
      });
      card.append(name, detail, toggle);
      results.append(card);
    }
    status.textContent = `عدد حسابات الموظفين: ${data.staff.length}.`;
    status.dataset.state = 'success';
  } catch (error) {
    console.error('Staff account list request failed:', error);
    status.textContent = error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
    status.dataset.state = 'error';
  }
}

function renderStaffRecords(records, section) {
  const results = document.getElementById('staff-results');
  results.replaceChildren();
  if (records.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'لا توجد سجلات حالياً.';
    results.append(empty);
    return;
  }

  for (const record of records) {
    const card = document.createElement('article');
    card.className = 'partner-card';
    const title = document.createElement('h4');
    title.textContent =
      record.title || record.name || record.creatorName ||
      record.full_name || record.client_name || 'سجل';
    const detail = document.createElement('p');
    detail.textContent = [
      record.role,
      record.category,
      record.creatorName,
      record.caption,
      record.topic,
      record.location,
      record.status,
      record.created_at,
    ].filter(Boolean).join(' · ');
    card.append(title, detail);

    if (section === 'stories') {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'tool-button';
      pin.textContent = record.isPinned ? 'إلغاء تثبيت القصة' : 'تثبيت القصة VIP';
      pin.addEventListener('click', async () => {
        const updated = await requestStaffArea(
          `/api/staff/stories/${encodeURIComponent(record.id)}/pin`,
          'PATCH',
          { pinned: !record.isPinned },
        );
        if (updated?.success) {
          await requestStaffArea('/api/staff/stories', 'GET', null, 'stories');
          await loadStories();
        }
      });
      card.append(pin);
    }

    if (section === 'products') {
      const stock = document.createElement('input');
      stock.type = 'number';
      stock.min = '0';
      stock.step = '1';
      stock.value = String(record.stockQuantity);
      stock.setAttribute('aria-label', `المخزون الجديد للمنتج ${record.name}`);
      const update = document.createElement('button');
      update.type = 'button';
      update.className = 'tool-button';
      update.textContent = record.isActive ? 'تحديث المخزون / إيقاف' : 'تحديث المخزون / تفعيل';
      update.addEventListener('click', async () => {
        const updated = await requestStaffArea(
          `/api/staff/products/${encodeURIComponent(record.id)}`,
          'PATCH',
          { isActive: !record.isActive, stockQuantity: Number(stock.value) },
        );
        if (updated?.success) {
          await requestStaffArea('/api/staff/products', 'GET', null, 'products');
          await loadProducts();
        }
      });
      card.append(stock, update);
    }

    if (section === 'applications' && record.resume_name) {
      const resumeButton = document.createElement('button');
      resumeButton.type = 'button';
      resumeButton.className = 'tool-button';
      resumeButton.textContent = `تنزيل السيرة الذاتية: ${record.resume_name}`;
      resumeButton.addEventListener('click', async () => {
        try {
          const response = await fetch(
            `/api/staff/job-applications/${encodeURIComponent(record.id)}/resume`,
            { headers: { Authorization: `Bearer ${staffAccessToken}` } },
          );
          if (!response.ok) {
            const data = await response.json().catch(() => null);
            throw new Error(data?.message || `تعذر تنزيل الملف (HTTP ${response.status}).`);
          }
          const objectUrl = URL.createObjectURL(await response.blob());
          const download = document.createElement('a');
          download.href = objectUrl;
          download.download = record.resume_name;
          download.click();
          window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
        } catch (error) {
          console.error('Resume download failed:', error);
          document.getElementById('staff-status').textContent =
            error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
          document.getElementById('staff-status').dataset.state = 'error';
        }
      });
      card.append(resumeButton);
    }

    if (section === 'listings') {
      const reviewStatus = document.createElement('select');
      for (const value of ['قيد المراجعة', 'مقبول', 'مرفوض', 'منشور']) {
        addSelectOption(reviewStatus, value, value);
      }
      reviewStatus.value = ['قيد المراجعة', 'مقبول', 'مرفوض', 'منشور'].includes(record.status)
        ? record.status
        : 'قيد المراجعة';
      const save = document.createElement('button');
      save.type = 'button';
      save.className = 'tool-button';
      save.textContent = 'حفظ قرار المراجعة';
      save.addEventListener('click', async () => {
        await requestStaffArea(
          `/api/staff/listings/${encodeURIComponent(record.id)}`,
          'PATCH',
          { status: reviewStatus.value },
        );
        await requestStaffArea('/api/staff/listings', 'GET', null, 'listings');
      });
      card.append(reviewStatus, save);
    }
    results.append(card);
  }
}

async function requestStaffArea(url, method = 'GET', payload = null, section = '') {
  const status = document.getElementById('staff-status');
  try {
    const response = await fetch(url, {
      method,
      headers: {
        Accept: 'application/json',
        ...(payload ? { 'Content-Type': 'application/json' } : {}),
        Authorization: `Bearer ${staffAccessToken}`,
      },
      ...(payload ? { body: JSON.stringify(payload) } : {}),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(data?.message || `تعذر إكمال العملية (HTTP ${response.status}).`);
    }
    if (section) {
      const records = data.applications || data.requests || data.listings || data.customers || [];
      renderStaffRecords(records, section);
      status.textContent = `تم تحميل ${records.length} سجل.`;
      status.dataset.state = 'success';
    }
    return data;
  } catch (error) {
    console.error('Staff operation failed:', error);
    status.textContent = error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
    status.dataset.state = 'error';
    return null;
  }
}

async function signInStaff(event) {
  event.preventDefault();
  const status = document.getElementById('staff-status');
  try {
    const response = await fetch('/api/staff/login', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: document.getElementById('staff-login-username').value.trim(),
        password: document.getElementById('staff-login-password').value,
      }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true || typeof data.accessToken !== 'string') {
      throw new Error(data?.message || `تعذر تسجيل الدخول (HTTP ${response.status}).`);
    }
    staffAccessToken = data.accessToken;
    document.getElementById('staff-login-form').hidden = true;
    document.getElementById('staff-console').hidden = false;
    document.getElementById('staff-session-label').textContent =
      `مرحباً ${data.staff.fullName} — صلاحيات الوصول محدودة حسب التفويض.`;
    const tools = document.getElementById('staff-tools');
    tools.replaceChildren();
    const areas = [
      ['recruitment', 'طلبات التوظيف', '/api/staff/job-applications', 'applications'],
      ['manageRequests', 'الطلبات والمواعيد', '/api/staff/requests', 'requests'],
      ['reviewListings', 'مراجعة الإعلانات', '/api/staff/listings', 'listings'],
      ['crm', 'متابعة العملاء', '/api/staff/crm', 'customers'],
      ['manageProducts', 'إدارة المنتجات', '/api/staff/products', 'products'],
      ['manageStories', 'إدارة القصص', '/api/staff/stories', 'stories'],
    ];
    for (const [permission, label, url, key] of areas) {
      if (data.staff.permissions[permission] !== true) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'market-tab';
      button.textContent = label;
      button.addEventListener('click', () => {
        document.getElementById('staff-crm-form').hidden = permission !== 'crm';
        requestStaffArea(url, 'GET', null, key);
      });
      tools.append(button);
    }
    document.getElementById('staff-crm-form').hidden =
      data.staff.permissions.crm !== true;
    document.getElementById('product-create-details').hidden =
      data.staff.permissions.manageProducts !== true;
    status.textContent = 'تم تسجيل الدخول؛ صلاحياتك محددة من الإدارة.';
    status.dataset.state = 'success';
  } catch (error) {
    console.error('Staff sign-in failed:', error);
    status.textContent = error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
    status.dataset.state = 'error';
  }
}

async function submitCrmFollowup(event) {
  event.preventDefault();
  const data = await requestStaffArea('/api/staff/crm', 'POST', {
    fullName: document.getElementById('crm-name').value.trim(),
    phone: document.getElementById('crm-phone').value.trim(),
    status: document.getElementById('crm-status').value,
    note: document.getElementById('crm-note').value.trim(),
    privacyConsent: document.getElementById('crm-consent').checked,
  });
  if (data?.success) {
    document.getElementById('staff-crm-form').reset();
    await requestStaffArea('/api/staff/crm', 'GET', null, 'customers');
  }
}

function updateLiveStatus(message, state = '') {
  const status = document.getElementById('live-room-status');
  status.textContent = message;
  status.dataset.state = state;
}

function addLiveChatMessage(sender, text) {
  const entry = document.createElement('p');
  entry.textContent = `${sender}: ${text}`;
  document.getElementById('live-chat-log').append(entry);
}

function getLiveRoomId(value) {
  const trimmed = value.trim();
  try {
    const url = new URL(trimmed, window.location.origin);
    const fromUrl = url.searchParams.get('live');
    if (fromUrl && /^[a-f0-9]{64}$/.test(fromUrl)) return fromUrl;
  } catch (error) {
    console.warn('Live invite URL could not be parsed:', error);
  }
  return /^[a-f0-9]{64}$/.test(trimmed) ? trimmed : null;
}

function ensureLivePeerConnection(peerId) {
  if (livePeerConnections.has(peerId)) return livePeerConnections.get(peerId);
  if (!liveSocket || typeof RTCPeerConnection !== 'function') {
    throw new Error('هذا المتصفح لا يدعم اتصال WebRTC المطلوب.');
  }

  const peer = {
    connection: new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
    }),
    pendingCandidates: [],
  };
  livePeerConnections.set(peerId, peer);
  if (liveLocalStream) {
    for (const track of liveLocalStream.getTracks()) {
      peer.connection.addTrack(track, liveLocalStream);
    }
  }
  peer.connection.onicecandidate = (event) => {
    if (event.candidate && liveSocket?.connected) {
      liveSocket.emit('live_signal', {
        targetId: peerId,
        signal: event.candidate.toJSON(),
      });
    }
  };
  peer.connection.ontrack = (event) => {
    const remoteVideo = document.getElementById('live-remote-video');
    if (event.streams[0]) remoteVideo.srcObject = event.streams[0];
  };
  peer.connection.onnegotiationneeded = async () => {
    if (
      !liveSocket?.connected ||
      liveSocket.id.localeCompare(peerId) > 0 ||
      peer.connection.signalingState !== 'stable'
    ) return;
    try {
      await peer.connection.setLocalDescription();
      liveSocket.emit('live_signal', {
        targetId: peerId,
        signal: peer.connection.localDescription.toJSON(),
      });
    } catch (error) {
      console.error('WebRTC offer creation failed:', error);
      updateLiveStatus('تعذر بدء تفاوض الاتصال؛ تحقق من أذونات الكاميرا والشبكة.', 'error');
    }
  };
  peer.connection.onconnectionstatechange = () => {
    if (peer.connection.connectionState === 'connected') {
      updateLiveStatus('تم الاتصال المباشر بين الطرفين.', 'success');
    } else if (['failed', 'disconnected'].includes(peer.connection.connectionState)) {
      updateLiveStatus(
        'تعذر الوصول للطرف الآخر مباشرة؛ قد تتطلب الشبكة خادم TURN.',
        'error',
      );
    }
  };
  return peer;
}

async function handleLiveSignal({ from, signal }) {
  try {
    const peer = ensureLivePeerConnection(from);
    if (signal.type === 'offer') {
      await peer.connection.setRemoteDescription(signal);
      for (const candidate of peer.pendingCandidates.splice(0)) {
        await peer.connection.addIceCandidate(candidate);
      }
      await peer.connection.setLocalDescription();
      liveSocket.emit('live_signal', {
        targetId: from,
        signal: peer.connection.localDescription.toJSON(),
      });
    } else if (signal.type === 'answer') {
      await peer.connection.setRemoteDescription(signal);
      for (const candidate of peer.pendingCandidates.splice(0)) {
        await peer.connection.addIceCandidate(candidate);
      }
    } else if (typeof signal.candidate === 'string') {
      const candidate = new RTCIceCandidate(signal);
      if (peer.connection.remoteDescription) {
        await peer.connection.addIceCandidate(candidate);
      } else {
        peer.pendingCandidates.push(candidate);
      }
    }
  } catch (error) {
    console.error('WebRTC signal handling failed:', error);
    updateLiveStatus('تعذر إنشاء اتصال الفيديو؛ أعد المحاولة أو تحقق من أذونات المتصفح.', 'error');
  }
}

function connectLiveRoom(roomId) {
  if (typeof window.io !== 'function') {
    updateLiveStatus('مكتبة الاتصال المباشر غير متاحة من الخادم.', 'error');
    return;
  }
  if (liveSocket || liveLocalStream) leaveLiveRoom();
  liveRoomId = roomId;
  document.getElementById('live-controls').hidden = false;
  document.getElementById('live-chat-log').replaceChildren();
  const inviteUrl = new URL(window.location.href);
  inviteUrl.searchParams.set('live', roomId);
  inviteUrl.hash = 'live-section';
  document.getElementById('live-invite-link').value = inviteUrl.href;
  liveSocket = window.io({
    auth: { liveRoomId: roomId },
    reconnection: true,
    reconnectionAttempts: 5,
  });
  liveSocket.on('connect', () => {
    liveSocket.emit('start_realtime_stream', { propertyId: roomId });
    updateLiveStatus('اتصلت بالغرفة؛ بانتظار الطرف الآخر أو تشغيل الكاميرا...', 'pending');
  });
  liveSocket.on('connect_error', (error) => {
    console.error('Live room connection failed:', error);
    updateLiveStatus('رابط المعاينة غير صالح أو انتهت صلاحيته.', 'error');
  });
  liveSocket.on('live_stream_joined', () => {
    updateLiveStatus('انضممت إلى غرفة المعاينة. شارك الرابط مع الطرف الآخر.', 'success');
  });
  liveSocket.on('live_peers', (peers) => {
    for (const peerId of peers) ensureLivePeerConnection(peerId);
  });
  liveSocket.on('live_peer_joined', ({ socketId }) => {
    ensureLivePeerConnection(socketId);
  });
  liveSocket.on('live_signal', handleLiveSignal);
  liveSocket.on('live_chat_received', ({ sender, text }) => {
    addLiveChatMessage(sender, text);
  });
  liveSocket.on('realtime_error', ({ message }) => {
    updateLiveStatus(message || 'حدث خطأ في غرفة المعاينة.', 'error');
  });
}

async function createLiveRoom() {
  const status = document.getElementById('live-room-status');
  status.textContent = 'جارٍ إنشاء غرفة مؤقتة...';
  status.dataset.state = 'pending';
  try {
    const response = await fetch('/api/live/rooms', {
      method: 'POST',
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true || !/^[a-f0-9]{64}$/.test(data.roomId)) {
      throw new Error(data?.message || `تعذر إنشاء غرفة المعاينة (HTTP ${response.status}).`);
    }
    document.getElementById('live-join-link').value = data.roomId;
    connectLiveRoom(data.roomId);
    document.getElementById('live-section').scrollIntoView({ behavior: 'smooth' });
  } catch (error) {
    console.error('Live room creation failed:', error);
    updateLiveStatus(error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message, 'error');
  }
}

function joinLiveRoom() {
  const roomId = getLiveRoomId(document.getElementById('live-join-link').value);
  if (!roomId) {
    updateLiveStatus('أدخل رابط دعوة صحيحاً أو رمز غرفة صالحاً.', 'error');
    return;
  }
  connectLiveRoom(roomId);
}

async function startLiveCamera() {
  try {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('الكاميرا والميكروفون يحتاجان متصفحاً آمناً يدعم WebRTC.');
    }
    liveLocalStream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: { facingMode: 'environment' },
    });
    document.getElementById('live-local-video').srcObject = liveLocalStream;
    for (const peer of livePeerConnections.values()) {
      for (const track of liveLocalStream.getTracks()) {
        peer.connection.addTrack(track, liveLocalStream);
      }
    }
    updateLiveStatus('الكاميرا والميكروفون يعملان. شارك رابط الغرفة مع الطرف الآخر.', 'success');
  } catch (error) {
    console.error('Unable to start the live camera:', error);
    updateLiveStatus(error instanceof Error ? error.message : 'تعذر تشغيل الكاميرا.', 'error');
  }
}

function leaveLiveRoom() {
  for (const peer of livePeerConnections.values()) peer.connection.close();
  livePeerConnections.clear();
  liveLocalStream?.getTracks().forEach((track) => track.stop());
  liveLocalStream = null;
  liveSocket?.disconnect();
  liveSocket = null;
  liveRoomId = null;
  document.getElementById('live-local-video').srcObject = null;
  document.getElementById('live-remote-video').srcObject = null;
  document.getElementById('live-controls').hidden = true;
  updateLiveStatus('انتهى الاتصال من هذا الجهاز.');
}

async function sendLiveChatMessage(event) {
  event.preventDefault();
  if (!liveSocket?.connected || !liveRoomId) {
    updateLiveStatus('انضم إلى غرفة المعاينة قبل إرسال الرسائل.', 'error');
    return;
  }
  const input = document.getElementById('live-chat-input');
  liveSocket.emit('send_live_chat_message', {
    propertyId: liveRoomId,
    senderName: document.getElementById('live-sender-name').value.trim() || 'زائر',
    messageText: input.value.trim(),
  });
  input.value = '';
}

async function copyLiveInviteLink() {
  try {
    await navigator.clipboard.writeText(document.getElementById('live-invite-link').value);
    updateLiveStatus('تم نسخ رابط الدعوة.');
  } catch (error) {
    console.error('Could not copy live invite URL:', error);
    updateLiveStatus('تعذر النسخ تلقائياً؛ حدّد رابط الدعوة وانسخه يدوياً.', 'error');
  }
}

function restoreLiveRoomFromUrl() {
  const roomId = new URLSearchParams(window.location.search).get('live');
  if (roomId && /^[a-f0-9]{64}$/.test(roomId)) connectLiveRoom(roomId);
}

async function signOutStaff() {
  if (staffAccessToken) {
    await fetch('/api/staff/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${staffAccessToken}` },
    });
  }
  staffAccessToken = null;
  document.getElementById('staff-console').hidden = true;
  document.getElementById('staff-login-form').hidden = false;
  document.getElementById('product-create-details').hidden = true;
  document.getElementById('staff-results').replaceChildren();
  document.getElementById('staff-status').textContent = 'تم تسجيل الخروج.';
}

function storyMediaUrl(story) {
  return `/api/stories/${encodeURIComponent(story.shareToken)}/media`;
}

function renderStoriesBar() {
  const bar = document.getElementById('stories-bar');
  bar.replaceChildren();
  const groups = new Map();
  for (const story of storyItems) {
    const key = story.creatorName || 'VIP';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(story);
  }
  for (const [creator, stories] of groups) {
    const bubble = document.createElement('button');
    bubble.type = 'button';
    bubble.className = 'story-bubble';
    bubble.setAttribute('role', 'listitem');
    bubble.setAttribute('aria-label', `${creator} — ${stories.length} قصة`);
    const preview = document.createElement(
      stories[0].contentType.startsWith('video/') ? 'video' : 'img',
    );
    preview.src = storyMediaUrl(stories[0]);
    preview.alt = stories[0].caption || `قصة ${creator}`;
    if (preview instanceof HTMLVideoElement) preview.muted = true;
    const name = document.createElement('span');
    name.textContent = `${creator}${stories.some((story) => story.isPinned) ? ' ★' : ''}`;
    bubble.append(preview, name);
    bubble.addEventListener('click', () => openStoryGroup(stories));
    bar.append(bubble);
  }
  if (groups.size === 0) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'لا توجد قصص نشطة بعد. كن أول من ينشر قصة.';
    bar.append(empty);
  }
}

async function restoreSharedStoryFromUrl() {
  const token = window.location.pathname.match(/^\/stories\/([a-f0-9]{64})\/?$/)?.[1];
  if (!token) return;
  try {
    const response = await fetch(`/api/stories/${encodeURIComponent(token)}`, {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(data?.message || 'انتهت القصة أو لم تعد متاحة.');
    }
    const story = data.story;
    storyItems = [story, ...storyItems.filter((item) => item.shareToken !== token)];
    openStoryGroup([story]);
    document.getElementById('stories-section').scrollIntoView({ behavior: 'smooth' });
  } catch (error) {
    console.error('Shared VIP story could not be opened:', error);
    const status = document.getElementById('stories-status');
    status.textContent = error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
    status.dataset.state = 'error';
  }
}

async function loadStories() {
  const status = document.getElementById('stories-status');
  try {
    const response = await fetch('/api/stories', {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true || !Array.isArray(data.stories)) {
      throw new Error(data?.message || `تعذر تحميل القصص (HTTP ${response.status}).`);
    }
    storyItems = data.stories;
    renderStoriesBar();
    status.textContent = `قصص نشطة: ${storyItems.length}.`;
  } catch (error) {
    console.error('VIP stories request failed:', error);
    status.textContent = error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
    status.dataset.state = 'error';
  }
}

function stopStoryProgress() {
  if (storyProgressTimer !== null) window.clearTimeout(storyProgressTimer);
  if (storyProgressAnimation !== null) window.cancelAnimationFrame(storyProgressAnimation);
  storyProgressTimer = null;
  storyProgressAnimation = null;
}

function scheduleStoryProgress() {
  stopStoryProgress();
  storyProgressStartedAt = performance.now();
  const progress = document.getElementById('story-progress');
  const animate = () => {
    const elapsed = performance.now() - storyProgressStartedAt;
    const currentWidth = Math.min(100, (elapsed / storyProgressRemainingMs) * 100);
    progress.style.width = `${currentWidth}%`;
    if (currentWidth < 100) {
      storyProgressAnimation = window.requestAnimationFrame(animate);
    }
  };
  storyProgressAnimation = window.requestAnimationFrame(animate);
  storyProgressTimer = window.setTimeout(
    showNextStory,
    storyProgressRemainingMs,
  );
}

function showStoryAt(index) {
  if (index < 0 || index >= activeStoryGroup.length) {
    closeStoryViewer();
    return;
  }
  activeStoryIndex = index;
  storyProgressRemainingMs = 8000;
  const story = activeStoryGroup[activeStoryIndex];
  const content = document.getElementById('story-content');
  content.replaceChildren();
  const media = document.createElement(
    story.contentType.startsWith('video/') ? 'video' : 'img',
  );
  media.src = storyMediaUrl(story);
  if (media instanceof HTMLVideoElement) {
    media.autoplay = true;
    media.controls = true;
    media.playsInline = true;
    media.addEventListener('ended', showNextStory, { once: true });
    media.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(media.duration) && media.duration > 0) {
        storyProgressRemainingMs = Math.min(30000, media.duration * 1000);
        scheduleStoryProgress();
      }
    }, { once: true });
  } else {
    media.alt = `قصة ${story.creatorName}`;
  }
  content.append(media);
  document.getElementById('story-viewer-caption').textContent =
    `${story.creatorName}${story.isPinned ? ' ★ قصة مثبتة' : ''}${story.caption ? ` — ${story.caption}` : ''}`;
  document.getElementById('story-progress').style.width = '0%';
  scheduleStoryProgress();
}

function openStoryGroup(stories, index = 0) {
  activeStoryGroup = stories;
  const dialog = document.getElementById('story-viewer');
  if (!dialog.open) dialog.showModal();
  showStoryAt(index);
}

function closeStoryViewer() {
  stopStoryProgress();
  const dialog = document.getElementById('story-viewer');
  if (dialog.open) dialog.close();
  document.getElementById('story-content').replaceChildren();
  activeStoryGroup = [];
  activeStoryIndex = 0;
}

function showNextStory() {
  showStoryAt(activeStoryIndex + 1);
}

function getStoryShareUrl() {
  const story = activeStoryGroup[activeStoryIndex];
  if (!story) return '';
  return new URL(`/stories/${story.shareToken}`, window.location.origin).href;
}

async function shareStory(method) {
  const story = activeStoryGroup[activeStoryIndex];
  const url = getStoryShareUrl();
  if (!story || !url) return;
  const text = `شاهد قصة ${story.creatorName} على بورصة العالمي VIP`;
  const encoded = encodeURIComponent(`${text} ${url}`);
  const targets = {
    whatsapp: `https://wa.me/?text=${encoded}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    snapchat: `https://www.snapchat.com/scan?attachmentUrl=${encodeURIComponent(url)}`,
    instagram: 'https://www.instagram.com/',
  };
  if (method === 'copy') {
    await copyText(url, 'تم نسخ رابط القصة المباشر.');
    return;
  }
  if (method === 'native' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: text, text, url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
      console.error('Native story sharing failed:', error);
    }
  }
  if (method === 'native') {
    await copyText(url, 'المشاركة غير مدعومة هنا؛ نُسخ الرابط المباشر.');
    return;
  }
  window.open(targets[method], '_blank', 'noopener,noreferrer');
}

async function submitStory(event) {
  event.preventDefault();
  const status = document.getElementById('stories-status');
  const submit = document.getElementById('story-submit');
  const file = document.getElementById('story-media').files[0];
  if (
    !file ||
    !['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm'].includes(file.type) ||
    file.size > 5 * 1024 * 1024
  ) {
    status.textContent = 'اختر صورة أو فيديو مدعوماً لا يتجاوز 5 ميغابايت.';
    status.dataset.state = 'error';
    return;
  }

  submit.disabled = true;
  status.textContent = 'جارٍ نشر القصة...';
  status.dataset.state = 'pending';
  try {
    const response = await fetch('/api/stories', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        creatorName: document.getElementById('story-creator-name').value.trim(),
        caption: document.getElementById('story-caption').value.trim(),
        media: { name: file.name, contentType: file.type, data: await fileAsBase64(file) },
      }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(data?.message || `تعذر نشر القصة (HTTP ${response.status}).`);
    }
    document.getElementById('story-form').reset();
    status.textContent = data.message;
    status.dataset.state = 'success';
    await loadStories();
    const group = storyItems.filter((story) => story.creatorName === data.story.creatorName);
    openStoryGroup(group, group.findIndex((story) => story.shareToken === data.story.shareToken));
  } catch (error) {
    console.error('VIP story publish failed:', error);
    status.textContent = error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
    status.dataset.state = 'error';
  } finally {
    submit.disabled = false;
  }
}

async function loadProducts() {
  const results = document.getElementById('products-results');
  try {
    const response = await fetch('/api/products', {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true || !Array.isArray(data.products)) {
      throw new Error(data?.message || `تعذر تحميل المنتجات (HTTP ${response.status}).`);
    }
    renderProducts(data.products);
  } catch (error) {
    console.error('Affiliate products request failed:', error);
    results.replaceChildren();
    const status = document.createElement('p');
    status.className = 'listing-status';
    status.dataset.state = 'error';
    status.textContent = error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
    results.append(status);
  }
}

function renderProducts(products) {
  const results = document.getElementById('products-results');
  const categoryFilter = document.getElementById('product-category-filter').value;
  results.replaceChildren();
  const filtered = products.filter((product) =>
    !categoryFilter || product.category === categoryFilter ||
    product.customCategory === categoryFilter,
  );
  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = categoryFilter
      ? 'لا توجد منتجات ضمن هذا التصنيف حالياً.'
      : 'لا توجد منتجات منشورة حالياً.';
    results.append(empty);
    return;
  }
  const formatter = new Intl.NumberFormat('ar-SA', { maximumFractionDigits: 2 });
  for (const product of filtered) {
    const card = document.createElement('article');
    card.className = 'product-card';
    const gallery = document.createElement('div');
    gallery.className = 'product-gallery';
    for (const imageData of product.media || []) {
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.alt = product.name;
      image.src = `/api/products/${encodeURIComponent(product.id)}/media/${encodeURIComponent(imageData.id)}`;
      gallery.append(image);
    }
    const title = document.createElement('h3');
    title.textContent = product.name;
    const category = document.createElement('span');
    category.className = 'listing-kind-badge';
    category.textContent = product.customCategory || product.category;
    const price = document.createElement('p');
    price.textContent = `السعر: ${formatter.format(Number(product.price))} ريال`;
    const commission = document.createElement('p');
    commission.textContent = product.commissionType === 'percent'
      ? `عمولة المسوق: ${formatter.format(Number(product.commissionValue))}%`
      : `عمولة المسوق: ${formatter.format(Number(product.commissionValue))} ريال`;
    const grossCommission = product.commissionType === 'percent'
      ? Number(product.price) * Number(product.commissionValue) / 100
      : Number(product.commissionValue);
    const platformShare = document.createElement('p');
    platformShare.textContent =
      `حصة المنصة التقديرية من العمولة: ${formatter.format(grossCommission * Number(product.platformCommissionPercent || 0) / 100)} ريال`;
    const stock = document.createElement('p');
    stock.textContent = `المخزون: ${formatter.format(product.stockQuantity)} · البائع: ${product.sellerName}`;
    const description = document.createElement('p');
    description.textContent = product.description || '';
    const variations = document.createElement('p');
    variations.textContent = [
      product.sizes?.length ? `المقاسات: ${product.sizes.join('، ')}` : '',
      product.colors?.length ? `الألوان: ${product.colors.join('، ')}` : '',
      `الشحن: ${(product.shippingOptions || []).join('، ')}`,
      product.shippingCarriers?.length ? `شركات التوصيل: ${product.shippingCarriers.join('، ')}` : '',
      product.paymentOptions?.length ? `الدفع لدى التاجر: ${product.paymentOptions.join('، ')}` : '',
    ].filter(Boolean).join(' · ');
    const actions = document.createElement('div');
    actions.className = 'product-actions';
    const digits = String(product.sellerPhone).replace(/\D/g, '');
    const international = digits.startsWith('0') ? `966${digits.slice(1)}` : digits;
    const phone = document.createElement('a');
    phone.className = 'tool-button';
    phone.href = `tel:${product.sellerPhone}`;
    phone.textContent = 'اتصال';
    const whatsapp = document.createElement('a');
    whatsapp.className = 'tool-button';
    whatsapp.href = `https://wa.me/${international}?text=${encodeURIComponent(`مرحباً ${product.sellerName}، أود الاستفسار عن ${product.name}`)}`;
    whatsapp.target = '_blank';
    whatsapp.rel = 'noopener noreferrer';
    whatsapp.textContent = 'واتساب';
    const message = document.createElement('a');
    message.className = 'tool-button';
    message.href = `sms:${product.sellerPhone}?body=${encodeURIComponent(`مرحباً، أود الاستفسار عن ${product.name}`)}`;
    message.textContent = 'رسالة';
    const meeting = document.createElement('button');
    meeting.className = 'tool-button';
    meeting.type = 'button';
    meeting.textContent = 'اجتماع مرئي';
    meeting.addEventListener('click', () => createSellerMeeting(product));
    actions.append(phone, whatsapp, message, meeting);
    const sellerPage = document.createElement('a');
    sellerPage.className = 'tool-button';
    sellerPage.href = `/seller.html?id=${encodeURIComponent(product.id)}`;
    sellerPage.textContent = 'صفحة التاجر';
    actions.append(sellerPage);
    const storeLink = createExternalLink('زيارة متجر التاجر', product.sellerStoreUrl);
    if (storeLink) actions.append(storeLink);
    for (const [index, profileUrl] of (product.socialLinks || []).entries()) {
      const profileLink = createExternalLink(`حساب التاجر ${index + 1}`, profileUrl);
      if (profileLink) actions.append(profileLink);
    }
    card.append(gallery, category, title, price, commission, platformShare, stock, variations, description, actions);
    results.append(card);
  }
}

async function createSellerMeeting(product) {
  try {
    const response = await fetch('/api/live/rooms', { method: 'POST' });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(data?.message || 'تعذر إنشاء رابط الاجتماع.');
    }
    const inviteUrl = new URL(window.location.href);
    inviteUrl.searchParams.set('live', data.roomId);
    inviteUrl.hash = 'live-section';
    const phone = String(product.sellerPhone).replace(/\D/g, '');
    const international = phone.startsWith('0') ? `966${phone.slice(1)}` : phone;
    window.open(
      `https://wa.me/${international}?text=${encodeURIComponent(`للاجتماع المرئي حول ${product.name}: ${inviteUrl.href}`)}`,
      '_blank',
      'noopener,noreferrer',
    );
    connectLiveRoom(data.roomId);
    document.getElementById('live-section').scrollIntoView({ behavior: 'smooth' });
  } catch (error) {
    console.error('Seller meeting creation failed:', error);
    document.getElementById('product-status').textContent =
      error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
  }
}

async function renderProductImagePreview(files) {
  const preview = document.getElementById('product-image-preview');
  for (const url of productImageUrls) URL.revokeObjectURL(url);
  productImageUrls = [];
  productImageFiles = [...files].filter((file) =>
    ['image/jpeg', 'image/png', 'image/webp'].includes(file.type) &&
    file.size > 0 && file.size <= 3 * 1024 * 1024,
  ).slice(0, 5);
  preview.replaceChildren();
  for (const file of productImageFiles) {
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    const url = URL.createObjectURL(file);
    productImageUrls.push(url);
    image.src = url;
    image.alt = file.name;
    const caption = document.createElement('figcaption');
    caption.textContent = file.name;
    figure.append(image, caption);
    preview.append(figure);
  }
  if (productImageFiles.length !== files.length) {
    document.getElementById('product-status').textContent =
      'تُقبل حتى 5 صور JPEG أو PNG أو WebP، بحد 3 ميغابايت للصورة.';
  }
}

async function submitAffiliateProduct(event) {
  event.preventDefault();
  if (!staffAccessToken) {
    document.getElementById('product-status').textContent = 'سجّل الدخول بصلاحية إدارة المنتجات أولاً.';
    return;
  }
  const customCategory = document.getElementById('product-custom-category').value.trim();
  const images = await Promise.all(productImageFiles.map(async (file) => ({
    name: file.name,
    contentType: file.type,
    data: await fileAsBase64(file),
  })));
  const payload = {
    name: document.getElementById('product-name').value.trim(),
    category: document.getElementById('product-category').value,
    customCategory: customCategory || undefined,
    description: document.getElementById('product-description').value.trim(),
    price: Number(document.getElementById('product-price').value),
    commissionType: document.getElementById('product-commission-type').value,
    commissionValue: Number(document.getElementById('product-commission-value').value),
    sizes: document.getElementById('product-sizes').value.split(',').map((value) => value.trim()).filter(Boolean),
    colors: document.getElementById('product-colors').value.split(',').map((value) => value.trim()).filter(Boolean),
    stockQuantity: Number(document.getElementById('product-stock').value),
    shippingOptions: [...document.querySelectorAll('[name="product-shipping"]:checked')].map((input) => input.value),
    shippingCarriers: [...document.querySelectorAll('[name="product-carrier"]:checked')].map((input) => input.value),
    paymentOptions: [...document.querySelectorAll('[name="product-payment"]:checked')].map((input) => input.value),
    sellerStoreUrl: document.getElementById('product-store-url').value.trim(),
    socialLinks: document.getElementById('product-social-links').value.split(',').map((value) => value.trim()).filter(Boolean),
    platformCommissionPercent: Number(document.getElementById('product-platform-share').value),
    sellerName: document.getElementById('product-seller-name').value.trim(),
    sellerPhone: document.getElementById('product-seller-phone').value.trim(),
    images,
  };
  const submit = document.getElementById('product-submit');
  const status = document.getElementById('product-status');
  submit.disabled = true;
  status.textContent = 'جارٍ حفظ المنتج في قاعدة البيانات...';
  status.dataset.state = 'pending';
  try {
    const response = await fetch('/api/staff/products', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${staffAccessToken}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(data?.message || `تعذر حفظ المنتج (HTTP ${response.status}).`);
    }
    document.getElementById('product-form').reset();
    productImageFiles = [];
    document.getElementById('product-image-preview').replaceChildren();
    status.textContent = data.message;
    status.dataset.state = 'success';
    await loadProducts();
    await requestStaffArea('/api/staff/products', 'GET', null, 'products');
  } catch (error) {
    console.error('Affiliate product save failed:', error);
    status.textContent = error instanceof TypeError ? 'تعذر الاتصال بالخادم.' : error.message;
    status.dataset.state = 'error';
  } finally {
    submit.disabled = false;
  }
}

const inviteMessage =
  'أدعوك لاكتشاف بورصة العالمي الدولية للأصول والعقارات VIP للعقارات والمنتجات والفرص الاستثمارية. تابع الرابط: ';

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById('invite-status').textContent = successMessage;
    document.getElementById('invite-status').dataset.state = 'success';
  } catch (error) {
    console.error('Clipboard operation failed:', error);
    document.getElementById('invite-status').textContent =
      'تعذر النسخ تلقائياً؛ حدّد الرابط أو النص وانسخه يدوياً.';
    document.getElementById('invite-status').dataset.state = 'error';
  }
}

function getInviteText() {
  return `${inviteMessage}${window.location.origin}`;
}

async function pickInviteContacts() {
  const status = document.getElementById('invite-status');
  if (!('contacts' in navigator) || typeof navigator.contacts?.select !== 'function') {
    status.textContent = 'اختيار جهات الاتصال غير مدعوم في هذا المتصفح؛ استخدم نسخ الدعوة أو المشاركة.';
    status.dataset.state = 'error';
    return;
  }
  try {
    const contacts = await navigator.contacts.select(['name', 'tel'], { multiple: true });
    const actions = document.getElementById('invite-contact-actions');
    actions.replaceChildren();
    for (const contact of contacts) {
      for (const telephone of contact.tel || []) {
        const digits = telephone.replace(/\D/g, '');
        if (digits.length < 7) continue;
        const name = contact.name?.[0] || telephone;
        const whatsapp = document.createElement('a');
        whatsapp.className = 'tool-button';
        whatsapp.href = `https://wa.me/${digits}?text=${encodeURIComponent(`${getInviteText()} — مرحباً ${name}`)}`;
        whatsapp.target = '_blank';
        whatsapp.rel = 'noopener noreferrer';
        whatsapp.textContent = `WhatsApp · ${name}`;
        const sms = document.createElement('a');
        sms.className = 'tool-button';
        sms.href = `sms:${telephone}?body=${encodeURIComponent(`${getInviteText()} — مرحباً ${name}`)}`;
        sms.textContent = `SMS · ${name}`;
        actions.append(whatsapp, sms);
      }
    }
    actions.hidden = actions.childElementCount === 0;
    status.textContent = actions.hidden
      ? 'لم تتوفر أرقام هاتف ضمن جهات الاتصال المختارة.'
      : 'اختر قناة الإرسال؛ لن تُرسل البيانات إلى الخادم.';
    status.dataset.state = actions.hidden ? 'error' : 'success';
  } catch (error) {
    if (error.name === 'AbortError') return;
    console.error('Contact picker failed:', error);
    status.textContent = 'تعذر فتح جهات الاتصال؛ تحقق من أذونات المتصفح.';
    status.dataset.state = 'error';
  }
}

async function shareInvite() {
  const text = getInviteText();
  try {
    if (typeof navigator.share === 'function') {
      await navigator.share({ title: 'دعوة بورصة العالمي VIP', text, url: window.location.origin });
      document.getElementById('invite-status').textContent = 'تم فتح قائمة المشاركة.';
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  } catch (error) {
    if (error.name === 'AbortError') return;
    console.error('Invite share failed:', error);
    document.getElementById('invite-status').textContent = 'تعذرت مشاركة الدعوة.';
  }
}

function getIntlLocale() {
  return ({
    ar: 'ar-SA',
    en: 'en-US',
    fr: 'fr-FR',
    es: 'es-ES',
    tr: 'tr-TR',
    ur: 'ur-PK',
    zh: 'zh-CN',
  })[currentUiLanguage] || 'ar-SA';
}

function updateLiveClock() {
  const now = new Date();
  const locale = getIntlLocale();
  document.getElementById('live-clock').textContent = new Intl.DateTimeFormat(locale, {
    timeZone: 'Asia/Riyadh',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(now);
  const gregorian = new Intl.DateTimeFormat(locale, {
    timeZone: 'Asia/Riyadh',
    dateStyle: 'medium',
  }).format(now);
  let hijri = '';
  try {
    hijri = new Intl.DateTimeFormat(`${locale}-u-ca-islamic-umalqura`, {
      timeZone: 'Asia/Riyadh',
      dateStyle: 'medium',
    }).format(now);
  } catch (error) {
    console.warn('Hijri calendar is not supported in this browser:', error);
  }
  document.getElementById('live-date').textContent = hijri
    ? `${gregorian} · ${hijri}`
    : gregorian;
}

async function updateWeather() {
  const selectedCity = weatherCitySelect.selectedOptions[0];
  if (!selectedCity) return;
  const requestSequence = ++weatherRequestSequence;
  const latitude = selectedCity.dataset.latitude;
  const longitude = selectedCity.dataset.longitude;
  const status = document.getElementById('weather-status');
  status.textContent = 'جارٍ تحميل الطقس...';
  try {
    const query = new URLSearchParams({
      latitude,
      longitude,
      current: 'temperature_2m,weather_code',
      timezone: 'Asia/Riyadh',
    });
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`);
    const data = await response.json();
    if (requestSequence !== weatherRequestSequence) return;
    if (!response.ok || !Number.isFinite(data?.current?.temperature_2m)) {
      throw new Error('تعذر جلب بيانات الطقس.');
    }
    const weatherDescriptions = {
      0: 'سماء صافية',
      1: 'غائم جزئياً',
      2: 'غائم جزئياً',
      3: 'غائم',
      45: 'ضباب',
      48: 'ضباب متجمد',
      51: 'رذاذ خفيف',
      53: 'رذاذ',
      55: 'رذاذ كثيف',
      61: 'مطر خفيف',
      63: 'مطر',
      65: 'مطر غزير',
      71: 'ثلوج خفيفة',
      73: 'ثلوج',
      75: 'ثلوج كثيفة',
      80: 'زخات مطر',
      81: 'زخات مطر',
      82: 'زخات مطر غزيرة',
      95: 'عواصف رعدية',
      96: 'عواصف رعدية مع برد',
      99: 'عواصف رعدية شديدة',
    };
    status.textContent = `${selectedCity.textContent}: ${data.current.temperature_2m}°C · ${weatherDescriptions[data.current.weather_code] || 'حالة جوية متغيرة'}`;
  } catch (error) {
    if (requestSequence !== weatherRequestSequence) return;
    console.warn('Weather request failed:', error);
    status.textContent = 'الطقس غير متاح؛ تحقق من الاتصال.';
  }
}

function initializeAccessibilityTools() {
  try {
    const isLight = localStorage.getItem('aqarat-theme') === 'light';
    document.body.classList.toggle('light-theme', isLight);
    const themeButton = document.getElementById('theme-toggle');
    themeButton.setAttribute('aria-pressed', String(isLight));
    themeButton.textContent = isLight ? 'الوضع الليلي' : 'الوضع النهاري';
  } catch (error) {
    console.warn('Could not restore theme preference:', error);
  }
  document.getElementById('theme-toggle').addEventListener('click', (event) => {
    const isLight = document.body.classList.toggle('light-theme');
    event.currentTarget.setAttribute('aria-pressed', String(isLight));
    event.currentTarget.textContent = isLight ? 'الوضع الليلي' : 'الوضع النهاري';
    try {
      localStorage.setItem('aqarat-theme', isLight ? 'light' : 'dark');
    } catch (error) {
      console.error('Could not save theme preference:', error);
    }
  });
  document.getElementById('font-increase').addEventListener('click', () => {
    accessibilityScale = Math.min(1.3, accessibilityScale + 0.1);
    document.documentElement.style.setProperty('--accessibility-scale', accessibilityScale);
  });
  document.getElementById('font-decrease').addEventListener('click', () => {
    accessibilityScale = Math.max(0.8, accessibilityScale - 0.1);
    document.documentElement.style.setProperty('--accessibility-scale', accessibilityScale);
  });
  document.getElementById('contrast-toggle').addEventListener('click', (event) => {
    const enabled = document.body.classList.toggle('high-contrast');
    event.currentTarget.setAttribute('aria-pressed', String(enabled));
  });
  document.getElementById('speak-page').addEventListener('click', () => {
    if (!('speechSynthesis' in window)) {
      parserStatus.textContent = 'القراءة الصوتية غير مدعومة في هذا المتصفح.';
      return;
    }
    window.speechSynthesis.cancel();
    const headingText = [...document.querySelectorAll('main h1, main h2')]
      .map((heading) => heading.textContent.trim()).filter(Boolean).join('. ');
    const utterance = new SpeechSynthesisUtterance(headingText);
    utterance.lang = 'ar-SA';
    window.speechSynthesis.speak(utterance);
  });
}

const legalDrafts = Object.freeze({
  realestate_sale: Object.freeze({
    ar:
      'ملخص مراجعة لطلب وساطة عقارية للبيع.\n' +
      'يتطلب الطلب تقديم بيانات التراخيص ذات الصلة ومراجعتها من مختص.\n' +
      'نسبة السعي المعروضة تقديرية وفق إعداد التطبيق (1%)، ولا تمثل اتفاقاً ملزماً أو تحصيلاً.',
    en:
      'Review summary for a real estate sale brokerage request.\n' +
      'Relevant license details must be provided and reviewed by a qualified professional.\n' +
      'The displayed brokerage fee is an estimate based on the app setting (1%); it is not a binding agreement or a payment.',
  }),
  realestate_rent: Object.freeze({
    ar:
      'ملخص مراجعة لطلب وساطة عقارية للإيجار.\n' +
      'يتطلب الطلب تقديم بيانات التراخيص والعقد ذي الصلة ومراجعتها من مختص.\n' +
      'نسبة السعي المعروضة تقديرية وفق إعداد التطبيق (5%)، ولا تمثل اتفاقاً ملزماً أو تحصيلاً.',
    en:
      'Review summary for a real estate rental brokerage request.\n' +
      'Relevant license and contract details must be provided and reviewed by a qualified professional.\n' +
      'The displayed brokerage fee is an estimate based on the app setting (5%); it is not a binding agreement or a payment.',
  }),
  stocks: Object.freeze({
    ar:
      'ملخص مراجعة لطلب متعلق بأسهم غير مدرجة.\n' +
      'يتطلب الطلب التحقق من الملكية والمتطلبات التنظيمية بواسطة مختص.\n' +
      'نسبة السعي المعروضة تقديرية وفق إعداد التطبيق (0.5%)، ولا تمثل اتفاقاً ملزماً أو تحصيلاً.',
    en:
      'Review summary for a request concerning unlisted shares.\n' +
      'Ownership and applicable regulatory requirements must be reviewed by a qualified professional.\n' +
      'The displayed brokerage fee is an estimate based on the app setting (0.5%); it is not a binding agreement or a payment.',
  }),
  gold: Object.freeze({
    ar:
      'ملخص مراجعة لطلب متعلق بالذهب والمعادن.\n' +
      'يتطلب الطلب مراجعة بيانات الترخيص وشهادات المعدن وأي أختام مرفقة من مختص.\n' +
      'نسبة السعي المعروضة تقديرية وفق إعداد التطبيق (1%)، ولا تمثل اتفاقاً ملزماً أو تحصيلاً.',
    en:
      'Review summary for a request concerning gold and other metals.\n' +
      'License details, metal certificates, and any supplied stamps must be reviewed by a qualified professional.\n' +
      'The displayed brokerage fee is an estimate based on the app setting (1%); it is not a binding agreement or a payment.',
  }),
  scrap: Object.freeze({
    ar:
      'ملخص مراجعة لطلب متعلق بالسكراب.\n' +
      'يتطلب الطلب مراجعة بيانات الترخيص والتصاريح والمستندات الأمنية ذات الصلة من مختص.\n' +
      'نسبة السعي المعروضة تقديرية وفق إعداد التطبيق (2%)، ولا تمثل اتفاقاً ملزماً أو تحصيلاً.',
    en:
      'Review summary for a request concerning scrap materials.\n' +
      'License details, permits, and relevant security documents must be reviewed by a qualified professional.\n' +
      'The displayed brokerage fee is an estimate based on the app setting (2%); it is not a binding agreement or a payment.',
  }),
});

function getCurrentLanguage() {
  return document.documentElement.lang.toLowerCase().startsWith('en')
    ? 'en'
    : 'ar';
}

function renderContractDraft() {
  const language = getCurrentLanguage();
  const defaultDraft = language === 'en'
    ? 'Informational request summary.\n' +
      'Information and requirements are subject to independent review. This page does not create a contract or obligation.'
    : 'ملخص معلوماتي للطلب.\n' +
      'تخضع البيانات والمتطلبات لمراجعة مستقلة، ولا تنشئ هذه الصفحة عقداً أو التزاماً.';
  contractText.textContent =
    legalDrafts[activeContractAsset]?.[language] || defaultDraft;
}

function openContractModal(asset) {
  activeContractAsset = asset;
  renderContractDraft();
  modalPreviousFocus = document.activeElement;
  contractModal.hidden = false;
  acceptContractButton.focus();
}

function closeContractModal(discardRequest = true) {
  contractModal.hidden = true;
  if (discardRequest) {
    pendingCompliancePayload = null;
  }
  activeContractAsset = null;
  if (modalPreviousFocus instanceof HTMLElement) {
    modalPreviousFocus.focus();
  }
}

async function sendComplianceRequest(payload) {
  complianceSubmit.disabled = true;
  complianceResult.textContent = 'جارٍ إرسال الطلب...';
  complianceResult.dataset.state = 'pending';

  try {
    const response = await fetch('/api/compliance/validate-deal-flexible', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...payload, draftAcknowledged: true }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(
        data?.message || `تعذر إرسال الطلب (HTTP ${response.status}).`,
      );
    }

    complianceResult.textContent = [
      data.message,
      data.dealId ? `رقم الطلب: ${data.dealId}.` : '',
      Number.isFinite(data.calculatedSaei)
        ? `السعي التقديري: ${new Intl.NumberFormat('ar-SA', {
            maximumFractionDigits: 2,
          }).format(data.calculatedSaei)} ريال.`
        : '',
    ]
      .filter(Boolean)
      .join(' ');
    complianceResult.dataset.state = 'success';
  } catch (error) {
    console.error('Compliance request failed:', error);
    complianceResult.textContent =
      error instanceof TypeError
        ? 'تعذر الاتصال بالخادم. لم يتم إرسال الطلب.'
        : error.message;
    complianceResult.dataset.state = 'error';
  } finally {
    complianceSubmit.disabled = false;
  }
}

function submitComplianceRequest(event) {
  event.preventDefault();
  if (complianceSubmit.disabled || pendingCompliancePayload) {
    return;
  }

  const asset = complianceAssetType.value;
  const price = document.getElementById('asset-price-flex').value;
  const nationality = document.getElementById('user-nationality-flex').value;
  const propertyLocation = document.getElementById('property-location-flex').value;
  const license = document.getElementById('license-input-flex').value.trim();
  const customSaei = document.getElementById('custom-saei-flex').value;
  const isRealEstate = asset === 'realestate_sale' || asset === 'realestate_rent';

  if (isRealEstate && (!nationality || !propertyLocation)) {
    complianceResult.textContent = 'اختر الجنسية وموقع العقار لإرسال طلب العقار.';
    complianceResult.dataset.state = 'error';
    return;
  }

  pendingCompliancePayload = {
    assetType: asset,
    price,
    licenseNumber: license,
    chamberOfCommerceStampAttached: document.getElementById(
      'chamber-stamp-checkbox',
    ).checked,
  };
  if (isRealEstate) {
    pendingCompliancePayload.userNationality = nationality;
    pendingCompliancePayload.propertyLocation = propertyLocation;
  }
  if (customSaei) {
    pendingCompliancePayload.customSaeiAmount = customSaei;
  }

  complianceResult.textContent = '';
  complianceResult.dataset.state = '';
  openContractModal(asset);
}

async function acceptContractDraft() {
  if (!pendingCompliancePayload || complianceSubmit.disabled) {
    return;
  }

  const payload = pendingCompliancePayload;
  closeContractModal(false);
  pendingCompliancePayload = null;
  await sendComplianceRequest(payload);
}

function updateEstimate() {
  const price = Number(assetPrice.value);
  const rate = rates[assetType.value];
  const total = Number.isFinite(price) && price > 0 && rate ? price * rate : 0;
  estimate.textContent = `${new Intl.NumberFormat('ar-SA', {
    maximumFractionDigits: 2,
  }).format(total)} ريال`;
}

function appendMessage(text, kind, statusText) {
  const message = document.createElement('div');
  message.className = `msg ${kind}`;
  message.append(document.createTextNode(text));

  if (statusText) {
    const status = document.createElement('span');
    status.className = 'message-status';
    status.textContent = statusText;
    message.append(status);
  }

  chatLog.append(message);
  chatLog.scrollTop = chatLog.scrollHeight;
  return message;
}

function renderApiStatus() {
  if (apiHealthAvailable && statusSocketConnected) {
    apiStatus.textContent = 'متصل بالخادم السحابي';
    apiStatus.dataset.state = 'online';
  } else if (apiHealthChecked && statusSocketChecked) {
    apiStatus.textContent = 'الخادم غير متصل';
    apiStatus.dataset.state = 'offline';
  } else {
    apiStatus.textContent = 'جارٍ الاتصال بالخادم';
    apiStatus.dataset.state = 'checking';
  }
}

function initializeStatusSocket() {
  if (typeof window.io !== 'function') {
    statusSocketChecked = true;
    renderApiStatus();
    console.error('Socket.IO client is unavailable.');
    return;
  }

  statusSocket = window.io({
    reconnection: true,
    reconnectionAttempts: Infinity,
    timeout: 5000,
  });
  statusSocket.on('connect', () => {
    statusSocketConnected = true;
    statusSocketChecked = true;
    renderApiStatus();
  });
  statusSocket.on('disconnect', () => {
    statusSocketConnected = false;
    statusSocketChecked = true;
    renderApiStatus();
  });
  statusSocket.on('connect_error', (error) => {
    statusSocketConnected = false;
    statusSocketChecked = true;
    console.error('Socket.IO status connection failed:', error);
    renderApiStatus();
  });
  statusSocket.on('market_listing_created', handleIncomingMarketListing);
}

async function checkApiHealth() {
  try {
    const response = await fetch('/api/health', {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    });
    if (!response.ok) {
      throw new Error(`Health check failed with HTTP ${response.status}`);
    }

    const data = await response.json();
    if (data.success !== true) {
      throw new Error('Health check returned an unsuccessful status');
    }
    apiHealthAvailable = true;
  } catch (error) {
    console.error('API health check failed:', error);
    apiHealthAvailable = false;
  } finally {
    apiHealthChecked = true;
    renderApiStatus();
  }
}

const v7StorageKeys = Object.freeze({
  role: 'aqarat-v7-account-role',
  plan: 'aqarat-v7-selected-plan',
  tasks: 'aqarat-v7-office-tasks',
  agenda: 'aqarat-v8-smart-agenda',
  agendaSyncKey: 'aqarat-v8-agenda-sync-key',
  notificationPermission: 'aqarat-v10-notification-permission',
  notificationSettings: 'aqarat-v7-notification-settings',
  agendaNotifications: 'aqarat-v10-agenda-notifications',
  knownLedgerIds: 'aqarat-v10-known-ledger-ids',
  agendaAlerted: 'aqarat-v10-agenda-alerted',
  marketAlerted: 'aqarat-v10-market-alerted',
  language: 'aqarat-v7-language',
});

function readV7Storage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? fallback : JSON.parse(saved);
  } catch (error) {
    console.warn(`Could not read ${key} from local storage:`, error);
    return fallback;
  }
}

function writeV7Storage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save ${key} to local storage:`, error);
    return false;
  }
}

function playSmartAlertTone() {
  if (readV7Storage(v7StorageKeys.notificationSettings, false) !== true) return;
  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextType) return;
  try {
    notificationAudioContext = notificationAudioContext || new AudioContextType();
    if (notificationAudioContext.state === 'suspended') {
      void notificationAudioContext.resume().catch((error) => {
        console.warn('Could not resume notification audio:', error);
      });
    }
    const oscillator = notificationAudioContext.createOscillator();
    const gain = notificationAudioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, notificationAudioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, notificationAudioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, notificationAudioContext.currentTime + 0.24);
    oscillator.connect(gain);
    gain.connect(notificationAudioContext.destination);
    oscillator.start();
    oscillator.stop(notificationAudioContext.currentTime + 0.25);
  } catch (error) {
    console.warn('Could not play notification sound:', error);
  }
}

function renderSmartNotifications() {
  const host = document.getElementById('notification-list');
  if (!host) return;
  const items = smartNotifications.filter((item) =>
    activeNotificationFilter !== 'starred' || item.starred,
  );
  host.replaceChildren();
  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'v7-empty';
    empty.textContent = activeNotificationFilter === 'starred'
      ? 'لا توجد إشعارات مميزة محفوظة.'
      : 'لا توجد إشعارات بعد. ستظهر تنبيهات الغرف والمواعيد ومطابقات السوق هنا.';
    host.append(empty);
    return;
  }
  for (const item of items) {
    const entry = document.createElement('article');
    entry.className = 'smart-notification';
    entry.dataset.kind = item.kind;
    const heading = document.createElement('strong');
    heading.textContent = item.title;
    const text = document.createElement('p');
    text.textContent = item.body;
    const time = document.createElement('time');
    time.dateTime = item.timestamp;
    time.textContent = new Intl.DateTimeFormat('ar-SA', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(item.timestamp));
    entry.append(heading, text, time);
    if (item.href) {
      const link = document.createElement('a');
      link.href = item.href;
      link.textContent = 'فتح التفاصيل';
      entry.append(link);
    }
    const star = document.createElement('button');
    star.type = 'button';
    star.className = 'tool-button';
    star.textContent = item.starred ? 'إزالة التمييز ⭐' : 'تمييز ⭐';
    star.setAttribute('aria-pressed', String(item.starred));
    star.addEventListener('click', () => {
      item.starred = !item.starred;
      renderSmartNotifications();
    });
    entry.append(star);
    host.append(entry);
  }
}

function notifySmartEvent(kind, title, body, href = '', dedupeKey = '', options = {}) {
  if (dedupeKey && smartNotifications.some((item) => item.dedupeKey === dedupeKey)) return;
  const item = {
    kind,
    title,
    body,
    href,
    dedupeKey,
    timestamp: new Date().toISOString(),
    starred: false,
  };
  smartNotifications.unshift(item);
  smartNotifications.length = Math.min(smartNotifications.length, 50);
  renderSmartNotifications();
  if (!options.silent) playSmartAlertTone();
  if (
    options.system !== false &&
    readV7Storage(v7StorageKeys.notificationPermission, false) === true &&
    typeof window.Notification === 'function' &&
    window.Notification.permission === 'granted'
  ) {
    try {
      const notification = new window.Notification(title, {
        body,
        tag: dedupeKey || `${kind}-${Date.now()}`,
      });
      notification.addEventListener('click', () => {
        window.focus();
        if (href) window.location.hash = href;
        notification.close();
      });
    } catch (error) {
      console.error('System notification could not be displayed:', error);
    }
  }
  return item;
}

function showSmartNotification(category, title, body, options = {}) {
  return notifySmartEvent(
    category,
    title,
    body,
    options.href || '',
    options.tag || '',
    options,
  );
}

function updateNotificationPermissionUI() {
  const enabled =
    readV7Storage(v7StorageKeys.notificationPermission, false) === true &&
    typeof window.Notification === 'function' &&
    window.Notification.permission === 'granted';
  const permission = typeof window.Notification === 'function'
    ? window.Notification.permission
    : 'unsupported';
  const label = enabled
    ? 'تنبيهات الجوال مفعلة 🔔'
    : permission === 'denied'
      ? 'تنبيهات الجوال محظورة من المتصفح'
      : permission === 'unsupported'
        ? 'التنبيهات غير مدعومة'
        : 'تفعيل تنبيهات الجوال 🔔';
  for (const id of ['enable-mobile-notifications', 'notification-enable-center']) {
    const button = document.getElementById(id);
    if (button) {
      button.textContent = label;
      button.setAttribute('aria-pressed', String(enabled));
    }
  }
  const settings = document.getElementById('notification-settings');
  settings.setAttribute('aria-pressed', String(enabled));
  settings.textContent = enabled ? 'إيقاف تنبيهات الجوال' : '⚙️ إعدادات الإشعارات';
}

async function enableSmartNotifications() {
  const status = document.getElementById('notification-status');
  try {
    if (typeof window.Notification !== 'function') {
      throw new Error('إشعارات النظام غير مدعومة في هذا المتصفح.');
    }
    const permission = window.Notification.permission === 'default'
      ? await window.Notification.requestPermission()
      : window.Notification.permission;
    const enabled = permission === 'granted';
    writeV7Storage(v7StorageKeys.notificationPermission, enabled);
    writeV7Storage(v7StorageKeys.notificationSettings, enabled);
    if (enabled) {
      status.textContent = 'تم تفعيل تنبيهات الجوال والصوت؛ ستظهر التنبيهات داخل التطبيق أيضاً.';
      const AudioContextType = window.AudioContext || window.webkitAudioContext;
      if (AudioContextType) {
        try {
          notificationAudioContext = notificationAudioContext || new AudioContextType();
          await notificationAudioContext.resume();
        } catch (error) {
          console.warn('Notification audio is unavailable:', error);
          status.textContent = 'تم تفعيل إشعارات النظام؛ تعذر تشغيل الصوت في هذا المتصفح.';
        }
      }
    } else if (permission === 'denied') {
      status.textContent = 'رفض المتصفح الإشعارات. يمكن تغيير الإذن من إعدادات الموقع؛ ستبقى التنبيهات ظاهرة داخل التطبيق.';
    } else {
      status.textContent = 'لم يتم منح الإذن بعد. ستبقى التنبيهات ظاهرة داخل التطبيق.';
    }
  } catch (error) {
    console.error('Notification permission request failed:', error);
    status.textContent = error.message || 'تعذر تفعيل تنبيهات الجوال.';
  }
  updateNotificationPermissionUI();
}

function initializeNotifications() {
  const settings = document.getElementById('notification-settings');
  settings.addEventListener('click', async () => {
    const nextEnabled = settings.getAttribute('aria-pressed') !== 'true';
    if (nextEnabled) {
      await enableSmartNotifications();
      return;
    }
    writeV7Storage(v7StorageKeys.notificationPermission, false);
    writeV7Storage(v7StorageKeys.notificationSettings, false);
    document.getElementById('notification-status').textContent =
      'تم إيقاف إشعارات النظام والصوت على هذا الجهاز.';
    updateNotificationPermissionUI();
  });
  for (const id of ['enable-mobile-notifications', 'notification-enable-center']) {
    document.getElementById(id).addEventListener('click', enableSmartNotifications);
  }
  for (const button of document.querySelectorAll('[data-notification-tab]')) {
    button.addEventListener('click', () => {
      activeNotificationFilter = button.dataset.notificationTab;
      document.querySelectorAll('[data-notification-tab]').forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-pressed', String(active));
      });
      renderSmartNotifications();
    });
  }
  updateNotificationPermissionUI();
  renderSmartNotifications();
}

function initializeFlipbook() {
  const pageTitles = [
    'الرئيسية والترابط الحي',
    'السوق والبورصة',
    'غرفة الصفقة وتوزيع السعي',
    'المكتب وجدول الأعمال',
    'التواصل والتسويق بالعمولة',
    'حسابي والاشتراكات',
  ];
  const pageGroups = [
    ['connection-center', 'offer-ticker', 'stories-section', 'home-hub', 'about-section', 'live-section'],
    ['listing-section', 'market-section'],
    ['deal-room'],
    ['office-section', 'office-dashboard', 'office-ledger', 'task-manager', 'smart-agenda', 'partners-section'],
    ['affiliate-section', 'invite-section', 'careers-section', 'staff-section', 'contact-section',
      'notifications-section', 'conversations-section', 'poster-generator'],
    ['account-section'],
  ];
  const controls = document.getElementById('flipbook-controls');
  const pageContainer = document.getElementById('flipbook-pages');
  const homeNav = document.querySelector('.home-nav');
  const hint = document.getElementById('flipbook-swipe-hint');
  const nudgeAlert = document.getElementById('deal-nudge-alert');
  const pages = pageTitles.map((title, index) => {
    const page = document.createElement('section');
    page.className = 'flipbook-page';
    page.dataset.pageNumber = String(index + 1);
    page.setAttribute('role', 'region');
    page.setAttribute('aria-label', `صفحة ${index + 1}: ${title}`);
    const heading = document.createElement('h2');
    heading.className = 'flipbook-page-title';
    heading.textContent = title;
    page.append(heading);
    if (index === 0) {
      const coverCopy = document.createElement('p');
      coverCopy.className = 'flipbook-cover-copy';
      coverCopy.textContent = 'ابدأ من مركز الترابط السريع، ثم استكشف بقية صفحات المنصة عند الحاجة.';
      page.append(coverCopy);
    }
    pageContainer.append(page);
    return page;
  });
  const primaryNodeIds = [
    'connection-center',
    'market-section',
    'deal-room',
    'smart-agenda',
    'notifications-section',
    'account-section',
  ];
  const advancedNodes = pageTitles.map(() => []);

  for (const node of [...document.querySelector('main').children]) {
    if (
      node === homeNav ||
      node === controls ||
      node === hint ||
      node === nudgeAlert ||
      node === pageContainer ||
      node.matches('header, nav, footer, dialog') ||
      node.id === 'contract-modal' ||
      node.id === 'ai-assistant'
    ) continue;
    if (node.classList.contains('utility-bar')) continue;
    let pageIndex = Number(node.dataset.flipbookPage) - 1;
    if (!Number.isInteger(pageIndex) || pageIndex < 0 || pageIndex > 5) {
      pageIndex = node.classList.contains('legal-notice') ? 0 : -1;
    }
    if (pageIndex < 0) {
      pageIndex = pageGroups.findIndex((ids) =>
        ids.some((id) => {
          const target = document.getElementById(id);
          return target && (target === node || node.contains(target));
        }),
      );
    }
    const targetPage = Math.max(0, pageIndex);
    if (node.id === primaryNodeIds[targetPage]) {
      pages[targetPage].append(node);
    } else {
      advancedNodes[targetPage].push(node);
    }
  }
  const dealRoom = document.getElementById('deal-room');
  if (dealRoom) pages[2].append(dealRoom);
  for (const [index, nodes] of advancedNodes.entries()) {
    if (nodes.length === 0) continue;
    const drawer = document.createElement('details');
    drawer.className = 'advanced-drawer';
    const summary = document.createElement('summary');
    summary.textContent = '⚙️ خيارات وأدوات متقدمة';
    drawer.append(summary, ...nodes);
    pages[index].append(drawer);
  }

  const modeButton = document.getElementById('flipbook-mode-toggle');
  const range = document.getElementById('flipbook-page-range');
  const indicator = document.getElementById('flipbook-page-indicator');
  const track = document.getElementById('flipbook-page-track');
  const savedMode = readV7Storage('aqarat-v10-flipbook-mode', '');
  const savedViewMode = readV7Storage('aqarat-v10-view-mode', '');
  const flipbookMode = savedMode === 'book' ||
    (savedMode !== 'full' && savedViewMode !== 'full');
  for (let index = 0; index < pageTitles.length; index += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tool-button';
    button.textContent = String(index + 1);
    button.title = pageTitles[index];
    button.setAttribute('aria-label', `الصفحة ${index + 1}: ${pageTitles[index]}`);
    button.dataset.pageTarget = String(index + 1);
    button.addEventListener('click', () => {
      setPage(index + 1, index + 1 >= flipbookCurrentPage ? 'next' : 'previous');
      finishHint();
      pageContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    track.append(button);
  }
  const setPage = (pageNumber, direction = 'next') => {
    flipbookCurrentPage = Math.max(1, Math.min(6, Number(pageNumber) || 1));
    range.value = String(flipbookCurrentPage);
    indicator.textContent = `صفحة ${flipbookCurrentPage} من 6`;
    pages.forEach((page, index) => {
      const active = index + 1 === flipbookCurrentPage;
      const bookMode = document.body.classList.contains('flipbook-mode');
      page.hidden = bookMode && !active;
      page.inert = bookMode && !active;
      page.setAttribute('aria-hidden', String(bookMode && !active));
      page.dataset.current = String(active);
      if (active) {
        page.dataset.flipbookMotion = direction;
        window.setTimeout(() => delete page.dataset.flipbookMotion, 450);
      }
    });
    for (const button of track.querySelectorAll('[data-page-target]')) {
      if (Number(button.dataset.pageTarget) === flipbookCurrentPage) {
        button.setAttribute('aria-current', 'page');
      } else {
        button.removeAttribute('aria-current');
      }
    }
    document.getElementById('flipbook-previous').disabled = flipbookCurrentPage === 1;
    document.getElementById('flipbook-next').disabled = flipbookCurrentPage === 6;
  };
  const setMode = (enabled, persist = true) => {
    document.body.classList.toggle('flipbook-mode', enabled);
    controls.hidden = !enabled;
    modeButton.setAttribute('aria-pressed', String(enabled));
    modeButton.textContent = enabled ? '📖 الدفتر التفاعلي' : '📜 العرض الكامل';
    pages.forEach((page, index) => {
      const active = index + 1 === flipbookCurrentPage;
      page.hidden = enabled && !active;
      page.inert = enabled && !active;
      page.setAttribute('aria-hidden', String(enabled && !active));
    });
    if (enabled && readV7Storage('aqarat-v10-flipbook-hint-seen', false) !== true) {
      hint.hidden = false;
    }
    if (!enabled) hint.hidden = true;
    if (persist) {
      writeV7Storage('aqarat-v10-view-mode', enabled ? 'flipbook' : 'full');
      writeV7Storage('aqarat-v10-flipbook-mode', enabled ? 'book' : 'full');
    }
  };
  document.getElementById('flipbook-previous').addEventListener('click', () => {
    setPage(flipbookCurrentPage - 1, 'previous');
    finishHint();
  });
  document.getElementById('flipbook-next').addEventListener('click', () => {
    setPage(flipbookCurrentPage + 1, 'next');
    finishHint();
  });
  range.addEventListener('input', () => {
    setPage(range.value, 'next');
    finishHint();
  });
  modeButton.addEventListener('click', () =>
    setMode(!document.body.classList.contains('flipbook-mode')));
  const finishHint = () => {
    if (hint.hidden) return;
    hint.hidden = true;
    writeV7Storage('aqarat-v10-flipbook-hint-seen', true);
  };
  pageContainer.addEventListener('touchstart', (event) => {
    const target = event.target;
    if (target.closest('input, textarea, select, button, a')) return;
    pageContainer.dataset.touchStartX = String(event.changedTouches[0].clientX);
  }, { passive: true });
  pageContainer.addEventListener('touchend', (event) => {
    const startX = Number(pageContainer.dataset.touchStartX);
    delete pageContainer.dataset.touchStartX;
    const delta = event.changedTouches[0].clientX - startX;
    if (!Number.isFinite(startX) || Math.abs(delta) < 60) return;
    if (document.body.classList.contains('flipbook-mode')) {
      setPage(flipbookCurrentPage + (delta < 0 ? 1 : -1), delta < 0 ? 'next' : 'previous');
      finishHint();
    }
  }, { passive: true });
  pageContainer.addEventListener('touchcancel', () => {
    delete pageContainer.dataset.touchStartX;
  }, { passive: true });
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) return;
    for (let drawer = target.closest('details'); drawer; drawer = drawer.parentElement.closest('details')) {
      drawer.open = true;
    }
    if (!document.body.classList.contains('flipbook-mode')) return;
    const page = target?.closest('.flipbook-page');
    if (!page) return;
    const pageNumber = Number(page.dataset.pageNumber);
    if (pageNumber !== flipbookCurrentPage) {
      event.preventDefault();
      setPage(pageNumber, pageNumber > flipbookCurrentPage ? 'next' : 'previous');
      finishHint();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  setMode(flipbookMode, false);
  setPage(flipbookCurrentPage);
}

function formatV7Currency(value) {
  return `${new Intl.NumberFormat('ar-SA', { maximumFractionDigits: 2 }).format(value)} ريال`;
}

function getV7LedgerItems() {
  const kind = document.querySelector('[data-ledger-kind][aria-pressed="true"]')?.dataset.ledgerKind || 'all';
  const status = document.getElementById('ledger-status-filter').value;
  const city = document.getElementById('ledger-city-filter').value;
  const category = document.getElementById('ledger-category-filter').value;
  return ledgerItems.filter((item) => {
    if (kind === 'offers' && String(item.item_type || '').includes('طلب')) return false;
    if (kind === 'requests' && !String(item.item_type || '').includes('طلب')) return false;
    if (status && String(item.status || '') !== status) return false;
    if (city && String(item.location || '') !== city) return false;
    if (category && String(item.asset_category || '') !== category) return false;
    return true;
  });
}

function updateLedgerFilterOptions(selectId, values, placeholder) {
  const select = document.getElementById(selectId);
  const selected = select.value;
  const options = [...new Set(values.filter(Boolean).map(String))]
    .sort((a, b) => a.localeCompare(b, 'ar'));
  select.replaceChildren();
  addSelectOption(select, '', placeholder);
  for (const value of options) addSelectOption(select, value, value);
  if (options.includes(selected)) select.value = selected;
}

function renderOfficeDashboard() {
  updateLedgerFilterOptions(
    'ledger-city-filter',
    [...saudiLocalities.map((locality) => locality.name), ...ledgerItems.map((item) => item.location)],
    'كل المدن',
  );
  updateLedgerFilterOptions('ledger-category-filter', ledgerItems.map((item) => item.asset_category), 'كل الأنواع');
  const items = getV7LedgerItems();
  const totalValue = items.reduce((sum, item) => sum + Math.max(0, Number(item.price) || 0), 0);
  const numberFormat = new Intl.NumberFormat('ar-SA');
  document.getElementById('ledger-opportunity-count').textContent = numberFormat.format(items.length);
  document.getElementById('ledger-opportunity-value').textContent = formatV7Currency(totalValue);
  document.getElementById('ledger-opportunity-fee').textContent =
    `${formatV7Currency(totalValue * 0.01)} (1%) / ${formatV7Currency(totalValue * 0.025)} (2.5%)`;

  const chart = document.getElementById('ledger-monthly-chart');
  chart.replaceChildren();
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, index) =>
    new Date(now.getFullYear(), now.getMonth() - 5 + index, 1),
  );
  const counts = months.map((month) => items.filter((item) => {
    const date = new Date(item.created_at);
    return Number.isFinite(date.getTime()) &&
      date.getFullYear() === month.getFullYear() &&
      date.getMonth() === month.getMonth();
  }).length);
  const maxCount = Math.max(1, ...counts);
  months.forEach((month, index) => {
    const column = document.createElement('div');
    column.className = 'v7-chart-month';
    const value = document.createElement('span');
    value.textContent = numberFormat.format(counts[index]);
    const bar = document.createElement('span');
    bar.className = 'v7-chart-bar';
    bar.style.height = `${Math.max(3, counts[index] / maxCount * 100)}%`;
    bar.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = new Intl.DateTimeFormat('ar-SA', { month: 'short' }).format(month);
    column.append(value, bar, label);
    chart.append(column);
  });

  const recommendations = document.getElementById('ledger-recommendations');
  recommendations.replaceChildren();
  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'v7-empty';
    empty.textContent = 'لا توجد سجلات مطابقة للفلاتر المحددة.';
    recommendations.append(empty);
  } else {
    const list = document.createElement('ul');
    for (const item of items.slice(0, 5)) {
      const entry = document.createElement('li');
      const createdDate = item.created_at ? ` — ${formatDualDate(item.created_at)}` : '';
      entry.textContent = `${item.title || 'فرصة بدون عنوان'} — ${item.location || 'مدينة غير محددة'} — ${item.asset_category || 'نوع غير محدد'}${createdDate}`;
      list.append(entry);
    }
    recommendations.append(list);
  }

  const latestRequest = ledgerItems.find((item) => String(item.item_type || '').includes('طلب'));
  const banner = document.getElementById('office-match-banner');
  banner.replaceChildren(
    document.createTextNode(latestRequest
      ? `أحدث طلب مطابق: ${latestRequest.title || 'طلب بدون عنوان'} — ${latestRequest.location || 'موقع غير محدد'} `
      : `طلبات مطابقة متاحة: ${ledgerItems.filter((item) => String(item.item_type || '').includes('طلب')).length} `),
  );
  const goToMarket = document.createElement('a');
  goToMarket.href = '#market-section';
  goToMarket.textContent = 'توجه';
  banner.append(goToMarket);
}

function loadOfficeTasks() {
  const tasks = readV7Storage(v7StorageKeys.tasks, []);
  return Array.isArray(tasks)
    ? tasks.filter((task) => task && typeof task.title === 'string')
    : [];
}

function renderOfficeTasks() {
  const host = document.getElementById('office-task-groups');
  const tasks = loadOfficeTasks();
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const groups = [
    { title: 'مهام اليوم', select: (task) => !task.done && task.due === todayKey },
    { title: 'مهام فائتة', select: (task) => !task.done && task.due && task.due < todayKey },
    { title: 'مهام قادمة', select: (task) => !task.done && task.due && task.due > todayKey },
    { title: 'مهام غير مرتبطة بموعد', select: (task) => !task.done && !task.due },
    { title: 'مهام منجزة', select: (task) => task.done },
  ];
  host.replaceChildren();
  for (const group of groups) {
    const section = document.createElement('section');
    section.className = 'v7-card';
    const heading = document.createElement('h3');
    heading.textContent = group.title;
    const list = document.createElement('ul');
    list.className = 'v7-task-list';
    const matching = tasks.filter(group.select);
    if (matching.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'v7-empty';
      empty.textContent = 'لا توجد مهام.';
      list.append(empty);
    }
    for (const task of matching) {
      const row = document.createElement('li');
      const description = document.createElement('span');
      const dateSummary = task.due
        ? ` — ${formatDualDate(task.due)}${task.dueHijri ? ` (${task.dueHijri} هـ)` : ''}`
        : '';
      description.textContent = `${task.title}${task.client ? ` — ${task.client}` : ''}${dateSummary}${task.note ? ` (${task.note})` : ''}`;
      const actions = document.createElement('span');
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'tool-button';
      toggle.textContent = task.done ? 'إعادة فتح' : 'إنجاز';
      toggle.addEventListener('click', () => {
        const updated = loadOfficeTasks().map((entry) =>
          entry.id === task.id ? { ...entry, done: !entry.done } : entry,
        );
        if (writeV7Storage(v7StorageKeys.tasks, updated)) renderOfficeTasks();
      });
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'tool-button';
      remove.textContent = 'حذف';
      remove.addEventListener('click', () => {
        const updated = loadOfficeTasks().filter((entry) => entry.id !== task.id);
        if (writeV7Storage(v7StorageKeys.tasks, updated)) renderOfficeTasks();
      });
      actions.append(toggle, remove);
      row.append(description, actions);
      list.append(row);
    }
    section.append(heading, list);
    host.append(section);
  }
}

function getPosterText() {
  const fields = [
    ['العقار', 'poster-title'],
    ['المدينة', 'poster-city'],
    ['المخطط', 'poster-plan'],
    ['البلوك', 'poster-block'],
    ['رقم القطعة', 'poster-plot'],
    ['المساحة', 'poster-area'],
    ['الاستخدام', 'poster-use'],
    ['آخر سومة', 'poster-bid'],
    ['حد المالك المطلوب', 'poster-owner-price'],
  ];
  return [
    'عقار صيدة | فرصة عقارية',
    ...fields.map(([label, id]) => {
      const value = document.getElementById(id).value.trim();
      return value ? `${label}: ${value}${id === 'poster-area' ? ' م²' : ''}` : null;
    }).filter(Boolean),
    'للاستفسار، يرجى التواصل عبر القنوات الرسمية والتحقق من التفاصيل قبل أي التزام.',
  ].join('\n');
}

async function copyV7Text(text, status, message) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = message;
    status.dataset.state = 'success';
  } catch (error) {
    console.error('V7 clipboard operation failed:', error);
    status.textContent = 'تعذر النسخ تلقائياً؛ حدّد النص وانسخه يدوياً.';
    status.dataset.state = 'error';
  }
}

function formatDealCurrency(value) {
  return `${new Intl.NumberFormat('ar-SA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0)} ريال`;
}

function getDealPlatformShare() {
  const value = Number(document.getElementById('deal-platform-share').value);
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
}

function getDealOwnerShare() {
  const value = Number(document.getElementById('deal-owner-share').value);
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
}

function getDealBrokerRows() {
  return [...document.querySelectorAll('#deal-brokers-body tr')].map((row) => ({
    row,
    name: row.querySelector('[data-broker-field="name"]').value.trim(),
    identity: row.querySelector('[data-broker-field="identity"]').value.trim(),
    iban: row.querySelector('[data-broker-field="iban"]').value.trim(),
    share: Number(row.querySelector('[data-broker-field="share"]').value) || 0,
  }));
}

function getDealTotals(rate = Number(document.getElementById('deal-saei-rate').value)) {
  const price = Number(document.getElementById('deal-price').value);
  const amount = Number.isFinite(price) && price > 0 ? price : 0;
  const fee = amount * (Number.isFinite(rate) ? rate : 0) / 100;
  const platformShare = getDealPlatformShare();
  const ownerShare = getDealOwnerShare();
  return {
    amount,
    fee,
    platformShare,
    platformAmount: fee * platformShare / 100,
    ownerShare,
    ownerAmount: fee * ownerShare / 100,
    brokerShareTarget: Math.max(0, 100 - platformShare - ownerShare),
  };
}

function updateDealCalculations() {
  const totals = getDealTotals();
  const rows = getDealBrokerRows();
  const shareTotal = rows.reduce((total, row) => total + row.share, 0);
  const difference = totals.brokerShareTarget - shareTotal;
  document.getElementById('deal-fee-total').textContent = formatDealCurrency(totals.fee);
  document.getElementById('deal-platform-total').textContent =
    `${formatDealCurrency(totals.platformAmount)} (${totals.platformShare}%)`;
  document.getElementById('deal-owner-total').textContent =
    `${formatDealCurrency(totals.ownerAmount)} (${totals.ownerShare}%)`;
  const brokerStatus = document.getElementById('deal-broker-status');
  if (totals.platformShare + totals.ownerShare > 100) {
    brokerStatus.textContent = 'مجموع حصتي المنصة والمالك يجب ألا يتجاوز 100% من السعي.';
    brokerStatus.dataset.state = 'error';
  } else if (Math.abs(difference) <= 0.01) {
    brokerStatus.textContent =
      `توزيع متوازن: حصة السعاة ${shareTotal.toFixed(2)}% من السعي، وحصة المنصة ${totals.platformShare.toFixed(2)}%.`;
    brokerStatus.dataset.state = 'success';
  } else {
    brokerStatus.textContent =
      `حصة السعاة الحالية ${shareTotal.toFixed(2)}%؛ المطلوب ${totals.brokerShareTarget.toFixed(2)}% بعد حصة المنصة. استخدم التوزيع المتساوي أو عدّل النسب.`;
    brokerStatus.dataset.state = 'error';
  }
  const showcase = document.getElementById('deal-showcase');
  if (!showcase.hidden) renderDealShowcase();
}

function renderDealShowcase() {
  const showcase = document.getElementById('deal-showcase');
  const content = document.getElementById('deal-showcase-content');
  const totals = getDealTotals();
  const saleType = document.getElementById('deal-sale-type');
  const details = [
    ['موضوع الصفقة', document.getElementById('deal-title').value.trim() || 'غير محدد'],
    ['المواصفات والشروط', document.getElementById('deal-specifications').value.trim() || 'غير مدخلة'],
    ['الموقع', document.getElementById('deal-location').value.trim() || 'غير محدد'],
    ['التقييم العقاري', document.getElementById('deal-valuation').value.trim() || 'غير محدد'],
    ['طريقة البيع', saleType.selectedOptions[0].textContent],
    ['المالك / البائع', document.getElementById('deal-owner-name').value.trim() || 'غير محدد'],
    ['المشتري', document.getElementById('deal-buyer-name').value.trim() || 'غير محدد'],
    ['الجهة المنفذة', document.getElementById('deal-executing-entity').value.trim() || 'غير محدد'],
    ['قيمة الصفقة', formatDealCurrency(totals.amount)],
    ['نسبة السعي وإجماليه التقديري', `${Number(document.getElementById('deal-saei-rate').value)}% — ${formatDealCurrency(totals.fee)}`],
    ['حصة المنصة المدرجة في المسودة', `${totals.platformShare}% — ${formatDealCurrency(totals.platformAmount)}`],
    ['حصة المالك الأعلى المدرجة في المسودة', `${totals.ownerShare}% — ${formatDealCurrency(totals.ownerAmount)}`],
    ['تاريخ التوقيع المتوقع', formatDualDate(document.getElementById('deal-signing-date').value)],
  ];
  content.replaceChildren();
  for (const [label, value] of details) {
    const paragraph = document.createElement('p');
    const labelElement = document.createElement('strong');
    labelElement.textContent = `${label}: `;
    paragraph.append(labelElement, document.createTextNode(value));
    content.append(paragraph);
  }
  const brokerHeading = document.createElement('h5');
  brokerHeading.textContent = 'السعاة وتوزيع الحصص';
  content.append(brokerHeading);
  const brokerList = document.createElement('ul');
  for (const [index, broker] of getDealBrokerRows().entries()) {
    const item = document.createElement('li');
    item.textContent = `${index + 1}. ${broker.name || 'اسم غير مدخل'} — الهوية / رخصة فال: ${broker.identity || 'غير مدخل'} — IBAN: ${broker.iban || 'غير مدخل'} — الحصة: ${broker.share.toFixed(6)}%`;
    brokerList.append(item);
  }
  content.append(brokerList);
  const regulatoryNotice = document.createElement('p');
  regulatoryNotice.className = 'compliance-note';
  regulatoryNotice.textContent =
    `${regulatoryDocumentDisclaimer}\n${regulatoryDocumentDisclaimerEn}`;
  content.append(regulatoryNotice);
  showcase.hidden = false;
}

function createDealBrokerRow() {
  const body = document.getElementById('deal-brokers-body');
  if (body.rows.length >= 100) {
    document.getElementById('deal-broker-status').textContent = 'الحد الأقصى للجدول 100 ساعٍ.';
    return;
  }

  const row = document.createElement('tr');
  const fields = [
    { key: 'name', label: 'اسم الساعي', maxLength: 120 },
    { key: 'identity', label: 'رقم الهوية أو رخصة فال', maxLength: 100 },
    { key: 'iban', label: 'الآيبان IBAN', maxLength: 34 },
    { key: 'share', label: 'حصة الساعي من السعي (%)', type: 'number', min: '0', max: '100', step: '0.000001', value: '0' },
  ];
  for (const field of fields) {
    const cell = document.createElement('td');
    const input = document.createElement('input');
    input.type = field.type || 'text';
    if (field.type !== 'number') input.maxLength = field.maxLength;
    if (field.min) input.min = field.min;
    if (field.max) input.max = field.max;
    if (field.step) input.step = field.step;
    input.value = field.value || '';
    input.setAttribute('aria-label', field.label);
    input.dataset.brokerField = field.key;
    input.addEventListener('input', updateDealCalculations);
    cell.append(input);
    row.append(cell);
  }

  const removeCell = document.createElement('td');
  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.className = 'tool-button';
  removeButton.textContent = 'إزالة';
  removeButton.setAttribute('aria-label', 'إزالة الساعي');
  removeButton.addEventListener('click', () => {
    if (body.rows.length > 1) {
      row.remove();
    } else {
      row.querySelectorAll('input').forEach((input) => { input.value = ''; });
    }
    updateDealCalculations();
  });
  removeCell.append(removeButton);
  row.append(removeCell);
  body.append(row);
  updateDealCalculations();
}

function distributeDealBrokerShares() {
  const rows = getDealBrokerRows();
  if (rows.length === 0) return;
  const target = getDealTotals().brokerShareTarget;
  const eachShare = Math.floor((target / rows.length) * 1000000) / 1000000;
  let assigned = 0;
  rows.forEach((broker, index) => {
    const share = index === rows.length - 1
      ? Math.max(0, target - assigned)
      : eachShare;
    broker.row.querySelector('[data-broker-field="share"]').value = share.toFixed(6);
    assigned += share;
  });
  updateDealCalculations();
}

function getDealDocumentContext(rate) {
  const totals = getDealTotals(rate);
  let allocated = totals.platformAmount + totals.ownerAmount;
  const rows = getDealBrokerRows().map((broker, index, brokers) => {
    const amount = index === brokers.length - 1
      ? Math.max(0, totals.fee - allocated)
      : Math.round(totals.fee * broker.share / 100 * 100) / 100;
    allocated += amount;
    return { ...broker, amount };
  });
  return { ...totals, rows };
}

function getLocalDateValue() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function addMonthsToDate(dateValue, months) {
  const [year, month, day] = dateValue.split('-').map(Number);
  const targetMonth = month - 1 + months;
  const lastDay = new Date(year, targetMonth + 1, 0).getDate();
  const date = new Date(year, targetMonth, Math.min(day, lastDay), 12);
  return formatDualDate(date);
}

const regulatoryDocumentDisclaimer =
  'تنويه تنظيمي: هذا المستند نموذج تنظيمي لتوثيق الاتفاق بين الأطراف، وتعمل منصة بورصة العالمي كوسيط تقني مرخص ولا تستلم أو تحتفظ بأموال الصفقات في حساباتها؛ وتُنفذ جميع التسويات المالية مباشرة بين الأطراف أو عبر القنوات البنكية المعتمدة.';
const regulatoryDocumentDisclaimerEn =
  'Regulatory notice: This document is a template for documenting the agreement between the parties. Boursat Al Alami operates as a licensed technical intermediary and does not receive or hold transaction funds in its accounts; all financial settlements are made directly between the parties or through approved banking channels.';

function buildDealDocument() {
  const documentType = document.getElementById('deal-document-type').value;
  const dateInput = document.getElementById('deal-signing-date');
  if (!dateInput.value) dateInput.value = getLocalDateValue();
  const title = document.getElementById('deal-title').value.trim() || 'صفقة بيع';
  const location = document.getElementById('deal-location').value.trim() || 'غير محدد';
  const owner = document.getElementById('deal-owner-name').value.trim() || 'غير محدد';
  const buyer = document.getElementById('deal-buyer-name').value.trim() || 'غير محدد';
  const price = Number(document.getElementById('deal-price').value) || 0;
  const initialTotals = getDealTotals(documentType === 'deferred' ? 5 : undefined);
  if (initialTotals.platformShare + initialTotals.ownerShare > 100) {
    const status = document.getElementById('deal-broker-status');
    status.textContent = 'لا يمكن توليد المسودة قبل ضبط مجموع حصتي المنصة والمالك إلى 100% أو أقل.';
    status.dataset.state = 'error';
    return;
  }
  let lines;

  if (documentType === 'deferred') {
    const totals = getDealDocumentContext(5);
    const installmentAmount = Math.floor((price / 5) * 100) / 100;
    let paid = 0;
    const installments = Array.from({ length: 5 }, (_, index) => {
      const amount = index === 4 ? Math.round((price - paid) * 100) / 100 : installmentAmount;
      paid += amount;
      return `الدفعة ${index + 1}: 20% — ${formatDealCurrency(amount)}، تستحق ${index === 0 ? 'عند التوقيع' : `في ${addMonthsToDate(dateInput.value, index)}`}.`;
    });
    lines = [
      'نموذج إقرار ومسودة اتفاق بيع آجل — للمراجعة والتعبئة',
      `التاريخ المتوقع للتوقيع: ${addMonthsToDate(dateInput.value, 0)}`,
      `موضوع الصفقة: ${title}`,
      `المواصفات والشروط: ${document.getElementById('deal-specifications').value.trim() || 'غير مدخلة'}`,
      `الموقع: ${location}`,
      `شركة التقييم العقاري / التقرير: ${document.getElementById('deal-valuation').value.trim() || 'غير محدد'}`,
      `البائع / المالك: ${owner}`,
      `المشتري: ${buyer}`,
      `الجهة المنفذة: ${document.getElementById('deal-executing-entity').value.trim() || 'غير محدد'}`,
      `قيمة الصفقة الإجمالية: ${formatDealCurrency(price)}`,
      '',
      'خطة السداد: خمس دفعات شهرية متساوية، قيمة كل دفعة 20% من إجمالي قيمة الصفقة:',
      ...installments,
      '',
      `السعي للجهة المنفذة بنسبة 5% من قيمة الصفقة: ${formatDealCurrency(totals.fee)}.`,
      `حصة المنصة المدرجة في المسودة: ${totals.platformShare}% — ${formatDealCurrency(totals.platformAmount)}.`,
      `حصة المالك الأعلى المدرجة في المسودة: ${totals.ownerShare}% — ${formatDealCurrency(totals.ownerAmount)}.`,
      'تحدد هوية الجهة المنفذة واستحقاق السعي وموعد سداده باتفاق مكتوب مستقل بين الأطراف.',
      '',
      'إقرار الأطراف:',
      'نقر بأن البيانات والمواعيد الواردة أعلاه مسودة قابلة للمراجعة، ولا تصبح اتفاقاً ملزماً إلا بعد مراجعتها واعتمادها وتوقيع الأطراف وفق الأنظمة المنطبقة.',
      `البائع: ${owner} — التوقيع: ____________________`,
      `المشتري: ${buyer} — التوقيع: ____________________`,
      `${document.getElementById('deal-executing-entity').value.trim() || 'الجهة المنفذة'} — التوقيع: ____________________`,
      '',
      'تنبيه: هذا نموذج معلوماتي غير صادر عن جهة رسمية ولا يغني عن عقد يراجعه مختص قانوني.',
    ];
  } else {
    const totals = getDealDocumentContext();
    const shareTotal = totals.rows.reduce((sum, broker) => sum + broker.share, 0);
    if (Math.abs(shareTotal - totals.brokerShareTarget) > 0.01) {
      const status = document.getElementById('deal-broker-status');
      status.textContent = 'لا يمكن توليد خطاب التوزيع قبل توازن حصص السعاة مع حصة المنصة. راجع النسب أو استخدم التوزيع المتساوي.';
      status.dataset.state = 'error';
      return;
    }
    lines = [
      'مسودة خطاب التزام وتوزيع سعي — موجهة إلى البنك للمراجعة',
      `التاريخ: ${addMonthsToDate(dateInput.value, 0)}`,
      'إلى: إدارة البنك / الجهة المصرفية المختصة',
      'الموضوع: طلب مراجعة بيانات توزيع السعي المتعلقة بصفقة',
      `موضوع الصفقة ومواصفاتها: ${title}`,
      `تفاصيل ومواصفات الصفقة: ${document.getElementById('deal-specifications').value.trim() || 'غير مدخلة'}`,
      `الموقع: ${location}`,
      `شركة التقييم العقاري / التقرير: ${document.getElementById('deal-valuation').value.trim() || 'غير محدد'}`,
      `المالك / البائع: ${owner}`,
      `المشتري: ${buyer}`,
      `الجهة المنفذة: ${document.getElementById('deal-executing-entity').value.trim() || 'غير محدد'}`,
      `قيمة الصفقة: ${formatDealCurrency(totals.amount)}`,
      `نسبة السعي المتفق عليها مبدئياً: ${Number(document.getElementById('deal-saei-rate').value)}% — إجمالي تقديري ${formatDealCurrency(totals.fee)}.`,
      `حصة المنصة الموثقة في هذه المسودة: ${totals.platformShare}% من السعي — ${formatDealCurrency(totals.platformAmount)}.`,
      `حصة المالك الأعلى المدرجة في هذه المسودة: ${totals.ownerShare}% من السعي — ${formatDealCurrency(totals.ownerAmount)}.`,
      '',
      'بيانات السعاة وحصصهم من إجمالي السعي:',
      ...totals.rows.map((broker, index) =>
        `${index + 1}. الاسم: ${broker.name || 'غير مدخل'} | الهوية / رخصة فال: ${broker.identity || 'غير مدخل'} | IBAN: ${broker.iban || 'غير مدخل'} | الحصة: ${broker.share.toFixed(6)}% | المبلغ التقديري: ${formatDealCurrency(broker.amount)}.`,
      ),
      '',
      'نرجو مراجعة هذه البيانات والإفادة بمتطلباتكم وإجراءاتكم. لا يمثل هذا الخطاب أمراً بتحويل الأموال ولا تفويضاً بالخصم.',
      `ممثل الأطراف: ${owner} / ${buyer} — التوقيع: ____________________`,
      '',
      'تنبيه: هذه مسودة معلوماتية غير صادرة عن البنك ولا تثبت اعتماده أو التزامه أو صحة بيانات الحسابات. تخضع أي عمولة لاتفاق الأطراف والأنظمة المنطبقة.',
    ];
  }

  lines.push('', regulatoryDocumentDisclaimer, regulatoryDocumentDisclaimerEn);
  const editor = document.getElementById('deal-document-editor');
  editor.value = lines.join('\n');
  document.getElementById('deal-document-preview').textContent = editor.value;
}

function initializeDealRoom() {
  const dateInput = document.getElementById('deal-signing-date');
  dateInput.value = getLocalDateValue();
  syncDualDateInputs(dateInput, document.getElementById('deal-signing-date-hijri'));
  createDealBrokerRow();
  for (const id of ['deal-price', 'deal-platform-share', 'deal-owner-share', 'deal-saei-rate']) {
    document.getElementById(id).addEventListener('input', updateDealCalculations);
    document.getElementById(id).addEventListener('change', updateDealCalculations);
  }
  document.getElementById('deal-broker-add').addEventListener('click', createDealBrokerRow);
  document.getElementById('deal-broker-equal').addEventListener('click', distributeDealBrokerShares);
  document.getElementById('deal-showcase-open').addEventListener('click', renderDealShowcase);
  document.getElementById('deal-start-meeting').addEventListener('click', createLiveRoom);
  for (const id of [
    'deal-title',
    'deal-specifications',
    'deal-location',
    'deal-valuation',
    'deal-owner-name',
    'deal-buyer-name',
    'deal-executing-entity',
    'deal-sale-type',
    'deal-signing-date',
    'deal-signing-date-hijri',
  ]) {
    document.getElementById(id).addEventListener('input', () => {
      if (!document.getElementById('deal-showcase').hidden) renderDealShowcase();
    });
    document.getElementById(id).addEventListener('change', () => {
      if (!document.getElementById('deal-showcase').hidden) renderDealShowcase();
    });
  }
  const saleType = document.getElementById('deal-sale-type');
  const rate = document.getElementById('deal-saei-rate');
  const documentType = document.getElementById('deal-document-type');
  const updateSaleTerms = () => {
    const deferred = saleType.value === 'deferred';
    rate.disabled = deferred;
    if (deferred) {
      rate.value = '5';
      documentType.value = 'deferred';
    } else if (documentType.value === 'deferred') {
      documentType.value = 'commitment';
    }
    updateDealCalculations();
  };
  saleType.addEventListener('change', updateSaleTerms);
  documentType.addEventListener('change', () => {
    if (documentType.value === 'deferred' && saleType.value !== 'deferred') {
      saleType.value = 'deferred';
      updateSaleTerms();
    }
  });
  updateSaleTerms();
  document.getElementById('deal-document-generate').addEventListener('click', buildDealDocument);
  document.getElementById('deal-document-editor').addEventListener('input', (event) => {
    document.getElementById('deal-document-preview').textContent = event.currentTarget.value;
  });
  document.getElementById('deal-document-copy').addEventListener('click', async () => {
    const editor = document.getElementById('deal-document-editor');
    if (!editor.value) buildDealDocument();
    if (!editor.value) return;
    try {
      await navigator.clipboard.writeText(editor.value);
      document.getElementById('deal-broker-status').textContent = 'تم نسخ المسودة إلى الحافظة.';
    } catch (error) {
      console.error('Deal document clipboard operation failed:', error);
      document.getElementById('deal-broker-status').textContent = 'تعذر النسخ تلقائياً؛ حدّد النص وانسخه يدوياً.';
    }
  });
  document.getElementById('deal-document-print').addEventListener('click', () => {
    const editor = document.getElementById('deal-document-editor');
    if (!editor.value) buildDealDocument();
    if (!editor.value) return;
    document.getElementById('deal-document-preview').textContent = editor.value;
    document.body.classList.add('deal-document-print');
    window.print();
  });
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('deal-document-print');
  });
  updateDealCalculations();
}

function generateAffiliateReferral(event) {
  event.preventDefault();
  const name = document.getElementById('affiliate-partner-name').value.trim();
  const channel = document.getElementById('affiliate-partner-channel').value.trim();
  const url = new URL('/', window.location.href);
  url.searchParams.set('ref', name);
  if (channel) url.searchParams.set('channel', channel);
  document.getElementById('affiliate-link-result').value = url.href;
  document.getElementById('affiliate-link-copy').disabled = false;
  document.getElementById('affiliate-referral-status').textContent =
    'تم إنشاء الرابط. لا يضمن هذا الرابط تتبع إحالة أو استحقاق عمولة.';
}

async function copyAffiliateReferral() {
  const link = document.getElementById('affiliate-link-result').value;
  if (!link) return;
  try {
    await navigator.clipboard.writeText(link);
    document.getElementById('affiliate-referral-status').textContent = 'تم نسخ رابط الإحالة.';
  } catch (error) {
    console.error('Affiliate referral clipboard operation failed:', error);
    document.getElementById('affiliate-referral-status').textContent =
      'تعذر النسخ تلقائياً؛ حدّد الرابط وانسخه يدوياً.';
  }
}

function addInfoEntry(container, values) {
  const entry = document.createElement('div');
  entry.className = 'platform-info-entry';
  for (const [label, value] of values) {
    const line = document.createElement('p');
    const labelElement = document.createElement('strong');
    labelElement.textContent = `${label}: `;
    line.append(labelElement, document.createTextNode(value));
    entry.append(line);
  }
  container.append(entry);
}

function createExternalLink(label, href) {
  if (typeof href !== 'string' || !href) {
    return null;
  }

  let url;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') {
    return null;
  }

  const link = document.createElement('a');
  link.href = url.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = label;
  return link;
}

async function loadPlatformInfo() {
  try {
    const response = await fetch('/api/platform/info', {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true || !data.settings) {
      throw new Error(
        data?.message || `تعذر تحميل بيانات المنصة (HTTP ${response.status}).`,
      );
    }

    const { bankAccounts, contactNumbers, socialMedia } = data.settings;
    if (!Array.isArray(bankAccounts) || !Array.isArray(contactNumbers)) {
      throw new Error('أعاد الخادم بيانات حسابات أو تواصل بتنسيق غير صالح.');
    }

    bankAccountsView.replaceChildren();
    const validBankAccounts = bankAccounts.filter(
      (account) =>
        account &&
        typeof account.bankName === 'string' &&
        typeof account.accountName === 'string' &&
        typeof account.iban === 'string',
    );
    if (validBankAccounts.length === 0) {
      const emptyState = document.createElement('p');
      emptyState.className = 'platform-info-status';
      emptyState.textContent = 'لا توجد بيانات حسابات بنكية متاحة حالياً.';
      bankAccountsView.append(emptyState);
    } else {
      for (const account of validBankAccounts) {
        addInfoEntry(bankAccountsView, [
          ['البنك', account.bankName],
          ['اسم المستفيد', account.accountName],
          ['IBAN', account.iban],
        ]);
      }
    }

    contactsView.replaceChildren();
    const validContacts = contactNumbers.filter(
      (contact) =>
        contact &&
        typeof contact.title === 'string' &&
        typeof contact.value === 'string',
    );
    for (const contact of validContacts) {
      addInfoEntry(contactsView, [[contact.title, contact.value]]);
    }

    const linksContainer = document.createElement('div');
    linksContainer.className = 'platform-info-links';
    const socialLabels = [
      ['tiktok', 'TikTok'],
      ['twitter', 'X'],
      ['instagram', 'Instagram'],
    ];
    for (const [key, label] of socialLabels) {
      const link = createExternalLink(label, socialMedia?.[key]);
      if (link) {
        linksContainer.append(link);
      }
    }
    const email = socialMedia?.email;
    if (typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const emailLink = document.createElement('a');
      emailLink.href = `mailto:${email}`;
      emailLink.textContent = email;
      linksContainer.append(emailLink);
    }
    if (linksContainer.childElementCount > 0) {
      contactsView.append(linksContainer);
    }
    if (contactsView.childElementCount === 0) {
      const emptyState = document.createElement('p');
      emptyState.className = 'platform-info-status';
      emptyState.textContent = 'لا توجد قنوات تواصل متاحة حالياً.';
      contactsView.append(emptyState);
    }
  } catch (error) {
    console.error('Platform info request failed:', error);
    for (const container of [bankAccountsView, contactsView]) {
      const errorMessage = document.createElement('p');
      errorMessage.className = 'platform-info-status';
      errorMessage.textContent =
        error instanceof TypeError
          ? 'تعذر الاتصال بالخادم لتحميل البيانات.'
          : error.message;
      container.replaceChildren(errorMessage);
    }
  }
}

async function loadPartners() {
  try {
    const response = await fetch('/api/partners', {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true || !Array.isArray(data.partners)) {
      throw new Error(data?.message || `تعذر تحميل دليل الجهات (HTTP ${response.status}).`);
    }

    partnersList.replaceChildren();
    for (const partner of data.partners) {
      if (
        !partner ||
        typeof partner.name !== 'string' ||
        typeof partner.category !== 'string' ||
        typeof partner.desc !== 'string'
      ) continue;
      const card = document.createElement('article');
      card.className = 'partner-card';
      const category = document.createElement('span');
      category.className = 'listing-kind-badge';
      category.textContent = partner.category;
      const name = document.createElement('h5');
      name.textContent = partner.name;
      const description = document.createElement('p');
      description.textContent = partner.desc;
      card.append(category, name, description);
      if (typeof partner.phone === 'string' && partner.phone) {
        const phone = document.createElement('p');
        phone.textContent = `الهاتف: ${partner.phone}`;
        card.append(phone);
      }
      const link = createExternalLink('الموقع الرسمي', partner.url);
      if (link) card.append(link);
      partnersList.append(card);
    }
    if (!partnersList.childElementCount) {
      partnersList.textContent = 'لا توجد جهات متاحة حالياً.';
    }
  } catch (error) {
    console.error('Partner directory request failed:', error);
    partnersList.textContent = error instanceof TypeError
      ? 'تعذر الاتصال بالخادم لتحميل الجهات.'
      : error.message;
  }
}

function calculateMortgage(event) {
  event.preventDefault();
  const price = Number(document.getElementById('mortgage-price').value);
  const downPercent = Number(document.getElementById('mortgage-down').value);
  const annualRate = Number(document.getElementById('mortgage-rate').value);
  const years = Number(document.getElementById('mortgage-years').value);
  if (
    !Number.isFinite(price) || price <= 0 ||
    !Number.isFinite(downPercent) || downPercent < 0 || downPercent >= 100 ||
    !Number.isFinite(annualRate) || annualRate < 0 ||
    !Number.isInteger(years) || years < 1 || years > 50
  ) {
    mortgageResult.textContent = 'راجع قيمة العقار والدفعة والنسبة والمدة.';
    mortgageResult.dataset.state = 'error';
    return;
  }

  const principal = price * (1 - downPercent / 100);
  const months = years * 12;
  const monthlyRate = annualRate / 1200;
  const monthlyPayment = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate / (1 - (1 + monthlyRate) ** -months);
  const format = new Intl.NumberFormat('ar-SA', { maximumFractionDigits: 2 });
  mortgageResult.textContent =
    `القسط الشهري التقديري: ${format.format(monthlyPayment)} ريال · إجمالي الأقساط: ${format.format(monthlyPayment * months)} ريال.`;
  mortgageResult.dataset.state = 'success';
}

async function submitMessage(event) {
  event.preventDefault();
  const messageText = chatInput.value.trim();
  if (!messageText || sendButton.disabled) {
    return;
  }

  sendButton.disabled = true;
  chatInput.disabled = true;
  sendButton.textContent = 'جارٍ الفحص...';
  const messageElement = appendMessage(messageText, 'sent', 'جارٍ فحص الرسالة...');

  try {
    const response = await fetch('/api/ai/monitor-chat', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chatId: 'ROOM_101',
        messageText,
        senderId: 'web_client',
      }),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(
        data?.message || `تعذر فحص الرسالة (HTTP ${response.status}).`,
      );
    }
    if (data?.success !== true || data?.analysed !== true) {
      throw new Error('أعاد الخادم نتيجة فحص غير صالحة.');
    }

    messageElement.querySelector('.message-status').textContent =
      data.suspicious ? 'اكتمل الفحص — رُصدت عبارة تحتاج إلى مراجعة.' : 'اكتمل الفحص.';

    if (data.suspicious) {
      const notice = data.notifiedDevelopers > 0
        ? 'وصل تنبيه للمطورين المتصلين.'
        : 'لم يكن هناك مطور موثّق متصل لتلقي التنبيه.';
      appendMessage(
        `تنبيه: رصد الفحص عبارة مشمولة بالسياسة. ${notice} الفحص لا يحظر الرسالة تلقائياً.`,
        'alert',
      );
    }
  } catch (error) {
    console.error('Chat message scan failed:', error);
    messageElement.querySelector('.message-status').textContent = 'تعذر إكمال الفحص.';
    appendMessage(
      error instanceof TypeError
        ? 'تعذر الاتصال بالخادم. لم تصل نتيجة فحص للرسالة؛ تحقق من تشغيل الخادم ثم أعد المحاولة.'
        : error.message,
      'error',
    );
  } finally {
    chatInput.value = '';
    chatInput.disabled = false;
    sendButton.disabled = false;
    sendButton.textContent = 'فحص وإرسال';
    chatInput.focus();
    chatLog.scrollTop = chatLog.scrollHeight;
  }
}

assetType.addEventListener('change', updateEstimate);
assetPrice.addEventListener('input', updateEstimate);
complianceForm.addEventListener('submit', submitComplianceRequest);
acceptContractButton.addEventListener('click', acceptContractDraft);
cancelContractButton.addEventListener('click', () => closeContractModal());
contractModal.addEventListener('click', (event) => {
  if (event.target === contractModal) {
    closeContractModal();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !contractModal.hidden) {
    closeContractModal();
  }
});
new MutationObserver(() => {
  if (!contractModal.hidden && activeContractAsset) {
    renderContractDraft();
  }
}).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['lang'],
});
chatForm.addEventListener('submit', submitMessage);
listingKind.addEventListener('change', updateListingCategories);
listingCategory.addEventListener('change', updateCustomCategoryVisibility);
listingForm.addEventListener('submit', submitListing);
refreshListingsButton.addEventListener('click', loadLedgerListings);
loadPartners();
loadPlatformInfo();
loadLedgerListings();
initializeStatusSocket();
checkApiHealth();
window.setInterval(checkApiHealth, 30000);
initializeDealRoom();
document.getElementById('affiliate-referral-form').addEventListener('submit', generateAffiliateReferral);
document.getElementById('affiliate-link-copy').addEventListener('click', copyAffiliateReferral);
setupAiAssistant();
document.getElementById('analyze-listing').addEventListener('click', analyzeListingText);
careerForm.addEventListener('submit', submitCareerApplication);
document.getElementById('staff-create-form').addEventListener('submit', submitStaffAccount);
document.getElementById('staff-refresh').addEventListener('click', () => {
  superAdminAccessToken = document.getElementById('super-admin-token').value;
  loadStaffUsers();
});
document.getElementById('staff-login-form').addEventListener('submit', signInStaff);
document.getElementById('staff-crm-form').addEventListener('submit', submitCrmFollowup);
document.getElementById('staff-logout').addEventListener('click', signOutStaff);
document.getElementById('live-create-room').addEventListener('click', createLiveRoom);
document.getElementById('broker-create-meeting').addEventListener('click', createLiveRoom);
document.getElementById('live-join-room').addEventListener('click', joinLiveRoom);
document.getElementById('live-start-camera').addEventListener('click', startLiveCamera);
document.getElementById('live-leave-room').addEventListener('click', leaveLiveRoom);
document.getElementById('live-copy-link').addEventListener('click', copyLiveInviteLink);
document.getElementById('live-chat-form').addEventListener('submit', sendLiveChatMessage);
document.getElementById('stories-refresh').addEventListener('click', loadStories);
document.getElementById('story-form').addEventListener('submit', submitStory);
document.getElementById('story-close').addEventListener('click', closeStoryViewer);
document.getElementById('story-viewer').addEventListener('cancel', (event) => {
  event.preventDefault();
  closeStoryViewer();
});
document.getElementById('story-next').addEventListener('click', showNextStory);
document.getElementById('story-previous').addEventListener('click', () => {
  showStoryAt(activeStoryIndex - 1);
});
document.getElementById('story-share-native').addEventListener('click', () => shareStory('native'));
document.getElementById('story-share-whatsapp').addEventListener('click', () => shareStory('whatsapp'));
document.getElementById('story-share-snapchat').addEventListener('click', () => shareStory('snapchat'));
document.getElementById('story-share-instagram').addEventListener('click', () => shareStory('instagram'));
document.getElementById('story-share-x').addEventListener('click', () => shareStory('x'));
document.getElementById('story-copy-link').addEventListener('click', () => shareStory('copy'));
document.getElementById('product-form').addEventListener('submit', submitAffiliateProduct);
document.getElementById('product-images').addEventListener('change', (event) =>
  renderProductImagePreview(event.currentTarget.files),
);
document.getElementById('product-category').addEventListener('change', (event) => {
  const isCustom = event.currentTarget.value === 'أخرى';
  document.getElementById('product-custom-category-field').hidden = !isCustom;
  document.getElementById('product-custom-category').required = isCustom;
});
document.getElementById('product-category-filter').addEventListener('change', loadProducts);
document.getElementById('products-refresh').addEventListener('click', loadProducts);
document.getElementById('invite-contacts').addEventListener('click', pickInviteContacts);
document.getElementById('invite-copy').addEventListener('click', () =>
  copyText(getInviteText(), 'تم نسخ رسالة الدعوة.'),
);
document.getElementById('invite-share').addEventListener('click', shareInvite);
document.getElementById('story-media').addEventListener('change', (event) => {
  const preview = document.getElementById('story-preview');
  preview.replaceChildren();
  const file = event.currentTarget.files[0];
  if (!file) return;
  const figure = document.createElement('figure');
  const media = document.createElement(file.type.startsWith('video/') ? 'video' : 'img');
  const url = URL.createObjectURL(file);
  mediaObjectUrls.push(url);
  media.src = url;
  if (media instanceof HTMLVideoElement) media.controls = true;
  else media.alt = file.name;
  const caption = document.createElement('figcaption');
  caption.textContent = file.name;
  figure.append(media, caption);
  preview.append(figure);
});
const productImageDropZone = document.getElementById('product-image-drop-zone');
productImageDropZone.addEventListener('dragover', (event) => {
  event.preventDefault();
  productImageDropZone.classList.add('is-dragging');
});
productImageDropZone.addEventListener('dragleave', (event) => {
  if (!productImageDropZone.contains(event.relatedTarget)) {
    productImageDropZone.classList.remove('is-dragging');
  }
});
productImageDropZone.addEventListener('drop', (event) => {
  event.preventDefault();
  productImageDropZone.classList.remove('is-dragging');
  if (event.dataTransfer.files.length > 0) {
    renderProductImagePreview(event.dataTransfer.files);
  }
});
listingContactPhone.addEventListener('input', () => {
  const hasPhone = listingContactPhone.value.trim().length > 0;
  listingContactConsent.required = hasPhone;
  if (!hasPhone) listingContactConsent.checked = false;
});
marketSort.addEventListener('change', renderLedgerListings);
mortgageForm.addEventListener('submit', calculateMortgage);
document.querySelectorAll('[data-market-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    selectedMarketFilter = button.dataset.marketFilter;
    document.querySelectorAll('[data-market-filter]').forEach((tab) => {
      const active = tab.dataset.marketFilter === selectedMarketFilter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    renderLedgerListings();
  });
});
marketLocationSelect.addEventListener('input', () => {
  selectedMarketLocation = marketLocationSelect.value.split('/').pop().trim();
  renderLedgerListings();
});
document.getElementById('listing-use-gps').addEventListener('click', () => {
  const status = listingStatus;
  if (!navigator.geolocation) {
    status.textContent = 'تحديد الموقع الجغرافي غير مدعوم في هذا المتصفح.';
    status.dataset.state = 'error';
    return;
  }
  status.textContent = 'سيطلب المتصفح إذنك للوصول إلى موقع الجهاز الحالي.';
  status.dataset.state = 'pending';
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      document.getElementById('listing-latitude').value = String(coords.latitude);
      document.getElementById('listing-longitude').value = String(coords.longitude);
      document.getElementById('listing-location').value =
        `موقع يحدده المستخدم (${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)})`;
      status.textContent = 'تم إدراج إحداثيات موقعك الحالي بعد موافقتك. راجعها قبل الحفظ.';
      status.dataset.state = 'success';
    },
    (error) => {
      console.warn('Geolocation request failed:', error);
      status.textContent = error.code === error.PERMISSION_DENIED
        ? 'لم يُسمح بالوصول إلى الموقع؛ لم تُحفظ إحداثيات.'
        : 'تعذر تحديد الموقع. اختر المدينة يدوياً أو أعد المحاولة.';
      status.dataset.state = 'error';
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
  );
});
mediaInput.addEventListener('change', () => showMediaPreview(mediaInput.files));
mediaDropZone.addEventListener('dragover', (event) => {
  event.preventDefault();
  mediaDropZone.classList.add('is-dragging');
});
mediaDropZone.addEventListener('dragleave', (event) => {
  if (!mediaDropZone.contains(event.relatedTarget)) {
    mediaDropZone.classList.remove('is-dragging');
  }
});
mediaDropZone.addEventListener('drop', (event) => {
  event.preventDefault();
  mediaDropZone.classList.remove('is-dragging');
  if (event.dataTransfer.files.length > 0) {
    showMediaPreview(event.dataTransfer.files);
    return;
  }
  const droppedText =
    event.dataTransfer.getData('text/plain') ||
    event.dataTransfer.getData('text/uri-list');
  if (droppedText) {
    listingText.value = droppedText.trim();
    analyzeListingText();
  }
});
listingText.addEventListener('paste', () => {
  window.setTimeout(analyzeListingText, 0);
});
listingText.addEventListener('dragover', (event) => event.preventDefault());
listingText.addEventListener('drop', (event) => {
  event.preventDefault();
  if (event.dataTransfer.files.length > 0) {
    showMediaPreview(event.dataTransfer.files);
    return;
  }
  const droppedText =
    event.dataTransfer.getData('text/plain') ||
    event.dataTransfer.getData('text/uri-list');
  if (droppedText) {
    listingText.value = droppedText.trim();
    analyzeListingText();
  }
});
document.getElementById('media-upload-retry').addEventListener('click', retryListingMediaUpload);
document.getElementById('panorama-close').addEventListener('click', () => {
  document.getElementById('panorama-dialog').close();
});
const panoramaStage = document.getElementById('panorama-stage');
const panoramaImage = document.getElementById('panorama-image');
const panoramaCanvas = document.getElementById('panorama-canvas');
let panoramaDragStart = null;
panoramaStage.addEventListener('pointerdown', (event) => {
  if (event.button !== 0) return;
  panoramaStage.setPointerCapture(event.pointerId);
  panoramaDragStart = {
    x: event.clientX,
    y: event.clientY,
    yaw: panoramaYaw,
    pitch: panoramaPitch,
    offset: Number(panoramaImage.dataset.offset || 0),
  };
});
panoramaStage.addEventListener('pointermove', (event) => {
  if (!panoramaDragStart) return;
  if (panoramaRenderer && !panoramaCanvas.hidden) {
    panoramaYaw = panoramaDragStart.yaw + (event.clientX - panoramaDragStart.x) * 0.005;
    panoramaPitch = Math.max(
      -1.2,
      Math.min(1.2, panoramaDragStart.pitch + (event.clientY - panoramaDragStart.y) * 0.005),
    );
    panoramaRenderer.draw(panoramaYaw, panoramaPitch);
    return;
  }
  const maximumOffset = Math.max(0, panoramaImage.offsetWidth - panoramaStage.clientWidth);
  const offset = Math.max(
    0,
    Math.min(maximumOffset, panoramaDragStart.offset - (event.clientX - panoramaDragStart.x)),
  );
  panoramaImage.dataset.offset = String(offset);
  panoramaImage.style.transform = `translateX(-${offset}px)`;
});
for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  panoramaStage.addEventListener(eventName, () => {
    panoramaDragStart = null;
  });
}
document.getElementById('offer-ticker').addEventListener('click', (event) => {
  event.currentTarget.classList.toggle('is-paused');
});

const accountRoleSelect = document.getElementById('account-role');
const savedRole = readV7Storage(v7StorageKeys.role, '');
if ([...accountRoleSelect.options].some((option) => option.value === savedRole || option.textContent === savedRole)) {
  accountRoleSelect.value = savedRole;
}
accountRoleSelect.addEventListener('change', () => {
  writeV7Storage(v7StorageKeys.role, accountRoleSelect.value);
});

for (const button of document.querySelectorAll('[data-select-plan]')) {
  button.addEventListener('click', () => {
    const plan = button.dataset.selectPlan;
    if (!writeV7Storage(v7StorageKeys.plan, plan)) return;
    document.querySelectorAll('.v7-plan').forEach((card) => {
      card.dataset.selected = String(card.dataset.plan === plan);
    });
    document.getElementById('account-action-status').textContent =
      'تم حفظ اختيارك على هذا الجهاز فقط؛ لم يتم إنشاء اشتراك أو تحصيل دفعة.';
  });
}
const selectedPlan = readV7Storage(v7StorageKeys.plan, '');
document.querySelectorAll('.v7-plan').forEach((card) => {
  card.dataset.selected = String(card.dataset.plan === selectedPlan);
});

document.getElementById('account-promo-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const code = document.getElementById('account-promo-code').value.trim();
  const status = document.getElementById('account-promo-status');
  status.textContent = code
    ? 'لا يمكن اعتماد الرمز أو تطبيق الخصم قبل ربط خدمة التحقق والاشتراكات بالخادم.'
    : 'أدخل كود الخصم أولاً.';
  status.dataset.state = code ? 'pending' : 'error';
});
document.querySelectorAll('[data-account-action]').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('account-action-status').textContent =
      `قسم ${button.textContent.trim()} يحتاج إلى حساب مسجل وخدمة خادمية؛ لم يتم حفظ بيانات إضافية.`;
  });
});
document.getElementById('office-share-link').addEventListener('click', async () => {
  const url = `${window.location.origin}/#office-dashboard`;
  await copyV7Text(url, document.getElementById('office-share-status'), 'تم نسخ رابط عرض المكتب العام.');
});

document.getElementById('office-task-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const title = document.getElementById('office-task-title').value.trim();
  const task = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    client: document.getElementById('office-task-client').value.trim(),
    due: document.getElementById('office-task-due').value,
    dueHijri: document.getElementById('office-task-due-hijri').value.trim(),
    note: document.getElementById('office-task-note').value.trim(),
    done: false,
  };
  if (writeV7Storage(v7StorageKeys.tasks, [...loadOfficeTasks(), task])) {
    event.currentTarget.reset();
    renderOfficeTasks();
  }
});
renderOfficeTasks();

for (const button of document.querySelectorAll('[data-ledger-kind]')) {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-ledger-kind]').forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    renderOfficeDashboard();
  });
}
for (const id of ['ledger-status-filter', 'ledger-city-filter', 'ledger-category-filter']) {
  document.getElementById(id).addEventListener('change', renderOfficeDashboard);
}

document.getElementById('poster-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('poster-preview').value = getPosterText();
  document.getElementById('poster-status').textContent = 'تم إنشاء معاينة نصية محلية. راجع البيانات قبل مشاركتها.';
});
document.getElementById('poster-copy').addEventListener('click', () => {
  const preview = document.getElementById('poster-preview');
  if (!preview.value) {
    document.getElementById('poster-status').textContent = 'أنشئ المعاينة أولاً.';
    return;
  }
  copyV7Text(preview.value, document.getElementById('poster-status'), 'تم نسخ نص البوستر.');
});
let posterPrintDrawerState = [];
document.getElementById('poster-print').addEventListener('click', () => {
  if (!document.getElementById('poster-preview').value) {
    document.getElementById('poster-status').textContent = 'أنشئ المعاينة أولاً.';
    return;
  }
  posterPrintDrawerState = [];
  for (
    let drawer = document.getElementById('poster-generator').closest('details');
    drawer;
    drawer = drawer.parentElement.closest('details')
  ) {
    posterPrintDrawerState.push([drawer, drawer.open]);
    drawer.open = true;
  }
  document.body.classList.add('poster-print');
  window.print();
});
window.addEventListener('afterprint', () => {
  document.body.classList.remove('poster-print');
  for (const [drawer, wasOpen] of posterPrintDrawerState) drawer.open = wasOpen;
  posterPrintDrawerState = [];
});
document.getElementById('poster-share').addEventListener('click', async () => {
  const preview = document.getElementById('poster-preview');
  const status = document.getElementById('poster-status');
  if (!preview.value) {
    status.textContent = 'أنشئ المعاينة أولاً.';
    return;
  }
  if (typeof navigator.share !== 'function') {
    await copyV7Text(preview.value, status, 'تم نسخ النص للمشاركة.');
    return;
  }
  try {
    await navigator.share({ title: 'عقار صيدة', text: preview.value });
    status.textContent = 'تم فتح قائمة المشاركة.';
  } catch (error) {
    console.error('Poster sharing failed:', error);
    status.textContent = 'تعذرت المشاركة من هذا الجهاز؛ يمكنك نسخ النص يدوياً.';
    status.dataset.state = 'error';
  }
});

for (const button of document.querySelectorAll('[data-contact-tab]')) {
  button.addEventListener('click', () => {
    const conversations = button.dataset.contactTab === 'conversations';
    document.getElementById('conversation-panel').hidden = !conversations;
    document.getElementById('contacts-panel').hidden = conversations;
    document.querySelectorAll('[data-contact-tab]').forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
  });
}
document.getElementById('contact-search').addEventListener('input', (event) => {
  if (!document.getElementById('contacts-panel').hidden) renderV8Contacts();
});
document.querySelectorAll('[data-quick-reply]').forEach((button) => {
  button.addEventListener('click', () => {
    chatInput.value = button.dataset.quickReply;
    chatInput.focus();
    chatForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

document.getElementById('market-type-filter').addEventListener('change', (event) => {
  selectedMarketType = event.currentTarget.value;
  renderLedgerListings();
});
document.getElementById('market-map-open').addEventListener('click', () => {
  const host = document.getElementById('market-map-results');
  const status = document.getElementById('market-map-status');
  host.replaceChildren();
  const located = ledgerItems.filter((item) =>
    Number.isFinite(Number(item.latitude)) && Number.isFinite(Number(item.longitude)),
  );
  if (located.length === 0) {
    status.textContent = 'لا توجد إحداثيات محفوظة للسجلات لعرضها على الخريطة.';
    return;
  }
  for (const item of located.slice(0, 20)) {
    const link = document.createElement('a');
    link.className = 'v7-card';
    link.href = `https://maps.google.com/?q=${encodeURIComponent(`${item.latitude},${item.longitude}`)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = `${item.title || 'فرصة عقارية'} — ${item.location || 'موقع غير محدد'}`;
    host.append(link);
  }
  status.textContent = `روابط خريطة لـ ${located.length} سجل؛ تفتح عند اختيار الرابط.`;
});
document.getElementById('market-use-location').addEventListener('click', () => {
  const status = document.getElementById('market-map-status');
  if (!navigator.geolocation) {
    status.textContent = 'تحديد الموقع غير مدعوم في هذا المتصفح.';
    status.dataset.state = 'error';
    return;
  }
  status.textContent = 'بانتظار إذن الموقع من المتصفح...';
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      marketOriginCoordinates = [coords.latitude, coords.longitude];
      marketSort.value = 'nearest';
      renderLedgerListings();
      status.textContent = 'تم ترتيب النتائج حسب الأقرب إلى موقعك. لم تُرسل إحداثياتك إلى الخادم.';
      status.dataset.state = 'success';
    },
    (error) => {
      console.warn('Market location request failed:', error);
      status.textContent = error.code === error.PERMISSION_DENIED
        ? 'لم يُسمح بالوصول إلى موقعك؛ لم تُحفظ إحداثيات.'
        : 'تعذر تحديد الموقع. أعد المحاولة أو استخدم فلتر المدينة.';
      status.dataset.state = 'error';
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
  );
});

initializeAccessibilityTools();
initializeGeography();
restoreLiveRoomFromUrl();
loadStories();
loadProducts();
restoreSharedStoryFromUrl();
updateLiveClock();
window.setInterval(updateLiveClock, 1000);
updateListingCategories();
updateEstimate();

const connectionRelationConfig = Object.freeze({
  'owner-owner': {
    route: 'تبادل عروض الملاك',
    actions: ['عرض عقار أو صفقة جديدة', 'تبادل المعلومات بموافقة الأطراف'],
  },
  'owner-investor': {
    route: 'فرص استثمار الملاك',
    actions: ['عرض فرصة استثمارية', 'تبادل المعلومات بموافقة الأطراف'],
  },
  'owner-developer': {
    route: 'تطوير مشاريع الملاك',
    actions: ['عرض مشروع قابل للتطوير', 'طلب عرض من مطورين'],
  },
  'broker-marketer': {
    route: 'عروض تسويق بنسب من الوسطاء',
    actions: ['عرض عقد وساطة إضافي', 'عرض عقار أو صفقة جديدة'],
  },
  'developer-marketers': {
    route: 'تسويق مشاريع المطورين بنسب',
    actions: ['عرض مشروع مطور', 'إضافة مسوقين إلى مسودة التوزيع'],
  },
  'company-marketers': {
    route: 'تسويق الشركات بنسب',
    actions: ['عرض مشروع أو أصل للشركة', 'إضافة مسوقين إلى مسودة التوزيع'],
  },
  'all-parties': {
    route: 'عرض موحد لجميع الأطراف',
    actions: ['عرض مشروع أو عقار أو صفقة جديدة', 'تبادل المعلومات بموافقة الأطراف'],
  },
});
let activeConnectionAction = '';
let connectionPartyCounter = 0;
let connectionMessages = [];
let connectionPinnedDetails = '';
let connectionSummaryHasPinnedContent = false;
let connectionDialogSocket = null;
let activeConnectionRoomCode = '';
let activeAgendaPeriod = 'all';
const v8ContactsStorageKey = 'aqarat-v8-local-contacts';

function boundedPercent(input) {
  const value = Number(input.value);
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
}

function createConnectionPartyRow() {
  const body = document.getElementById('connection-participants');
  if (body.rows.length >= 100) {
    document.getElementById('connection-share-status').textContent = 'الحد الأقصى للعرض المحلي 100 طرف.';
    return;
  }
  connectionPartyCounter += 1;
  const row = document.createElement('tr');
  row.dataset.partyId = String(connectionPartyCounter);
  const nameCell = document.createElement('td');
  const name = document.createElement('input');
  name.type = 'text';
  name.maxLength = 100;
  name.placeholder = 'اسم الطرف';
  name.setAttribute('aria-label', 'اسم الطرف');
  name.dataset.connectionPartyField = 'name';
  name.addEventListener('input', renderConnectionSummary);
  nameCell.append(name);

  const roleCell = document.createElement('td');
  const role = document.createElement('select');
  role.setAttribute('aria-label', 'صفة الطرف');
  role.dataset.connectionPartyField = 'role';
  for (const value of ['وسيط', 'مسوق', 'مالك', 'مستثمر', 'مطور', 'شركة', 'ساعٍ', 'طرف آخر']) {
    addSelectOption(role, value, value);
  }
  role.addEventListener('change', renderConnectionSummary);
  roleCell.append(role);

  const shareCell = document.createElement('td');
  const share = document.createElement('input');
  share.type = 'number';
  share.min = '0';
  share.max = '100';
  share.step = '0.0001';
  share.value = '0';
  share.setAttribute('aria-label', 'نسبة الطرف من المتبقي');
  share.dataset.connectionPartyField = 'share';
  share.addEventListener('input', renderConnectionSummary);
  shareCell.append(share);

  const amountCell = document.createElement('td');
  amountCell.dataset.connectionPartyAmount = '';
  amountCell.textContent = '0 ريال';
  const removeCell = document.createElement('td');
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'tool-button';
  remove.textContent = 'إزالة';
  remove.setAttribute('aria-label', 'إزالة الطرف');
  remove.addEventListener('click', () => {
    if (body.rows.length > 1) row.remove();
    else {
      name.value = '';
      share.value = '0';
    }
    renderConnectionSummary();
  });
  removeCell.append(remove);
  row.append(nameCell, roleCell, shareCell, amountCell, removeCell);
  body.append(row);
  renderConnectionSummary();
}

function getConnectionTotals() {
  const price = Number(document.getElementById('connection-price').value);
  const value = Number.isFinite(price) && price > 0 ? price : 0;
  const rate = Number(document.getElementById('connection-rate').value);
  const fee = value * (Number.isFinite(rate) ? rate : 0) / 100;
  const platformShare = boundedPercent(document.getElementById('connection-platform-share'));
  const ownerShare = boundedPercent(document.getElementById('connection-owner-share'));
  const remainingPercent = Math.max(0, 100 - platformShare - ownerShare);
  const platformAmount = fee * platformShare / 100;
  const ownerAmount = fee * ownerShare / 100;
  const partyPool = fee * remainingPercent / 100;
  return { value, rate, fee, platformShare, ownerShare, remainingPercent, platformAmount, ownerAmount, partyPool };
}

function renderConnectionSummary() {
  const totals = getConnectionTotals();
  const rows = [...document.querySelectorAll('#connection-participants tr')];
  const partyShareTotal = rows.reduce((sum, row) => {
    const share = row.querySelector('[data-connection-party-field="share"]');
    return sum + boundedPercent(share);
  }, 0);
  document.getElementById('connection-fee-total').textContent = formatV7Currency(totals.fee);
  document.getElementById('connection-platform-total').textContent = formatV7Currency(totals.platformAmount);
  document.getElementById('connection-owner-total').textContent = formatV7Currency(totals.ownerAmount);
  document.getElementById('connection-party-total').textContent = formatV7Currency(totals.partyPool);

  for (const row of rows) {
    const share = boundedPercent(row.querySelector('[data-connection-party-field="share"]'));
    row.querySelector('[data-connection-party-amount]').textContent =
      formatV7Currency(totals.partyPool * share / 100);
  }

  const status = document.getElementById('connection-share-status');
  const fixedTotal = totals.platformShare + totals.ownerShare;
  if (fixedTotal > 100) {
    status.textContent = 'مجموع حصتي المنصة والمالك لا يمكن أن يتجاوز 100% من السعي.';
    status.dataset.state = 'error';
  } else if (Math.abs(partyShareTotal - 100) > 0.01 && totals.remainingPercent > 0) {
    status.textContent = `توزيع الأطراف ${partyShareTotal.toFixed(4)}% من المتبقي؛ المطلوب 100%. هذا تقدير محلي غير معتمد.`;
    status.dataset.state = 'pending';
  } else {
    status.textContent = 'توزيع الأطراف متوازن حسابياً. النسب غير موثقة ولا تنشئ استحقاقاً.';
    status.dataset.state = 'success';
  }

  const relation = document.getElementById('connection-relation');
  const title = document.getElementById('connection-title').value.trim() || 'فرصة بدون عنوان';
  const location = document.getElementById('connection-location').value.trim() || 'غير محدد';
  const relationLabel = relation.selectedOptions[0]?.textContent || 'غير محددة';
  const details = [
    `العلاقة: ${relationLabel}`,
    `المسار: ${document.getElementById('connection-route-label').textContent}`,
    `الخيار: ${activeConnectionAction || 'اختر مساراً أعلاه'}`,
    `الفرصة: ${title}`,
    `الموقع: ${location}`,
    `قيمة الصفقة: ${formatV7Currency(totals.value)}`,
    `السعي التقديري: ${totals.rate}% — ${formatV7Currency(totals.fee)}`,
    `حصة المنصة: ${totals.platformShare}% — ${formatV7Currency(totals.platformAmount)}`,
    `حصة المالك الأعلى: ${totals.ownerShare}% — ${formatV7Currency(totals.ownerAmount)}`,
  ];
  for (const row of rows) {
    const name = row.querySelector('[data-connection-party-field="name"]').value.trim() || 'طرف غير مسمى';
    const role = row.querySelector('[data-connection-party-field="role"]').value;
    const share = boundedPercent(row.querySelector('[data-connection-party-field="share"]'));
    details.push(`${role} ${name}: ${share.toFixed(4)}% من المتبقي`);
  }
  let summary = details.join(' · ');
  if (connectionSummaryHasPinnedContent) {
    summary += `\n\nتفاصيل مثبتة في ملخص الصفقة:\n${connectionPinnedDetails || 'لا توجد تفاصيل إضافية.'}`;
    if (connectionMessages.length > 0) {
      summary += '\n\nسجل الحوار والتفاوض:';
      for (const message of connectionMessages) {
        summary += `\n${message.timestamp} — ${message.speaker}: ${message.text}`;
      }
    }
  }
  summary += `\n\n${regulatoryDocumentDisclaimer}\n${regulatoryDocumentDisclaimerEn}`;
  document.getElementById('connection-summary').textContent = summary;
}

function renderConnectionActions() {
  const relation = document.getElementById('connection-relation').value;
  const config = connectionRelationConfig[relation];
  document.getElementById('connection-route-label').textContent = config.route;
  const host = document.getElementById('connection-actions');
  host.replaceChildren();
  activeConnectionAction = '';
  document.getElementById('connection-dialog-workspace').hidden = true;
  document.getElementById('connection-dialog-status').textContent = '';
  for (const action of config.actions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary-button';
    button.textContent = action;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      activeConnectionAction = action;
      for (const peer of host.querySelectorAll('button')) {
        peer.setAttribute('aria-pressed', String(peer === button));
      }
      document.getElementById('connection-dialog-workspace').hidden = false;
      document.getElementById('connection-action-status').textContent =
        `تم اختيار «${action}». تحفظ غرفة الحوار الرسائل والتفاصيل للمشاركين برمز الغرفة، ولا تنشر الفرصة للعامة.`;
      document.getElementById('connection-dialog-details').focus();
      renderConnectionSummary();
    });
    host.append(button);
  }
  renderConnectionSummary();
}

function formatConnectionMessageTime(timestamp) {
  return new Intl.DateTimeFormat('ar-SA', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(timestamp));
}

function renderConnectionMessages() {
  const host = document.getElementById('connection-chat-log');
  host.replaceChildren();
  if (connectionMessages.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'لا توجد رسائل بعد. أرسل رسالة لإضافتها إلى سجل الغرفة السحابي.';
    host.append(empty);
    return;
  }
  for (const message of connectionMessages) {
    const entry = document.createElement('article');
    entry.className = 'v7-card connection-chat-message';
    const header = document.createElement('header');
    const speaker = document.createElement('strong');
    speaker.textContent = `${message.speaker}${message.role ? ` · ${message.role}` : ''}`;
    const time = document.createElement('time');
    time.dateTime = message.timestamp;
    time.textContent = formatConnectionMessageTime(message.timestamp);
    const text = document.createElement('p');
    text.textContent = message.text;
    header.append(speaker, time);
    entry.append(header, text);
    host.append(entry);
  }
  host.scrollTop = host.scrollHeight;
}

function normalizeConnectionRoomCode(value) {
  const code = String(value || '').trim().toUpperCase();
  return /^[A-Z0-9_-]{16,64}$/.test(code) ? code : '';
}

function applyConnectionDialogUpdate(update, options = false) {
  if (!update || update.roomCode !== activeConnectionRoomCode) return;
  const notifyIncoming = typeof options === 'boolean' ? options : options?.notify === true;
  if (update.message && !connectionMessages.some((message) => message.id === update.message.id)) {
    const speakerIsCurrentUser =
      update.message.speakerName === document.getElementById('connection-chat-speaker').value.trim();
    connectionMessages.push({
      id: update.message.id,
      speaker: update.message.speakerName,
      role: update.message.speakerRole,
      text: update.message.messageText,
      timestamp: update.message.createdAt,
    });
    if (notifyIncoming && !speakerIsCurrentUser) {
      notifySmartEvent(
        'deal',
        'رسالة جديدة في غرفة التفاوض',
        `${update.message.speakerName}: ${update.message.messageText}`,
        '#connection-center',
        `deal-${update.roomCode}-${update.message.id}`,
      );
    }
  }
  if (typeof update.dealDetails === 'string') {
    connectionPinnedDetails = update.dealDetails;
    connectionSummaryHasPinnedContent = true;
    document.getElementById('connection-dialog-details').value = update.dealDetails;
  }
  renderConnectionMessages();
  renderConnectionSummary();
}

function playDealNudgeTone() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return;
  try {
    if (!nudgeAudioContext || nudgeAudioContext.state === 'closed') {
      nudgeAudioContext = new AudioContextConstructor();
    }
    const context = nudgeAudioContext;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, context.currentTime);
    oscillator.frequency.setValueAtTime(660, context.currentTime + 0.22);
    oscillator.frequency.setValueAtTime(880, context.currentTime + 0.44);
    oscillator.connect(gain);
    gain.connect(context.destination);
    const start = context.currentTime;
    gain.gain.setValueAtTime(0.0001, start);
    for (const pulse of [0, 0.34, 0.68]) {
      gain.gain.setValueAtTime(0.0001, start + pulse);
      gain.gain.exponentialRampToValueAtTime(0.24, start + pulse + 0.025);
      gain.gain.setValueAtTime(0.0001, start + pulse + 0.22);
    }
    oscillator.start(start);
    oscillator.stop(start + 1);
    if (context.state === 'suspended') {
      void context.resume().catch((error) => {
        console.warn('Deal room nudge audio could not resume:', error);
      });
    }
  } catch (error) {
    console.warn('Deal room nudge audio could not be played:', error);
  }
}

function showDealRoomNudge(nudge) {
  if (!nudge || nudge.roomCode !== activeConnectionRoomCode) return;
  const senderName = String(nudge.senderName || 'طرف');
  const sentAt = new Date(nudge.sentAt);
  const formattedTime = Number.isNaN(sentAt.getTime())
    ? 'الآن'
    : new Intl.DateTimeFormat('ar-SA', { dateStyle: 'medium', timeStyle: 'short' }).format(sentAt);
  const title = `🔔 استدعاء عاجل من ${senderName} في غرفة الصفقة`;
  const banner = document.getElementById('deal-nudge-alert');
  document.getElementById('deal-nudge-alert-text').textContent =
    `${title} — ${formattedTime}`;
  banner.hidden = false;
  if (dealNudgeDismissTimer) window.clearTimeout(dealNudgeDismissTimer);
  dealNudgeDismissTimer = window.setTimeout(() => {
    banner.hidden = true;
  }, 15000);
  try {
    if (typeof navigator.vibrate === 'function') navigator.vibrate([300, 150, 300]);
  } catch (error) {
    console.warn('Mobile vibration could not be started:', error);
  }
  playDealNudgeTone();
  showSmartNotification('deal-nudge', title, `وقت الاستدعاء: ${formattedTime}`, {
    tag: `deal-nudge-${activeConnectionRoomCode}-${nudge.sentAt}`,
    href: '#connection-center',
    silent: true,
  });
}

async function loadConnectionDialogRoom(value) {
  const roomCode = normalizeConnectionRoomCode(value);
  const status = document.getElementById('connection-dialog-status');
  const nudgeButton = document.getElementById('connection-room-nudge');
  nudgeButton.disabled = true;
  if (!roomCode) {
    status.textContent = 'أدخل رمز غرفة صالحاً يتكون من 16 إلى 64 حرفاً أو رقماً.';
    if (connectionDialogSocket) {
      connectionDialogSocket.disconnect();
      connectionDialogSocket = null;
    }
    activeConnectionRoomCode = '';
    connectionMessages = [];
    connectionPinnedDetails = '';
    connectionSummaryHasPinnedContent = false;
    renderConnectionMessages();
    return false;
  }
  document.getElementById('connection-room-code').value = roomCode;
  if (connectionDialogSocket) {
    connectionDialogSocket.disconnect();
    connectionDialogSocket = null;
  }
  activeConnectionRoomCode = roomCode;
  connectionMessages = [];
  connectionPinnedDetails = '';
  connectionSummaryHasPinnedContent = false;
  document.getElementById('connection-dialog-details').value = '';
  renderConnectionMessages();
  status.textContent = 'جارٍ تحميل سجل الغرفة من الخادم...';
  let initialLoadComplete = false;
  const pendingUpdates = [];
  if (typeof window.io === 'function') {
    connectionDialogSocket = window.io({
      auth: { dealDialogRoomCode: roomCode },
      reconnection: true,
      reconnectionAttempts: Infinity,
      timeout: 5000,
    });
    connectionDialogSocket.on('connect', () => {
      if (activeConnectionRoomCode !== roomCode) return;
      nudgeButton.disabled = false;
      if (initialLoadComplete) status.textContent = 'تم الاتصال بسجل الغرفة السحابي والتحديث الفوري.';
    });
    connectionDialogSocket.on('disconnect', () => {
      if (activeConnectionRoomCode === roomCode) nudgeButton.disabled = true;
    });
    connectionDialogSocket.on('deal_dialog_update', (update) => {
      if (!initialLoadComplete) pendingUpdates.push(update);
      else applyConnectionDialogUpdate(update, true);
    });
    connectionDialogSocket.on('deal_room_nudge', showDealRoomNudge);
    connectionDialogSocket.on('deal_room_nudge_error', (error) => {
      if (activeConnectionRoomCode === roomCode) {
        status.textContent = error.message || 'تعذر إرسال الوكزة إلى الأطراف.';
      }
    });
    connectionDialogSocket.on('connect_error', (error) => {
      console.error('Deal dialog Socket.IO connection failed:', error);
      if (activeConnectionRoomCode !== roomCode) return;
      nudgeButton.disabled = true;
      status.textContent = 'تم تحميل سجل الغرفة، لكن الاتصال الفوري غير متاح حالياً.';
    });
    if (connectionDialogSocket.connected) nudgeButton.disabled = false;
  }
  try {
    const response = await fetch(`/api/deal-dialog/${encodeURIComponent(roomCode)}`, {
      cache: 'no-store',
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.message || 'تعذر تحميل سجل الغرفة.');
    if (activeConnectionRoomCode !== roomCode) return false;
    connectionMessages = payload.messages.map((message) => ({
      id: message.id,
      speaker: message.speakerName,
      role: message.speakerRole,
      text: message.messageText,
      timestamp: message.createdAt,
    }));
    connectionPinnedDetails = payload.dealDetails || '';
    connectionSummaryHasPinnedContent = Boolean(connectionPinnedDetails);
    document.getElementById('connection-dialog-details').value = connectionPinnedDetails;
    renderConnectionMessages();
    renderConnectionSummary();
    initialLoadComplete = true;
    for (const update of pendingUpdates) applyConnectionDialogUpdate(update, true);
    pendingUpdates.length = 0;
    status.textContent = connectionDialogSocket?.connected
      ? 'تم الاتصال بسجل الغرفة السحابي والتحديث الفوري.'
      : typeof window.io === 'function'
        ? 'تم تحميل سجل الغرفة؛ جارٍ الاتصال بالتحديث الفوري...'
        : 'تم تحميل سجل الغرفة؛ التحديث الفوري غير متاح حالياً.';
    return true;
  } catch (error) {
    console.error('Deal dialog room loading failed:', error);
    if (activeConnectionRoomCode !== roomCode) return false;
    initialLoadComplete = true;
    for (const update of pendingUpdates) applyConnectionDialogUpdate(update, true);
    pendingUpdates.length = 0;
    status.textContent = error.message || 'تعذر تحميل غرفة الحوار من الخادم.';
    return false;
  }
}

async function postConnectionDialogEntry(payload) {
  const roomCode = normalizeConnectionRoomCode(document.getElementById('connection-room-code').value);
  if (!roomCode) {
    document.getElementById('connection-dialog-status').textContent =
      'أنشئ رمز غرفة أو أدخل رمز الغرفة المشتركة قبل الإرسال.';
    return false;
  }
  if (activeConnectionRoomCode !== roomCode && !(await loadConnectionDialogRoom(roomCode))) return false;
  try {
    const response = await fetch(`/api/deal-dialog/${encodeURIComponent(roomCode)}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'تعذر حفظ التحديث في الخادم.');
    applyConnectionDialogUpdate(result);
    return true;
  } catch (error) {
    console.error('Deal dialog entry save failed:', error);
    document.getElementById('connection-dialog-status').textContent =
      error.message || 'تعذر حفظ التحديث في الخادم.';
    return false;
  }
}

function initializeConnectionCenter() {
  const nudgeButton = document.getElementById('connection-room-nudge');
  const nudgeAlert = document.getElementById('deal-nudge-alert');
  nudgeButton.disabled = true;
  document.getElementById('deal-nudge-alert-dismiss').addEventListener('click', () => {
    nudgeAlert.hidden = true;
    if (dealNudgeDismissTimer) window.clearTimeout(dealNudgeDismissTimer);
    dealNudgeDismissTimer = null;
  });
  nudgeButton.addEventListener('click', () => {
    if (!connectionDialogSocket?.connected || !activeConnectionRoomCode) {
      document.getElementById('connection-dialog-status').textContent =
        'اتصل بغرفة تفاوض صالحة قبل إرسال الوكزة.';
      return;
    }
    connectionDialogSocket.emit('deal_room_nudge', {
      roomCode: activeConnectionRoomCode,
      senderName: document.getElementById('connection-chat-speaker').value.trim(),
    });
    document.getElementById('connection-dialog-status').textContent =
      'تم إرسال تنبيه الاستدعاء إلى المشاركين المتصلين بالغرفة.';
  });
  for (const tab of document.querySelectorAll('[data-connection-tab]')) {
    tab.addEventListener('click', () => {
      for (const peer of document.querySelectorAll('[data-connection-tab]')) {
        const active = peer === tab;
        peer.setAttribute('aria-selected', String(active));
        peer.classList.toggle('is-active', active);
      }
      for (const panel of document.querySelectorAll('[data-connection-panel]')) {
        panel.hidden = panel.dataset.connectionPanel !== tab.dataset.connectionTab;
      }
      if (tab.dataset.connectionTab === 'summary') renderConnectionSummary();
    });
  }
  document.getElementById('connection-message-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const speakerInput = document.getElementById('connection-chat-speaker');
    const roleInput = document.getElementById('connection-chat-role');
    const messageInput = document.getElementById('connection-chat-message');
    const speaker = speakerInput.value.trim();
    const text = messageInput.value.trim();
    const status = document.getElementById('connection-dialog-status');
    if (!speaker || !text) {
      status.textContent = 'أدخل اسم الطرف والرسالة قبل الإرسال.';
      return;
    }
    const sent = await postConnectionDialogEntry({
      speakerName: speaker,
      speakerRole: roleInput.value,
      messageText: text,
    });
    if (sent) {
      messageInput.value = '';
      status.textContent = 'تم حفظ الرسالة وبثها إلى المشاركين في الغرفة.';
      messageInput.focus();
    }
  });
  document.getElementById('connection-pin-details').addEventListener('click', async () => {
    const details = document.getElementById('connection-dialog-details').value.trim();
    const status = document.getElementById('connection-dialog-status');
    if (!details && connectionMessages.length === 0) {
      status.textContent = 'اكتب تفاصيل الصفقة أو أضف رسالة إلى سجل الحوار قبل التثبيت.';
      return;
    }
    const pinned = await postConnectionDialogEntry({
      speakerName: document.getElementById('connection-chat-speaker').value.trim(),
      speakerRole: document.getElementById('connection-chat-role').value,
      dealDetails: details,
    });
    if (!pinned) return;
    status.textContent = 'تم حفظ تفاصيل الصفقة المثبتة ومشاركتها مع الغرفة.';
    document.querySelector('[data-connection-tab="summary"]').click();
    document.getElementById('connection-summary').focus();
  });
  const roomCodeInput = document.getElementById('connection-room-code');
  const invitationUrl = (roomCode) => {
    const url = new URL(window.location.href);
    url.searchParams.set('dealRoom', roomCode);
    url.hash = 'connection-center';
    return url.href;
  };
  roomCodeInput.addEventListener('change', () => {
    void loadConnectionDialogRoom(roomCodeInput.value);
  });
  document.getElementById('connection-room-generate').addEventListener('click', () => {
    const bytes = new Uint8Array(12);
    window.crypto.getRandomValues(bytes);
    const code = [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
    roomCodeInput.value = code;
    void loadConnectionDialogRoom(code);
  });
  document.getElementById('connection-room-copy-invite').addEventListener('click', async () => {
    const code = normalizeConnectionRoomCode(roomCodeInput.value);
    const status = document.getElementById('connection-dialog-status');
    if (!code) {
      status.textContent = 'أنشئ رمز غرفة أو أدخل رمز الغرفة قبل نسخ رابط الدعوة.';
      return;
    }
    await copyV7Text(invitationUrl(code), status, 'تم نسخ رابط الدعوة المباشر للغرفة.');
  });
  const invitedRoomCode = new URLSearchParams(window.location.search).get('dealRoom');
  if (invitedRoomCode) {
    roomCodeInput.value = invitedRoomCode;
    void loadConnectionDialogRoom(invitedRoomCode);
  }
  document.getElementById('connection-copy-summary').addEventListener('click', async () => {
    await copyV7Text(
      document.getElementById('connection-summary').textContent,
      document.getElementById('connection-summary-status'),
      'تم نسخ ملخص الصفقة.',
    );
  });
  document.getElementById('connection-share-summary').addEventListener('click', async () => {
    const text = document.getElementById('connection-summary').textContent;
    const status = document.getElementById('connection-summary-status');
    if (typeof navigator.share !== 'function') {
      await copyV7Text(text, status, 'لا تتوفر المشاركة المباشرة؛ تم نسخ الملخص للمشاركة.');
      return;
    }
    try {
      await navigator.share({ title: 'ملخص الصفقة', text });
      status.textContent = 'تم فتح خيارات المشاركة في جهازك.';
    } catch (error) {
      if (error.name === 'AbortError') return;
      console.error('Connection summary sharing failed:', error);
      status.textContent = 'تعذرت مشاركة الملخص. يمكنك استخدام زر النسخ.';
    }
  });
  document.getElementById('connection-relation').addEventListener('change', renderConnectionActions);
  document.getElementById('connection-add-party').addEventListener('click', createConnectionPartyRow);
  document.getElementById('connection-equal-split').addEventListener('click', () => {
    const rows = [...document.querySelectorAll('#connection-participants tr')];
    const each = rows.length > 0 ? 100 / rows.length : 0;
    rows.forEach((row, index) => {
      const share = index === rows.length - 1 ? 100 - each * index : each;
      row.querySelector('[data-connection-party-field="share"]').value = share.toFixed(4);
    });
    renderConnectionSummary();
  });
  for (const id of ['connection-title', 'connection-location', 'connection-price', 'connection-rate', 'connection-platform-share', 'connection-owner-share']) {
    const input = document.getElementById(id);
    input.addEventListener('input', renderConnectionSummary);
    input.addEventListener('change', renderConnectionSummary);
  }
  document.getElementById('connection-review-deal').addEventListener('click', () => {
    const totals = getConnectionTotals();
    const partyShareTotal = [...document.querySelectorAll('#connection-participants [data-connection-party-field="share"]')]
      .reduce((sum, input) => sum + boundedPercent(input), 0);
    if (totals.platformShare + totals.ownerShare > 100 ||
        (totals.remainingPercent > 0 && Math.abs(partyShareTotal - 100) > 0.01)) {
      document.getElementById('connection-close-status').textContent =
        'تعذر نقل المسودة: راجع مجموع الحصص. لم يتم إغلاق أو تسجيل أي صفقة.';
      return;
    }
    document.getElementById('deal-title').value = document.getElementById('connection-title').value.trim();
    document.getElementById('deal-location').value = document.getElementById('connection-location').value.trim();
    document.getElementById('deal-price').value = document.getElementById('connection-price').value;
    document.getElementById('deal-saei-rate').value = document.getElementById('connection-rate').value;
    document.getElementById('deal-platform-share').value = String(totals.platformShare);
    document.getElementById('deal-owner-share').value = String(totals.ownerShare);
    updateDealCalculations();
    document.getElementById('connection-close-status').textContent =
      'نُقلت القيم إلى غرفة الصفقة للمراجعة المحلية فقط. لا يوجد هنا توثيق أو إغلاق أو تحويل مالي.';
    document.getElementById('deal-room').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  renderConnectionMessages();
  createConnectionPartyRow();
  renderConnectionActions();
}

function getHijriDateParts(date) {
  if (!hijriPartsFormatter) {
    hijriPartsFormatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: 'UTC',
    });
  }
  const parts = Object.fromEntries(hijriPartsFormatter.formatToParts(date).map((part) => [part.type, part.value]));
  return { year: Number(parts.year), month: Number(parts.month), day: Number(parts.day) };
}

function formatHijriInput(dateValue) {
  if (!dateValue) return '';
  const date = new Date(`${dateValue}T12:00:00Z`);
  if (!Number.isFinite(date.getTime())) return '';
  try {
    const parts = getHijriDateParts(date);
    return `${String(parts.year).padStart(4, '0')}-${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`;
  } catch (error) {
    console.warn('Hijri date formatting is unavailable in this browser:', error);
    return '';
  }
}

function hijriToGregorianDate(value) {
  const normalized = normalizeArabicDigits(String(value || '').trim());
  const match = normalized.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const target = { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
  if (target.year < 1300 || target.year > 1600 || target.month < 1 || target.month > 12 || target.day < 1 || target.day > 30) return null;
  const startYear = target.year + 622 - Math.floor(target.year / 33);
  const start = Date.UTC(startYear - 2, 0, 1, 12);
  const end = Date.UTC(startYear + 2, 0, 1, 12);
  try {
    for (let timestamp = start; timestamp < end; timestamp += 86400000) {
      const date = new Date(timestamp);
      const parts = getHijriDateParts(date);
      if (parts.year === target.year && parts.month === target.month && parts.day === target.day) {
        return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
      }
    }
  } catch (error) {
    console.warn('Hijri date conversion is unavailable in this browser:', error);
  }
  return null;
}

function formatDualDate(value) {
  if (!value) return 'غير محدد';
  const date = value instanceof Date ? value : new Date(`${value}T12:00:00`);
  if (!Number.isFinite(date.getTime())) return 'تاريخ غير صالح';
  const gregorian = new Intl.DateTimeFormat(getIntlLocale(), {
    calendar: 'gregory',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
  const hijri = formatHijriInput(
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
  );
  return hijri ? `${gregorian} م / ${hijri} هـ (أم القرى)` : `${gregorian} م`;
}

function syncDualDateInputs(gregorianInput, hijriInput) {
  if (!gregorianInput.dataset.dualDateBound) {
    gregorianInput.addEventListener('change', () => {
      hijriInput.value = formatHijriInput(gregorianInput.value);
    });
    hijriInput.addEventListener('change', () => {
      const converted = hijriToGregorianDate(hijriInput.value);
      if (!converted) {
        hijriInput.setCustomValidity('أدخل تاريخاً هجرياً صحيحاً بصيغة YYYY-MM-DD.');
        hijriInput.reportValidity();
        return;
      }
      hijriInput.setCustomValidity('');
      gregorianInput.value = converted;
      gregorianInput.dispatchEvent(new Event('change', { bubbles: true }));
    });
    gregorianInput.dataset.dualDateBound = 'true';
  }
  hijriInput.value = formatHijriInput(gregorianInput.value);
}

function initializeDualDateControls() {
  for (const [gregorianId, hijriId] of [
    ['deal-signing-date', 'deal-signing-date-hijri'],
    ['office-task-due', 'office-task-due-hijri'],
    ['agenda-date-gregorian', 'agenda-date-hijri'],
  ]) {
    syncDualDateInputs(document.getElementById(gregorianId), document.getElementById(hijriId));
  }
}

function loadAgendaItems() {
  const items = readV7Storage(v7StorageKeys.agenda, []);
  return Array.isArray(items) ? items.filter((item) => item && typeof item.title === 'string') : [];
}

function getAgendaSyncKey() {
  const key = readV7Storage(v7StorageKeys.agendaSyncKey, '');
  return typeof key === 'string' && /^[a-f0-9]{64}$/i.test(key) ? key.toLowerCase() : '';
}

function generateAgendaSyncKey() {
  const bytes = new Uint8Array(32);
  window.crypto.getRandomValues(bytes);
  return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function saveAgendaSyncKey(key) {
  if (!/^[a-f0-9]{64}$/i.test(key)) return false;
  return writeV7Storage(v7StorageKeys.agendaSyncKey, key.toLowerCase());
}

function mapCloudAgendaItem(item) {
  const details = item.details && typeof item.details === 'object' ? item.details : {};
  return {
    id: String(item.id),
    title: item.title,
    period: item.period,
    inputMode: item.inputMode || 'gregorian',
    date: item.dueDate,
    hijri: item.hijriDate || '',
    client: details.client || '',
    note: details.note || '',
    completed: item.completed === true,
  };
}

function checkAgendaDueNotifications(items = loadAgendaItems()) {
  const today = getLocalDateValue();
  const previouslyAlerted = readV7Storage(v7StorageKeys.agendaAlerted, []);
  const legacyAlerted = readV7Storage(v7StorageKeys.agendaNotifications, []);
  const alerted = new Set([
    ...(Array.isArray(previouslyAlerted) ? previouslyAlerted : []),
    ...(Array.isArray(legacyAlerted) ? legacyAlerted : []),
  ]);
  const dueItems = items.filter((item) =>
    item.completed !== true &&
    item.date === today &&
    !alerted.has(`${today}:${item.id}`),
  );
  if (dueItems.length === 0) return;
  const newKeys = dueItems.map((item) => `${today}:${item.id}`);
  const updatedKeys = [...alerted, ...newKeys].slice(-365);
  writeV7Storage(v7StorageKeys.agendaAlerted, updatedKeys);
  writeV7Storage(v7StorageKeys.agendaNotifications, updatedKeys.slice(-100));
  for (const item of dueItems) {
    notifySmartEvent(
      'agenda',
      'موعد مستحق اليوم',
      `${item.title}${item.client ? ` — ${item.client}` : ''}`,
      '#smart-agenda',
      `agenda-${today}-${item.id}`,
    );
  }
}

async function agendaRequest(path, options = {}) {
  const key = getAgendaSyncKey();
  if (!key) throw new Error('مفتاح مزامنة الأجندة غير متاح على هذا الجهاز.');
  const headers = { 'x-agenda-key': key, ...(options.headers || {}) };
  if (options.body) headers['content-type'] = 'application/json';
  const response = await fetch(path, { ...options, headers, cache: 'no-store' });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.message || 'تعذرت مزامنة الأجندة مع الخادم.');
  return payload;
}

async function syncAgendaFromCloud() {
  const status = document.getElementById('agenda-cloud-status');
  try {
    let response = await agendaRequest('/api/agenda');
    let cloudItems = response.items.map(mapCloudAgendaItem);
    const localItems = loadAgendaItems();
    const pendingLocalItems = localItems.filter((item) => !/^\d+$/.test(String(item.id || '')));
    for (const item of pendingLocalItems) {
      await agendaRequest('/api/agenda', {
        method: 'POST',
        body: JSON.stringify({
          title: item.title,
          period: item.period,
          inputMode: item.inputMode || 'gregorian',
          dueDate: item.date,
          hijriDate: item.hijri || '',
          completed: item.completed === true,
          details: { client: item.client || '', note: item.note || '' },
        }),
      });
    }
    if (pendingLocalItems.length > 0) {
      response = await agendaRequest('/api/agenda');
      cloudItems = response.items.map(mapCloudAgendaItem);
    }
    if (!writeV7Storage(v7StorageKeys.agenda, cloudItems)) {
      throw new Error('تعذر تحديث النسخة الاحتياطية المحلية للأجندة.');
    }
    renderAgendaItems();
    status.textContent = 'تمت مزامنة جدول الأعمال مع PostgreSQL؛ النسخة المحلية محدثة.';
    checkAgendaDueNotifications();
  } catch (error) {
    console.error('Agenda cloud sync failed:', error);
    status.textContent = `تعذرت مزامنة الأجندة؛ ستبقى النسخة المحلية متاحة. ${error.message}`;
    renderAgendaItems();
  }
}

async function updateCloudAgendaItem(id, completed) {
  const status = document.getElementById('agenda-cloud-status');
  try {
    const response = await agendaRequest(`/api/agenda/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ completed }),
    });
    const updated = mapCloudAgendaItem(response.item);
    const items = loadAgendaItems().map((item) => item.id === id ? updated : item);
    if (!writeV7Storage(v7StorageKeys.agenda, items)) {
      throw new Error('تعذر تحديث النسخة الاحتياطية المحلية للأجندة.');
    }
    renderAgendaItems();
    status.textContent = 'تم تحديث حالة الموعد في السحابة.';
  } catch (error) {
    console.error('Agenda item update failed:', error);
    status.textContent = `تعذر تحديث الموعد على الخادم. ${error.message}`;
  }
}

async function deleteCloudAgendaItem(id) {
  const status = document.getElementById('agenda-cloud-status');
  try {
    await agendaRequest(`/api/agenda/${encodeURIComponent(id)}`, { method: 'DELETE' });
    const items = loadAgendaItems().filter((item) => item.id !== id);
    if (!writeV7Storage(v7StorageKeys.agenda, items)) {
      throw new Error('تعذر تحديث النسخة الاحتياطية المحلية للأجندة.');
    }
    renderAgendaItems();
    status.textContent = 'تم حذف الموعد من السحابة والنسخة المحلية.';
  } catch (error) {
    console.error('Agenda item deletion failed:', error);
    status.textContent = `تعذر حذف الموعد من الخادم. ${error.message}`;
  }
}

function renderAgendaItems() {
  const host = document.getElementById('agenda-items');
  const items = loadAgendaItems()
    .filter((item) => activeAgendaPeriod === 'all' || item.period === activeAgendaPeriod)
    .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
  host.replaceChildren();
  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'v7-empty';
    empty.textContent = 'لا توجد مواعيد في هذا التصنيف.';
    host.append(empty);
    return;
  }
  const periodNames = { daily: 'يومي', weekly: 'أسبوعي', monthly: 'شهري', yearly: 'سنوي' };
  for (const item of items) {
    const entry = document.createElement('article');
    entry.className = 'agenda-entry';
    const title = document.createElement('strong');
    title.textContent = `${item.completed ? '✓ ' : ''}${item.title}`;
    const date = document.createElement('time');
    date.dateTime = item.date || '';
    date.textContent = `${formatDualDate(item.date)}${item.hijri ? ` — ${item.hijri} هـ` : ''}`;
    const detail = document.createElement('p');
    detail.textContent = [
      periodNames[item.period] || 'يومي',
      item.client ? `العميل: ${item.client}` : '',
      item.note || '',
    ].filter(Boolean).join(' · ');
    const actions = document.createElement('div');
    actions.className = 'v7-actions';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'tool-button';
    toggle.textContent = item.completed ? 'إعادة فتح الموعد' : 'تمييز كمكتمل';
    toggle.addEventListener('click', () => {
      void updateCloudAgendaItem(String(item.id), !item.completed);
    });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'tool-button';
    remove.textContent = 'حذف الموعد';
    remove.addEventListener('click', () => {
      void deleteCloudAgendaItem(String(item.id));
    });
    actions.append(toggle, remove);
    entry.append(title, date, detail, actions);
    host.append(entry);
  }
}

function initializeAgenda() {
  const dateInput = document.getElementById('agenda-date-gregorian');
  let agendaSyncKey = getAgendaSyncKey();
  if (!agendaSyncKey) {
    try {
      agendaSyncKey = generateAgendaSyncKey();
    } catch (error) {
      console.error('Could not generate agenda sync key:', error);
    }
    if (agendaSyncKey && !saveAgendaSyncKey(agendaSyncKey)) agendaSyncKey = '';
  }
  document.getElementById('agenda-sync-key').value = agendaSyncKey;
  document.getElementById('agenda-sync-key-copy').addEventListener('click', async () => {
    const status = document.getElementById('agenda-cloud-status');
    if (!getAgendaSyncKey()) {
      status.textContent = 'لا يوجد مفتاح صالح لنسخه؛ أعد تحميل الصفحة وحاول مجدداً.';
      return;
    }
    await copyV7Text(
      getAgendaSyncKey(),
      status,
      'تم نسخ المفتاح السري. استخدمه على أجهزتك الأخرى للوصول إلى الأجندة.',
    );
  });
  document.getElementById('agenda-sync-key-import').addEventListener('click', () => {
    const status = document.getElementById('agenda-cloud-status');
    const key = document.getElementById('agenda-sync-key').value.trim();
    if (!saveAgendaSyncKey(key)) {
      status.textContent = 'أدخل مفتاح مزامنة صالحاً بطول 64 خانة سداسية عشرية.';
      return;
    }
    status.textContent = 'تم حفظ مفتاح المزامنة لهذا الجهاز؛ جارٍ تحميل الأجندة...';
    void syncAgendaFromCloud();
  });
  dateInput.value = getLocalDateValue();
  syncDualDateInputs(dateInput, document.getElementById('agenda-date-hijri'));
  document.getElementById('agenda-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const item = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      title: document.getElementById('agenda-title').value.trim(),
      period: document.getElementById('agenda-period').value,
      inputMode: 'gregorian',
      date: dateInput.value,
      hijri: document.getElementById('agenda-date-hijri').value.trim(),
      client: document.getElementById('agenda-client').value.trim(),
      note: document.getElementById('agenda-note').value.trim(),
      completed: false,
    };
    if (writeV7Storage(v7StorageKeys.agenda, [...loadAgendaItems(), item])) {
      event.currentTarget.reset();
      dateInput.value = getLocalDateValue();
      syncDualDateInputs(dateInput, document.getElementById('agenda-date-hijri'));
      document.getElementById('agenda-reminder').textContent =
        `تم حفظ الموعد محلياً؛ جارٍ حفظه سحابياً: ${item.title} — ${formatDualDate(item.date)}.`;
      renderAgendaItems();
      try {
        const response = await agendaRequest('/api/agenda', {
          method: 'POST',
          body: JSON.stringify({
            title: item.title,
            period: item.period,
            inputMode: item.inputMode,
            dueDate: item.date,
            hijriDate: item.hijri,
            completed: item.completed,
            details: { client: item.client, note: item.note },
          }),
        });
        const savedItem = mapCloudAgendaItem(response.item);
        const items = loadAgendaItems().map((entry) => entry.id === item.id ? savedItem : entry);
        if (!writeV7Storage(v7StorageKeys.agenda, items)) {
          throw new Error('تعذر تحديث النسخة الاحتياطية المحلية للأجندة.');
        }
        document.getElementById('agenda-reminder').textContent =
          `تم حفظ الموعد سحابياً: ${item.title} — ${formatDualDate(item.date)}.`;
        document.getElementById('agenda-cloud-status').textContent = 'تمت مزامنة الموعد الجديد.';
        renderAgendaItems();
        checkAgendaDueNotifications();
      } catch (error) {
        console.error('Agenda item save failed:', error);
        document.getElementById('agenda-cloud-status').textContent =
          `تعذر حفظ الموعد في السحابة؛ بقيت نسخة احتياطية محلية. ${error.message}`;
      }
    }
  });
  for (const button of document.querySelectorAll('[data-agenda-period]')) {
    button.addEventListener('click', () => {
      activeAgendaPeriod = button.dataset.agendaPeriod;
      for (const peer of document.querySelectorAll('[data-agenda-period]')) {
        const active = peer === button;
        peer.classList.toggle('is-active', active);
        peer.setAttribute('aria-pressed', String(active));
      }
      renderAgendaItems();
    });
  }
  renderAgendaItems();
  checkAgendaDueNotifications();
  window.setInterval(checkAgendaDueNotifications, 60 * 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkAgendaDueNotifications();
  });
  if (agendaSyncKey) void syncAgendaFromCloud();
}

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"' && quoted && text[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === ',' && !quoted) {
      row.push(cell.trim());
      cell = '';
    } else if ((character === '\n' || character === '\r') && !quoted) {
      if (character === '\r' && text[index + 1] === '\n') index += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += character;
    }
  }
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  if (quoted) throw new Error('ملف CSV يحتوي على حقل اقتباس غير مكتمل.');
  return rows;
}

function parseVCardContacts(text, group) {
  const unfolded = text.replace(/\r?\n[ \t]/g, '');
  const cards = unfolded.split(/BEGIN:VCARD/i).slice(1);
  return cards.map((card) => {
    const lines = card.split(/\r?\n/);
    const fields = {};
    for (const line of lines) {
      const match = line.match(/^(?:item\d+\.)?(FN|N|TEL|ORG|ADR)(?:;[^:]*)?:(.*)$/i);
      if (!match) continue;
      const key = match[1].toUpperCase();
      if (fields[key]) continue;
      fields[key] = match[2].replace(/\\([,;\\])/g, '$1').trim();
    }
    const address = fields.ADR ? fields.ADR.split(';') : [];
    const structuredName = fields.N ? fields.N.split(';').filter(Boolean).reverse().join(' ') : '';
    return {
      name: fields.FN || structuredName,
      phone: fields.TEL || '',
      company: fields.ORG || '',
      city: address[3] || '',
      group,
    };
  }).filter((entry) => entry.name || entry.phone);
}

function parseCsvContacts(text, group) {
  const rows = parseCsvRows(text.replace(/^\uFEFF/, ''));
  if (rows.length === 0) return [];
  const normalizeHeader = (value) => normalizeSearchText(value);
  const headers = rows[0].map(normalizeHeader);
  const findHeader = (aliases) => headers.findIndex((header) => aliases.some((alias) => header.includes(alias)));
  const nameIndex = findHeader(['name', 'الاسم', 'جهة الاتصال', 'contact']);
  const phoneIndex = findHeader(['phone', 'mobile', 'tel', 'الهاتف', 'الجوال', 'رقم']);
  const hasHeader = nameIndex >= 0 || phoneIndex >= 0;
  const column = (values, aliases, fallback) => {
    const found = values.findIndex((header) => aliases.some((alias) => header.includes(alias)));
    return found >= 0 ? found : fallback;
  };
  const indexes = hasHeader
    ? {
      name: column(headers, ['name', 'الاسم', 'جهة الاتصال', 'contact'], 0),
      phone: column(headers, ['phone', 'mobile', 'tel', 'الهاتف', 'الجوال', 'رقم'], 1),
      company: column(headers, ['company', 'organization', 'org', 'الشركة', 'المنشأة'], 2),
      city: column(headers, ['city', 'المدينة'], 3),
      group: column(headers, ['group', 'المجموعة'], -1),
    }
    : { name: 0, phone: 1, company: 2, city: 3, group: -1 };
  const dataRows = hasHeader ? rows.slice(1) : rows;
  return dataRows.map((entry) => ({
    name: entry[indexes.name] || '',
    phone: entry[indexes.phone] || '',
    company: entry[indexes.company] || '',
    city: entry[indexes.city] || '',
    group: (indexes.group >= 0 && entry[indexes.group]) || group,
  })).filter((entry) => entry.name || entry.phone);
}

function normalizeV8Contact(contact) {
  const name = String(contact.name || '').trim().slice(0, 120);
  const phone = String(contact.phone || '').trim().replace(/[^\d+]/g, '').slice(0, 24);
  if (!name || !/^\+?\d{6,20}$/.test(phone)) return null;
  return {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`,
    name,
    phone,
    company: String(contact.company || '').trim().slice(0, 120),
    city: String(contact.city || '').trim().slice(0, 100),
    group: String(contact.group || 'جهات الاتصال').trim().slice(0, 60) || 'جهات الاتصال',
  };
}

function getV8Contacts() {
  const contacts = readV7Storage(v8ContactsStorageKey, []);
  return Array.isArray(contacts) ? contacts.filter((contact) =>
    contact && typeof contact.name === 'string' && typeof contact.phone === 'string',
  ) : [];
}

function renderV8Contacts() {
  const host = document.getElementById('contacts-list');
  const contacts = getV8Contacts();
  const search = normalizeSearchText(document.getElementById('contact-search').value);
  const groupFilter = document.getElementById('contact-group-filter').value;
  const groups = [...new Set(contacts.map((contact) => contact.group).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'ar'));
  const filter = document.getElementById('contact-group-filter');
  const selectedGroup = filter.value;
  filter.replaceChildren();
  addSelectOption(filter, '', 'كل المجموعات');
  for (const group of groups) addSelectOption(filter, group, group);
  if (groups.includes(selectedGroup)) filter.value = selectedGroup;
  const visible = contacts.filter((contact) => {
    const matchesText = normalizeSearchText([contact.name, contact.company, contact.city, contact.phone, contact.group].join(' ')).includes(search);
    return matchesText && (!groupFilter || contact.group === groupFilter);
  });
  host.replaceChildren();
  if (visible.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'v7-empty';
    empty.textContent = contacts.length ? 'لا توجد جهات مطابقة للبحث أو المجموعة.' : 'لا توجد جهات اتصال محفوظة.';
    host.append(empty);
    return;
  }
  for (const contact of visible) {
    const row = document.createElement('div');
    row.className = 'v8-contact-row';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.dataset.contactId = contact.id;
    checkbox.setAttribute('aria-label', `تحديد جهة الاتصال ${contact.name}`);
    const description = document.createElement('span');
    description.textContent = `${contact.name} · ${contact.phone}${contact.company ? ` · ${contact.company}` : ''}${contact.city ? ` · ${contact.city}` : ''} · ${contact.group}`;
    const waPhone = contact.phone.replace(/^\+/, '');
    const message = document.createElement('a');
    message.className = 'tool-button';
    message.href = `https://wa.me/${encodeURIComponent(waPhone)}?text=${encodeURIComponent(document.getElementById('contact-message-text').value)}`;
    message.target = '_blank';
    message.rel = 'noopener noreferrer';
    message.textContent = 'فتح محادثة';
    row.append(checkbox, description, message);
    host.append(row);
  }
}

function initializeV8Contacts() {
  document.getElementById('contact-group-filter').addEventListener('change', renderV8Contacts);
  document.getElementById('contact-message-text').addEventListener('input', renderV8Contacts);
  document.getElementById('contact-add-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const contact = normalizeV8Contact({
      name: document.getElementById('contact-name').value,
      phone: document.getElementById('contact-phone').value,
      company: document.getElementById('contact-company').value,
      city: document.getElementById('contact-city').value,
      group: document.getElementById('contact-group').value,
    });
    if (!contact) {
      document.getElementById('contacts-import-status').textContent = 'أدخل اسماً ورقم هاتف صحيحاً (6 إلى 20 رقماً).';
      return;
    }
    const contacts = getV8Contacts();
    if (contacts.length >= 1000) {
      document.getElementById('contacts-import-status').textContent = 'وصلت إلى حد 1000 جهة اتصال على هذا الجهاز.';
      return;
    }
    const updated = [...contacts, contact];
    if (writeV7Storage(v8ContactsStorageKey, updated)) {
      event.currentTarget.reset();
      document.getElementById('contact-group').value = 'جهات الاتصال';
      renderV8Contacts();
    }
  });
  document.getElementById('contacts-import-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const file = document.getElementById('contacts-import-file').files[0];
    const status = document.getElementById('contacts-import-status');
    if (!file) {
      status.textContent = 'اختر ملف vCard أو CSV أولاً.';
      return;
    }
    if (file.size > 1024 * 1024) {
      status.textContent = 'الملف يتجاوز الحد الأقصى 1 ميغابايت.';
      return;
    }
    try {
      const text = await file.text();
      const imported = /\.vcf|\.vcard$/i.test(file.name)
        ? parseVCardContacts(text, 'مستورد')
        : parseCsvContacts(text, 'مستورد');
      if (imported.length > 500) throw new Error('الملف يتجاوز حد 500 جهة.');
      const existing = getV8Contacts();
      const knownPhones = new Set(existing.map((contact) => contact.phone));
      const normalized = [];
      for (const entry of imported) {
        const contact = normalizeV8Contact(entry);
        if (!contact || knownPhones.has(contact.phone)) continue;
        knownPhones.add(contact.phone);
        normalized.push(contact);
      }
      if (existing.length + normalized.length > 1000) throw new Error('سيؤدي الاستيراد إلى تجاوز حد 1000 جهة.');
      if (!normalized.length) throw new Error('لم يتم العثور على سجلات صالحة بأسماء وأرقام هواتف.');
      if (writeV7Storage(v8ContactsStorageKey, [...existing, ...normalized])) {
        status.textContent = `تم استيراد ${normalized.length} جهة محلياً؛ لم تُرفع البيانات ولم تُرسل رسائل.`;
        event.currentTarget.reset();
        renderV8Contacts();
      } else {
        status.textContent = 'تعذر حفظ جهات الاتصال محلياً. تحقق من مساحة التخزين في المتصفح.';
      }
    } catch (error) {
      status.textContent = error instanceof Error ? error.message : 'تعذر قراءة ملف جهات الاتصال.';
    }
  });
  document.getElementById('contact-message-selected').addEventListener('click', () => {
    const selected = [...document.querySelectorAll('#contacts-list [data-contact-id]:checked')];
    if (selected.length !== 1) {
      document.getElementById('contacts-import-status').textContent = 'حدد جهة واحدة فقط؛ الإرسال الجماعي غير متاح.';
      return;
    }
    const row = selected[0].closest('.v8-contact-row');
    row?.querySelector('a')?.click();
  });
  renderV8Contacts();
}

const arabicNumberWords = Object.freeze({
  units: ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'],
  teens: ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'],
  tens: ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'],
  hundreds: ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'],
});
const englishNumberWords = Object.freeze({
  units: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'],
  teens: ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'],
  tens: ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'],
});

function underThousandArabic(value) {
  const number = Math.floor(value);
  if (number === 0) return 'صفر';
  const parts = [];
  const hundred = Math.floor(number / 100);
  const remainder = number % 100;
  if (hundred) parts.push(arabicNumberWords.hundreds[hundred]);
  if (remainder >= 20) {
    const unit = remainder % 10;
    parts.push(`${unit ? `${arabicNumberWords.units[unit]} و` : ''}${arabicNumberWords.tens[Math.floor(remainder / 10)]}`);
  } else if (remainder >= 10) {
    parts.push(arabicNumberWords.teens[remainder - 10]);
  } else if (remainder > 0) {
    parts.push(arabicNumberWords.units[remainder]);
  }
  return parts.join(' و');
}

function integerToArabicWords(value) {
  const number = Math.floor(value);
  if (number === 0) return 'صفر';
  const scales = [[1e12, 'تريليون'], [1e9, 'مليار'], [1e6, 'مليون'], [1e3, 'ألف']];
  let remainder = number;
  const parts = [];
  for (const [scale, label] of scales) {
    const group = Math.floor(remainder / scale);
    if (group > 0) {
      parts.push(`${underThousandArabic(group)} ${label}`);
      remainder %= scale;
    }
  }
  if (remainder > 0) parts.push(underThousandArabic(remainder));
  return parts.join(' و');
}

function underThousandEnglish(value) {
  const number = Math.floor(value);
  if (number < 10) return englishNumberWords.units[number];
  if (number < 20) return englishNumberWords.teens[number - 10];
  const tens = englishNumberWords.tens[Math.floor(number / 10)];
  const unit = number % 10;
  if (number < 100) return unit ? `${tens}-${englishNumberWords.units[unit]}` : tens;
  const remainder = number % 100;
  return `${englishNumberWords.units[Math.floor(number / 100)]} hundred${remainder ? ` and ${underThousandEnglish(remainder)}` : ''}`;
}

function integerToEnglishWords(value) {
  const number = Math.floor(value);
  if (number === 0) return 'zero';
  const scales = [[1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']];
  let remainder = number;
  const parts = [];
  for (const [scale, label] of scales) {
    const group = Math.floor(remainder / scale);
    if (group > 0) {
      parts.push(`${underThousandEnglish(group)} ${label}`);
      remainder %= scale;
    }
  }
  if (remainder > 0) parts.push(underThousandEnglish(remainder));
  return parts.join(' ');
}

function parseArabicIntegerWords(text) {
  let normalizedText = text;
  arabicNumberWords.teens.forEach((word, index) => {
    normalizedText = normalizedText.replaceAll(word, ` ${index + 10} `);
  });
  const unitMap = new Map();
  for (let index = 1; index < arabicNumberWords.units.length; index += 1) {
    unitMap.set(arabicNumberWords.units[index], index);
  }
  unitMap.set('صفر', 0);
  arabicNumberWords.teens.forEach((word, index) => unitMap.set(word, index + 10));
  arabicNumberWords.tens.forEach((word, index) => { if (word) unitMap.set(word, index * 10); });
  arabicNumberWords.hundreds.forEach((word, index) => { if (word) unitMap.set(word, index * 100); });
  const scales = new Map([['ألف', 1e3], ['مليون', 1e6], ['مليار', 1e9], ['تريليون', 1e12]]);
  let total = 0;
  let current = 0;
  for (const rawToken of normalizedText.replace(/[،,.]/g, ' ').split(/\s+/).filter(Boolean)) {
    if (rawToken === 'و') continue;
    let token = rawToken;
    if (!unitMap.has(token) && !scales.has(token) && token.startsWith('و')) token = token.slice(1);
    if (/^\d+$/.test(token)) current += Number(token);
    else if (unitMap.has(token)) current += unitMap.get(token);
    else if (scales.has(token)) {
      total += (current || 1) * scales.get(token);
      current = 0;
    } else if (token !== 'و') {
      return null;
    }
  }
  return total + current;
}

function parseEnglishIntegerWords(text) {
  const dictionary = new Map();
  englishNumberWords.units.forEach((word, index) => dictionary.set(word, index));
  englishNumberWords.teens.forEach((word, index) => dictionary.set(word, index + 10));
  englishNumberWords.tens.forEach((word, index) => { if (word) dictionary.set(word, index * 10); });
  const scales = new Map([['thousand', 1e3], ['million', 1e6], ['billion', 1e9], ['trillion', 1e12]]);
  let total = 0;
  let current = 0;
  for (const token of text.toLowerCase().replace(/-/g, ' ').split(/\s+/).filter(Boolean)) {
    if (dictionary.has(token)) current += dictionary.get(token);
    else if (token === 'hundred') current = (current || 1) * 100;
    else if (scales.has(token)) {
      total += (current || 1) * scales.get(token);
      current = 0;
    } else if (token !== 'and') return null;
  }
  return total + current;
}

function parseAmountInWords(text) {
  const rawInput = String(text || '').split('·')[0]
    .replace(/^(?:بالعربية|english):\s*/iu, '')
    .trim();
  const input = normalizeArabicDigits(rawInput);
  if (!input) return null;
  const numeric = input.replace(/[٬,\s]/g, '').replace(/٫/g, '.');
  if (/^\d+(?:\.\d{1,2})?$/.test(numeric)) {
    const parsed = Number(numeric);
    return Number.isFinite(parsed) ? parsed : null;
  }
  const arabicCurrencyIndex = input.search(/ريال/);
  if (arabicCurrencyIndex >= 0) {
    const wholeText = input.slice(0, arabicCurrencyIndex);
    const fractionalText = input.slice(arabicCurrencyIndex).replace(/^ريال(?:اً)?/u, '').replace(/هللة.*$/u, '').replace(/^[\s،و]+/u, '');
    const whole = parseArabicIntegerWords(wholeText);
    const fractional = fractionalText ? parseArabicIntegerWords(fractionalText) : 0;
    return whole === null || fractional === null ? null : whole + fractional / 100;
  }
  const englishCurrencyIndex = input.toLowerCase().search(/riyal/);
  if (englishCurrencyIndex >= 0) {
    const wholeText = input.slice(0, englishCurrencyIndex);
    const fractionalText = input.slice(englishCurrencyIndex).replace(/^riyals?/i, '').replace(/halalas?.*$/i, '').replace(/^[\s,]+and\s+/i, '');
    const whole = parseEnglishIntegerWords(wholeText);
    const fractional = fractionalText ? parseEnglishIntegerWords(fractionalText) : 0;
    return whole === null || fractional === null ? null : whole + fractional / 100;
  }
  return /[\u0600-\u06FF]/.test(input)
    ? parseArabicIntegerWords(input)
    : parseEnglishIntegerWords(input);
}

function formatAmountInWords(value) {
  const roundedHalalas = Math.round(value * 100);
  const whole = Math.floor(roundedHalalas / 100);
  const fractional = roundedHalalas % 100;
  const arabic = `${integerToArabicWords(whole)} ريال${fractional ? ` و${underThousandArabic(fractional)} هللة` : ''}`;
  const english = `${integerToEnglishWords(whole)} riyals${fractional ? ` and ${integerToEnglishWords(fractional)} halalas` : ''}`;
  return `بالعربية: ${arabic} · English: ${english}`;
}

function initializeAmountWords() {
  const ids = [
    'asset-price', 'asset-price-flex', 'custom-saei-flex', 'deal-price', 'connection-price',
    'mortgage-price', 'poster-bid', 'poster-owner-price', 'listing-price', 'product-price',
    'product-commission-value',
  ];
  for (const id of ids) {
    const amountInput = document.getElementById(id);
    if (!(amountInput instanceof HTMLInputElement) || amountInput.type !== 'number') continue;
    const control = document.createElement('div');
    control.className = 'amount-words';
    const label = document.createElement('label');
    const wordsInput = document.createElement('input');
    wordsInput.type = 'text';
    wordsInput.maxLength = 400;
    wordsInput.autocomplete = 'off';
    wordsInput.id = `${id}-words`;
    label.htmlFor = wordsInput.id;
    label.textContent = 'التفقيط (عربي / English) — اكتب رقماً أو مبلغاً مكتوباً';
    const output = document.createElement('output');
    output.setAttribute('aria-live', 'polite');
    const updateWords = () => {
      const value = Number(amountInput.value);
      if (!amountInput.value || !Number.isFinite(value) || value < 0) {
        output.textContent = '';
        return;
      }
      wordsInput.value = formatAmountInWords(value);
      output.textContent = wordsInput.value;
    };
    amountInput.addEventListener('input', updateWords);
    amountInput.addEventListener('change', updateWords);
    wordsInput.addEventListener('change', () => {
      const value = parseAmountInWords(wordsInput.value);
      if (value === null || value < 0 || value > 9999999999999.99) {
        output.textContent = 'لم يتم التعرف على المبلغ؛ استخدم الأرقام أو صيغة تفقيط المبلغ المعروضة.';
        return;
      }
      amountInput.value = String(value);
      amountInput.dispatchEvent(new Event('input', { bubbles: true }));
      amountInput.dispatchEvent(new Event('change', { bubbles: true }));
    });
    control.append(label, wordsInput, output);
    amountInput.insertAdjacentElement('afterend', control);
    updateWords();
  }
}

const translations = Object.freeze({
  ar: {
    appTitle: 'بورصة العالمي الدولية للأصول والعقارات',
    appSubtitle: 'منصة الأصول والعقارات',
    navHome: 'الرئيسية', navAddListing: 'إضافة إعلان', navAffiliate: 'المنتجات والتسويق بالعمولة',
    navStories: 'قصص VIP', navMarket: 'السوق', navOffice: 'المكتب والدفتر',
    navPartners: 'الشركاء والتمويل', navJobs: 'الوظائف', navStaff: 'بوابة الموظفين',
    navInvite: 'دعوة جهات الاتصال', navContact: 'تواصل معنا', navAdd: '+ إضافة',
    navForYou: 'طلبات تهمك', navMessages: 'المحادثات',
    connectionHeading: 'مركز الترابط الحي والملخص السريع',
    connectionIntro: 'اختر العلاقة، ثم وزّع النسب من المتبقي بعد تثبيت نصيب المنصة والمالك. هذا ملخص حسابي محلي، وليس عقداً أو اعتماداً أو تحصيلاً.',
    connectionTabRelationship: 'العلاقة والفرصة', connectionTabAllocation: 'الحصص والأطراف',
    connectionTabSummary: 'ملخص وانتقال', connectionDialogHeading: 'غرفة الحوار والمراسلة السريعة بين الأطراف',
    connectionRoomPlaceholder: 'أدخل رمز الغرفة أو أنشئ غرفة جديدة',
    connectionDetailsPlaceholder: 'اكتب تفاصيل الأصل والشروط والمعلومات التي وافق الأطراف على تداولها.',
    connectionMessagePlaceholder: 'اكتب رسالة تفاوض...', connectionGenerateRoom: 'إنشاء رمز غرفة',
    connectionCopyInvite: 'نسخ رابط الدعوة', connectionSend: 'إرسال إلى سجل الحوار',
    connectionPin: 'تثبيت التفاصيل في ملخص الصفقة', connectionNudge: '🔔 إرسال وكزة استدعاء / رنين عاجل للأطراف',
    connectionSummaryHeading: 'الملخص السريع', connectionCopySummary: 'نسخ ملخص الصفقة',
    connectionShareSummary: 'مشاركة الملخص', connectionDealDocs: 'توثيق العقد وخطاب البنك',
    connectionCall: 'اتصال مرئي / سمعي / نصي', connectionReview: 'إغلاق / مراجعة الصفقة',
    connectionOffice: 'الدفتر', connectionAccount: 'حسابي',
    marketHeading: '🛒 بورصة تجارة الأصول المتعددة', marketSections: 'أقسام السوق',
    marketRequests: 'الطلبات', marketListings: 'الإعلانات', marketBrokers: 'عقارات الوسطاء',
    marketOwners: 'عقارات الملاك', marketDevelopers: 'عقارات المطورين',
    marketBrokerDeals: 'صفقات وسطاء المنصة', marketType: 'نوع العقار',
    marketAllTypes: 'كل الأنواع', marketRealEstate: 'عقار', marketAsset: 'أصل أو منشأة',
    marketMap: 'خريطة النتائج', marketMyLocation: 'موقعي',
    dealHeading: 'غرفة الصفقة والتفاوض الموحدة',
    dealIntro: 'مساحة إعداد محلية لعرض بيانات الصفقة على المالك والمشتري والسعاة عند استخدام الجهاز نفسه. لا تُرسل البيانات أو تُحفظ في الخادم، ولا تستبدل عقداً أو تحققاً نظامياً.',
    advancedOptions: '⚙️ خيارات وأدوات متقدمة', dealTitlePlaceholder: 'مثال: بيع أرض تجارية',
    dealSpecifications: 'تفاصيل ومواصفات الصفقة وشروط الأطراف',
    dealSpecificationsPlaceholder: 'المساحة، مواصفات الأصل، الشروط والملاحظات التي يرغب الأطراف بعرضها',
    dealShowcase: 'عرض ملخص الصفقة للأطراف', dealMeeting: 'إنشاء اجتماع تفاوض مرئي',
    dealFeeTotal: 'إجمالي السعي التقديري:', dealPlatformTotal: 'نصيب المنصة الموثق في المستند:',
    dealOwnerTotal: 'نصيب المالك الأعلى في المسودة:', dealBrokersHeading: 'توزيع السعي على السعاة',
    officeHeading: 'إدارة المكتب والدفتر', officeIdentity: 'هوية الوسيط / المنشأة',
    officeLedgerHeading: 'إحصائيات الدفتر', officeTasksHeading: 'مدير المهام والملاحظات',
    officeAddTask: 'إضافة مهمة', accountHeading: 'حسابي | My account',
    accountIntro: 'إعدادات هذا العرض تحفظ محلياً على جهازك فقط. لا توجد هنا معالجة دفع أو تفعيل اشتراك.',
    accountServices: 'خدمات الحساب', accountPayments: 'المدفوعات',
    accountSearchHistory: 'سجل البحث', accountArchive: 'الأرشيف',
    accountFeedback: 'الاقتراحات والشكاوى', languageLabel: 'لغة الواجهة',
    policiesHeading: 'السياسات والأحكام', legalHeading: 'تنبيه قانوني:',
    legalText: 'المنصة وسيط تقني بين الأطراف. لا يُعد هذا التنبيه إعفاءً قانونياً شاملاً ولا بديلاً عن مراجعة العقود والالتزامات النظامية. لا تتم أي حوالة مالية من هذه الصفحة.',
    listingTitlePlaceholder: 'مثال: أرض تجارية في شمال الرياض',
    listingLocationPlaceholder: 'المدينة والحي', marketLocationPlaceholder: 'كل المواقع',
    accountPromoPlaceholder: 'أدخل الرمز للتحقق', chatMessagePlaceholder: 'اكتب رسالتك للتفاوض هنا...',
    aboutHeading: 'نبذة عنا | About Us', aboutText: 'منصة رقمية لعرض فرص العقارات والأصول وتسهيل الوصول إلى المعلومات المتاحة، مع إبقاء التحقق والتعاقد والقرارات المالية على عاتق الأطراف والجهات المختصة.',
    visionHeading: 'الرؤية | Vision', visionText: 'أن نسهّل الوصول المنظم إلى الفرص العقارية والاستثمارية، وندعم اتخاذ قرارات واعية مبنية على معلومات قابلة للتحقق.',
    missionHeading: 'الهدف | Mission', missionText: 'ربط أصحاب الفرص والمهتمين بها بأدوات رقمية مسؤولة، مع احترام الخصوصية والأنظمة المحلية.',
    searchCityPlaceholder: 'ابحث عن مدينة',
  },
  en: {
    appTitle: 'Al Alami International Exchange for Assets and Real Estate',
    appSubtitle: 'Assets and Real Estate Platform',
    navHome: 'Home', navAddListing: 'Add a listing', navAffiliate: 'Products & affiliate marketing',
    navStories: 'VIP Stories', navMarket: 'Market', navOffice: 'Office & ledger',
    navPartners: 'Partners & finance', navJobs: 'Careers', navStaff: 'Staff portal',
    navInvite: 'Invite contacts', navContact: 'Contact us', navAdd: '+ Add',
    navForYou: 'For you', navMessages: 'Conversations',
    connectionHeading: 'Live Partnership Center & Quick Summary',
    connectionIntro: 'Choose a relationship and allocate the remainder after platform and owner shares. This is a local estimate, not a contract, approval, or payment.',
    connectionTabRelationship: 'Relationship & opportunity', connectionTabAllocation: 'Shares & parties',
    connectionTabSummary: 'Summary & actions', connectionDialogHeading: 'Party discussion and quick messaging room',
    connectionRoomPlaceholder: 'Enter a room code or create a new room',
    connectionDetailsPlaceholder: 'Enter the asset details, terms, and information the parties agreed to discuss.',
    connectionMessagePlaceholder: 'Write a negotiation message...', connectionGenerateRoom: 'Create room code',
    connectionCopyInvite: 'Copy invitation link', connectionSend: 'Send to discussion log',
    connectionPin: 'Pin details to deal summary', connectionNudge: '🔔 Send an urgent call or alert to the parties',
    connectionSummaryHeading: 'Quick summary', connectionCopySummary: 'Copy deal summary',
    connectionShareSummary: 'Share summary', connectionDealDocs: 'Contract & bank letter',
    connectionCall: 'Video / audio / text call', connectionReview: 'Close / review deal',
    connectionOffice: 'Ledger', connectionAccount: 'My account',
    marketHeading: '🛒 Multi-Asset Exchange', marketSections: 'Market sections',
    marketRequests: 'Requests', marketListings: 'Listings', marketBrokers: 'Broker properties',
    marketOwners: 'Owner properties', marketDevelopers: 'Developer properties',
    marketBrokerDeals: 'Platform broker deals', marketType: 'Property type',
    marketAllTypes: 'All types', marketRealEstate: 'Real estate', marketAsset: 'Asset or business',
    marketMap: 'Results map', marketMyLocation: 'My location',
    dealHeading: 'Unified Deal & Negotiation Room',
    dealIntro: 'A local workspace to show deal details to the owner, buyer, and brokers on this device. Data is not sent to or saved on the server and this does not replace a contract or legal verification.',
    advancedOptions: '⚙️ Advanced options and tools', dealTitlePlaceholder: 'Example: Sale of commercial land',
    dealSpecifications: 'Deal details, specifications, and party terms',
    dealSpecificationsPlaceholder: 'Area, asset details, terms, and notes the parties wish to share',
    dealShowcase: 'Show deal summary to parties', dealMeeting: 'Create a video negotiation meeting',
    dealFeeTotal: 'Estimated total brokerage fee:', dealPlatformTotal: 'Platform share documented:',
    dealOwnerTotal: 'Top owner share in draft:', dealBrokersHeading: 'Allocate fees among brokers',
    officeHeading: 'Office & ledger management', officeIdentity: 'Broker / business identity',
    officeLedgerHeading: 'Ledger statistics', officeTasksHeading: 'Tasks & notes manager',
    officeAddTask: 'Add task', accountHeading: 'My account',
    accountIntro: 'These display settings are saved only on this device. No payments or subscriptions are processed here.',
    accountServices: 'Account services', accountPayments: 'Payments',
    accountSearchHistory: 'Search history', accountArchive: 'Archive',
    accountFeedback: 'Suggestions & complaints', languageLabel: 'Interface language',
    policiesHeading: 'Policies and terms', legalHeading: 'Legal notice:',
    legalText: 'The platform is a technology intermediary between parties. This notice is not a comprehensive legal waiver or a substitute for reviewing contracts and legal obligations. No money transfers are made on this page.',
    listingTitlePlaceholder: 'Example: commercial land in north Riyadh',
    listingLocationPlaceholder: 'City and district', marketLocationPlaceholder: 'All locations',
    accountPromoPlaceholder: 'Enter code to verify', chatMessagePlaceholder: 'Write your negotiation message here...',
    aboutHeading: 'About us', aboutText: 'A digital marketplace for real-estate and asset opportunities. Verification, contracting, and financial decisions remain the responsibility of the parties and relevant authorities.',
    visionHeading: 'Vision', visionText: 'Make real-estate and investment opportunities easier to discover, supporting informed decisions based on verifiable information.',
    missionHeading: 'Mission', missionText: 'Connect opportunity owners and interested parties through responsible digital tools that respect privacy and local regulations.',
    searchCityPlaceholder: 'Search for a city',
  },
  fr: {
    appTitle: 'Bourse internationale Al Alami des actifs et de l’immobilier',
    appSubtitle: 'Plateforme des actifs et de l’immobilier',
    navHome: 'Accueil', navAddListing: 'Ajouter une annonce', navAffiliate: 'Produits et affiliation',
    navStories: 'Stories VIP', navMarket: 'Marché', navOffice: 'Bureau et registre',
    navPartners: 'Partenaires et financement', navJobs: 'Emplois', navStaff: 'Portail du personnel',
    navInvite: 'Inviter des contacts', navContact: 'Nous contacter', navAdd: '+ Ajouter',
    navForYou: 'Pour vous', navMessages: 'Conversations',
    connectionHeading: 'Centre de partenariat en direct et résumé rapide',
    connectionIntro: 'Choisissez une relation et répartissez le solde après les parts de la plateforme et du propriétaire. Estimation locale, sans valeur contractuelle, approbation ni paiement.',
    connectionTabRelationship: 'Relation et opportunité', connectionTabAllocation: 'Parts et parties',
    connectionTabSummary: 'Résumé et actions', connectionDialogHeading: 'Espace de discussion et de messagerie rapide',
    connectionRoomPlaceholder: 'Saisissez un code de salle ou créez une salle',
    connectionDetailsPlaceholder: 'Saisissez les détails du bien, les conditions et les informations convenues entre les parties.',
    connectionMessagePlaceholder: 'Saisissez un message de négociation...', connectionGenerateRoom: 'Créer un code de salle',
    connectionCopyInvite: 'Copier le lien d’invitation', connectionSend: 'Envoyer au journal de discussion',
    connectionPin: 'Ajouter au résumé de la transaction', connectionNudge: '🔔 Envoyer une alerte urgente aux parties',
    connectionSummaryHeading: 'Résumé rapide', connectionCopySummary: 'Copier le résumé',
    connectionShareSummary: 'Partager le résumé', connectionDealDocs: 'Contrat et lettre bancaire',
    connectionCall: 'Appel vidéo / audio / texte', connectionReview: 'Clôturer / examiner la transaction',
    connectionOffice: 'Registre', connectionAccount: 'Mon compte',
    marketHeading: '🛒 Bourse multi-actifs', marketSections: 'Rubriques du marché',
    marketRequests: 'Demandes', marketListings: 'Annonces', marketBrokers: 'Biens des courtiers',
    marketOwners: 'Biens des propriétaires', marketDevelopers: 'Biens des promoteurs',
    marketBrokerDeals: 'Transactions des courtiers', marketType: 'Type de bien',
    marketAllTypes: 'Tous les types', marketRealEstate: 'Immobilier', marketAsset: 'Actif ou entreprise',
    marketMap: 'Carte des résultats', marketMyLocation: 'Ma position',
    dealHeading: 'Salle de transaction et de négociation unifiée',
    dealIntro: 'Espace local pour présenter la transaction au propriétaire, à l’acheteur et aux courtiers sur cet appareil. Les données ne sont ni envoyées ni enregistrées sur le serveur et cela ne remplace pas un contrat ni une vérification juridique.',
    advancedOptions: '⚙️ Options et outils avancés', dealTitlePlaceholder: 'Exemple : vente d’un terrain commercial',
    dealSpecifications: 'Détails, caractéristiques et conditions de la transaction',
    dealSpecificationsPlaceholder: 'Surface, caractéristiques du bien, conditions et notes à partager',
    dealShowcase: 'Présenter le résumé aux parties', dealMeeting: 'Créer une réunion vidéo de négociation',
    dealFeeTotal: 'Commission totale estimée :', dealPlatformTotal: 'Part de la plateforme documentée :',
    dealOwnerTotal: 'Part du propriétaire principal dans le brouillon :', dealBrokersHeading: 'Répartition entre courtiers',
    officeHeading: 'Gestion du bureau et du registre', officeIdentity: 'Identité du courtier / de l’entreprise',
    officeLedgerHeading: 'Statistiques du registre', officeTasksHeading: 'Gestionnaire des tâches et notes',
    officeAddTask: 'Ajouter une tâche', accountHeading: 'Mon compte',
    accountIntro: 'Ces paramètres sont enregistrés uniquement sur cet appareil. Aucun paiement ni abonnement n’est traité ici.',
    accountServices: 'Services du compte', accountPayments: 'Paiements',
    accountSearchHistory: 'Historique de recherche', accountArchive: 'Archives',
    accountFeedback: 'Suggestions et réclamations', languageLabel: 'Langue de l’interface',
    policiesHeading: 'Politiques et conditions', legalHeading: 'Avis juridique :',
    legalText: 'La plateforme est un intermédiaire technologique entre les parties. Cet avis ne constitue pas une exonération juridique générale ni un substitut à l’examen des contrats et obligations légales. Aucun transfert d’argent n’est effectué depuis cette page.',
    listingTitlePlaceholder: 'Exemple : terrain commercial au nord de Riyad',
    listingLocationPlaceholder: 'Ville et quartier', marketLocationPlaceholder: 'Tous les lieux',
    accountPromoPlaceholder: 'Saisissez le code à vérifier', chatMessagePlaceholder: 'Écrivez votre message de négociation ici…',
    aboutHeading: 'À propos', aboutText: 'Une place de marché numérique pour les opportunités immobilières et d’actifs. La vérification, les contrats et les décisions financières relèvent des parties et des autorités compétentes.',
    visionHeading: 'Vision', visionText: 'Faciliter la découverte des opportunités immobilières et d’investissement grâce à des informations vérifiables.',
    missionHeading: 'Mission', missionText: 'Relier les propriétaires d’opportunités aux personnes intéressées avec des outils responsables respectant la confidentialité et les règles locales.',
    searchCityPlaceholder: 'Rechercher une ville',
  },
  es: {
    appTitle: 'Bolsa Internacional Al Alami de Activos e Inmuebles',
    appSubtitle: 'Plataforma de activos e inmuebles',
    navHome: 'Inicio', navAddListing: 'Añadir anuncio', navAffiliate: 'Productos y afiliación',
    navStories: 'Historias VIP', navMarket: 'Mercado', navOffice: 'Oficina y libro',
    navPartners: 'Socios y financiación', navJobs: 'Empleo', navStaff: 'Portal del personal',
    navInvite: 'Invitar contactos', navContact: 'Contáctanos', navAdd: '+ Añadir',
    navForYou: 'Para ti', navMessages: 'Conversaciones',
    connectionHeading: 'Centro de colaboración en directo y resumen rápido',
    connectionIntro: 'Elige una relación y distribuye el saldo después de las participaciones de la plataforma y del propietario. Es una estimación local, no un contrato, aprobación ni pago.',
    connectionTabRelationship: 'Relación y oportunidad', connectionTabAllocation: 'Participaciones y partes',
    connectionTabSummary: 'Resumen y acciones', connectionDialogHeading: 'Sala de conversación y mensajería rápida',
    connectionRoomPlaceholder: 'Introduce un código o crea una sala nueva',
    connectionDetailsPlaceholder: 'Escribe los detalles del activo, las condiciones y la información acordada por las partes.',
    connectionMessagePlaceholder: 'Escribe un mensaje de negociación...', connectionGenerateRoom: 'Crear código de sala',
    connectionCopyInvite: 'Copiar enlace de invitación', connectionSend: 'Enviar al registro de conversación',
    connectionPin: 'Fijar detalles en el resumen', connectionNudge: '🔔 Enviar una alerta urgente a las partes',
    connectionSummaryHeading: 'Resumen rápido', connectionCopySummary: 'Copiar resumen de la operación',
    connectionShareSummary: 'Compartir resumen', connectionDealDocs: 'Contrato y carta bancaria',
    connectionCall: 'Llamada de vídeo / audio / texto', connectionReview: 'Cerrar / revisar operación',
    connectionOffice: 'Libro', connectionAccount: 'Mi cuenta',
    marketHeading: '🛒 Bolsa de activos múltiples', marketSections: 'Secciones del mercado',
    marketRequests: 'Solicitudes', marketListings: 'Anuncios', marketBrokers: 'Inmuebles de agentes',
    marketOwners: 'Inmuebles de propietarios', marketDevelopers: 'Inmuebles de promotores',
    marketBrokerDeals: 'Operaciones de agentes', marketType: 'Tipo de inmueble',
    marketAllTypes: 'Todos los tipos', marketRealEstate: 'Inmueble', marketAsset: 'Activo o negocio',
    marketMap: 'Mapa de resultados', marketMyLocation: 'Mi ubicación',
    dealHeading: 'Sala unificada de operaciones y negociación',
    dealIntro: 'Espacio local para mostrar los datos de la operación al propietario, comprador y agentes en este dispositivo. Los datos no se envían ni guardan en el servidor y esto no sustituye un contrato ni la verificación legal.',
    advancedOptions: '⚙️ Opciones y herramientas avanzadas', dealTitlePlaceholder: 'Ejemplo: venta de terreno comercial',
    dealSpecifications: 'Detalles, características y condiciones de la operación',
    dealSpecificationsPlaceholder: 'Superficie, características del activo, condiciones y notas que se desean compartir',
    dealShowcase: 'Mostrar resumen de la operación', dealMeeting: 'Crear reunión de negociación por vídeo',
    dealFeeTotal: 'Comisión total estimada:', dealPlatformTotal: 'Participación documentada de la plataforma:',
    dealOwnerTotal: 'Participación del propietario principal:', dealBrokersHeading: 'Distribución entre agentes',
    officeHeading: 'Gestión de oficina y libro', officeIdentity: 'Identidad del agente / empresa',
    officeLedgerHeading: 'Estadísticas del libro', officeTasksHeading: 'Gestor de tareas y notas',
    officeAddTask: 'Añadir tarea', accountHeading: 'Mi cuenta',
    accountIntro: 'Estos ajustes se guardan solo en este dispositivo. Aquí no se procesan pagos ni suscripciones.',
    accountServices: 'Servicios de la cuenta', accountPayments: 'Pagos',
    accountSearchHistory: 'Historial de búsqueda', accountArchive: 'Archivo',
    accountFeedback: 'Sugerencias y reclamaciones', languageLabel: 'Idioma de la interfaz',
    policiesHeading: 'Políticas y condiciones', legalHeading: 'Aviso legal:',
    legalText: 'La plataforma es un intermediario tecnológico entre las partes. Este aviso no es una exención legal general ni sustituye la revisión de contratos y obligaciones legales. Esta página no realiza transferencias de dinero.',
    listingTitlePlaceholder: 'Ejemplo: terreno comercial en el norte de Riad',
    listingLocationPlaceholder: 'Ciudad y barrio', marketLocationPlaceholder: 'Todas las ubicaciones',
    accountPromoPlaceholder: 'Introduce el código para verificar', chatMessagePlaceholder: 'Escribe aquí tu mensaje de negociación...',
    aboutHeading: 'Acerca de nosotros', aboutText: 'Mercado digital de oportunidades inmobiliarias y de activos. La verificación, los contratos y las decisiones financieras corresponden a las partes y a las autoridades competentes.',
    visionHeading: 'Visión', visionText: 'Facilitar el acceso a oportunidades inmobiliarias y de inversión con información verificable para tomar decisiones informadas.',
    missionHeading: 'Misión', missionText: 'Conectar a los propietarios de oportunidades con las personas interesadas mediante herramientas responsables que respeten la privacidad y la normativa local.',
    searchCityPlaceholder: 'Buscar una ciudad',
  },
  tr: {
    appTitle: 'Al Alami Uluslararası Gayrimenkul ve Varlık Borsası',
    appSubtitle: 'Gayrimenkul ve varlık platformu',
    navHome: 'Ana sayfa', navAddListing: 'İlan ekle', navAffiliate: 'Ürünler ve satış ortaklığı',
    navStories: 'VIP hikâyeleri', navMarket: 'Pazar', navOffice: 'Ofis ve defter',
    navPartners: 'Ortaklar ve finansman', navJobs: 'Kariyer', navStaff: 'Personel portalı',
    navInvite: 'Kişileri davet et', navContact: 'Bize ulaşın', navAdd: '+ Ekle',
    navForYou: 'Size özel', navMessages: 'Görüşmeler',
    connectionHeading: 'Canlı İş Birliği Merkezi ve Hızlı Özet',
    connectionIntro: 'İlişkiyi seçin; platform ve malik paylarından sonra kalanı dağıtın. Bu yerel bir tahmindir; sözleşme, onay veya ödeme değildir.',
    connectionTabRelationship: 'İlişki ve fırsat', connectionTabAllocation: 'Paylar ve taraflar',
    connectionTabSummary: 'Özet ve işlemler', connectionDialogHeading: 'Taraflar için görüşme ve hızlı mesaj odası',
    connectionRoomPlaceholder: 'Oda kodunu girin veya yeni oda oluşturun',
    connectionDetailsPlaceholder: 'Varlık ayrıntılarını, şartları ve tarafların paylaşmayı kabul ettiği bilgileri yazın.',
    connectionMessagePlaceholder: 'Müzakere mesajı yazın...', connectionGenerateRoom: 'Oda kodu oluştur',
    connectionCopyInvite: 'Davet bağlantısını kopyala', connectionSend: 'Görüşme kaydına gönder',
    connectionPin: 'Ayrıntıları işlem özetine sabitle', connectionNudge: '🔔 Taraflara acil uyarı gönder',
    connectionSummaryHeading: 'Hızlı özet', connectionCopySummary: 'İşlem özetini kopyala',
    connectionShareSummary: 'Özeti paylaş', connectionDealDocs: 'Sözleşme ve banka yazısı',
    connectionCall: 'Görüntülü / sesli / yazılı görüşme', connectionReview: 'İşlemi kapat / incele',
    connectionOffice: 'Defter', connectionAccount: 'Hesabım',
    marketHeading: '🛒 Çoklu Varlık Borsası', marketSections: 'Pazar bölümleri',
    marketRequests: 'Talepler', marketListings: 'İlanlar', marketBrokers: 'Emlakçı mülkleri',
    marketOwners: 'Malik mülkleri', marketDevelopers: 'Geliştirici mülkleri',
    marketBrokerDeals: 'Platform emlakçı işlemleri', marketType: 'Gayrimenkul türü',
    marketAllTypes: 'Tüm türler', marketRealEstate: 'Gayrimenkul', marketAsset: 'Varlık veya işletme',
    marketMap: 'Sonuç haritası', marketMyLocation: 'Konumum',
    dealHeading: 'Birleşik İşlem ve Müzakere Odası',
    dealIntro: 'Bu cihazda işlem bilgilerini malike, alıcıya ve emlakçılara göstermek için yerel alan. Veriler sunucuya gönderilmez veya kaydedilmez; bu alan sözleşmenin ya da hukuki doğrulamanın yerini tutmaz.',
    advancedOptions: '⚙️ Gelişmiş seçenekler ve araçlar', dealTitlePlaceholder: 'Örnek: ticari arsa satışı',
    dealSpecifications: 'İşlem ayrıntıları, özellikleri ve tarafların şartları',
    dealSpecificationsPlaceholder: 'Alan, varlık özellikleri, şartlar ve paylaşılacak notlar',
    dealShowcase: 'İşlem özetini taraflara göster', dealMeeting: 'Görüntülü müzakere toplantısı oluştur',
    dealFeeTotal: 'Tahmini toplam komisyon:', dealPlatformTotal: 'Belgelenen platform payı:',
    dealOwnerTotal: 'Taslakta en üst malik payı:', dealBrokersHeading: 'Komisyonu emlakçılar arasında dağıt',
    officeHeading: 'Ofis ve defter yönetimi', officeIdentity: 'Emlakçı / işletme kimliği',
    officeLedgerHeading: 'Defter istatistikleri', officeTasksHeading: 'Görev ve not yöneticisi',
    officeAddTask: 'Görev ekle', accountHeading: 'Hesabım',
    accountIntro: 'Bu görünüm ayarları yalnızca bu cihazda saklanır. Burada ödeme veya abonelik işlemi yapılmaz.',
    accountServices: 'Hesap hizmetleri', accountPayments: 'Ödemeler',
    accountSearchHistory: 'Arama geçmişi', accountArchive: 'Arşiv',
    accountFeedback: 'Öneriler ve şikâyetler', languageLabel: 'Arayüz dili',
    policiesHeading: 'Politikalar ve koşullar', legalHeading: 'Yasal bildirim:',
    legalText: 'Platform, taraflar arasında teknolojik bir aracıdır. Bu bildirim kapsamlı bir yasal muafiyet değildir ve sözleşmelerin veya yasal yükümlülüklerin incelenmesinin yerini tutmaz. Bu sayfadan para transferi yapılmaz.',
    listingTitlePlaceholder: 'Örnek: Riyad’ın kuzeyinde ticari arazi',
    listingLocationPlaceholder: 'Şehir ve semt', marketLocationPlaceholder: 'Tüm konumlar',
    accountPromoPlaceholder: 'Doğrulamak için kodu girin', chatMessagePlaceholder: 'Müzakere mesajınızı buraya yazın...',
    aboutHeading: 'Hakkımızda', aboutText: 'Gayrimenkul ve varlık fırsatları için dijital pazar yeri. Doğrulama, sözleşme ve finansal kararlar tarafların ve ilgili makamların sorumluluğundadır.',
    visionHeading: 'Vizyon', visionText: 'Doğrulanabilir bilgilerle gayrimenkul ve yatırım fırsatlarına erişimi kolaylaştırmak.',
    missionHeading: 'Misyon', missionText: 'Fırsat sahiplerini ilgili kişilerle gizliliğe ve yerel kurallara saygılı dijital araçlarla buluşturmak.',
    searchCityPlaceholder: 'Şehir ara',
  },
  ur: {
    appTitle: 'العالمی انٹرنیشنل اثاثہ اور جائیداد ایکسچینج',
    appSubtitle: 'اثاثہ اور جائیداد پلیٹ فارم',
    navHome: 'صفحۂ اول', navAddListing: 'اشتہار شامل کریں', navAffiliate: 'مصنوعات اور افیلی ایٹ مارکیٹنگ',
    navStories: 'VIP کہانیاں', navMarket: 'مارکیٹ', navOffice: 'دفتر اور رجسٹر',
    navPartners: 'شراکت دار اور فنانس', navJobs: 'ملازمتیں', navStaff: 'عملے کا پورٹل',
    navInvite: 'رابطے مدعو کریں', navContact: 'ہم سے رابطہ کریں', navAdd: '+ شامل کریں',
    navForYou: 'آپ کے لیے', navMessages: 'گفتگو',
    connectionHeading: 'براہِ راست شراکت مرکز اور فوری خلاصہ',
    connectionIntro: 'تعلق منتخب کریں اور پلیٹ فارم و مالک کے حصوں کے بعد باقی تقسیم کریں۔ یہ مقامی تخمینہ ہے، معاہدہ، منظوری یا ادائیگی نہیں۔',
    connectionTabRelationship: 'تعلق اور موقع', connectionTabAllocation: 'حصے اور فریق',
    connectionTabSummary: 'خلاصہ اور کارروائیاں', connectionDialogHeading: 'فریقوں کے لیے گفتگو اور فوری پیغام کا کمرہ',
    connectionRoomPlaceholder: 'کمرے کا کوڈ درج کریں یا نیا کمرہ بنائیں',
    connectionDetailsPlaceholder: 'اثاثے کی تفصیلات، شرائط اور فریقوں کی منظور کردہ معلومات لکھیں۔',
    connectionMessagePlaceholder: 'مذاکراتی پیغام لکھیں...', connectionGenerateRoom: 'کمرے کا کوڈ بنائیں',
    connectionCopyInvite: 'دعوت کا لنک نقل کریں', connectionSend: 'گفتگو کے ریکارڈ میں بھیجیں',
    connectionPin: 'تفصیلات معاہدے کے خلاصے میں رکھیں', connectionNudge: '🔔 فریقوں کو فوری اطلاع بھیجیں',
    connectionSummaryHeading: 'فوری خلاصہ', connectionCopySummary: 'معاہدے کا خلاصہ نقل کریں',
    connectionShareSummary: 'خلاصہ شیئر کریں', connectionDealDocs: 'معاہدہ اور بینک خط',
    connectionCall: 'ویڈیو / آڈیو / متن رابطہ', connectionReview: 'معاہدہ بند / جائزہ لیں',
    connectionOffice: 'رجسٹر', connectionAccount: 'میرا اکاؤنٹ',
    marketHeading: '🛒 کثیر اثاثہ ایکسچینج', marketSections: 'مارکیٹ کے حصے',
    marketRequests: 'درخواستیں', marketListings: 'اشتہارات', marketBrokers: 'ایجنٹوں کی جائیدادیں',
    marketOwners: 'مالکان کی جائیدادیں', marketDevelopers: 'ڈویلپرز کی جائیدادیں',
    marketBrokerDeals: 'پلیٹ فارم ایجنٹوں کے سودے', marketType: 'جائیداد کی قسم',
    marketAllTypes: 'تمام اقسام', marketRealEstate: 'جائیداد', marketAsset: 'اثاثہ یا کاروبار',
    marketMap: 'نتائج کا نقشہ', marketMyLocation: 'میرا مقام',
    dealHeading: 'متحدہ سودا اور مذاکرات کا کمرہ',
    dealIntro: 'اسی آلے پر مالک، خریدار اور ایجنٹوں کو سودے کی تفصیلات دکھانے کی مقامی جگہ۔ ڈیٹا سرور پر نہیں بھیجا یا محفوظ کیا جاتا، اور یہ معاہدے یا قانونی تصدیق کا متبادل نہیں۔',
    advancedOptions: '⚙️ جدید اختیارات اور ٹولز', dealTitlePlaceholder: 'مثال: تجارتی زمین کی فروخت',
    dealSpecifications: 'سودے کی تفصیلات، خصوصیات اور فریقوں کی شرائط',
    dealSpecificationsPlaceholder: 'رقبہ، اثاثے کی خصوصیات، شرائط اور قابلِ اشتراک نوٹس',
    dealShowcase: 'فریقوں کو سودے کا خلاصہ دکھائیں', dealMeeting: 'ویڈیو مذاکراتی اجلاس بنائیں',
    dealFeeTotal: 'تخمینی کل کمیشن:', dealPlatformTotal: 'دستاویز میں پلیٹ فارم کا حصہ:',
    dealOwnerTotal: 'مسودے میں اعلیٰ مالک کا حصہ:', dealBrokersHeading: 'ایجنٹوں میں کمیشن تقسیم کریں',
    officeHeading: 'دفتر اور رجسٹر کا انتظام', officeIdentity: 'ایجنٹ / ادارے کی شناخت',
    officeLedgerHeading: 'رجسٹر کے اعدادوشمار', officeTasksHeading: 'کام اور نوٹس مینیجر',
    officeAddTask: 'کام شامل کریں', accountHeading: 'میرا اکاؤنٹ',
    accountIntro: 'یہ ڈسپلے ترتیبات صرف اسی آلے پر محفوظ ہوتی ہیں۔ یہاں ادائیگی یا سبسکرپشن نہیں ہوتی۔',
    accountServices: 'اکاؤنٹ خدمات', accountPayments: 'ادائیگیاں',
    accountSearchHistory: 'تلاش کی تاریخ', accountArchive: 'محفوظ شدہ',
    accountFeedback: 'تجاویز اور شکایات', languageLabel: 'انٹرفیس کی زبان',
    policiesHeading: 'پالیسیاں اور شرائط', legalHeading: 'قانونی نوٹس:',
    legalText: 'یہ پلیٹ فارم فریقوں کے درمیان ایک تکنیکی واسطہ ہے۔ یہ نوٹس مکمل قانونی چھوٹ یا معاہدوں اور قانونی ذمہ داریوں کے جائزے کا متبادل نہیں۔ اس صفحے سے کوئی رقم منتقل نہیں ہوتی۔',
    listingTitlePlaceholder: 'مثال: شمالی ریاض میں تجارتی زمین',
    listingLocationPlaceholder: 'شہر اور محلہ', marketLocationPlaceholder: 'تمام مقامات',
    accountPromoPlaceholder: 'تصدیق کے لیے کوڈ درج کریں', chatMessagePlaceholder: 'اپنا مذاکراتی پیغام یہاں لکھیں...',
    aboutHeading: 'ہمارے بارے میں', aboutText: 'جائیداد اور اثاثوں کے مواقع کے لیے ایک ڈیجیٹل مارکیٹ۔ تصدیق، معاہدے اور مالی فیصلے متعلقہ فریقوں اور حکام کی ذمہ داری ہیں۔',
    visionHeading: 'تصور', visionText: 'قابلِ تصدیق معلومات کے ذریعے جائیداد اور سرمایہ کاری کے مواقع تک رسائی آسان بنانا۔',
    missionHeading: 'مشن', missionText: 'رازداری اور مقامی ضوابط کا احترام کرنے والے ذمہ دار ڈیجیٹل ذرائع سے مواقع کے مالکان اور دلچسپی رکھنے والوں کو جوڑنا۔',
    searchCityPlaceholder: 'شہر تلاش کریں',
  },
  zh: {
    appTitle: 'Al Alami 国际房地产与资产交易平台',
    appSubtitle: '房地产与资产平台',
    navHome: '首页', navAddListing: '添加房源', navAffiliate: '商品与联盟营销',
    navStories: 'VIP 故事', navMarket: '市场', navOffice: '办公室与账簿',
    navPartners: '合作伙伴与融资', navJobs: '职位', navStaff: '员工门户',
    navInvite: '邀请联系人', navContact: '联系我们', navAdd: '+ 添加',
    navForYou: '为你推荐', navMessages: '对话',
    connectionHeading: '实时合作中心与快速摘要',
    connectionIntro: '选择合作关系，并在平台与业主份额后分配余额。此处仅为本地估算，不构成合同、批准或付款。',
    connectionTabRelationship: '关系与机会', connectionTabAllocation: '份额与参与方',
    connectionTabSummary: '摘要与操作', connectionDialogHeading: '参与方讨论与快速消息室',
    connectionRoomPlaceholder: '输入房间代码或创建新房间',
    connectionDetailsPlaceholder: '填写资产详情、条款及各方同意讨论的信息。',
    connectionMessagePlaceholder: '输入协商消息…', connectionGenerateRoom: '创建房间代码',
    connectionCopyInvite: '复制邀请链接', connectionSend: '发送到讨论记录',
    connectionPin: '将详情固定到交易摘要', connectionNudge: '🔔 向参与方发送紧急提醒',
    connectionSummaryHeading: '快速摘要', connectionCopySummary: '复制交易摘要',
    connectionShareSummary: '分享摘要', connectionDealDocs: '合同与银行函',
    connectionCall: '视频 / 音频 / 文字通话', connectionReview: '关闭 / 查看交易',
    connectionOffice: '账簿', connectionAccount: '我的账户',
    marketHeading: '🛒 多资产交易市场', marketSections: '市场分区',
    marketRequests: '需求', marketListings: '房源', marketBrokers: '经纪人房产',
    marketOwners: '业主房产', marketDevelopers: '开发商房产',
    marketBrokerDeals: '平台经纪人交易', marketType: '房产类型',
    marketAllTypes: '所有类型', marketRealEstate: '房地产', marketAsset: '资产或企业',
    marketMap: '结果地图', marketMyLocation: '我的位置',
    dealHeading: '统一交易与协商室',
    dealIntro: '在此设备上向业主、买家和经纪人展示交易信息的本地空间。数据不会发送或保存到服务器，也不能替代合同或法律核验。',
    advancedOptions: '⚙️ 高级选项与工具', dealTitlePlaceholder: '示例：出售商业用地',
    dealSpecifications: '交易详情、资产规格与各方条款',
    dealSpecificationsPlaceholder: '面积、资产规格、条款以及各方希望展示的备注',
    dealShowcase: '向各方展示交易摘要', dealMeeting: '创建视频协商会议',
    dealFeeTotal: '预估佣金总额：', dealPlatformTotal: '文件记录的平台份额：',
    dealOwnerTotal: '草案中的最高业主份额：', dealBrokersHeading: '经纪人佣金分配',
    officeHeading: '办公室与账簿管理', officeIdentity: '经纪人 / 企业身份',
    officeLedgerHeading: '账簿统计', officeTasksHeading: '任务与备注管理',
    officeAddTask: '添加任务', accountHeading: '我的账户',
    accountIntro: '这些显示设置仅保存在此设备上。本页面不处理付款或订阅。',
    accountServices: '账户服务', accountPayments: '付款',
    accountSearchHistory: '搜索记录', accountArchive: '存档',
    accountFeedback: '建议与投诉', languageLabel: '界面语言',
    policiesHeading: '政策与条款', legalHeading: '法律提示：',
    legalText: '本平台是各方之间的技术中介。本提示并非全面的法律免责，也不能替代对合同和法律义务的审查。本页面不进行任何资金转账。',
    listingTitlePlaceholder: '示例：利雅得北部的商业用地',
    listingLocationPlaceholder: '城市和街区', marketLocationPlaceholder: '所有地点',
    accountPromoPlaceholder: '输入代码进行验证', chatMessagePlaceholder: '在此输入协商消息…',
    aboutHeading: '关于我们', aboutText: '用于展示房地产和资产机会的数字市场。核验、签约和财务决策由相关各方及主管机构负责。',
    visionHeading: '愿景', visionText: '通过可核验的信息，让房地产和投资机会更容易被发现并支持审慎决策。',
    missionHeading: '使命', missionText: '以尊重隐私和当地法规的数字工具连接机会所有者与相关方。',
    searchCityPlaceholder: '搜索城市',
  },
});

function applyV8Language(language) {
  const selectedLanguage = Object.hasOwn(translations, language) ? language : 'ar';
  currentUiLanguage = selectedLanguage;
  document.documentElement.lang = selectedLanguage;
  document.documentElement.dir = ['ar', 'ur'].includes(selectedLanguage) ? 'rtl' : 'ltr';
  for (const selector of document.querySelectorAll('[data-language-selector]')) {
    selector.value = selectedLanguage;
  }
  const languageTranslations = translations[selectedLanguage];
  for (const element of document.querySelectorAll('[data-i18n]')) {
    const translation = languageTranslations[element.dataset.i18n];
    if (translation !== undefined) element.textContent = translation;
  }
  for (const element of document.querySelectorAll('[data-i18n-placeholder]')) {
    const translation = languageTranslations[element.dataset.i18nPlaceholder];
    if (translation !== undefined) element.placeholder = translation;
  }
  for (const element of document.querySelectorAll('[data-i18n-aria-label]')) {
    const translation = languageTranslations[element.dataset.i18nAriaLabel];
    if (translation !== undefined) element.setAttribute('aria-label', translation);
  }
  updateLiveClock();
  return selectedLanguage;
}

function initializeV8Languages() {
  const savedLanguage = readV7Storage(v7StorageKeys.language, 'ar');
  applyV8Language(savedLanguage);
  for (const selector of document.querySelectorAll('[data-language-selector]')) {
    selector.addEventListener('change', () => {
      const language = applyV8Language(selector.value);
      writeV7Storage(v7StorageKeys.language, language);
    });
  }
}

async function loadServerDealSharePolicy() {
  try {
    const response = await fetch('/api/deals/share-policy', {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    const policy = data?.policy;
    if (
      !response.ok ||
      data?.success !== true ||
      data?.source !== 'server-environment' ||
      typeof policy?.platformSharePercent !== 'number' ||
      typeof policy?.ownerSharePercent !== 'number' ||
      policy.platformSharePercent < 0 ||
      policy.ownerSharePercent < 0 ||
      policy.platformSharePercent + policy.ownerSharePercent > 100
    ) {
      throw new Error(data?.message || `تعذر تحميل سياسة الحصص من الخادم (HTTP ${response.status}).`);
    }

    currentDealSharePolicy = Object.freeze({
      platformSharePercent: policy.platformSharePercent,
      ownerSharePercent: policy.ownerSharePercent,
    });
    for (const prefix of ['connection', 'deal']) {
      document.getElementById(`${prefix}-platform-share`).value =
        String(currentDealSharePolicy.platformSharePercent);
      document.getElementById(`${prefix}-owner-share`).value =
        String(currentDealSharePolicy.ownerSharePercent);
    }
    const policyMessage =
      `سياسة الخادم المحملة: المنصة ${policy.platformSharePercent}% والمالك الأعلى ${policy.ownerSharePercent}%. لا تُقبل النسب من المتصفح عند حفظ الصفقة.`;
    document.getElementById('connection-share-status').textContent = policyMessage;
    document.getElementById('deal-share-lock-status').textContent = policyMessage;
    updateDealCalculations();
    renderConnectionSummary();
  } catch (error) {
    console.error('Could not load server deal share policy:', error);
    const message = error instanceof Error ? error.message : 'تعذر تحميل سياسة الحصص من الخادم.';
    document.getElementById('connection-share-status').textContent =
      `${message} القيم الظاهرة تقديرية فقط حتى يتصل الخادم.`;
    document.getElementById('connection-share-status').dataset.state = 'error';
    document.getElementById('deal-share-lock-status').textContent =
      `${message} لم تُعتمد النسب المحلية.`;
    document.getElementById('deal-share-lock-status').dataset.state = 'error';
  }
}

initializeFlipbook();
initializeNotifications();
initializeConnectionCenter();
initializeDualDateControls();
initializeAgenda();
initializeV8Contacts();
initializeAmountWords();
initializeV8Languages();
loadServerDealSharePolicy();

'use strict';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.getRegistrations().then(async (registrations) => {
      if (registrations.length === 0) return;
      await Promise.all(registrations.map((registration) => registration.unregister()));
      if ('caches' in window) {
        const names = await caches.keys();
        await Promise.all(names.map((name) => caches.delete(name)));
      }
      try {
        if (navigator.serviceWorker.controller &&
            !sessionStorage.getItem('aqarat-sw-cache-reset-20261217')) {
          sessionStorage.setItem('aqarat-sw-cache-reset-20261217', '1');
          window.location.reload();
        }
      } catch (_) {}
    }).catch(() => {});
  });
}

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
const listingDistrictSelect = document.getElementById('listing-district');
const listingLocationSearch = document.getElementById('listing-location-search');
const marketLocationSelect = document.getElementById('market-location');
const marketRegionSelect = document.getElementById('market-region');
const marketProvinceSelect = document.getElementById('market-province');
const marketCitySelect = document.getElementById('market-city');
const marketDistrictSelect = document.getElementById('market-district');
const ledgerRegionSelect = document.getElementById('ledger-region');
const ledgerProvinceSelect = document.getElementById('ledger-province');
const ledgerDistrictSelect = document.getElementById('ledger-district');
const connectionRegionSelect = document.getElementById('connection-region');
const connectionProvinceSelect = document.getElementById('connection-province');
const connectionCitySelect = document.getElementById('connection-city');
const connectionDistrictSelect = document.getElementById('connection-district');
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
let liveRemoteStream = null;
let liveChatMessages = [];
let liveRecordingSession = null;
let liveRecordingSnapshot = {
  state: 'idle',
  participantCount: 0,
  consentingCount: 0,
  consentedSocketIds: [],
  recordingId: null,
};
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

  function distributeConnectionOwnerBuyerShares() {
    const rows = [...document.querySelectorAll('#connection-participants tr')];
    const ownerRows = rows.filter((row) => row.querySelector('[data-connection-party-field="role"]')?.value === 'ساعي المالك');
    const buyerRows = rows.filter((row) => row.querySelector('[data-connection-party-field="role"]')?.value === 'ساعي المشتري');
    const status = document.getElementById('connection-share-status');
    if (!ownerRows.length || !buyerRows.length) {
      status.textContent = 'يتطلب التوزيع 50/50 وجود طرف بصفة ساعي المالك وطرف بصفة ساعي المشتري على الأقل.';
      status.dataset.state = 'pending';
      return;
    }
    rows.forEach((row) => {
      row.querySelector('[data-connection-party-field="share"]').value = '0';
    });
    const distributeSide = (sideRows) => {
      const each = 50 / sideRows.length;
      sideRows.forEach((row, index) => {
        row.querySelector('[data-connection-party-field="share"]').value =
          (index === sideRows.length - 1 ? 50 - each * (sideRows.length - 1) : each).toFixed(6);
      });
    };
    distributeSide(ownerRows);
    distributeSide(buyerRows);
    renderConnectionSummary();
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

const saudiDistrictsByCity = {
  'الرياض': ['الياسمين', 'النرجس', 'العقيق', 'حطين', 'الملقا', 'السحافة', 'الربوة', 'اليرموك', 'المونسية', 'الروضة'],
  'جدة': ['الروضه', 'الحمراء', 'الشاطئ', 'النعيم', 'الزهراء', 'السلامة', 'البساتين', 'أبحر الشمالية', 'أبحر الجنوبية'],
  'مكة المكرمة': ['العزيزية', 'النسيم', 'الراشدية', 'الشوقية', 'العوالي', 'جرول', 'الزاهر', 'البوادي'],
  'المدينة المنورة': ['العقيق', 'قباء', 'العوالي', 'الحرم', 'سلطانة', 'الريان', 'الخالدية'],
  'الدمام': ['الفيصلية', 'الأنوار', 'الشاطئ', 'الجلوية', 'النزهة', 'الزهور', 'المحمدية'],
  'الخبر': ['الحزام الأخضر', 'العقربية', 'الكورنيش', 'الجسر', 'التعاون', 'اليرموك'],
  'الظهران': ['الدوحة', 'الجامعيين', 'المنار', 'الراكة', 'الجامعية'],
  'القطيف': ['الميناء', 'الجش', 'السنابس', 'الخويلدية', 'الرويسة'],
  'الطائف': ['الشهدا', 'الجموم', 'الحوية', 'الشفا', 'النسيم'],
  'أبها': ['الموظفين', 'الخالدية', 'المنسك', 'الضباب', 'السد'],
  'تبوك': ['المروج', 'الخالدية', 'الورود', 'الروابي', 'السليمانية'],
  'بريدة': ['النهضة', 'الصفراء', 'الزاهر', 'الروضة', 'الفيصلية'],
  'حائل': ['المربع', 'الزهور', 'الروابي', 'النخيل', 'الربوة'],
};

function populateDistrictSelect(select, city, otherInput) {
  if (!select) return;
  select.replaceChildren();
  addSelectOption(select, '', 'اختر الحي');
  const districts = saudiDistrictsByCity[city] || [];
  districts.forEach((district) => addSelectOption(select, district, district));
  addSelectOption(select, '__other__', 'أخرى — إدخال يدوي للحي');
  select.value = '';
  if (otherInput) otherInput.hidden = true;
}

function bindDistrictSelect(select, citySelect, otherInput) {
  if (!select) return;
  const refresh = () => {
    populateDistrictSelect(select, citySelect?.value || '', otherInput);
  };
  citySelect?.addEventListener('change', refresh);
  select.addEventListener('change', () => {
    if (otherInput) otherInput.hidden = select.value !== '__other__';
  });
  refresh();
}

function initializeGeography() {
  const syncListingLocation = () => {
    const selectedCity = listingCitySelect.selectedOptions[0];
    if (selectedCity) {
      document.getElementById('listing-location').value = selectedCity.value;
      document.getElementById('listing-latitude').value = selectedCity.dataset.latitude;
      document.getElementById('listing-longitude').value = selectedCity.dataset.longitude;
      populateDistrictSelect(listingDistrictSelect, selectedCity.value, document.getElementById('listing-district-other'));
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
  for (const picker of [
    [marketRegionSelect, marketProvinceSelect, marketCitySelect],
    [ledgerRegionSelect, ledgerProvinceSelect, document.getElementById('ledger-city-filter')],
    [connectionRegionSelect, connectionProvinceSelect, connectionCitySelect],
  ]) {
    if (picker.every(Boolean)) populateGeographyPicker(picker[0], picker[1], picker[2]);
  }
  bindDistrictSelect(listingDistrictSelect, listingCitySelect, document.getElementById('listing-district-other'));
  bindDistrictSelect(marketDistrictSelect, marketCitySelect, document.getElementById('market-district-other'));
  bindDistrictSelect(ledgerDistrictSelect, document.getElementById('ledger-city-filter'), null);
  bindDistrictSelect(connectionDistrictSelect, connectionCitySelect, null);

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
  const updateListingDistrictLocation = () => {
    const city = listingCitySelect.value;
    const district = listingDistrictSelect?.value === '__other__'
      ? document.getElementById('listing-district-other').value.trim()
      : listingDistrictSelect?.value || '';
    if (city) document.getElementById('listing-location').value =
      district ? `${city} — ${district}` : city;
  };
  listingDistrictSelect?.addEventListener('change', updateListingDistrictLocation);
  document.getElementById('listing-district-other')?.addEventListener('input', updateListingDistrictLocation);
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
        panorama.dataset.panoramaUrl = mediaUrl;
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
        district: listingDistrictSelect?.value === '__other__'
          ? document.getElementById('listing-district-other').value.trim()
          : listingDistrictSelect?.value || '',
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
    document.getElementById('listing-gps-status').textContent = '';
    document.getElementById('listing-gps-status').dataset.state = '';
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

function formatLiveChatTime(timestamp) {
  const date = new Date(timestamp);
  return Number.isFinite(date.getTime())
    ? new Intl.DateTimeFormat('ar-SA', { dateStyle: 'medium', timeStyle: 'short' }).format(date)
    : 'وقت غير معروف';
}

function renderLiveChatMessages() {
  const host = document.getElementById('live-chat-log');
  host.replaceChildren();
  for (const message of liveChatMessages) {
    const entry = document.createElement('article');
    entry.className = 'v7-card connection-chat-message';
    const header = document.createElement('header');
    const sender = document.createElement('strong');
    sender.textContent = message.sender || 'زائر';
    const time = document.createElement('time');
    time.dateTime = message.sentAt;
    time.textContent = formatLiveChatTime(message.sentAt);
    const text = document.createElement('p');
    text.textContent = message.text;
    header.append(sender, time);
    entry.append(header, text);
    host.append(entry);
  }
  host.scrollTop = host.scrollHeight;
}

function addLiveChatMessage(sender, text, sentAt = new Date().toISOString()) {
  if (typeof sender !== 'string' || typeof text !== 'string') return;
  liveChatMessages.push({ sender, text, sentAt });
  if (liveChatMessages.length > 500) liveChatMessages.shift();
  renderLiveChatMessages();
}

function createDownloadTimestamp() {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

function downloadLocalFile(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportLiveChat() {
  if (liveChatMessages.length === 0) {
    updateLiveStatus('لا توجد رسائل في سجل غرفة المعاينة لتصديرها.', 'pending');
    return;
  }
  const lines = liveChatMessages.map((message) =>
    `${formatLiveChatTime(message.sentAt)} — ${message.sender}: ${message.text}`,
  );
  downloadLocalFile(
    new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }),
    `AlAlami-Chat-${createDownloadTimestamp()}.txt`,
  );
  updateLiveStatus('تم تنزيل سجل المحادثة النصية على جهازك.', 'success');
}

function updateLiveRecordingControls() {
  const consentButton = document.getElementById('live-recording-consent');
  const stopButton = document.getElementById('live-recording-stop');
  const banner = document.getElementById('live-recording-banner');
  const status = document.getElementById('live-recording-status');
  if (!consentButton || !stopButton || !banner || !status) return;

  const snapshot = liveRecordingSnapshot;
  const consented = Boolean(
    liveSocket?.id && snapshot.consentedSocketIds?.includes(liveSocket.id),
  );
  const localVideoReady = liveLocalStream?.getVideoTracks()
    .some((track) => track.readyState === 'live');
  const remoteVideoReady = liveRemoteStream?.getVideoTracks()
    .some((track) => track.readyState === 'live');
  const localAudioReady = liveLocalStream?.getAudioTracks()
    .some((track) => track.readyState === 'live');
  const remoteAudioReady = liveRemoteStream?.getAudioTracks()
    .some((track) => track.readyState === 'live');
  const canConsent = liveSocket?.connected &&
    snapshot.participantCount >= 2 &&
    localVideoReady &&
    remoteVideoReady &&
    localAudioReady &&
    remoteAudioReady;

  banner.hidden = snapshot.state !== 'recording';
  consentButton.textContent = consented
    ? '✅ تمت الموافقة — اضغط لإلغائها'
    : '🔴 بدء تسجيل المكالمة (بموافقة الأطراف)';
  consentButton.setAttribute('aria-pressed', String(consented));
  consentButton.disabled = !canConsent || snapshot.state === 'recording';
  stopButton.disabled = !liveSocket?.connected || snapshot.state === 'idle';

  if (snapshot.state === 'recording') {
    status.textContent = 'التسجيل نشط بعد موافقة جميع المشاركين؛ تُحفظ النسخة محلياً على كل جهاز ولا تُرفع إلى الخادم.';
  } else if (snapshot.state === 'pending') {
    status.textContent =
      `بانتظار الموافقات: ${snapshot.consentingCount} من ${snapshot.participantCount}. شغّل الكاميرا والميكروفون لدى الطرفين أولاً.`;
  } else if (!canConsent) {
    status.textContent = 'يلزم اتصال الطرفين وتشغيل الكاميرا والميكروفون لديهما قبل طلب التسجيل.';
  }
}

function finishLiveRecordingSession(session) {
  if (session.finished) return;
  session.finished = true;
  if (session.animationFrame) window.cancelAnimationFrame(session.animationFrame);
  session.canvasStream?.getTracks().forEach((track) => track.stop());
  session.outputStream?.getTracks().forEach((track) => track.stop());
  if (session.audioContext && session.audioContext.state !== 'closed') {
    void session.audioContext.close().catch((error) => {
      console.warn('Could not close the live recording audio context:', error);
    });
  }
  if (liveRecordingSession === session) liveRecordingSession = null;
  updateLiveRecordingControls();
}

function stopLiveRecordingLocally(session, save) {
  if (!session || session.finished) return;
  session.save = save;
  session.cancelled = true;
  if (session.recorder && session.recorder.state !== 'inactive') {
    session.recorder.stop();
    return;
  }
  finishLiveRecordingSession(session);
}

async function startLiveRecordingSession(recordingId) {
  if (liveRecordingSession) {
    if (liveRecordingSession.recordingId === recordingId) return;
    liveSocket?.emit('live_recording_client_error');
    return;
  }
  const localVideo = document.getElementById('live-local-video');
  const remoteVideo = document.getElementById('live-remote-video');
  const localVideoReady = liveLocalStream?.getVideoTracks()
    .some((track) => track.readyState === 'live');
  const remoteVideoReady = liveRemoteStream?.getVideoTracks()
    .some((track) => track.readyState === 'live');
  const localAudioReady = liveLocalStream?.getAudioTracks()
    .some((track) => track.readyState === 'live');
  const remoteAudioReady = liveRemoteStream?.getAudioTracks()
    .some((track) => track.readyState === 'live');
  if (
    typeof MediaRecorder !== 'function' ||
    !localVideoReady ||
    !remoteVideoReady ||
    !localAudioReady ||
    !remoteAudioReady ||
    typeof document.createElement('canvas').captureStream !== 'function'
  ) {
    document.getElementById('live-recording-status').textContent =
      'لا يدعم هذا الجهاز تسجيل الفيديو والصوت المطلوبين؛ أُبلغت الغرفة لإيقاف التسجيل.';
    liveSocket?.emit('live_recording_client_error');
    return;
  }

  let session = null;
  let canvasStream = null;
  let outputStream = null;
  let audioContext = null;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('تعذر تجهيز لوحة تسجيل الفيديو.');

    canvasStream = canvas.captureStream(30);
    outputStream = new MediaStream(canvasStream.getVideoTracks());
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    const audioStreams = [liveLocalStream, liveRemoteStream]
      .filter((stream) => stream?.getAudioTracks().some((track) => track.readyState === 'live'));
    if (audioStreams.length > 0) {
      if (!AudioContextType) throw new Error('مزج صوت الطرفين غير مدعوم في هذا المتصفح.');
      audioContext = new AudioContextType();
      const destination = audioContext.createMediaStreamDestination();
      for (const stream of audioStreams) {
        audioContext.createMediaStreamSource(stream).connect(destination);
      }
      for (const track of destination.stream.getAudioTracks()) outputStream.addTrack(track);
    }

    const supportedMimeType = typeof MediaRecorder.isTypeSupported === 'function'
      ? [
          'video/webm;codecs=vp9,opus',
          'video/webm;codecs=vp8,opus',
          'video/webm',
      ].find((type) => MediaRecorder.isTypeSupported(type))
      : '';
    const mimeType = supportedMimeType || '';
    const recorderOptions = { videoBitsPerSecond: 5000000, audioBitsPerSecond: 128000 };
    if (mimeType) recorderOptions.mimeType = mimeType;
    const recorder = new MediaRecorder(outputStream, recorderOptions);
    session = {
      recordingId,
      canvasStream,
      outputStream,
      audioContext,
      recorder,
      chunks: [],
      save: true,
      cancelled: false,
      finished: false,
      animationFrame: 0,
    };
    liveRecordingSession = session;
    const drawVideo = (video, left, label) => {
      context.fillStyle = '#111827';
      context.fillRect(left, 0, 640, 720);
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        context.drawImage(video, left, 0, 640, 720);
      } else {
        context.fillStyle = '#ffffff';
        context.font = '32px sans-serif';
        context.textAlign = 'center';
        context.fillText(label, left + 320, 360);
      }
      context.fillStyle = 'rgb(0 0 0 / 65%)';
      context.fillRect(left, 680, 640, 40);
      context.fillStyle = '#ffffff';
      context.font = '20px sans-serif';
      context.textAlign = 'center';
      context.fillText(label, left + 320, 708);
    };
    const drawFrame = () => {
      drawVideo(localVideo, 0, 'المشارك المحلي');
      drawVideo(remoteVideo, 640, 'الطرف الآخر');
      if (!session.cancelled) session.animationFrame = window.requestAnimationFrame(drawFrame);
    };
    drawFrame();

    recorder.addEventListener('dataavailable', (event) => {
      if (event.data.size > 0) session.chunks.push(event.data);
    });
    recorder.addEventListener('error', (event) => {
      console.error('Live call recording failed:', event.error);
      session.save = false;
      liveSocket?.emit('live_recording_client_error');
      stopLiveRecordingLocally(session, false);
      document.getElementById('live-recording-status').textContent =
        'تعذر تسجيل الجلسة على هذا الجهاز؛ أُوقف التسجيل للجميع.';
    });
    recorder.addEventListener('stop', () => {
      if (session.save && session.chunks.length > 0) {
        const blob = new Blob(session.chunks, {
          type: recorder.mimeType || 'video/webm',
        });
        downloadLocalFile(blob, `AlAlami-Meeting-${createDownloadTimestamp()}.webm`);
        document.getElementById('live-recording-status').textContent =
          'تم تنزيل تسجيل الجلسة على جهازك فقط؛ لم يُرفع إلى الخادم.';
      }
      finishLiveRecordingSession(session);
    });

    if (audioContext?.state === 'suspended') await audioContext.resume();
    if (session.cancelled) {
      finishLiveRecordingSession(session);
      return;
    }
    recorder.start(1000);
  } catch (error) {
    console.error('Could not start local live call recording:', error);
    if (session) stopLiveRecordingLocally(session, false);
    else {
      canvasStream?.getTracks().forEach((track) => track.stop());
      outputStream?.getTracks().forEach((track) => track.stop());
      if (audioContext && audioContext.state !== 'closed') {
        void audioContext.close().catch((closeError) => {
          console.warn('Could not close the live recording audio context:', closeError);
        });
      }
    }
    liveSocket?.emit('live_recording_client_error');
    document.getElementById('live-recording-status').textContent =
      error instanceof Error ? `${error.message} أُوقف التسجيل للجميع.` : 'تعذر بدء التسجيل؛ أُوقف التسجيل للجميع.';
  }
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
    if (event.streams[0]) {
      liveRemoteStream = event.streams[0];
      remoteVideo.srcObject = liveRemoteStream;
      updateLiveRecordingControls();
    }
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
  liveChatMessages = [];
  liveRecordingSnapshot = {
    state: 'idle',
    participantCount: 0,
    consentingCount: 0,
    consentedSocketIds: [],
    recordingId: null,
  };
  document.getElementById('live-controls').hidden = false;
  document.getElementById('live-chat-log').replaceChildren();
  document.getElementById('live-recording-banner').hidden = true;
  document.getElementById('live-recording-status').textContent =
    'يلزم اتصال الطرفين وتشغيل الكاميرا والميكروفون لديهما قبل طلب التسجيل.';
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
    updateLiveRecordingControls();
  });
  liveSocket.on('disconnect', () => {
    if (liveRecordingSession) stopLiveRecordingLocally(liveRecordingSession, true);
    updateLiveRecordingControls();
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
  liveSocket.on('live_peer_left', ({ socketId }) => {
    const peer = livePeerConnections.get(socketId);
    peer?.connection.close();
    livePeerConnections.delete(socketId);
    liveRemoteStream = null;
    document.getElementById('live-remote-video').srcObject = null;
    updateLiveRecordingControls();
  });
  liveSocket.on('live_signal', handleLiveSignal);
  liveSocket.on('live_chat_history', (messages) => {
    if (!Array.isArray(messages)) return;
    liveChatMessages = messages
      .filter((message) =>
        message &&
        typeof message.sender === 'string' &&
        typeof message.text === 'string' &&
        typeof message.sentAt === 'string',
      )
      .slice(-500);
    renderLiveChatMessages();
  });
  liveSocket.on('live_chat_received', ({ sender, text, sentAt }) => {
    addLiveChatMessage(sender, text, sentAt);
  });
  liveSocket.on('live_recording_state', (snapshot) => {
    if (!snapshot || !['idle', 'pending', 'recording'].includes(snapshot.state)) return;
    liveRecordingSnapshot = {
      state: snapshot.state,
      participantCount: Number.isSafeInteger(snapshot.participantCount)
        ? snapshot.participantCount
        : 0,
      consentingCount: Number.isSafeInteger(snapshot.consentingCount)
        ? snapshot.consentingCount
        : 0,
      consentedSocketIds: Array.isArray(snapshot.consentedSocketIds)
        ? snapshot.consentedSocketIds
        : [],
      recordingId: typeof snapshot.recordingId === 'string'
        ? snapshot.recordingId
        : null,
    };
    updateLiveRecordingControls();
    if (snapshot.state === 'recording' && snapshot.recordingId) {
      void startLiveRecordingSession(snapshot.recordingId);
    }
  });
  liveSocket.on('live_recording_stopped', ({ recordingId, reason, save }) => {
    if (
      liveRecordingSession &&
      (!recordingId || recordingId === liveRecordingSession.recordingId)
    ) {
      stopLiveRecordingLocally(liveRecordingSession, save === true);
    }
    if (reason) {
      document.getElementById('live-recording-status').textContent =
        `${reason}${save === true ? ' جارٍ حفظ النسخة على جهازك...' : ''}`;
    }
  });
  liveSocket.on('realtime_error', ({ message }) => {
    updateLiveStatus(message || 'حدث خطأ في غرفة المعاينة.', 'error');
  });
  updateLiveRecordingControls();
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
    updateLiveRecordingControls();
    updateLiveStatus('الكاميرا والميكروفون يعملان. شارك رابط الغرفة مع الطرف الآخر.', 'success');
  } catch (error) {
    console.error('Unable to start the live camera:', error);
    updateLiveStatus(error instanceof Error ? error.message : 'تعذر تشغيل الكاميرا.', 'error');
  }
}

function leaveLiveRoom() {
  if (liveRecordingSnapshot.state !== 'idle' && liveSocket?.connected) {
    liveSocket.emit('live_recording_stop', {
      recordingId: liveRecordingSnapshot.recordingId,
    });
  }
  if (liveRecordingSession) stopLiveRecordingLocally(liveRecordingSession, true);
  for (const peer of livePeerConnections.values()) peer.connection.close();
  livePeerConnections.clear();
  liveLocalStream?.getTracks().forEach((track) => track.stop());
  liveLocalStream = null;
  liveRemoteStream = null;
  liveSocket?.disconnect();
  liveSocket = null;
  liveRoomId = null;
  liveRecordingSnapshot = {
    state: 'idle',
    participantCount: 0,
    consentingCount: 0,
    consentedSocketIds: [],
    recordingId: null,
  };
  document.getElementById('live-local-video').srcObject = null;
  document.getElementById('live-remote-video').srcObject = null;
  document.getElementById('live-recording-banner').hidden = true;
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
const officialPlatformUrl = 'https://alalami-aqaratcom.onrender.com';
let officialInviteAudience = 'investor';

function getOfficialInviteText() {
  const messageKey = officialInviteAudience === 'investor'
    ? 'officialInviteInvestorMessage'
    : 'officialInviteBusinessMessage';
  return `${translateV8(messageKey)}\n${officialPlatformUrl}`;
}

function updateOfficialInviteMessage() {
  const message = getOfficialInviteText();
  document.getElementById('official-invite-message').value = message;
  document.getElementById('official-invite-whatsapp').href =
    `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function initializeOfficialInviteDialog() {
  const dialog = document.getElementById('official-invite-dialog');
  const status = document.getElementById('official-invite-status');
  for (const id of ['official-invite-open-header', 'official-invite-open-connection']) {
    document.getElementById(id).addEventListener('click', () => {
      updateOfficialInviteMessage();
      dialog.showModal();
    });
  }
  const investorButton = document.getElementById('official-invite-investor');
  const businessButton = document.getElementById('official-invite-business');
  const setAudience = (audience) => {
    officialInviteAudience = audience;
    const investorSelected = audience === 'investor';
    investorButton.classList.toggle('is-active', investorSelected);
    investorButton.setAttribute('aria-pressed', String(investorSelected));
    businessButton.classList.toggle('is-active', !investorSelected);
    businessButton.setAttribute('aria-pressed', String(!investorSelected));
    updateOfficialInviteMessage();
    status.textContent = '';
  };
  investorButton.addEventListener('click', () => setAudience('investor'));
  businessButton.addEventListener('click', () => setAudience('business'));
  document.getElementById('official-invite-close').addEventListener('click', () => dialog.close());
  document.getElementById('official-invite-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getOfficialInviteText());
      status.textContent = translateV8('officialInviteCopied');
      status.dataset.state = 'success';
    } catch (error) {
      console.error('Official invitation copy failed:', error);
      status.textContent = translateV8('officialInviteCopyFailed');
      status.dataset.state = 'error';
    }
  });
  updateOfficialInviteMessage();
}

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
  return `${inviteMessage}${officialPlatformUrl}`;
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
      await navigator.share({ title: 'دعوة VIP البورصة العالمية ستيشن', text, url: officialPlatformUrl });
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

let tapPaymentsEnabled = false;

async function loadTapPaymentsConfig() {
  const status = document.getElementById('tap-payment-status');
  try {
    const response = await fetch('/api/payments/config', {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || typeof data?.enabled !== 'boolean') {
      throw new Error(data?.message || `تعذر تحميل إعداد الدفع (HTTP ${response.status}).`);
    }
    tapPaymentsEnabled = data.enabled;
    document.querySelectorAll('[data-pay-plan]').forEach((button) => {
      button.disabled = !tapPaymentsEnabled;
    });
    status.textContent = tapPaymentsEnabled
      ? 'بوابة Tap Payments مهيأة؛ أدخل بيانات الإيصال ثم اختر باقة.'
      : 'الدفع الفوري غير متاح حتى تهيئة مفاتيح Tap في بيئة الخادم.';
  } catch (error) {
    console.error('Tap Payments configuration request failed:', error);
    tapPaymentsEnabled = false;
    document.querySelectorAll('[data-pay-plan]').forEach((button) => {
      button.disabled = true;
    });
    status.textContent = 'تعذر التحقق من إعداد بوابة الدفع؛ الدفع الفوري غير متاح حالياً.';
  }
}

async function createTapPayment(planType) {
  const status = document.getElementById('tap-payment-status');
  if (!tapPaymentsEnabled) {
    status.textContent = 'بوابة Tap Payments غير مهيأة حالياً.';
    return;
  }

  const phone = document.getElementById('tap-customer-phone').value.replace(/\D/g, '');
  const normalizedPhone = phone.replace(/^966|^0/, '');
  const customer = {
    name: document.getElementById('tap-customer-name').value.trim(),
    email: document.getElementById('tap-customer-email').value.trim(),
    phone: normalizedPhone,
  };
  if (
    !customer.name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) ||
    !/^5\d{8}$/.test(customer.phone)
  ) {
    status.textContent = 'أدخل الاسم والبريد ورقم جوال سعودي صالحاً قبل الدفع.';
    status.dataset.state = 'error';
    return;
  }

  const buttons = [...document.querySelectorAll('[data-pay-plan]')];
  buttons.forEach((button) => {
    button.disabled = true;
  });
  status.textContent = 'جارٍ إنشاء رابط دفع آمن عبر Tap Payments...';
  status.dataset.state = 'pending';
  try {
    const response = await fetch('/api/payments/create-charge', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ planType, customer }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true || typeof data.transaction?.url !== 'string') {
      throw new Error(data?.message || `تعذر بدء الدفع (HTTP ${response.status}).`);
    }
    const paymentUrl = new URL(data.transaction.url);
    if (paymentUrl.protocol !== 'https:') {
      throw new Error('أعاد الخادم رابط دفع غير آمن؛ أُوقف الانتقال.');
    }
    window.location.assign(paymentUrl.href);
  } catch (error) {
    console.error('Tap payment creation failed:', error);
    status.textContent = error.message || 'تعذر بدء الدفع عبر Tap Payments.';
    status.dataset.state = 'error';
    buttons.forEach((button) => {
      button.disabled = !tapPaymentsEnabled;
    });
  }
}

async function verifyTapPaymentReturn() {
  const chargeId = new URLSearchParams(window.location.search).get('tap_id');
  if (!chargeId) return;

  const status = document.getElementById('tap-payment-status');
  status.textContent = 'جارٍ التحقق من حالة الدفع مباشرةً من Tap Payments...';
  status.dataset.state = 'pending';
  try {
    const response = await fetch(`/api/payments/verify/${encodeURIComponent(chargeId)}`, {
      headers: { Accept: 'application/json' },
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(data?.message || `تعذر التحقق من الدفع (HTTP ${response.status}).`);
    }
    status.textContent = data.message;
    status.dataset.state = data.paid ? 'success' : 'pending';
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.hash}`,
    );
  } catch (error) {
    console.error('Tap payment verification failed:', error);
    status.textContent = error.message || 'تعذر التحقق من حالة الدفع.';
    status.dataset.state = 'error';
  }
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
  developerProjects: 'aqarat-v12-developer-projects',
  brokerCredential: 'aqarat-v12-broker-credential',
  qualifiedLeads: 'aqarat-v12-qualified-leads',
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

const biometricStorageKey = 'aqarat-v13-biometric-credential';
const biometricProtectedSectionIds = [
  'connection-center',
  'deal-room',
  'office-dashboard',
  'office-ledger',
  'task-manager',
  'smart-agenda',
];
let biometricSectionsLocked = false;

function bytesToBase64Url(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(value) {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function updateBiometricLockUI(message = '') {
  const config = readV7Storage(biometricStorageKey, null);
  const enrolled = typeof config?.credentialId === 'string';
  for (const button of document.querySelectorAll('[data-biometric-lock]')) {
    button.textContent = !enrolled
      ? '🔐 قفل المكتب والصفقات بالبصمة (WebAuthn / Biometric)'
      : biometricSectionsLocked
        ? '🔓 فتح المكتب والصفقات بالبصمة'
        : '🔐 قفل المكتب والصفقات الآن';
  }
  for (const id of ['biometric-lock-status', 'office-biometric-lock-status']) {
    const status = document.getElementById(id);
    if (!status) continue;
    status.textContent = message || (enrolled
      ? biometricSectionsLocked
        ? 'الأقسام محجوبة محلياً؛ استخدم بيانات اعتماد هذا الجهاز لفتحها.'
        : 'القفل المحلي مفعّل؛ اضغط لإعادة حجب الأقسام.'
      : 'لم يتم إعداد اعتماد WebAuthn محلي على هذا الجهاز.');
    status.dataset.state = message
      ? 'pending'
      : enrolled
        ? biometricSectionsLocked ? 'error' : 'success'
        : '';
  }
}

function setBiometricSectionsLocked(locked) {
  biometricSectionsLocked = locked;
  for (const id of biometricProtectedSectionIds) {
    const section = document.getElementById(id);
    if (!section) continue;
    if (locked) {
      if (!Object.prototype.hasOwnProperty.call(section.dataset, 'biometricPreviousHidden')) {
        section.dataset.biometricPreviousHidden = String(section.hidden);
      }
      section.hidden = true;
    } else if (Object.prototype.hasOwnProperty.call(section.dataset, 'biometricPreviousHidden')) {
      section.hidden = section.dataset.biometricPreviousHidden === 'true';
      delete section.dataset.biometricPreviousHidden;
    }
  }
  updateBiometricLockUI();
}

function createBiometricRandomBytes(length) {
  const bytes = new Uint8Array(length);
  window.crypto.getRandomValues(bytes);
  return bytes;
}

async function enrollBiometricCredential() {
  if (
    !window.isSecureContext ||
    !window.PublicKeyCredential ||
    !navigator.credentials?.create
  ) {
    throw new Error('يلزم متصفح آمن يدعم WebAuthn ومصادقة الجهاز.');
  }
  const credential = await navigator.credentials.create({
    publicKey: {
      challenge: createBiometricRandomBytes(32),
      rp: { name: 'AlAlami Aqarat', id: window.location.hostname },
      user: {
        id: createBiometricRandomBytes(16),
        name: 'local-device-user',
        displayName: 'مستخدم الجهاز المحلي',
      },
      pubKeyCredParams: [
        { type: 'public-key', alg: -7 },
        { type: 'public-key', alg: -257 },
      ],
      authenticatorSelection: {
        authenticatorAttachment: 'platform',
        residentKey: 'discouraged',
        userVerification: 'required',
      },
      timeout: 60000,
      attestation: 'none',
    },
  });
  if (!credential) throw new Error('لم يُنشئ الجهاز اعتماد WebAuthn.');
  if (!writeV7Storage(
    biometricStorageKey,
    { credentialId: bytesToBase64Url(new Uint8Array(credential.rawId)) },
  )) {
    throw new Error('تعذر حفظ معرّف الاعتماد محلياً في هذا المتصفح.');
  }
}

async function verifyBiometricCredential() {
  const config = readV7Storage(biometricStorageKey, null);
  if (
    typeof config?.credentialId !== 'string' ||
    !window.isSecureContext ||
    !window.PublicKeyCredential ||
    !navigator.credentials?.get
  ) {
    throw new Error('إعداد WebAuthn غير متاح أو لم يُسجّل على هذا الجهاز.');
  }
  const credential = await navigator.credentials.get({
    publicKey: {
      challenge: createBiometricRandomBytes(32),
      allowCredentials: [{
        type: 'public-key',
        id: base64UrlToBytes(config.credentialId),
      }],
      userVerification: 'required',
      timeout: 60000,
    },
  });
  if (!credential) throw new Error('لم تكتمل مصادقة الجهاز.');
}

async function toggleBiometricLock() {
  const config = readV7Storage(biometricStorageKey, null);
  try {
    if (typeof config?.credentialId !== 'string') {
      await enrollBiometricCredential();
      setBiometricSectionsLocked(true);
      updateBiometricLockUI('تم إعداد الاعتماد؛ أُقفلت الأقسام محلياً. استخدم الزر في الحساب لفتحها.');
      return;
    }
    if (!biometricSectionsLocked) {
      setBiometricSectionsLocked(true);
      return;
    }
    await verifyBiometricCredential();
    setBiometricSectionsLocked(false);
    updateBiometricLockUI('تم التحقق من الجهاز وفتح الأقسام لهذا المتصفح.');
  } catch (error) {
    console.warn('Local WebAuthn verification did not complete:', error);
    updateBiometricLockUI(
      error instanceof Error ? `لم يتغير القفل: ${error.message}` : 'لم تكتمل مصادقة الجهاز؛ بقيت الأقسام مقفلة.',
    );
  }
}

function initializeBiometricLock() {
  const config = readV7Storage(biometricStorageKey, null);
  if (typeof config?.credentialId === 'string') setBiometricSectionsLocked(true);
  for (const button of document.querySelectorAll('[data-biometric-lock]')) {
    button.addEventListener('click', toggleBiometricLock);
  }
  updateBiometricLockUI();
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
  const pageTitleKeys = [
    'flipbookPage1',
    'flipbookPage2',
    'flipbookPage3',
    'flipbookPage4',
    'flipbookPage5',
    'flipbookPage6',
  ];
  const pageTitles = pageTitleKeys.map(translateV8);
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
    page.setAttribute('aria-label', translateV8('flipbookPageAria')
      .replace('{page}', String(index + 1))
      .replace('{title}', title));
    const heading = document.createElement('h2');
    heading.className = 'flipbook-page-title';
    heading.dataset.i18n = pageTitleKeys[index];
    heading.textContent = title;
    page.append(heading);
    if (index === 0) {
      const coverCopy = document.createElement('p');
      coverCopy.className = 'flipbook-cover-copy';
      coverCopy.dataset.i18n = 'flipbookCoverCopy';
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
    indicator.textContent = translateV8('flipbookPageIndicator')
      .replace('{page}', String(flipbookCurrentPage));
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

function loadDeveloperProjects() {
  const projects = readV7Storage(v7StorageKeys.developerProjects, []);
  return Array.isArray(projects)
    ? projects.filter((project) =>
      project &&
      typeof project.id === 'string' &&
      typeof project.name === 'string' &&
      typeof project.developer === 'string' &&
      typeof project.city === 'string' &&
      typeof project.district === 'string',
    )
    : [];
}

function loadBrokerCredential() {
  const credential = readV7Storage(v7StorageKeys.brokerCredential, {});
  return credential && typeof credential === 'object' && !Array.isArray(credential)
    ? {
      name: typeof credential.name === 'string' ? credential.name : '',
      license: typeof credential.license === 'string' ? credential.license : '',
      company: typeof credential.company === 'string' ? credential.company : '',
      phone: typeof credential.phone === 'string' ? credential.phone : '',
    }
    : { name: '', license: '', company: '', phone: '' };
}

function loadQualifiedLeads() {
  const leads = readV7Storage(v7StorageKeys.qualifiedLeads, []);
  return Array.isArray(leads)
    ? leads.filter((lead) =>
      lead &&
      typeof lead.id === 'string' &&
      typeof lead.name === 'string' &&
      typeof lead.phone === 'string' &&
      typeof lead.project === 'string' &&
      ['qualified', 'followup', 'unqualified'].includes(lead.status) &&
      Number.isFinite(lead.createdAt) &&
      Number.isFinite(lead.expiresAt),
    )
    : [];
}

function formatLocalDisplayDate(timestamp) {
  return new Intl.DateTimeFormat(currentUiLanguage, { dateStyle: 'medium' })
    .format(new Date(timestamp));
}

function formatLocalizedCurrency(value) {
  return new Intl.NumberFormat(currentUiLanguage, {
    style: 'currency',
    currency: 'SAR',
    maximumFractionDigits: 2,
  }).format(value);
}

function renderDeveloperProjects() {
  const projects = loadDeveloperProjects();
  const list = document.getElementById('developer-project-list');
  const datalist = document.getElementById('developer-project-options');
  list.replaceChildren();
  datalist.replaceChildren();
  for (const project of projects) {
    const option = document.createElement('option');
    option.value = project.name;
    datalist.append(option);

    const card = document.createElement('article');
    card.className = 'developer-project-card';
    const heading = document.createElement('h4');
    heading.textContent = project.name;
    const details = [
      `${translateV8('developerCompanyName')}: ${project.developer}`,
      `${translateV8('developerProjectCity')}: ${project.city}`,
      `${translateV8('developerProjectDistrict')}: ${project.district}`,
      `${translateV8('developerProjectUnits')}: ${project.units}`,
      `${translateV8('developerStartingPrice')}: ${formatLocalizedCurrency(project.startingPrice)}`,
      `${translateV8('developerCommission')}: ${project.commissionRate}%`,
      `${translateV8('developerAvailability')}: ${translateV8(`developerStatus_${project.availability}`)}`,
    ];
    const detailParagraphs = details.map((text) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    });
    card.append(heading, ...detailParagraphs);
    if (project.brochureUrl) {
      const brochure = document.createElement('a');
      brochure.href = project.brochureUrl;
      brochure.target = '_blank';
      brochure.rel = 'noopener noreferrer';
      brochure.textContent = translateV8('developerBrochureOpen');
      card.append(brochure);
    }
    const actions = document.createElement('div');
    actions.className = 'v7-actions';
    const share = document.createElement('button');
    share.type = 'button';
    share.className = 'secondary-button';
    share.textContent = translateV8('developerShareProject');
    share.addEventListener('click', () => shareDeveloperProject(project));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'tool-button';
    remove.textContent = translateV8('developerProjectDelete');
    remove.addEventListener('click', () => {
      const updated = loadDeveloperProjects().filter((item) => item.id !== project.id);
      if (writeV7Storage(v7StorageKeys.developerProjects, updated)) {
        renderDeveloperProjects();
        document.getElementById('developer-project-status').textContent =
          translateV8('developerProjectDeleted');
      } else {
        document.getElementById('developer-project-status').textContent =
          translateV8('developerSaveError');
      }
    });
    actions.append(share, remove);
    card.append(actions);
    list.append(card);
  }
  if (projects.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'v7-empty';
    empty.textContent = translateV8('developerProjectsEmpty');
    list.append(empty);
  }
}

function renderQualifiedLeads() {
  const leads = loadQualifiedLeads();
  document.getElementById('qualified-lead-total').textContent = String(leads.length);
  document.getElementById('qualified-lead-qualified').textContent =
    String(leads.filter((lead) => lead.status === 'qualified').length);
  document.getElementById('qualified-lead-followup').textContent =
    String(leads.filter((lead) => lead.status === 'followup').length);
  document.getElementById('qualified-lead-unqualified').textContent =
    String(leads.filter((lead) => lead.status === 'unqualified').length);
  const list = document.getElementById('qualified-lead-list');
  list.replaceChildren();
  for (const lead of [...leads].reverse()) {
    const card = document.createElement('article');
    card.className = 'qualified-lead-card';
    const heading = document.createElement('h4');
    heading.textContent = lead.name;
    const expired = Date.now() >= lead.expiresAt;
    const details = [
      `${translateV8('qualifiedLeadPhone')}: ${lead.phone}`,
      `${translateV8('qualifiedLeadProject')}: ${lead.project}`,
      `${translateV8('qualifiedLeadInterest')}: ${lead.interest}%`,
      `${translateV8('qualifiedLeadStatus')}: ${translateV8(`qualifiedLeadStatus_${lead.status}`)}`,
      `${translateV8('qualifiedLeadAdded')}: ${formatLocalDisplayDate(lead.createdAt)}`,
      `${translateV8('qualifiedLeadProtectionUntil')}: ${formatLocalDisplayDate(lead.expiresAt)}`,
      expired ? translateV8('qualifiedLeadProtectionExpired') : translateV8('qualifiedLeadProtectionActive'),
    ];
    const paragraphs = details.map((text) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    });
    if (expired) card.dataset.expired = 'true';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'tool-button';
    remove.textContent = translateV8('qualifiedLeadDelete');
    remove.addEventListener('click', () => {
      const updated = loadQualifiedLeads().filter((item) => item.id !== lead.id);
      if (writeV7Storage(v7StorageKeys.qualifiedLeads, updated)) {
        renderQualifiedLeads();
        document.getElementById('qualified-lead-status').textContent =
          translateV8('qualifiedLeadDeleted');
      } else {
        document.getElementById('qualified-lead-status').textContent =
          translateV8('developerSaveError');
      }
    });
    card.append(heading, ...paragraphs, remove);
    list.append(card);
  }
  if (leads.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'v7-empty';
    empty.textContent = translateV8('qualifiedLeadsEmpty');
    list.append(empty);
  }
}

async function shareDeveloperProject(project) {
  const broker = loadBrokerCredential();
  const status = document.getElementById('developer-project-status');
  if (!broker.name) {
    status.textContent = translateV8('brokerCredentialRequired');
    status.dataset.state = 'error';
    return;
  }
  const text = [
    `${translateV8('developerProjectOffer')}: ${project.name}`,
    `${translateV8('developerCompanyName')}: ${project.developer}`,
    `${translateV8('developerProjectCity')}: ${project.city} — ${project.district}`,
    `${translateV8('developerStartingPrice')}: ${formatLocalizedCurrency(project.startingPrice)}`,
    `${translateV8('developerCommission')}: ${project.commissionRate}%`,
    `${translateV8('developerShareBrokerLabel')}: ${broker.name}`,
    `${translateV8('brokerCredentialLicense')}: ${broker.license}`,
  ].join('\n');
  await shareOrCopy({
    title: project.name,
    text,
    url: project.brochureUrl || undefined,
  }, status, 'developerProjectShared', 'developerProjectCopied');
}

async function shareOrCopy(data, status, sharedKey, copiedKey) {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(data);
      status.textContent = translateV8(sharedKey);
      status.dataset.state = 'success';
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      console.error('Share operation failed:', error);
    }
  }
  await copyV7Text([data.text, data.url].filter(Boolean).join('\n'), status, translateV8(copiedKey));
}

function initializeDeveloperPortal() {
  const projectForm = document.getElementById('developer-project-form');
  projectForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const brochureUrl = document.getElementById('developer-project-brochure').value.trim();
    if (brochureUrl) {
      let parsedUrl;
      try {
        parsedUrl = new URL(brochureUrl);
      } catch (error) {
        document.getElementById('developer-project-status').textContent =
          translateV8('developerBrochureUrlInvalid');
        document.getElementById('developer-project-status').dataset.state = 'error';
        return;
      }
      if (parsedUrl.protocol !== 'https:') {
        document.getElementById('developer-project-status').textContent =
          translateV8('developerBrochureHttpsRequired');
        document.getElementById('developer-project-status').dataset.state = 'error';
        return;
      }
    }
    const project = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name: document.getElementById('developer-project-name').value.trim(),
      developer: document.getElementById('developer-project-company').value.trim(),
      city: document.getElementById('developer-project-city').value.trim(),
      district: document.getElementById('developer-project-district').value.trim(),
      units: Number(document.getElementById('developer-project-units').value),
      startingPrice: Number(document.getElementById('developer-project-price').value),
      commissionRate: Number(document.getElementById('developer-project-commission').value),
      brochureUrl,
      availability: document.getElementById('developer-project-availability').value,
    };
    if (
      !project.name ||
      !project.developer ||
      !project.city ||
      !project.district ||
      !Number.isInteger(project.units) ||
      project.units < 0 ||
      !Number.isFinite(project.startingPrice) ||
      project.startingPrice < 0 ||
      !Number.isFinite(project.commissionRate) ||
      project.commissionRate < 0 ||
      project.commissionRate > 100
    ) {
      document.getElementById('developer-project-status').textContent =
        translateV8('developerProjectInvalid');
      document.getElementById('developer-project-status').dataset.state = 'error';
      return;
    }
    if (writeV7Storage(v7StorageKeys.developerProjects, [...loadDeveloperProjects(), project])) {
      event.currentTarget.reset();
      document.getElementById('developer-project-status').textContent =
        translateV8('developerProjectSaved');
      document.getElementById('developer-project-status').dataset.state = 'success';
      renderDeveloperProjects();
    } else {
      document.getElementById('developer-project-status').textContent =
        translateV8('developerSaveError');
      document.getElementById('developer-project-status').dataset.state = 'error';
    }
  });

  const credentialForm = document.getElementById('broker-credential-form');
  const credential = loadBrokerCredential();
  document.getElementById('broker-credential-name').value = credential.name;
  document.getElementById('broker-credential-license').value = credential.license;
  document.getElementById('broker-credential-company').value = credential.company;
  document.getElementById('broker-credential-phone').value = credential.phone;
  credentialForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = {
      name: document.getElementById('broker-credential-name').value.trim(),
      license: document.getElementById('broker-credential-license').value.trim(),
      company: document.getElementById('broker-credential-company').value.trim(),
      phone: document.getElementById('broker-credential-phone').value.trim(),
    };
    const status = document.getElementById('broker-credential-status');
    if (!value.name || !value.license) {
      status.textContent = translateV8('brokerCredentialInvalid');
      status.dataset.state = 'error';
      return;
    }
    if (writeV7Storage(v7StorageKeys.brokerCredential, value)) {
      status.textContent = translateV8('brokerCredentialSaved');
      status.dataset.state = 'success';
      document.getElementById('poster-broker-name').value = value.name;
    } else {
      status.textContent = translateV8('developerSaveError');
      status.dataset.state = 'error';
    }
  });
  document.getElementById('broker-credential-share').addEventListener('click', async () => {
    const value = loadBrokerCredential();
    const status = document.getElementById('broker-credential-status');
    if (!value.name || !value.license) {
      status.textContent = translateV8('brokerCredentialInvalid');
      status.dataset.state = 'error';
      return;
    }
    const text = [
      `${translateV8('brokerCredentialName')}: ${value.name}`,
      `${translateV8('brokerCredentialLicense')}: ${value.license}`,
      value.company ? `${translateV8('brokerCredentialCompany')}: ${value.company}` : '',
      value.phone ? `${translateV8('brokerCredentialPhone')}: ${value.phone}` : '',
      translateV8('brokerCredentialShareDisclaimer'),
    ].filter(Boolean).join('\n');
    await shareOrCopy({
      title: translateV8('brokerCredentialHeading'),
      text,
    }, status, 'brokerCredentialShared', 'brokerCredentialCopied');
  });

  document.getElementById('qualified-lead-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const phone = document.getElementById('qualified-lead-phone').value.trim();
    const phoneDigits = phone.replace(/\D/g, '');
    const interest = Number(document.getElementById('qualified-lead-interest').value);
    const name = document.getElementById('qualified-lead-name').value.trim();
    const project = document.getElementById('qualified-lead-project').value.trim();
    const status = document.getElementById('qualified-lead-status');
    if (!name || phoneDigits.length < 7 || phoneDigits.length > 15 || !project || interest < 0 || interest > 100) {
      document.getElementById('qualified-lead-status').textContent =
        translateV8('qualifiedLeadInvalid');
      document.getElementById('qualified-lead-status').dataset.state = 'error';
      return;
    }
    const createdAt = Date.now();
    const lead = {
      id: `${createdAt.toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      phone,
      project,
      interest,
      status: document.getElementById('qualified-lead-state').value,
      createdAt,
      expiresAt: createdAt + 365 * 24 * 60 * 60 * 1000,
    };
    if (writeV7Storage(v7StorageKeys.qualifiedLeads, [...loadQualifiedLeads(), lead])) {
      event.currentTarget.reset();
      document.getElementById('qualified-lead-interest').value = '0';
      status.textContent = translateV8('qualifiedLeadSaved');
      status.dataset.state = 'success';
      renderQualifiedLeads();
    } else {
      status.textContent = translateV8('developerSaveError');
      status.dataset.state = 'error';
    }
  });
  renderDeveloperProjects();
  renderQualifiedLeads();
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
  const kind = document.getElementById('poster-kind').value;
  const brokerName = document.getElementById('poster-broker-name').value.trim();
  const projectName = document.getElementById('poster-project-name').value.trim();
  if (kind !== 'listing') {
    const headingKey = kind === 'booking' ? 'posterBookingHeadline' : 'posterCompletedHeadline';
    return [
      translateV8(headingKey),
      `${translateV8('posterProjectName')}: ${projectName}`,
      `${translateV8('posterBrokerName')}: ${brokerName}`,
      translateV8('posterCelebrationDisclaimer'),
    ].join('\n');
  }
  const fields = [
    ['posterProperty', 'poster-title'],
    ['posterCity', 'poster-city'],
    ['posterPlan', 'poster-plan'],
    ['posterBlock', 'poster-block'],
    ['posterPlot', 'poster-plot'],
    ['posterArea', 'poster-area'],
    ['posterUse', 'poster-use'],
    ['posterLastBid', 'poster-bid'],
    ['posterOwnerPrice', 'poster-owner-price'],
  ];
  return [
    translateV8('posterListingHeadline'),
    `${translateV8('posterProjectName')}: ${projectName}`,
    `${translateV8('posterBrokerName')}: ${brokerName}`,
    ...fields.map(([label, id]) => {
      const value = document.getElementById(id).value.trim();
      const localizedLabel = translateV8(label);
      return value
        ? `${localizedLabel}: ${value}${id === 'poster-area' ? ' m²' : ''}`
        : null;
    }).filter(Boolean),
    translateV8('posterListingDisclaimer'),
  ].join('\n');
}

function renderPosterPreview() {
  const kind = document.getElementById('poster-kind').value;
  const preview = document.getElementById('poster-preview');
  preview.value = getPosterText();
  const artwork = document.getElementById('poster-artwork');
  artwork.hidden = false;
  const headlineKey = kind === 'listing'
    ? 'posterListingHeadline'
    : kind === 'booking' ? 'posterBookingHeadline' : 'posterCompletedHeadline';
  document.getElementById('poster-artwork-headline').textContent = translateV8(headlineKey);
  document.getElementById('poster-artwork-project').textContent =
    `${translateV8('posterProjectName')}: ${document.getElementById('poster-project-name').value.trim()}`;
  document.getElementById('poster-artwork-broker').textContent =
    `${translateV8('posterBrokerName')}: ${document.getElementById('poster-broker-name').value.trim()}`;
}

function updatePosterFormFields() {
  const isListing = document.getElementById('poster-kind').value === 'listing';
  document.querySelectorAll('[data-poster-listing-field]').forEach((field) => {
    field.hidden = !isListing;
  });
  document.getElementById('poster-city').required = isListing;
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
  return new Intl.NumberFormat(currentUiLanguage, {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

function getDealPaymentPlan() {
  const saleType = document.getElementById('deal-sale-type').value;
  const match = /^(deferred|lease)(5|10)$/.exec(saleType);
  if (!match) return { kind: 'cash', installments: 0, percentage: 0, amount: 0 };
  const installments = Number(match[2]);
  const price = Number(document.getElementById('deal-price').value);
  const amount = Number.isFinite(price) && price > 0
    ? Math.floor((price / installments) * 100) / 100
    : 0;
  return {
    kind: match[1],
    installments,
    percentage: 100 / installments,
    amount,
  };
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
    role: row.querySelector('[data-broker-field="role"]')?.value || '',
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
  const paymentPlan = getDealPaymentPlan();
  const rows = getDealBrokerRows();
  const shareTotal = rows.reduce((total, row) => total + row.share, 0);
  const difference = totals.brokerShareTarget - shareTotal;
  document.getElementById('deal-fee-total').textContent = formatDealCurrency(totals.fee);
  document.getElementById('deal-platform-total').textContent =
    `${formatDealCurrency(totals.platformAmount)} (${totals.platformShare}%)`;
  document.getElementById('deal-owner-total').textContent =
    `${formatDealCurrency(totals.ownerAmount)} (${totals.ownerShare}%)`;
  const installmentSummary = document.getElementById('deal-installment-summary');
  installmentSummary.hidden = paymentPlan.installments === 0;
  document.getElementById('deal-installment-amount').textContent =
    paymentPlan.installments > 0
      ? `${formatDealCurrency(paymentPlan.amount)} (${paymentPlan.percentage}%)`
      : '—';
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
  const roleCell = document.createElement('td');
  const role = document.createElement('select');
  role.dataset.brokerField = 'role';
  for (const value of ['ساعي المالك', 'ساعي المشتري', 'وسيط عام']) {
    addSelectOption(role, value, value);
  }
  role.addEventListener('change', updateDealCalculations);
  roleCell.append(role);
  row.append(roleCell);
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

function distributeDealOwnerBuyerShares() {
  const rows = getDealBrokerRows();
  const ownerRows = rows.filter((row) => row.role === 'ساعي المالك');
  const buyerRows = rows.filter((row) => row.role === 'ساعي المشتري');
  const status = document.getElementById('deal-broker-status');
  if (!ownerRows.length || !buyerRows.length) {
    status.textContent = 'يتطلب التوزيع 50/50 وجود ساعي مالك وساعي مشتري على الأقل.';
    status.dataset.state = 'pending';
    return;
  }
  const target = getDealTotals().brokerShareTarget;
  rows.forEach(({ row }) => {
    row.querySelector('[data-broker-field="share"]').value = '0';
  });
  const distributeSide = (sideRows) => {
    const each = target * 0.5 / sideRows.length;
    sideRows.forEach(({ row }, index) => {
      const share = index === sideRows.length - 1
        ? target * 0.5 - each * (sideRows.length - 1)
        : each;
      row.querySelector('[data-broker-field="share"]').value = share.toFixed(6);
    });
  };
  distributeSide(ownerRows);
  distributeSide(buyerRows);
  status.textContent = `تم توزيع 50% على سعاة المالك و50% على سعاة المشتري من المتبقي بعد حصة المنصة.`;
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
  const paymentPlan = getDealPaymentPlan();
  const dateInput = document.getElementById('deal-signing-date');
  if (!dateInput.value) dateInput.value = getLocalDateValue();
  const title = document.getElementById('deal-title').value.trim() || '____________________';
  const location = document.getElementById('deal-location').value.trim() || '____________________';
  const owner = document.getElementById('deal-owner-name').value.trim() || '____________________';
  const buyer = document.getElementById('deal-buyer-name').value.trim() || '____________________';
  const price = Number(document.getElementById('deal-price').value) || 0;
  const initialTotals = getDealTotals(paymentPlan.kind === 'cash' ? undefined : 5);
  if (initialTotals.platformShare + initialTotals.ownerShare > 100) {
    const status = document.getElementById('deal-broker-status');
    status.textContent = 'لا يمكن توليد المسودة قبل ضبط مجموع حصتي المنصة والمالك إلى 100% أو أقل.';
    status.dataset.state = 'error';
    return;
  }
  let lines;

  if (documentType === 'deferred' || documentType === 'lease') {
    const expectedKind = documentType === 'lease' ? 'lease' : 'deferred';
    if (paymentPlan.kind !== expectedKind) {
      const status = document.getElementById('deal-broker-status');
      status.textContent = 'اختر طريقة السداد المطابقة للنموذج قبل توليد المسودة.';
      status.dataset.state = 'error';
      return;
    }
    const totals = getDealDocumentContext(5);
    const installmentAmount = Math.floor((price / paymentPlan.installments) * 100) / 100;
    let paid = 0;
    const installments = Array.from({ length: paymentPlan.installments }, (_, index) => {
      const amount = index === paymentPlan.installments - 1
        ? Math.round((price - paid) * 100) / 100
        : installmentAmount;
      paid += amount;
      return `الدفعة ${index + 1}: ${paymentPlan.percentage}% — ${formatDealCurrency(amount)}، تستحق ${index === 0 ? 'عند التوقيع' : `في ${addMonthsToDate(dateInput.value, index)}`}.`;
    });
    const isLease = documentType === 'lease';
    lines = [
      isLease
        ? 'نموذج إقرار وموافقة إيجار المنفعة — للمراجعة والتعبئة'
        : 'نموذج إقرار وموافقة البيع بالآجل — للمراجعة والتعبئة',
      `التاريخ المتوقع للتوقيع: ${addMonthsToDate(dateInput.value, 0)}`,
      `موضوع الصفقة: ${title}`,
      `المواصفات والشروط: ${document.getElementById('deal-specifications').value.trim() || '____________________'}`,
      `الموقع: ${location}`,
      `شركة التقييم العقاري / التقرير: ${document.getElementById('deal-valuation').value.trim() || '____________________'}`,
      `البائع / المالك: ${owner}`,
      `${isLease ? 'المستأجر / المنتفع' : 'المشتري'}: ${buyer}`,
      `الجهة المنفذة: ${document.getElementById('deal-executing-entity').value.trim() || '____________________'}`,
      `قيمة الصفقة الإجمالية: ${formatDealCurrency(price)}`,
      '',
      `خطة السداد: ${paymentPlan.installments} دفعات شهرية متساوية، قيمة كل دفعة ${paymentPlan.percentage}% من إجمالي قيمة الصفقة:`,
      ...installments,
      '',
      isLease
        ? `السعي للجهة المنفذة بنسبة 5% خلال مدة العقد، ويتجدد مع كل تجديد للعقد وبنفس السعاة الواردة أسماؤهم في خطاب الالتزام: ${formatDealCurrency(totals.fee)}.`
        : `السعي للجهة المنفذة بنسبة 5% من قيمة الصفقة لمرة واحدة: ${formatDealCurrency(totals.fee)}.`,
      `حصة المنصة المدرجة في المسودة: ${totals.platformShare}% — ${formatDealCurrency(totals.platformAmount)}.`,
      `حصة المالك الأعلى المدرجة في المسودة: ${totals.ownerShare}% — ${formatDealCurrency(totals.ownerAmount)}.`,
      'يرتبط هذا الإقرار بخطاب التزام وتوزيع السعي الموقع من السعاة، وتثبت فيه هوياتهم ورخص فال وبياناتهم البنكية.',
      isLease
        ? 'يبقى العقار باسم المالك طوال مدة العقد وتجديداته، ولا يجوز رهنه أو إفراغه بموجب هذا النموذج.'
        : 'يبقى الصك باسم المالك دون رهن أو وكالة استثمارية حتى سداد آخر دفعة كاملة.',
      '',
      'إقرار الأطراف:',
      'نقر بموافقتنا على خطة السداد والشروط أعلاه بعد مراجعتها، وتخضع الصيغة النهائية للأنظمة المنطبقة ومراجعة المختصين.',
      `البائع: ${owner} — التوقيع: ____________________`,
      `${isLease ? 'المستأجر / المنتفع' : 'المشتري'}: ${buyer} — التوقيع: ____________________`,
      'إذا تعذر تقسيم قيمة العقد إلى هللات متساوية، يضبط مبلغ الدفعة الأخيرة بفارق التقريب لإكمال الإجمالي.',
      `${document.getElementById('deal-executing-entity').value.trim() || 'الجهة المنفذة'} — التوقيع: ____________________`,
      '',
      'تنبيه: هذا نموذج مسودة للتعبئة والمراجعة، وليس صادراً عن جهة حكومية أو مصرفية ولا يغني عن عقد يراجعه مختص قانوني.',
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
      '',
      'السعاة من طرف المالك:',
      'الاسم: ____________________ | رخصة فال: ____________________ | البنك: ____________________',
      'الآيبان: ____________________ | رقم الهوية: ____________________',
      '',
      'السعاة من طرف الجهة المنفذة:',
      'الاسم: ____________________ | رخصة فال: ____________________ | البنك: ____________________',
      'الآيبان: ____________________ | رقم الهوية: ____________________',
      '',
      'تفاصيل التوزيع على السعاة:',
      ...totals.rows.map((broker, index) =>
        `${index + 1}. الاسم: ${broker.name || '____________________'} | الهوية: ${broker.identity || '____________________'} | رخصة فال: ____________________ | البنك: ____________________ | الآيبان: ${broker.iban || '____________________'} | الحصة: ${broker.share.toFixed(6)}% | المبلغ التقديري: ${formatDealCurrency(broker.amount)}.`,
      ),
      '',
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
  document.getElementById('deal-broker-owner-buyer-equal').addEventListener('click', distributeDealOwnerBuyerShares);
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
  const updateSaleTerms = (syncDocument = false) => {
    const paymentPlan = getDealPaymentPlan();
    const isInstallmentPlan = paymentPlan.kind !== 'cash';
    rate.disabled = isInstallmentPlan;
    if (isInstallmentPlan) {
      rate.value = '5';
      if (syncDocument) documentType.value = paymentPlan.kind;
    } else if (syncDocument) {
      documentType.value = 'commitment';
    }
    updateDealCalculations();
  };
  saleType.addEventListener('change', () => updateSaleTerms(true));
  documentType.addEventListener('change', () => {
    if (documentType.value === 'deferred' && getDealPaymentPlan().kind !== 'deferred') {
      saleType.value = 'deferred5';
    } else if (documentType.value === 'lease' && getDealPaymentPlan().kind !== 'lease') {
      saleType.value = 'lease10';
    }
    updateSaleTerms();
  });
  updateSaleTerms(true);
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

function isValidSaudiIban(value) {
  if (typeof value !== 'string' || !/^SA\d{22}$/.test(value)) return false;

  const rearrangedIban = `${value.slice(4)}${value.slice(0, 4)}`;
  let remainder = 0;
  for (const character of rearrangedIban) {
    const digits =
      character >= 'A' && character <= 'Z'
        ? String(character.charCodeAt(0) - 55)
        : character;
    for (const digit of digits) {
      remainder = (remainder * 10 + Number(digit)) % 97;
    }
  }
  return remainder === 1;
}

let subscriptionTransferIban = '';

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
        isValidSaudiIban(account.iban),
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

    const subscriptionBankAccount = document.getElementById('subscription-bank-account');
    subscriptionBankAccount.replaceChildren();
    subscriptionTransferIban = validBankAccounts[0]?.iban || '';
    if (validBankAccounts.length === 0) {
      const emptyState = document.createElement('p');
      emptyState.className = 'platform-info-status';
      emptyState.textContent = 'لا يوجد آيبان سعودي صالح مسجل للتحويل حالياً.';
      subscriptionBankAccount.append(emptyState);
    } else {
      const account = validBankAccounts[0];
      addInfoEntry(subscriptionBankAccount, [
        ['البنك', account.bankName],
        ['اسم المستفيد', account.accountName],
        ['IBAN المسجل', account.iban],
      ]);
    }
    document.querySelectorAll('[data-copy-plan-iban]').forEach((button) => {
      button.disabled = !subscriptionTransferIban;
    });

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
document.getElementById('live-recording-consent').addEventListener('click', () => {
  if (!liveSocket?.connected || liveRecordingSnapshot.state === 'recording') return;
  const consented = liveRecordingSnapshot.consentedSocketIds.includes(liveSocket.id);
  liveSocket.emit('live_recording_consent', { consent: !consented });
  document.getElementById('live-recording-status').textContent = consented
    ? 'تم إرسال طلب إلغاء موافقتك؛ انتظر تحديث حالة الغرفة.'
    : 'تم إرسال موافقتك؛ سيبدأ التسجيل فقط بعد موافقة جميع المشاركين.';
});
document.getElementById('live-recording-stop').addEventListener('click', () => {
  if (!liveSocket?.connected || liveRecordingSnapshot.state === 'idle') return;
  liveSocket.emit('live_recording_stop', {
    recordingId: liveRecordingSnapshot.recordingId,
  });
});
document.getElementById('live-chat-export').addEventListener('click', exportLiveChat);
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
  const status = document.getElementById('listing-gps-status');
  if (!navigator.geolocation) {
    status.textContent = 'تحديد الموقع الجغرافي غير مدعوم في هذا المتصفح.';
    status.dataset.state = 'error';
    return;
  }
  status.textContent = 'سيطلب المتصفح إذنك للوصول إلى موقع الجهاز الحالي؛ لا تُرسل الإحداثيات قبل حفظ الإعلان.';
  status.dataset.state = 'pending';
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      document.getElementById('listing-latitude').value = String(coords.latitude);
      document.getElementById('listing-longitude').value = String(coords.longitude);
      document.getElementById('listing-location').value =
        `موقع يحدده المستخدم (${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)})`;
      const mapLink = document.createElement('a');
      mapLink.href = `https://www.google.com/maps?q=${encodeURIComponent(`${coords.latitude},${coords.longitude}`)}`;
      mapLink.target = '_blank';
      mapLink.rel = 'noopener noreferrer';
      mapLink.textContent = `فتح موقع الإحداثيات (${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}) في خرائط Google`;
      mapPreview.replaceChildren(mapLink);
      mapPreview.hidden = false;
      const accuracy = Number.isFinite(coords.accuracy)
        ? ` دقة تقديرية ±${Math.round(coords.accuracy)}م.`
        : '';
      status.textContent = `تم إدراج الإحداثيات بعد موافقتك.${accuracy} راجع الموقع قبل حفظ الإعلان.`;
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
document.getElementById('panorama-fullscreen').addEventListener('click', async () => {
  const dialog = document.getElementById('panorama-dialog');
  try {
    if (!document.fullscreenElement) await dialog.requestFullscreen?.();
    else await document.exitFullscreen?.();
  } catch (error) {
    console.warn('Fullscreen panorama unavailable', error);
  }
});
document.getElementById('panorama-motion').addEventListener('click', async (event) => {
  try {
    if (typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function') {
      const permission = await DeviceOrientationEvent.requestPermission();
      if (permission !== 'granted') return;
    }
    window.addEventListener('deviceorientation', (orientationEvent) => {
      if (orientationEvent.alpha == null || orientationEvent.beta == null) return;
      panoramaYaw = (orientationEvent.alpha * Math.PI) / 180;
      panoramaPitch = Math.max(-1.2, Math.min(1.2, ((orientationEvent.beta - 45) * Math.PI) / 180));
      if (panoramaRenderer && !panoramaCanvas.hidden) panoramaRenderer.draw(panoramaYaw, panoramaPitch);
    }, { once: false });
    event.currentTarget.textContent = '📱 حسّاس الحركة مفعّل';
  } catch (error) {
    console.warn('Device orientation unavailable', error);
  }
});
document.getElementById('market-vr-shortcut')?.addEventListener('click', () => {
  const firstPanorama = document.querySelector('#listing-results [data-panorama-url]');
  if (firstPanorama) firstPanorama.click();
  else document.getElementById('listing-panorama')?.scrollIntoView({ behavior: 'smooth' });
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
for (const button of document.querySelectorAll('[data-pay-plan]')) {
  button.addEventListener('click', () => {
    void createTapPayment(button.dataset.payPlan);
  });
}
for (const button of document.querySelectorAll('[data-copy-plan-iban]')) {
  button.addEventListener('click', async () => {
    const status = document.getElementById('bank-transfer-status');
    if (!subscriptionTransferIban) {
      status.textContent = 'لا يوجد آيبان سعودي صالح للتحويل حالياً.';
      status.dataset.state = 'error';
      return;
    }
    await copyV7Text(
      subscriptionTransferIban,
      status,
      'تم نسخ آيبان التحويل المسجل بالمنصة.',
    );
  });
}
void loadTapPaymentsConfig();
void verifyTapPaymentReturn();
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
    if (button.dataset.accountAction === 'payments') {
      document.getElementById('subscription-payments').scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      document.getElementById('account-action-status').textContent =
        'اختر الدفع الفوري عبر Tap أو التحويل البنكي المباشر من خيارات الباقات.';
      return;
    }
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
  renderPosterPreview();
  document.getElementById('poster-status').textContent = translateV8('posterCreated');
});
document.getElementById('poster-kind').addEventListener('change', updatePosterFormFields);
updatePosterFormFields();
document.getElementById('poster-copy').addEventListener('click', () => {
  const preview = document.getElementById('poster-preview');
  if (!preview.value) {
    document.getElementById('poster-status').textContent = translateV8('posterCreateFirst');
    return;
  }
  copyV7Text(preview.value, document.getElementById('poster-status'), translateV8('posterCopied'));
});
let posterPrintDrawerState = [];
document.getElementById('poster-print').addEventListener('click', () => {
  if (!document.getElementById('poster-preview').value) {
    document.getElementById('poster-status').textContent = translateV8('posterCreateFirst');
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
    status.textContent = translateV8('posterCreateFirst');
    return;
  }
  if (typeof navigator.share !== 'function') {
    await copyV7Text(preview.value, status, translateV8('posterSharedByCopy'));
    return;
  }
  try {
    await navigator.share({ title: translateV8('posterHeading'), text: preview.value });
    status.textContent = translateV8('posterShareOpened');
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return;
    console.error('Poster sharing failed:', error);
    status.textContent = translateV8('posterShareError');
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
  for (const value of ['وسيط', 'مسوق', 'مالك', 'مستثمر', 'مطور', 'شركة', 'ساعي المالك', 'ساعي المشتري', 'ساعٍ', 'طرف آخر']) {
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

function exportConnectionChat() {
  const status = document.getElementById('connection-dialog-status');
  if (connectionMessages.length === 0) {
    status.textContent = 'لا توجد رسائل محفوظة في غرفة التفاوض لتصديرها.';
    return;
  }
  const lines = connectionMessages.map((message) => {
    const speaker = message.role
      ? `${message.speaker} · ${message.role}`
      : message.speaker;
    return `${formatConnectionMessageTime(message.timestamp)} — ${speaker}: ${message.text}`;
  });
  downloadLocalFile(
    new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }),
    `AlAlami-Chat-${createDownloadTimestamp()}.txt`,
  );
  status.textContent = 'تم تنزيل سجل التفاوض على جهازك.';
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
  document.getElementById('connection-chat-export').addEventListener('click', exportConnectionChat);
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
  document.getElementById('connection-owner-buyer-equal').addEventListener('click', distributeConnectionOwnerBuyerShares);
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
    flipbookPage1: 'الرئيسية والترابط الحي', flipbookPage2: 'السوق والبورصة',
    flipbookPage3: 'غرفة الصفقة وتوزيع السعي', flipbookPage4: 'المكتب وجدول الأعمال',
    flipbookPage5: 'التواصل والتسويق بالعمولة', flipbookPage6: 'حسابي والاشتراكات',
    flipbookCoverCopy: 'ابدأ من مركز الترابط السريع، ثم استكشف بقية صفحات المنصة عند الحاجة.',
    flipbookPageAria: 'صفحة {page}: {title}', flipbookPageIndicator: 'صفحة {page} من 6',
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
    dealTitleLabel: 'موضوع الصفقة', dealSaleMethod: 'طريقة البيع / السداد',
    dealSaleCash: 'بيع نقدي / حسب اتفاق الأطراف',
    dealSaleDeferred5: 'بيع بالآجل — 5 دفعات متساوية (20% لكل دفعة شهرياً) + 5% سعي مرة واحدة',
    dealSaleDeferred10: 'بيع بالآجل — 10 دفعات متساوية (10% لكل دفعة شهرياً) + 5% سعي مرة واحدة',
    dealSaleLease10: 'إيجار المنفعة — 10 دفعات/أشهر (10% شهرياً) + 5% سعي تتجدد مع العقد',
    dealSaleLease5: 'إيجار المنفعة — 5 دفعات (20% لكل دفعة) + 5% سعي تتجدد مع العقد',
    dealInstallmentAmountLabel: 'قيمة الدفعة الواحدة:',
    dealDocumentCommitment: 'مسودة خطاب التزام وتوزيع السعي للبنك',
    dealDocumentDeferred: 'نموذج إقرار وموافقة البيع بالآجل',
    dealDocumentLease: 'نموذج إقرار وموافقة إيجار المنفعة',
    dealDocumentGenerate: 'توليد / تحديث المسودة', dealDocumentCopy: 'نسخ النص',
    dealDocumentPrint: 'طباعة المسودة',
    dealDocumentEditorLabel: 'النص قابل للتحرير قبل النسخ أو الطباعة',
    dealFieldLocation: 'الموقع', dealFieldValuation: 'شركة التقييم العقاري وتاريخ التقرير (اختياري)',
    dealFieldOwner: 'المالك / البائع', dealFieldBuyer: 'المشتري',
    dealFieldExecutor: 'الجهة المنفذة (عند انطباقها)', dealFieldPrice: 'قيمة الصفقة (ريال)',
    dealFieldSaei: 'نسبة السعي', dealFieldPlatformShare: 'حصة المنصة من إجمالي السعي (%)',
    dealFieldOwnerShare: 'حصة المالك الأعلى من إجمالي السعي (%)',
    dealFieldSignDate: 'تاريخ التوقيع المتوقع (ميلادي)',
    dealFieldSignDateHijri: 'تاريخ التوقيع المتوقع (هجري - أم القرى)',
    dealFieldDocumentType: 'النموذج', dealRateOption1: '1% — نسبة الإطلاق',
    dealRateOption25: '2.5% — النسبة النظامية (وفق الاتفاق والأنظمة المنطبقة)',
    dealRateOption5: '5% — البيع الآجل', dealSharesLocked: 'النسب مثبتة بسياسة الخادم',
    dealShowcaseHeading: 'ملخص الصفقة المعروض على هذا الجهاز',
    dealShowcaseNote: 'للمشاركة عن بُعد، استخدم غرفة الاجتماع أو انسخ/اطبع المسودة. هذا الملخص لا يُنشر أو يُزامن تلقائياً مع بقية الأطراف.',
    dealBrokersIntro: 'النسب أدناه حصص من إجمالي السعي، بعد خصم حصة المنصة. أضف ساعياً واحداً على الأقل؛ يمكن توسيع الجدول حتى 100 وسيط.',
    dealBrokerAdd: 'إضافة ساعٍ', dealBrokerEqual: 'التوزيع المتساوي',
    dealBrokerName: 'اسم الساعي', dealBrokerIdentity: 'رقم الهوية / رخصة فال',
    dealBrokerIban: 'الآيبان IBAN', dealBrokerShare: 'الحصة من السعي (%)',
    dealBrokerRemove: 'إزالة',
    advancedOptions: '⚙️ خيارات وأدوات متقدمة', dealTitlePlaceholder: 'مثال: بيع أرض تجارية',
    dealSpecifications: 'تفاصيل ومواصفات الصفقة وشروط الأطراف',
    dealSpecificationsPlaceholder: 'المساحة، مواصفات الأصل، الشروط والملاحظات التي يرغب الأطراف بعرضها',
    dealShowcase: 'عرض ملخص الصفقة للأطراف', dealMeeting: 'إنشاء اجتماع تفاوض مرئي',
    dealFeeTotal: 'إجمالي السعي التقديري:', dealPlatformTotal: 'نصيب المنصة الموثق في المستند:',
    dealOwnerTotal: 'نصيب المالك الأعلى في المسودة:', dealBrokersHeading: 'توزيع السعي على السعاة',
    officeHeading: 'إدارة المكتب والدفتر', officeIdentity: 'هوية الوسيط / المنشأة',
    officeLedgerHeading: 'إحصائيات الدفتر', officeTasksHeading: 'مدير المهام والملاحظات',
    officeAddTask: 'إضافة مهمة', accountHeading: 'حسابي | My account',
    accountIntro: 'يُعالج الدفع عبر Tap عند تهيئتها؛ لا يتم تفعيل الاشتراك تلقائياً في النسخة الحالية.',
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
    flipbookPage1: 'Home & live connections', flipbookPage2: 'Market & exchange',
    flipbookPage3: 'Deal room & brokerage allocation', flipbookPage4: 'Office & agenda',
    flipbookPage5: 'Communications & affiliate marketing', flipbookPage6: 'Account & subscriptions',
    flipbookCoverCopy: 'Start at the quick connection center, then explore the other platform pages as needed.',
    flipbookPageAria: 'Page {page}: {title}', flipbookPageIndicator: 'Page {page} of 6',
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
    dealTitleLabel: 'Deal title', dealSaleMethod: 'Sale / payment method',
    dealSaleCash: 'Cash sale / as agreed by the parties',
    dealSaleDeferred5: 'Deferred sale — 5 equal monthly installments (20% each) + 5% one-time brokerage fee',
    dealSaleDeferred10: 'Deferred sale — 10 equal monthly installments (10% each) + 5% one-time brokerage fee',
    dealSaleLease10: 'Benefit lease — 10 monthly installments (10% monthly) + 5% brokerage fee renewed with the contract',
    dealSaleLease5: 'Benefit lease — 5 installments (20% each) + 5% brokerage fee renewed with the contract',
    dealInstallmentAmountLabel: 'Amount per installment:',
    dealDocumentCommitment: 'Draft bank letter of commitment and brokerage allocation',
    dealDocumentDeferred: 'Deferred sale acknowledgment and consent',
    dealDocumentLease: 'Benefit lease acknowledgment and consent',
    dealDocumentGenerate: 'Generate / update draft', dealDocumentCopy: 'Copy text',
    dealDocumentPrint: 'Print draft',
    dealDocumentEditorLabel: 'Edit the text before copying or printing',
    dealFieldLocation: 'Location', dealFieldValuation: 'Property valuation firm and report date (optional)',
    dealFieldOwner: 'Owner / seller', dealFieldBuyer: 'Buyer',
    dealFieldExecutor: 'Executing entity (if applicable)', dealFieldPrice: 'Deal value (SAR)',
    dealFieldSaei: 'Brokerage fee rate', dealFieldPlatformShare: 'Platform share of total brokerage fee (%)',
    dealFieldOwnerShare: 'Top owner share of total brokerage fee (%)',
    dealFieldSignDate: 'Expected signing date (Gregorian)',
    dealFieldSignDateHijri: 'Expected signing date (Hijri - Umm Al-Qura)',
    dealFieldDocumentType: 'Template', dealRateOption1: '1% — launch rate',
    dealRateOption25: '2.5% — statutory rate (subject to agreement and applicable law)',
    dealRateOption5: '5% — deferred sale', dealSharesLocked: 'Shares fixed by server policy',
    dealShowcaseHeading: 'Deal summary shown on this device',
    dealShowcaseNote: 'For remote sharing, use the meeting room or copy/print the draft. This summary is not published or automatically synchronized with other parties.',
    dealBrokersIntro: 'The percentages below are shares of the total brokerage fee after the platform share. Add at least one broker; the table supports up to 100 brokers.',
    dealBrokerAdd: 'Add broker', dealBrokerEqual: 'Split equally',
    dealBrokerName: 'Broker name', dealBrokerIdentity: 'ID / Fal license',
    dealBrokerIban: 'IBAN', dealBrokerShare: 'Share of brokerage fee (%)',
    dealBrokerRemove: 'Remove',
    advancedOptions: '⚙️ Advanced options and tools', dealTitlePlaceholder: 'Example: Sale of commercial land',
    dealSpecifications: 'Deal details, specifications, and party terms',
    dealSpecificationsPlaceholder: 'Area, asset details, terms, and notes the parties wish to share',
    dealShowcase: 'Show deal summary to parties', dealMeeting: 'Create a video negotiation meeting',
    dealFeeTotal: 'Estimated total brokerage fee:', dealPlatformTotal: 'Platform share documented:',
    dealOwnerTotal: 'Top owner share in draft:', dealBrokersHeading: 'Allocate fees among brokers',
    officeHeading: 'Office & ledger management', officeIdentity: 'Broker / business identity',
    officeLedgerHeading: 'Ledger statistics', officeTasksHeading: 'Tasks & notes manager',
    officeAddTask: 'Add task', accountHeading: 'My account',
    accountIntro: 'Payments use Tap when configured; subscriptions are not activated automatically in this version.',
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
    flipbookPage1: 'Accueil et connexions en direct', flipbookPage2: 'Marché et bourse',
    flipbookPage3: 'Transaction et répartition des commissions', flipbookPage4: 'Bureau et agenda',
    flipbookPage5: 'Communication et affiliation', flipbookPage6: 'Compte et abonnements',
    flipbookCoverCopy: 'Commencez par le centre de connexion rapide, puis explorez les autres pages selon vos besoins.',
    flipbookPageAria: 'Page {page} : {title}', flipbookPageIndicator: 'Page {page} sur 6',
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
    dealTitleLabel: 'Objet de la transaction', dealSaleMethod: 'Mode de vente / paiement',
    dealSaleCash: 'Vente comptant / selon accord des parties',
    dealSaleDeferred5: 'Vente à terme — 5 mensualités égales (20 % chacune) + commission unique de 5 %',
    dealSaleDeferred10: 'Vente à terme — 10 mensualités égales (10 % chacune) + commission unique de 5 %',
    dealSaleLease10: 'Location de jouissance — 10 mensualités (10 % par mois) + commission de 5 % renouvelée avec le contrat',
    dealSaleLease5: 'Location de jouissance — 5 mensualités (20 % chacune) + commission de 5 % renouvelée avec le contrat',
    dealInstallmentAmountLabel: 'Montant de chaque échéance :',
    dealDocumentCommitment: 'Projet de lettre bancaire d’engagement et de répartition de la commission',
    dealDocumentDeferred: 'Reconnaissance et consentement à la vente à terme',
    dealDocumentLease: 'Reconnaissance et consentement à la location de jouissance',
    dealDocumentGenerate: 'Générer / mettre à jour le projet', dealDocumentCopy: 'Copier le texte',
    dealDocumentPrint: 'Imprimer le projet',
    dealDocumentEditorLabel: 'Modifiez le texte avant de le copier ou de l’imprimer',
    dealFieldLocation: 'Emplacement', dealFieldValuation: 'Société d’évaluation et date du rapport (facultatif)',
    dealFieldOwner: 'Propriétaire / vendeur', dealFieldBuyer: 'Acheteur',
    dealFieldExecutor: 'Entité exécutante (le cas échéant)', dealFieldPrice: 'Valeur de la transaction (SAR)',
    dealFieldSaei: 'Taux de commission', dealFieldPlatformShare: 'Part de la plateforme sur la commission totale (%)',
    dealFieldOwnerShare: 'Part du propriétaire principal sur la commission totale (%)',
    dealFieldSignDate: 'Date de signature prévue (grégorienne)',
    dealFieldSignDateHijri: 'Date de signature prévue (hégirienne - Oumm al-Qura)',
    dealFieldDocumentType: 'Modèle', dealRateOption1: '1 % — taux de lancement',
    dealRateOption25: '2,5 % — taux réglementaire (selon accord et règles applicables)',
    dealRateOption5: '5 % — vente à terme', dealSharesLocked: 'Parts fixées par la politique du serveur',
    dealShowcaseHeading: 'Résumé de la transaction affiché sur cet appareil',
    dealShowcaseNote: 'Pour partager à distance, utilisez la salle de réunion ou copiez/imprimez le projet. Ce résumé n’est ni publié ni synchronisé automatiquement.',
    dealBrokersIntro: 'Les pourcentages ci-dessous représentent les parts de la commission totale après celle de la plateforme. Ajoutez au moins un courtier ; le tableau accepte jusqu’à 100 courtiers.',
    dealBrokerAdd: 'Ajouter un courtier', dealBrokerEqual: 'Répartir à parts égales',
    dealBrokerName: 'Nom du courtier', dealBrokerIdentity: 'Identité / licence Fal',
    dealBrokerIban: 'IBAN', dealBrokerShare: 'Part de la commission (%)',
    dealBrokerRemove: 'Supprimer',
    advancedOptions: '⚙️ Options et outils avancés', dealTitlePlaceholder: 'Exemple : vente d’un terrain commercial',
    dealSpecifications: 'Détails, caractéristiques et conditions de la transaction',
    dealSpecificationsPlaceholder: 'Surface, caractéristiques du bien, conditions et notes à partager',
    dealShowcase: 'Présenter le résumé aux parties', dealMeeting: 'Créer une réunion vidéo de négociation',
    dealFeeTotal: 'Commission totale estimée :', dealPlatformTotal: 'Part de la plateforme documentée :',
    dealOwnerTotal: 'Part du propriétaire principal dans le brouillon :', dealBrokersHeading: 'Répartition entre courtiers',
    officeHeading: 'Gestion du bureau et du registre', officeIdentity: 'Identité du courtier / de l’entreprise',
    officeLedgerHeading: 'Statistiques du registre', officeTasksHeading: 'Gestionnaire des tâches et notes',
    officeAddTask: 'Ajouter une tâche', accountHeading: 'Mon compte',
    accountIntro: 'Les paiements passent par Tap si le service est configuré ; les abonnements ne sont pas activés automatiquement.',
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
    flipbookPage1: 'Inicio y conexiones en directo', flipbookPage2: 'Mercado y bolsa',
    flipbookPage3: 'Sala de operaciones y reparto de comisiones', flipbookPage4: 'Oficina y agenda',
    flipbookPage5: 'Comunicación y afiliación', flipbookPage6: 'Cuenta y suscripciones',
    flipbookCoverCopy: 'Empieza en el centro de conexión rápida y explora las demás páginas cuando lo necesites.',
    flipbookPageAria: 'Página {page}: {title}', flipbookPageIndicator: 'Página {page} de 6',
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
    dealTitleLabel: 'Asunto de la operación', dealSaleMethod: 'Método de venta / pago',
    dealSaleCash: 'Venta al contado / según acuerdo de las partes',
    dealSaleDeferred5: 'Venta aplazada — 5 cuotas mensuales iguales (20% cada una) + comisión única del 5%',
    dealSaleDeferred10: 'Venta aplazada — 10 cuotas mensuales iguales (10% cada una) + comisión única del 5%',
    dealSaleLease10: 'Arrendamiento del usufructo — 10 cuotas mensuales (10% al mes) + comisión del 5% renovable con el contrato',
    dealSaleLease5: 'Arrendamiento del usufructo — 5 cuotas (20% cada una) + comisión del 5% renovable con el contrato',
    dealInstallmentAmountLabel: 'Importe de cada cuota:',
    dealDocumentCommitment: 'Borrador de carta bancaria de compromiso y distribución de comisiones',
    dealDocumentDeferred: 'Declaración y consentimiento de venta aplazada',
    dealDocumentLease: 'Declaración y consentimiento de arrendamiento del usufructo',
    dealDocumentGenerate: 'Generar / actualizar borrador', dealDocumentCopy: 'Copiar texto',
    dealDocumentPrint: 'Imprimir borrador',
    dealDocumentEditorLabel: 'Edite el texto antes de copiarlo o imprimirlo',
    dealFieldLocation: 'Ubicación', dealFieldValuation: 'Empresa de tasación y fecha del informe (opcional)',
    dealFieldOwner: 'Propietario / vendedor', dealFieldBuyer: 'Comprador',
    dealFieldExecutor: 'Entidad ejecutora (si corresponde)', dealFieldPrice: 'Valor de la operación (SAR)',
    dealFieldSaei: 'Tasa de comisión', dealFieldPlatformShare: 'Parte de la plataforma sobre la comisión total (%)',
    dealFieldOwnerShare: 'Parte del propietario principal sobre la comisión total (%)',
    dealFieldSignDate: 'Fecha prevista de firma (gregoriana)',
    dealFieldSignDateHijri: 'Fecha prevista de firma (hijri - Umm al-Qura)',
    dealFieldDocumentType: 'Plantilla', dealRateOption1: '1% — tasa de lanzamiento',
    dealRateOption25: '2,5% — tasa normativa (según el acuerdo y la legislación aplicable)',
    dealRateOption5: '5% — venta aplazada', dealSharesLocked: 'Participaciones fijadas por la política del servidor',
    dealShowcaseHeading: 'Resumen de la operación mostrado en este dispositivo',
    dealShowcaseNote: 'Para compartir a distancia, usa la sala de reuniones o copia/imprime el borrador. Este resumen no se publica ni se sincroniza automáticamente.',
    dealBrokersIntro: 'Los porcentajes siguientes son partes de la comisión total después de la plataforma. Añade al menos un agente; la tabla admite hasta 100.',
    dealBrokerAdd: 'Añadir agente', dealBrokerEqual: 'Repartir por igual',
    dealBrokerName: 'Nombre del agente', dealBrokerIdentity: 'Identidad / licencia Fal',
    dealBrokerIban: 'IBAN', dealBrokerShare: 'Parte de la comisión (%)',
    dealBrokerRemove: 'Eliminar',
    advancedOptions: '⚙️ Opciones y herramientas avanzadas', dealTitlePlaceholder: 'Ejemplo: venta de terreno comercial',
    dealSpecifications: 'Detalles, características y condiciones de la operación',
    dealSpecificationsPlaceholder: 'Superficie, características del activo, condiciones y notas que se desean compartir',
    dealShowcase: 'Mostrar resumen de la operación', dealMeeting: 'Crear reunión de negociación por vídeo',
    dealFeeTotal: 'Comisión total estimada:', dealPlatformTotal: 'Participación documentada de la plataforma:',
    dealOwnerTotal: 'Participación del propietario principal:', dealBrokersHeading: 'Distribución entre agentes',
    officeHeading: 'Gestión de oficina y libro', officeIdentity: 'Identidad del agente / empresa',
    officeLedgerHeading: 'Estadísticas del libro', officeTasksHeading: 'Gestor de tareas y notas',
    officeAddTask: 'Añadir tarea', accountHeading: 'Mi cuenta',
    accountIntro: 'Los pagos usan Tap cuando está configurado; las suscripciones no se activan automáticamente en esta versión.',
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
    flipbookPage1: 'Ana sayfa ve canlı bağlantılar', flipbookPage2: 'Pazar ve borsa',
    flipbookPage3: 'İşlem odası ve komisyon dağıtımı', flipbookPage4: 'Ofis ve ajanda',
    flipbookPage5: 'İletişim ve satış ortaklığı', flipbookPage6: 'Hesap ve abonelikler',
    flipbookCoverCopy: 'Hızlı bağlantı merkezinden başlayın, ardından ihtiyaç duyduğunuz diğer sayfaları keşfedin.',
    flipbookPageAria: 'Sayfa {page}: {title}', flipbookPageIndicator: '6 sayfadan {page}. sayfa',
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
    dealTitleLabel: 'İşlem konusu', dealSaleMethod: 'Satış / ödeme yöntemi',
    dealSaleCash: 'Peşin satış / tarafların anlaşmasına göre',
    dealSaleDeferred5: 'Vadeli satış — 5 eşit aylık taksit (her biri %20) + tek seferlik %5 komisyon',
    dealSaleDeferred10: 'Vadeli satış — 10 eşit aylık taksit (her biri %10) + tek seferlik %5 komisyon',
    dealSaleLease10: 'Kullanım hakkı kiralaması — 10 aylık taksit (%10/ay) + sözleşmeyle yenilenen %5 komisyon',
    dealSaleLease5: 'Kullanım hakkı kiralaması — 5 taksit (her biri %20) + sözleşmeyle yenilenen %5 komisyon',
    dealInstallmentAmountLabel: 'Her taksit tutarı:',
    dealDocumentCommitment: 'Banka için komisyon taahhüt ve dağıtım yazısı taslağı',
    dealDocumentDeferred: 'Vadeli satış beyanı ve onayı',
    dealDocumentLease: 'Kullanım hakkı kiralama beyanı ve onayı',
    dealDocumentGenerate: 'Taslağı oluştur / güncelle', dealDocumentCopy: 'Metni kopyala',
    dealDocumentPrint: 'Taslağı yazdır',
    dealDocumentEditorLabel: 'Kopyalamadan veya yazdırmadan önce metni düzenleyin',
    dealFieldLocation: 'Konum', dealFieldValuation: 'Değerleme şirketi ve rapor tarihi (isteğe bağlı)',
    dealFieldOwner: 'Malik / satıcı', dealFieldBuyer: 'Alıcı',
    dealFieldExecutor: 'Uygulayıcı kuruluş (varsa)', dealFieldPrice: 'İşlem değeri (SAR)',
    dealFieldSaei: 'Komisyon oranı', dealFieldPlatformShare: 'Toplam komisyon içindeki platform payı (%)',
    dealFieldOwnerShare: 'Toplam komisyondaki en üst malik payı (%)',
    dealFieldSignDate: 'Beklenen imza tarihi (Miladi)',
    dealFieldSignDateHijri: 'Beklenen imza tarihi (Hicri - Ümmü’l-Kura)',
    dealFieldDocumentType: 'Şablon', dealRateOption1: '1% — başlangıç oranı',
    dealRateOption25: '2,5% — yasal oran (anlaşma ve yürürlükteki mevzuata bağlıdır)',
    dealRateOption5: '5% — vadeli satış', dealSharesLocked: 'Paylar sunucu ilkesiyle sabitlendi',
    dealShowcaseHeading: 'Bu cihazda gösterilen işlem özeti',
    dealShowcaseNote: 'Uzaktan paylaşmak için toplantı odasını kullanın veya taslağı kopyalayıp yazdırın. Özet yayımlanmaz ya da otomatik eşitlenmez.',
    dealBrokersIntro: 'Aşağıdaki yüzdeler, platform payı düşüldükten sonraki toplam komisyon paylarıdır. En az bir emlakçı ekleyin; tablo en fazla 100 kişiyi destekler.',
    dealBrokerAdd: 'Emlakçı ekle', dealBrokerEqual: 'Eşit dağıt',
    dealBrokerName: 'Emlakçı adı', dealBrokerIdentity: 'Kimlik / Fal lisansı',
    dealBrokerIban: 'IBAN', dealBrokerShare: 'Komisyon payı (%)',
    dealBrokerRemove: 'Kaldır',
    advancedOptions: '⚙️ Gelişmiş seçenekler ve araçlar', dealTitlePlaceholder: 'Örnek: ticari arsa satışı',
    dealSpecifications: 'İşlem ayrıntıları, özellikleri ve tarafların şartları',
    dealSpecificationsPlaceholder: 'Alan, varlık özellikleri, şartlar ve paylaşılacak notlar',
    dealShowcase: 'İşlem özetini taraflara göster', dealMeeting: 'Görüntülü müzakere toplantısı oluştur',
    dealFeeTotal: 'Tahmini toplam komisyon:', dealPlatformTotal: 'Belgelenen platform payı:',
    dealOwnerTotal: 'Taslakta en üst malik payı:', dealBrokersHeading: 'Komisyonu emlakçılar arasında dağıt',
    officeHeading: 'Ofis ve defter yönetimi', officeIdentity: 'Emlakçı / işletme kimliği',
    officeLedgerHeading: 'Defter istatistikleri', officeTasksHeading: 'Görev ve not yöneticisi',
    officeAddTask: 'Görev ekle', accountHeading: 'Hesabım',
    accountIntro: 'Ödemeler Tap yapılandırıldığında alınır; bu sürümde abonelikler otomatik etkinleştirilmez.',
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
    flipbookPage1: 'صفحۂ اول اور براہِ راست روابط', flipbookPage2: 'مارکیٹ اور ایکسچینج',
    flipbookPage3: 'سودے کا کمرہ اور کمیشن کی تقسیم', flipbookPage4: 'دفتر اور ایجنڈا',
    flipbookPage5: 'رابطہ اور افیلی ایٹ مارکیٹنگ', flipbookPage6: 'اکاؤنٹ اور سبسکرپشنز',
    flipbookCoverCopy: 'فوری رابطہ مرکز سے شروع کریں، پھر ضرورت کے مطابق پلیٹ فارم کے دوسرے صفحات دیکھیں۔',
    flipbookPageAria: 'صفحہ {page}: {title}', flipbookPageIndicator: '6 میں سے صفحہ {page}',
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
    dealTitleLabel: 'سودے کا عنوان', dealSaleMethod: 'فروخت / ادائیگی کا طریقہ',
    dealSaleCash: 'نقد فروخت / فریقوں کے معاہدے کے مطابق',
    dealSaleDeferred5: 'ادھار فروخت — 5 برابر ماہانہ اقساط (ہر ایک 20%) + ایک بار 5% کمیشن',
    dealSaleDeferred10: 'ادھار فروخت — 10 برابر ماہانہ اقساط (ہر ایک 10%) + ایک بار 5% کمیشن',
    dealSaleLease10: 'منفعت کا کرایہ — 10 ماہانہ اقساط (ماہانہ 10%) + معاہدے کے ساتھ تجدید ہونے والا 5% کمیشن',
    dealSaleLease5: 'منفعت کا کرایہ — 5 اقساط (ہر ایک 20%) + معاہدے کے ساتھ تجدید ہونے والا 5% کمیشن',
    dealInstallmentAmountLabel: 'ہر قسط کی رقم:',
    dealDocumentCommitment: 'بینک کے لیے کمیشن کی تقسیم اور عہد نامے کا مسودہ',
    dealDocumentDeferred: 'ادھار فروخت کا اقرار اور منظوری',
    dealDocumentLease: 'منفعت کے کرایے کا اقرار اور منظوری',
    dealDocumentGenerate: 'مسودہ بنائیں / اپ ڈیٹ کریں', dealDocumentCopy: 'متن نقل کریں',
    dealDocumentPrint: 'مسودہ پرنٹ کریں',
    dealDocumentEditorLabel: 'نقل یا پرنٹ کرنے سے پہلے متن میں ترمیم کریں',
    dealFieldLocation: 'مقام', dealFieldValuation: 'جائیداد کی تشخیص کرنے والی کمپنی اور رپورٹ کی تاریخ (اختیاری)',
    dealFieldOwner: 'مالک / فروخت کنندہ', dealFieldBuyer: 'خریدار',
    dealFieldExecutor: 'عمل درآمد کرنے والا ادارہ (اگر قابل اطلاق ہو)', dealFieldPrice: 'سودے کی قیمت (SAR)',
    dealFieldSaei: 'کمیشن کی شرح', dealFieldPlatformShare: 'کل کمیشن میں پلیٹ فارم کا حصہ (%)',
    dealFieldOwnerShare: 'کل کمیشن میں اعلیٰ مالک کا حصہ (%)',
    dealFieldSignDate: 'متوقع دستخط کی تاریخ (عیسوی)',
    dealFieldSignDateHijri: 'متوقع دستخط کی تاریخ (ہجری - ام القریٰ)',
    dealFieldDocumentType: 'نمونہ', dealRateOption1: '1% — ابتدائی شرح',
    dealRateOption25: '2.5% — قانونی شرح (معاہدے اور قابل اطلاق قوانین کے مطابق)',
    dealRateOption5: '5% — ادھار فروخت', dealSharesLocked: 'حصے سرور پالیسی کے مطابق مقرر ہیں',
    dealShowcaseHeading: 'اس آلے پر دکھایا گیا سودے کا خلاصہ',
    dealShowcaseNote: 'دور سے شیئر کرنے کے لیے میٹنگ روم استعمال کریں یا مسودہ نقل / پرنٹ کریں۔ یہ خلاصہ شائع یا خودکار طور پر ہم وقت نہیں ہوتا۔',
    dealBrokersIntro: 'نیچے دیے گئے فیصد پلیٹ فارم کا حصہ منہا کرنے کے بعد کل کمیشن میں حصے ہیں۔ کم از کم ایک ایجنٹ شامل کریں؛ جدول 100 ایجنٹ تک قبول کرتا ہے۔',
    dealBrokerAdd: 'ایجنٹ شامل کریں', dealBrokerEqual: 'برابر تقسیم کریں',
    dealBrokerName: 'ایجنٹ کا نام', dealBrokerIdentity: 'شناخت / فال لائسنس',
    dealBrokerIban: 'IBAN', dealBrokerShare: 'کمیشن میں حصہ (%)',
    dealBrokerRemove: 'حذف کریں',
    advancedOptions: '⚙️ جدید اختیارات اور ٹولز', dealTitlePlaceholder: 'مثال: تجارتی زمین کی فروخت',
    dealSpecifications: 'سودے کی تفصیلات، خصوصیات اور فریقوں کی شرائط',
    dealSpecificationsPlaceholder: 'رقبہ، اثاثے کی خصوصیات، شرائط اور قابلِ اشتراک نوٹس',
    dealShowcase: 'فریقوں کو سودے کا خلاصہ دکھائیں', dealMeeting: 'ویڈیو مذاکراتی اجلاس بنائیں',
    dealFeeTotal: 'تخمینی کل کمیشن:', dealPlatformTotal: 'دستاویز میں پلیٹ فارم کا حصہ:',
    dealOwnerTotal: 'مسودے میں اعلیٰ مالک کا حصہ:', dealBrokersHeading: 'ایجنٹوں میں کمیشن تقسیم کریں',
    officeHeading: 'دفتر اور رجسٹر کا انتظام', officeIdentity: 'ایجنٹ / ادارے کی شناخت',
    officeLedgerHeading: 'رجسٹر کے اعدادوشمار', officeTasksHeading: 'کام اور نوٹس مینیجر',
    officeAddTask: 'کام شامل کریں', accountHeading: 'میرا اکاؤنٹ',
    accountIntro: 'Tap ترتیب ہونے پر ادائیگیاں وہاں ہوں گی؛ اس ورژن میں سبسکرپشن خودکار طور پر فعال نہیں ہوتی۔',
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
    flipbookPage1: '首页与实时连接', flipbookPage2: '市场与交易平台',
    flipbookPage3: '交易室与佣金分配', flipbookPage4: '办公室与日程',
    flipbookPage5: '沟通与联盟营销', flipbookPage6: '账户与订阅',
    flipbookCoverCopy: '从快速连接中心开始，并按需浏览平台的其他页面。',
    flipbookPageAria: '第 {page} 页：{title}', flipbookPageIndicator: '第 {page} 页，共 6 页',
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
    dealTitleLabel: '交易主题', dealSaleMethod: '销售 / 付款方式',
    dealSaleCash: '现金销售 / 按各方约定',
    dealSaleDeferred5: '延期销售 — 5 期等额月付（每期 20%）+ 一次性 5% 佣金',
    dealSaleDeferred10: '延期销售 — 10 期等额月付（每期 10%）+ 一次性 5% 佣金',
    dealSaleLease10: '使用权租赁 — 10 期月付（每月 10%）+ 随合同续期的 5% 佣金',
    dealSaleLease5: '使用权租赁 — 5 期付款（每期 20%）+ 随合同续期的 5% 佣金',
    dealInstallmentAmountLabel: '每期金额：',
    dealDocumentCommitment: '致银行的佣金承诺与分配函草案',
    dealDocumentDeferred: '延期销售声明与同意书',
    dealDocumentLease: '使用权租赁声明与同意书',
    dealDocumentGenerate: '生成 / 更新草案', dealDocumentCopy: '复制文本',
    dealDocumentPrint: '打印草案',
    dealDocumentEditorLabel: '复制或打印前可编辑文本',
    dealFieldLocation: '位置', dealFieldValuation: '房地产评估公司及报告日期（可选）',
    dealFieldOwner: '业主 / 卖方', dealFieldBuyer: '买方',
    dealFieldExecutor: '执行方（如适用）', dealFieldPrice: '交易金额（SAR）',
    dealFieldSaei: '佣金比例', dealFieldPlatformShare: '平台占佣金总额的份额（%）',
    dealFieldOwnerShare: '最高业主占佣金总额的份额（%）',
    dealFieldSignDate: '预计签署日期（公历）',
    dealFieldSignDateHijri: '预计签署日期（伊斯兰历 - 乌姆库拉）',
    dealFieldDocumentType: '模板', dealRateOption1: '1% — 启动比例',
    dealRateOption25: '2.5% — 法定比例（以协议和适用法规为准）',
    dealRateOption5: '5% — 延期销售', dealSharesLocked: '份额由服务器策略固定',
    dealShowcaseHeading: '在此设备上显示的交易摘要',
    dealShowcaseNote: '远程分享请使用会议室，或复制/打印草案。此摘要不会发布或自动同步给其他参与方。',
    dealBrokersIntro: '以下百分比为扣除平台份额后的佣金分配。至少添加一名经纪人；表格最多支持 100 名经纪人。',
    dealBrokerAdd: '添加经纪人', dealBrokerEqual: '平均分配',
    dealBrokerName: '经纪人姓名', dealBrokerIdentity: '身份证 / Fal 许可证',
    dealBrokerIban: 'IBAN', dealBrokerShare: '佣金份额（%）',
    dealBrokerRemove: '移除',
    advancedOptions: '⚙️ 高级选项与工具', dealTitlePlaceholder: '示例：出售商业用地',
    dealSpecifications: '交易详情、资产规格与各方条款',
    dealSpecificationsPlaceholder: '面积、资产规格、条款以及各方希望展示的备注',
    dealShowcase: '向各方展示交易摘要', dealMeeting: '创建视频协商会议',
    dealFeeTotal: '预估佣金总额：', dealPlatformTotal: '文件记录的平台份额：',
    dealOwnerTotal: '草案中的最高业主份额：', dealBrokersHeading: '经纪人佣金分配',
    officeHeading: '办公室与账簿管理', officeIdentity: '经纪人 / 企业身份',
    officeLedgerHeading: '账簿统计', officeTasksHeading: '任务与备注管理',
    officeAddTask: '添加任务', accountHeading: '我的账户',
    accountIntro: '配置 Tap 后可通过其付款；此版本不会自动激活订阅。',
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

const extendedTranslations = Object.freeze({
  ar: {
    developerProjectsHeading: 'مشاريع المطورين والوحدات المتاحة',
    developerProjectsLocalNotice: 'تحفظ المشاريع والعملاء على هذا الجهاز فقط ولا تُرسل إلى الخادم. لا تستخدم هذا السجل كإثبات قانوني.',
    developerProjectAdd: 'إضافة مشروع مطور', developerProjectName: 'اسم المشروع',
    developerCompanyName: 'اسم المطور', developerProjectCity: 'المدينة',
    developerProjectDistrict: 'الحي', developerProjectUnits: 'عدد الوحدات',
    developerStartingPrice: 'السعر يبدأ من (ريال)', developerCommission: 'نسبة العمولة (%)',
    developerBrochureUrl: 'رابط البروشور PDF (اختياري)', developerAvailability: 'حالة التوفر',
    developerAvailable: 'متاح', developerReserved: 'محجوز', developerSold: 'مباع / غير متاح',
    developerStatus_available: 'متاح', developerStatus_reserved: 'محجوز', developerStatus_sold: 'مباع / غير متاح',
    developerProjectSave: 'حفظ المشروع', developerProjectSaved: 'تم حفظ المشروع على هذا الجهاز.',
    developerProjectInvalid: 'تحقق من الحقول والقيم المدخلة.', developerSaveError: 'تعذر حفظ البيانات محلياً.',
    developerBrochureUrlInvalid: 'رابط البروشور غير صالح.', developerBrochureHttpsRequired: 'يجب أن يبدأ رابط البروشور بـ HTTPS.',
    developerBrochureOpen: 'فتح البروشور', developerShareProject: 'مشاركة العرض',
    developerProjectOffer: 'عرض المشروع', developerShareBrokerLabel: 'الوسيط المسؤول',
    developerProjectDelete: 'حذف المشروع', developerProjectDeleted: 'تم حذف المشروع.',
    developerProjectsEmpty: 'لا توجد مشاريع محفوظة.',
    brokerCredentialHeading: 'بطاقة بيانات اعتماد الوسيط',
    brokerCredentialNotice: 'أدخل بياناتك بنفسك. لا تتحقق المنصة من رخصة فال ولا تمنح اعتماداً رسمياً.',
    brokerCredentialName: 'اسم الوسيط', brokerCredentialLicense: 'رقم رخصة فال',
    brokerCredentialCompany: 'اسم المنشأة', brokerCredentialPhone: 'هاتف التواصل',
    brokerCredentialSave: 'حفظ بيانات البطاقة', brokerCredentialShare: '🪪 مشاركة بطاقة اعتماد الوسيط (رخصة فال)',
    brokerCredentialInvalid: 'أدخل اسم الوسيط ورقم الرخصة.', brokerCredentialSaved: 'تم حفظ بيانات البطاقة.',
    brokerCredentialRequired: 'أدخل بيانات بطاقة الوسيط أولاً.',
    brokerCredentialShareDisclaimer: 'البيانات مقدمة من المستخدم ولم تتحقق المنصة من صحتها.',
    brokerCredentialShared: 'تم فتح قائمة المشاركة.', brokerCredentialCopied: 'تم نسخ بيانات البطاقة.',
    qualifiedLeadsHeading: 'سجل العملاء المؤهلين وحفظ حق الوسيط (365 يوماً)',
    qualifiedLeadsNotice: 'السجل محلي وغير موثق خادمياً؛ مدة 365 يوماً تذكير تنظيمي فقط ولا تثبت حقاً قانونياً.',
    qualifiedLeadTotal: 'إجمالي العملاء', qualifiedLeadCount: 'مؤهل',
    qualifiedLeadFollowupCount: 'التواصل الأولي / قيد المتابعة', qualifiedLeadUnqualifiedCount: 'غير مؤهل',
    qualifiedLeadAdd: '+ إضافة عميل', qualifiedLeadName: 'اسم العميل',
    qualifiedLeadPhone: 'الجوال', qualifiedLeadProject: 'المشروع',
    qualifiedLeadInterest: 'نسبة الاهتمام (%)', qualifiedLeadStatus: 'حالة العميل',
    qualifiedLeadStatusQualified: 'مؤهل', qualifiedLeadStatusFollowup: 'قيد المتابعة',
    qualifiedLeadStatusUnqualified: 'غير مؤهل', qualifiedLeadStatus_qualified: 'مؤهل',
    qualifiedLeadStatus_followup: 'قيد المتابعة', qualifiedLeadStatus_unqualified: 'غير مؤهل',
    qualifiedLeadSave: 'حفظ العميل', qualifiedLeadSaved: 'تم حفظ العميل محلياً.',
    qualifiedLeadInvalid: 'تحقق من الاسم ورقم الجوال والمشروع ونسبة الاهتمام.',
    qualifiedLeadAdded: 'تاريخ الإضافة', qualifiedLeadProtectionUntil: 'انتهاء مدة التذكير',
    qualifiedLeadProtectionExpired: 'انتهت مدة التذكير البالغة 365 يوماً.',
    qualifiedLeadProtectionActive: 'تذكير 365 يوماً نشط؛ لا يثبت حقاً قانونياً.',
    qualifiedLeadDelete: 'حذف العميل', qualifiedLeadDeleted: 'تم حذف العميل.',
    qualifiedLeadsEmpty: 'لا يوجد عملاء محفوظون.',
    faqHeading: 'الأسئلة الشائعة', faqPriceQuestion: 'كيف يُحدد السعر المعروض؟',
    faqPriceAnswer: 'السعر يقدمه المعلن أو المطور وقد يتغير؛ تحقّق من العرض المكتوب والمخزون والرسوم.',
    faqRettQuestion: 'هل تشمل الأسعار ضريبة التصرفات العقارية؟',
    faqRettAnswer: 'قد تنطبق الضريبة أو إعفاءات بحسب الحالة. راجع الجهة المختصة أو مستشاراً ضريبياً.',
    faqAreaQuestion: 'كيف أتحقق من مساحة الوحدة أو الأرض؟',
    faqAreaAnswer: 'طابق المساحة والحدود مع الصك والمخططات والرفع المساحي، واطلب مستندات حديثة.',
    faqBookingQuestion: 'هل رسوم الحجز مستردة؟',
    faqBookingAnswer: 'تتوقف الشروط على الاتفاق المكتوب والجهة المستلمة؛ تحقق من الاسترداد والخصومات قبل الدفع.',
    faqPaymentQuestion: 'ما خطط الدفع المتاحة؟',
    faqPaymentAnswer: 'خطط الدفع توضيحية حسب الاتفاق ولا تمثل تمويلاً أو موافقة ائتمانية أو ضماناً للسداد.',
    faqGuaranteeQuestion: 'هل تضمن المنصة المشروع أو العائد؟',
    faqGuaranteeAnswer: 'لا. تحقق من التراخيص والعقود والضمانات مباشرةً لدى الجهات المعنية.',
    faqEarnestQuestion: 'ما عقد العربون وما الذي يجب مراجعته؟',
    faqEarnestAnswer: 'حدد كتابةً المبلغ وأثر العدول ومهلة السداد وآلية الرد، واستشر مختصاً قبل التوقيع.',
    privacyLink: 'سياسة الخصوصية', termsLink: 'الشروط والأحكام',
    intellectualPropertyLink: 'سياسة الملكية الفكرية',
    policyLegalDisclaimer: 'المعلومات لا تنشئ عقداً أو التزاماً مالياً ولا تغني عن مراجعة مختص.',
    languagePrivacyNotice: 'تُطبّق ترجمة الواجهة محلياً دون إرسال بياناتك إلى خدمة ترجمة خارجية.',
    brokerLicenseDisplayNote: 'لا تعرض المنصة رقم رخصة أو شارة اعتماد ثابتة؛ أدخل بياناتك للتحرير والمشاركة مع التنبيه إلى ضرورة التحقق منها.',
    officialInviteButton: '📣 دعوة عميل / تاجر للمنصة',
    officialInviteDialogTitle: 'مشاركة رابط الدعوة الرسمي',
    officialInviteDialogIntro: 'اختر صيغة الدعوة. لن تتضمن الرسالة بيانات المالك أو معلومات شخصية.',
    officialInviteAudience: 'فئة المدعوين', officialInviteInvestorOption: 'المستثمرون والعملاء',
    officialInviteBusinessOption: 'التجار والوسطاء والمطورون',
    officialInvitePreviewLabel: 'معاينة رسالة الدعوة', officialInviteCopy: 'نسخ الدعوة',
    officialInviteWhatsApp: 'المشاركة عبر واتساب', officialInviteClose: 'إغلاق',
    officialInviteCopied: 'تم نسخ رابط الدعوة والرسالة.', officialInviteCopyFailed: 'تعذر النسخ؛ حدّد النص وانسخه يدوياً.',
    officialInviteInvestorMessage: 'مرحباً، ندعوك لاستكشاف الفرص العقارية والاستثمارية عبر منصة VIP البورصة العالمية ستيشن. تعرّف على الإعلانات والمشاريع وتواصل مع الأطراف المعنية عبر الرابط الرسمي:',
    officialInviteBusinessMessage: 'مرحباً، ندعوك للانضمام إلى منصة VIP البورصة العالمية ستيشن لعرض المشاريع والتعاون مع التجار والوسطاء والمطورين عبر الرابط الرسمي:',
    posterHeading: '🎉 مولّد بوستر الحجز وإتمام الصفقة', posterIntro: 'أنشئ نصاً تسويقياً قابلاً للمراجعة؛ البيانات لا تُنشر تلقائياً.',
    posterKindLabel: 'نوع البوستر',
    posterBooking: 'مبروك الحجز', posterCompleted: 'مبروك إتمام الصفقة',
    posterListing: 'عرض عقار', posterBrokerName: 'اسم الوسيط',
    posterProjectName: 'اسم المشروع / العقار', posterPropertyTitle: 'عنوان العقار (اختياري)',
    posterBookingHeadline: '🎉 مبروك الحجز', posterCompletedHeadline: '🎉 مبروك إتمام الصفقة',
    posterListingHeadline: 'فرصة عقارية', posterProperty: 'العقار', posterCity: 'المدينة',
    posterPlan: 'المخطط', posterBlock: 'البلوك', posterPlot: 'رقم القطعة', posterArea: 'المساحة',
    posterUse: 'الاستخدام', posterLastBid: 'آخر سومة', posterOwnerPrice: 'حد المالك المطلوب',
    posterCreate: 'إنشاء البوستر', posterPreviewLabel: 'معاينة النص القابل للنسخ',
    posterCopy: 'نسخ', posterPrint: 'طباعة', posterShare: 'مشاركة',
    posterCelebrationDisclaimer: 'تم إعداد هذا المنشور من بيانات أدخلها المستخدم؛ تحقّق من صحتها قبل النشر.',
    posterListingDisclaimer: 'للاستفسار، يرجى التحقق من تفاصيل العرض قبل أي التزام.',
    posterCreated: 'تم إنشاء معاينة البوستر. راجع البيانات قبل مشاركتها.',
    posterCreateFirst: 'أنشئ المعاينة أولاً.', posterCopied: 'تم نسخ نص البوستر.',
    posterSharedByCopy: 'تم نسخ النص للمشاركة.', posterShareOpened: 'تم فتح قائمة المشاركة.',
    posterShareError: 'تعذرت المشاركة من هذا الجهاز؛ يمكنك نسخ النص يدوياً.',
  },
  en: {
    developerProjectsHeading: 'Developer projects and available units',
    developerProjectsLocalNotice: 'Projects and leads stay on this device and are not sent to a server. This record is not legal proof.',
    developerProjectAdd: 'Add developer project', developerProjectName: 'Project name',
    developerCompanyName: 'Developer name', developerProjectCity: 'City',
    developerProjectDistrict: 'District', developerProjectUnits: 'Number of units',
    developerStartingPrice: 'Starting price (SAR)', developerCommission: 'Commission rate (%)',
    developerBrochureUrl: 'PDF brochure URL (optional)', developerAvailability: 'Availability',
    developerAvailable: 'Available', developerReserved: 'Reserved', developerSold: 'Sold / unavailable',
    developerStatus_available: 'Available', developerStatus_reserved: 'Reserved', developerStatus_sold: 'Sold / unavailable',
    developerProjectSave: 'Save project', developerProjectSaved: 'Project saved on this device.',
    developerProjectInvalid: 'Check the entered fields and values.', developerSaveError: 'Could not save data locally.',
    developerBrochureUrlInvalid: 'The brochure URL is invalid.', developerBrochureHttpsRequired: 'The brochure URL must use HTTPS.',
    developerBrochureOpen: 'Open brochure', developerShareProject: 'Share offer',
    developerProjectOffer: 'Project offer', developerShareBrokerLabel: 'Broker',
    developerProjectDelete: 'Delete project', developerProjectDeleted: 'Project deleted.',
    developerProjectsEmpty: 'No saved projects.',
    brokerCredentialHeading: 'Broker credential card',
    brokerCredentialNotice: 'Enter your own details. The platform does not verify a FAL license or issue official accreditation.',
    brokerCredentialName: 'Broker name', brokerCredentialLicense: 'FAL license number',
    brokerCredentialCompany: 'Company name', brokerCredentialPhone: 'Contact phone',
    brokerCredentialSave: 'Save card details', brokerCredentialShare: '🪪 Share broker credential card (FAL license)',
    brokerCredentialInvalid: 'Enter the broker name and license number.', brokerCredentialSaved: 'Card details saved.',
    brokerCredentialRequired: 'Enter broker card details first.',
    brokerCredentialShareDisclaimer: 'Details are user-provided and have not been verified by the platform.',
    brokerCredentialShared: 'Share menu opened.', brokerCredentialCopied: 'Card details copied.',
    qualifiedLeadsHeading: 'Qualified leads and broker record (365 days)',
    qualifiedLeadsNotice: 'This is a local, unverified record. The 365-day period is a reminder, not proof of legal rights.',
    qualifiedLeadTotal: 'Total leads', qualifiedLeadCount: 'Qualified',
    qualifiedLeadFollowupCount: 'Initial contact / follow-up', qualifiedLeadUnqualifiedCount: 'Unqualified',
    qualifiedLeadAdd: '+ Add lead', qualifiedLeadName: 'Customer name',
    qualifiedLeadPhone: 'Phone', qualifiedLeadProject: 'Project',
    qualifiedLeadInterest: 'Interest (%)', qualifiedLeadStatus: 'Lead status',
    qualifiedLeadStatusQualified: 'Qualified', qualifiedLeadStatusFollowup: 'Follow-up',
    qualifiedLeadStatusUnqualified: 'Unqualified', qualifiedLeadStatus_qualified: 'Qualified',
    qualifiedLeadStatus_followup: 'Follow-up', qualifiedLeadStatus_unqualified: 'Unqualified',
    qualifiedLeadSave: 'Save lead', qualifiedLeadSaved: 'Lead saved locally.',
    qualifiedLeadInvalid: 'Check the name, phone, project, and interest percentage.',
    qualifiedLeadAdded: 'Added', qualifiedLeadProtectionUntil: 'Reminder expires',
    qualifiedLeadProtectionExpired: 'The 365-day reminder period has expired.',
    qualifiedLeadProtectionActive: '365-day reminder active; this does not establish legal rights.',
    qualifiedLeadDelete: 'Delete lead', qualifiedLeadDeleted: 'Lead deleted.',
    qualifiedLeadsEmpty: 'No saved leads.',
    faqHeading: 'Frequently asked questions', faqPriceQuestion: 'How is the listed price set?',
    faqPriceAnswer: 'The advertiser or developer provides the price, which may change. Verify the written offer, inventory, and fees.',
    faqRettQuestion: 'Do prices include real estate transaction tax?',
    faqRettAnswer: 'Tax or exemptions may apply depending on the case. Consult the competent authority or a tax adviser.',
    faqAreaQuestion: 'How can I verify a unit or plot area?',
    faqAreaAnswer: 'Compare the area and boundaries with the title deed, approved plans, and survey; request current documents.',
    faqBookingQuestion: 'Are booking fees refundable?',
    faqBookingAnswer: 'Terms depend on the written agreement and recipient. Confirm refund and deduction rules before paying.',
    faqPaymentQuestion: 'What payment plans are available?',
    faqPaymentAnswer: 'Payment plans are indicative and subject to agreement; they are not financing, credit approval, or a payment guarantee.',
    faqGuaranteeQuestion: 'Does the platform guarantee the project or return?',
    faqGuaranteeAnswer: 'No. Verify licenses, contracts, and guarantees directly with the relevant parties.',
    faqEarnestQuestion: 'What should an earnest-money agreement cover?',
    faqEarnestAnswer: 'Specify the amount, withdrawal consequences, due date, and refund process in writing; seek advice before signing.',
    privacyLink: 'Privacy policy', termsLink: 'Terms and conditions',
    intellectualPropertyLink: 'Intellectual property policy',
    policyLegalDisclaimer: 'Information does not create a contract or financial obligation and is not a substitute for professional advice.',
    languagePrivacyNotice: 'Interface translations are applied locally; your data is not sent to an external translation service.',
    brokerLicenseDisplayNote: 'The platform does not show a fixed license number or credential badge. Enter details yourself and verify them.',
    officialInviteButton: '📣 Invite a customer / merchant',
    officialInviteDialogTitle: 'Share the official invitation link',
    officialInviteDialogIntro: 'Choose an invitation message. It will not include owner details or personal information.',
    officialInviteAudience: 'Invite audience', officialInviteInvestorOption: 'Investors and customers',
    officialInviteBusinessOption: 'Merchants, brokers, and developers',
    officialInvitePreviewLabel: 'Invitation message preview', officialInviteCopy: 'Copy invitation',
    officialInviteWhatsApp: 'Share with WhatsApp', officialInviteClose: 'Close',
    officialInviteCopied: 'Invitation message and link copied.', officialInviteCopyFailed: 'Copy failed; select and copy the text manually.',
    officialInviteInvestorMessage: 'Hello! Explore real estate and investment opportunities on VIP Global Exchange Station. Browse listings and projects and connect with relevant parties using the official link:',
    officialInviteBusinessMessage: 'Hello! Join VIP Global Exchange Station to present projects and collaborate with merchants, brokers, and developers using the official link:',
    posterHeading: '🎉 Booking and deal-completion poster', posterIntro: 'Create editable promotional text; nothing is published automatically.',
    posterKindLabel: 'Poster type',
    posterBooking: 'Congratulations on booking', posterCompleted: 'Congratulations on closing',
    posterListing: 'Property listing', posterBrokerName: 'Broker name',
    posterProjectName: 'Project / property name', posterPropertyTitle: 'Property title (optional)',
    posterBookingHeadline: '🎉 Booking confirmed', posterCompletedHeadline: '🎉 Deal completed',
    posterListingHeadline: 'Property opportunity', posterProperty: 'Property', posterCity: 'City',
    posterPlan: 'Plan', posterBlock: 'Block', posterPlot: 'Plot number', posterArea: 'Area',
    posterUse: 'Use', posterLastBid: 'Latest offer', posterOwnerPrice: 'Owner’s asking price',
    posterCreate: 'Create poster', posterPreviewLabel: 'Copyable text preview',
    posterCopy: 'Copy', posterPrint: 'Print', posterShare: 'Share',
    posterCelebrationDisclaimer: 'Created from user-entered details; verify them before publishing.',
    posterListingDisclaimer: 'Please verify offer details before making any commitment.',
    posterCreated: 'Poster preview created. Review details before sharing.',
    posterCreateFirst: 'Create a preview first.', posterCopied: 'Poster text copied.',
    posterSharedByCopy: 'Text copied for sharing.', posterShareOpened: 'Share menu opened.',
    posterShareError: 'Sharing failed on this device; you can copy the text manually.',
  },
  fr: {
    developerProjectsHeading: 'Projets des promoteurs et unités disponibles',
    developerProjectsLocalNotice: 'Les projets et prospects restent sur cet appareil. Ce registre ne constitue pas une preuve juridique.',
    developerProjectAdd: 'Ajouter un projet', developerProjectName: 'Nom du projet', developerCompanyName: 'Nom du promoteur',
    developerProjectCity: 'Ville', developerProjectDistrict: 'Quartier', developerProjectUnits: 'Nombre d’unités',
    developerStartingPrice: 'Prix à partir de (SAR)', developerCommission: 'Taux de commission (%)',
    developerBrochureUrl: 'Lien PDF de la brochure (facultatif)', developerAvailability: 'Disponibilité',
    developerAvailable: 'Disponible', developerReserved: 'Réservé', developerSold: 'Vendu / indisponible',
    developerStatus_available: 'Disponible', developerStatus_reserved: 'Réservé', developerStatus_sold: 'Vendu / indisponible',
    developerProjectSave: 'Enregistrer le projet', developerProjectSaved: 'Projet enregistré sur cet appareil.',
    developerProjectInvalid: 'Vérifiez les champs et les valeurs.', developerSaveError: 'Échec de l’enregistrement local.',
    developerBrochureUrlInvalid: 'Lien de brochure invalide.', developerBrochureHttpsRequired: 'Le lien doit utiliser HTTPS.',
    developerBrochureOpen: 'Ouvrir la brochure', developerShareProject: 'Partager l’offre', developerProjectOffer: 'Offre du projet',
    developerShareBrokerLabel: 'Agent', developerProjectDelete: 'Supprimer le projet', developerProjectDeleted: 'Projet supprimé.',
    developerProjectsEmpty: 'Aucun projet enregistré.', brokerCredentialHeading: 'Carte professionnelle de l’agent',
    brokerCredentialNotice: 'Saisissez vos données. La plateforme ne vérifie pas la licence FAL et ne délivre aucun agrément.',
    brokerCredentialName: 'Nom de l’agent', brokerCredentialLicense: 'Numéro de licence FAL', brokerCredentialCompany: 'Entreprise',
    brokerCredentialPhone: 'Téléphone', brokerCredentialSave: 'Enregistrer la carte',
    brokerCredentialShare: '🪪 Partager la carte professionnelle (licence FAL)',
    brokerCredentialInvalid: 'Saisissez le nom et le numéro de licence.', brokerCredentialSaved: 'Carte enregistrée.',
    brokerCredentialRequired: 'Saisissez d’abord les données de la carte.',
    brokerCredentialShareDisclaimer: 'Données fournies par l’utilisateur, non vérifiées par la plateforme.',
    brokerCredentialShared: 'Menu de partage ouvert.', brokerCredentialCopied: 'Carte copiée.',
    qualifiedLeadsHeading: 'Prospects qualifiés et suivi (365 jours)',
    qualifiedLeadsNotice: 'Registre local non vérifié. Les 365 jours sont un rappel, pas une preuve de droit.',
    qualifiedLeadTotal: 'Total des prospects', qualifiedLeadCount: 'Qualifiés',
    qualifiedLeadFollowupCount: 'Premier contact / suivi', qualifiedLeadUnqualifiedCount: 'Non qualifiés',
    qualifiedLeadAdd: '+ Ajouter un prospect', qualifiedLeadName: 'Nom du client', qualifiedLeadPhone: 'Téléphone',
    qualifiedLeadProject: 'Projet', qualifiedLeadInterest: 'Intérêt (%)', qualifiedLeadStatus: 'Statut',
    qualifiedLeadStatusQualified: 'Qualifié', qualifiedLeadStatusFollowup: 'À suivre', qualifiedLeadStatusUnqualified: 'Non qualifié',
    qualifiedLeadStatus_qualified: 'Qualifié', qualifiedLeadStatus_followup: 'À suivre', qualifiedLeadStatus_unqualified: 'Non qualifié',
    qualifiedLeadSave: 'Enregistrer', qualifiedLeadSaved: 'Prospect enregistré localement.',
    qualifiedLeadInvalid: 'Vérifiez le nom, le téléphone, le projet et le pourcentage.',
    qualifiedLeadAdded: 'Ajouté le', qualifiedLeadProtectionUntil: 'Rappel jusqu’au',
    qualifiedLeadProtectionExpired: 'Le rappel de 365 jours a expiré.',
    qualifiedLeadProtectionActive: 'Rappel actif de 365 jours, sans effet juridique.', qualifiedLeadDelete: 'Supprimer',
    qualifiedLeadDeleted: 'Prospect supprimé.', qualifiedLeadsEmpty: 'Aucun prospect enregistré.',
    faqHeading: 'Questions fréquentes', faqPriceQuestion: 'Comment le prix affiché est-il fixé ?',
    faqPriceAnswer: 'Le prix est fourni par l’annonceur ou le promoteur et peut changer. Vérifiez l’offre écrite, le stock et les frais.',
    faqRettQuestion: 'Le prix inclut-il la taxe sur les transactions immobilières ?',
    faqRettAnswer: 'Une taxe ou une exonération peut s’appliquer. Consultez l’autorité compétente ou un conseiller fiscal.',
    faqAreaQuestion: 'Comment vérifier la superficie ?', faqAreaAnswer: 'Comparez-la au titre, aux plans approuvés et au relevé topographique.',
    faqBookingQuestion: 'Les frais de réservation sont-ils remboursables ?',
    faqBookingAnswer: 'Cela dépend de l’accord écrit. Vérifiez les règles de remboursement avant de payer.',
    faqPaymentQuestion: 'Quels plans de paiement sont proposés ?',
    faqPaymentAnswer: 'Les échéanciers sont indicatifs et ne constituent ni financement ni garantie de paiement.',
    faqGuaranteeQuestion: 'La plateforme garantit-elle le projet ou le rendement ?',
    faqGuaranteeAnswer: 'Non. Vérifiez directement les licences, contrats et garanties auprès des parties compétentes.',
    faqEarnestQuestion: 'Que vérifier dans un accord d’acompte ?',
    faqEarnestAnswer: 'Précisez le montant, le retrait, l’échéance et le remboursement par écrit; demandez conseil avant de signer.',
    privacyLink: 'Confidentialité', termsLink: 'Conditions générales',
    intellectualPropertyLink: 'Propriété intellectuelle', policyLegalDisclaimer: 'Ces informations ne créent ni contrat ni obligation financière.',
    languagePrivacyNotice: 'La traduction est appliquée localement; vos données ne sont pas envoyées à un service externe.',
    brokerLicenseDisplayNote: 'Aucun numéro ni badge fixe n’est affiché. Saisissez les données et vérifiez-les.',
    officialInviteButton: '📣 Inviter un client / commerçant',
    officialInviteDialogTitle: 'Partager le lien officiel d’invitation',
    officialInviteDialogIntro: 'Choisissez un message. Il ne contient aucune donnée du propriétaire ni information personnelle.',
    officialInviteAudience: 'Public invité', officialInviteInvestorOption: 'Investisseurs et clients',
    officialInviteBusinessOption: 'Commerçants, agents et promoteurs',
    officialInvitePreviewLabel: 'Aperçu du message', officialInviteCopy: 'Copier l’invitation',
    officialInviteWhatsApp: 'Partager sur WhatsApp', officialInviteClose: 'Fermer',
    officialInviteCopied: 'Message et lien copiés.', officialInviteCopyFailed: 'Échec de la copie; sélectionnez le texte pour le copier.',
    officialInviteInvestorMessage: 'Bonjour, découvrez les opportunités immobilières et d’investissement sur VIP Global Exchange Station. Consultez les annonces et projets via le lien officiel :',
    officialInviteBusinessMessage: 'Bonjour, rejoignez VIP Global Exchange Station pour présenter des projets et collaborer avec commerçants, agents et promoteurs via le lien officiel :',
    posterHeading: '🎉 Affiche de réservation et de conclusion', posterIntro: 'Créez un texte modifiable; rien n’est publié automatiquement.',
    posterKindLabel: 'Type d’affiche',
    posterBooking: 'Réservation confirmée', posterCompleted: 'Transaction conclue', posterListing: 'Annonce immobilière',
    posterBrokerName: 'Nom de l’agent', posterProjectName: 'Projet / bien', posterPropertyTitle: 'Titre du bien (facultatif)',
    posterBookingHeadline: '🎉 Réservation confirmée', posterCompletedHeadline: '🎉 Transaction conclue',
    posterListingHeadline: 'Opportunité immobilière', posterProperty: 'Bien', posterCity: 'Ville',
    posterPlan: 'Plan', posterBlock: 'Bloc', posterPlot: 'Parcelle', posterArea: 'Surface',
    posterUse: 'Usage', posterLastBid: 'Dernière offre', posterOwnerPrice: 'Prix demandé',
    posterCreate: 'Créer l’affiche', posterPreviewLabel: 'Aperçu du texte à copier',
    posterCopy: 'Copier', posterPrint: 'Imprimer', posterShare: 'Partager',
    posterCelebrationDisclaimer: 'Créé à partir des données saisies; vérifiez-les avant publication.',
    posterListingDisclaimer: 'Vérifiez l’offre avant tout engagement.', posterCreated: 'Aperçu créé. Vérifiez avant partage.',
    posterCreateFirst: 'Créez d’abord un aperçu.', posterCopied: 'Texte copié.',
    posterSharedByCopy: 'Texte copié pour le partage.', posterShareOpened: 'Menu de partage ouvert.',
    posterShareError: 'Échec du partage; copiez le texte manuellement.',
  },
  es: {
    developerProjectsHeading: 'Proyectos de promotores y unidades disponibles',
    developerProjectsLocalNotice: 'Los proyectos y clientes permanecen en este dispositivo. Este registro no es prueba legal.',
    developerProjectAdd: 'Añadir proyecto', developerProjectName: 'Nombre del proyecto', developerCompanyName: 'Promotor',
    developerProjectCity: 'Ciudad', developerProjectDistrict: 'Distrito', developerProjectUnits: 'Número de unidades',
    developerStartingPrice: 'Precio desde (SAR)', developerCommission: 'Comisión (%)',
    developerBrochureUrl: 'Enlace PDF del folleto (opcional)', developerAvailability: 'Disponibilidad',
    developerAvailable: 'Disponible', developerReserved: 'Reservado', developerSold: 'Vendido / no disponible',
    developerStatus_available: 'Disponible', developerStatus_reserved: 'Reservado', developerStatus_sold: 'Vendido / no disponible',
    developerProjectSave: 'Guardar proyecto', developerProjectSaved: 'Proyecto guardado en este dispositivo.',
    developerProjectInvalid: 'Comprueba los campos y valores.', developerSaveError: 'No se pudieron guardar los datos localmente.',
    developerBrochureUrlInvalid: 'El enlace del folleto no es válido.', developerBrochureHttpsRequired: 'El enlace debe usar HTTPS.',
    developerBrochureOpen: 'Abrir folleto', developerShareProject: 'Compartir oferta', developerProjectOffer: 'Oferta del proyecto',
    developerShareBrokerLabel: 'Agente', developerProjectDelete: 'Eliminar proyecto', developerProjectDeleted: 'Proyecto eliminado.',
    developerProjectsEmpty: 'No hay proyectos guardados.', brokerCredentialHeading: 'Tarjeta del agente',
    brokerCredentialNotice: 'Introduce tus datos. La plataforma no verifica licencias FAL ni concede acreditación.',
    brokerCredentialName: 'Nombre del agente', brokerCredentialLicense: 'Número de licencia FAL', brokerCredentialCompany: 'Empresa',
    brokerCredentialPhone: 'Teléfono', brokerCredentialSave: 'Guardar tarjeta',
    brokerCredentialShare: '🪪 Compartir tarjeta del agente (licencia FAL)',
    brokerCredentialInvalid: 'Introduce el nombre y el número de licencia.', brokerCredentialSaved: 'Tarjeta guardada.',
    brokerCredentialRequired: 'Introduce primero los datos de la tarjeta.',
    brokerCredentialShareDisclaimer: 'Datos aportados por el usuario, no verificados por la plataforma.',
    brokerCredentialShared: 'Menú para compartir abierto.', brokerCredentialCopied: 'Tarjeta copiada.',
    qualifiedLeadsHeading: 'Clientes cualificados y seguimiento (365 días)',
    qualifiedLeadsNotice: 'Registro local no verificado. Los 365 días son un recordatorio, no una prueba de derechos.',
    qualifiedLeadTotal: 'Total de clientes', qualifiedLeadCount: 'Cualificados',
    qualifiedLeadFollowupCount: 'Contacto inicial / seguimiento', qualifiedLeadUnqualifiedCount: 'No cualificados',
    qualifiedLeadAdd: '+ Añadir cliente', qualifiedLeadName: 'Nombre del cliente', qualifiedLeadPhone: 'Teléfono',
    qualifiedLeadProject: 'Proyecto', qualifiedLeadInterest: 'Interés (%)', qualifiedLeadStatus: 'Estado',
    qualifiedLeadStatusQualified: 'Cualificado', qualifiedLeadStatusFollowup: 'En seguimiento',
    qualifiedLeadStatusUnqualified: 'No cualificado', qualifiedLeadStatus_qualified: 'Cualificado',
    qualifiedLeadStatus_followup: 'En seguimiento', qualifiedLeadStatus_unqualified: 'No cualificado',
    qualifiedLeadSave: 'Guardar cliente', qualifiedLeadSaved: 'Cliente guardado localmente.',
    qualifiedLeadInvalid: 'Comprueba nombre, teléfono, proyecto y porcentaje.',
    qualifiedLeadAdded: 'Añadido', qualifiedLeadProtectionUntil: 'Recordatorio hasta',
    qualifiedLeadProtectionExpired: 'El recordatorio de 365 días ha caducado.',
    qualifiedLeadProtectionActive: 'Recordatorio de 365 días activo; no acredita derechos legales.',
    qualifiedLeadDelete: 'Eliminar cliente', qualifiedLeadDeleted: 'Cliente eliminado.', qualifiedLeadsEmpty: 'No hay clientes guardados.',
    faqHeading: 'Preguntas frecuentes', faqPriceQuestion: '¿Cómo se determina el precio publicado?',
    faqPriceAnswer: 'El anunciante o promotor facilita el precio y puede cambiar. Verifica la oferta, disponibilidad y tarifas.',
    faqRettQuestion: '¿El precio incluye el impuesto de transacciones inmobiliarias?',
    faqRettAnswer: 'Puede aplicarse un impuesto o exención. Consulta a la autoridad o a un asesor fiscal.',
    faqAreaQuestion: '¿Cómo verifico la superficie?', faqAreaAnswer: 'Compárala con el título, planos aprobados y levantamiento topográfico.',
    faqBookingQuestion: '¿Se devuelven las tarifas de reserva?',
    faqBookingAnswer: 'Depende del acuerdo escrito. Confirma la devolución antes de pagar.',
    faqPaymentQuestion: '¿Qué planes de pago hay?', faqPaymentAnswer: 'Los planes son informativos; no son financiación ni garantía de pago.',
    faqGuaranteeQuestion: '¿La plataforma garantiza el proyecto o el rendimiento?',
    faqGuaranteeAnswer: 'No. Verifica licencias, contratos y garantías con las partes responsables.',
    faqEarnestQuestion: '¿Qué revisar en un acuerdo de señal?',
    faqEarnestAnswer: 'Define por escrito el importe, desistimiento, vencimiento y devolución; busca asesoramiento antes de firmar.',
    privacyLink: 'Privacidad', termsLink: 'Términos y condiciones',
    intellectualPropertyLink: 'Propiedad intelectual', policyLegalDisclaimer: 'La información no crea contratos ni obligaciones financieras.',
    languagePrivacyNotice: 'La traducción se aplica localmente; tus datos no se envían a servicios externos.',
    brokerLicenseDisplayNote: 'La plataforma no muestra un número ni una insignia fija. Introduce y verifica tus datos.',
    officialInviteButton: '📣 Invitar a cliente / comerciante',
    officialInviteDialogTitle: 'Compartir enlace oficial de invitación',
    officialInviteDialogIntro: 'Elige un mensaje. No incluirá datos del propietario ni información personal.',
    officialInviteAudience: 'Destinatarios', officialInviteInvestorOption: 'Inversores y clientes',
    officialInviteBusinessOption: 'Comerciantes, agentes y promotores',
    officialInvitePreviewLabel: 'Vista previa del mensaje', officialInviteCopy: 'Copiar invitación',
    officialInviteWhatsApp: 'Compartir por WhatsApp', officialInviteClose: 'Cerrar',
    officialInviteCopied: 'Mensaje y enlace copiados.', officialInviteCopyFailed: 'No se pudo copiar; selecciona y copia el texto manualmente.',
    officialInviteInvestorMessage: 'Hola, descubre oportunidades inmobiliarias y de inversión en VIP Global Exchange Station. Consulta anuncios y proyectos mediante el enlace oficial:',
    officialInviteBusinessMessage: 'Hola, únete a VIP Global Exchange Station para presentar proyectos y colaborar con comerciantes, agentes y promotores mediante el enlace oficial:',
    posterHeading: '🎉 Cartel de reserva y cierre', posterIntro: 'Crea texto promocional editable; nada se publica automáticamente.',
    posterKindLabel: 'Tipo de cartel',
    posterBooking: 'Reserva confirmada', posterCompleted: 'Operación completada', posterListing: 'Anuncio inmobiliario',
    posterBrokerName: 'Nombre del agente', posterProjectName: 'Proyecto / inmueble', posterPropertyTitle: 'Título (opcional)',
    posterBookingHeadline: '🎉 Reserva confirmada', posterCompletedHeadline: '🎉 Operación completada',
    posterListingHeadline: 'Oportunidad inmobiliaria', posterProperty: 'Inmueble', posterCity: 'Ciudad',
    posterPlan: 'Plano', posterBlock: 'Bloque', posterPlot: 'Parcela', posterArea: 'Superficie',
    posterUse: 'Uso', posterLastBid: 'Última oferta', posterOwnerPrice: 'Precio solicitado',
    posterCreate: 'Crear cartel', posterPreviewLabel: 'Vista previa del texto para copiar',
    posterCopy: 'Copiar', posterPrint: 'Imprimir', posterShare: 'Compartir',
    posterCelebrationDisclaimer: 'Creado con datos del usuario; revísalos antes de publicar.',
    posterListingDisclaimer: 'Verifica la oferta antes de asumir compromisos.', posterCreated: 'Vista previa creada. Revísala antes de compartir.',
    posterCreateFirst: 'Crea primero una vista previa.', posterCopied: 'Texto copiado.',
    posterSharedByCopy: 'Texto copiado para compartir.', posterShareOpened: 'Menú para compartir abierto.',
    posterShareError: 'No se pudo compartir; copia el texto manualmente.',
  },
  tr: {
    developerProjectsHeading: 'Geliştirici projeleri ve mevcut birimler',
    developerProjectsLocalNotice: 'Projeler ve müşteriler yalnızca bu cihazda saklanır. Bu kayıt yasal kanıt değildir.',
    developerProjectAdd: 'Proje ekle', developerProjectName: 'Proje adı', developerCompanyName: 'Geliştirici adı',
    developerProjectCity: 'Şehir', developerProjectDistrict: 'Semt', developerProjectUnits: 'Birim sayısı',
    developerStartingPrice: 'Başlangıç fiyatı (SAR)', developerCommission: 'Komisyon oranı (%)',
    developerBrochureUrl: 'PDF broşür bağlantısı (isteğe bağlı)', developerAvailability: 'Durum',
    developerAvailable: 'Mevcut', developerReserved: 'Rezerve', developerSold: 'Satıldı / mevcut değil',
    developerStatus_available: 'Mevcut', developerStatus_reserved: 'Rezerve', developerStatus_sold: 'Satıldı / mevcut değil',
    developerProjectSave: 'Projeyi kaydet', developerProjectSaved: 'Proje bu cihaza kaydedildi.',
    developerProjectInvalid: 'Alanları ve değerleri kontrol edin.', developerSaveError: 'Veriler yerel olarak kaydedilemedi.',
    developerBrochureUrlInvalid: 'Broşür bağlantısı geçersiz.', developerBrochureHttpsRequired: 'Bağlantı HTTPS kullanmalıdır.',
    developerBrochureOpen: 'Broşürü aç', developerShareProject: 'Teklifi paylaş', developerProjectOffer: 'Proje teklifi',
    developerShareBrokerLabel: 'Aracı', developerProjectDelete: 'Projeyi sil', developerProjectDeleted: 'Proje silindi.',
    developerProjectsEmpty: 'Kaydedilmiş proje yok.', brokerCredentialHeading: 'Aracı kimlik kartı',
    brokerCredentialNotice: 'Bilgilerinizi girin. Platform FAL lisansını doğrulamaz veya resmi akreditasyon vermez.',
    brokerCredentialName: 'Aracı adı', brokerCredentialLicense: 'FAL lisans numarası',
    brokerCredentialCompany: 'Şirket adı', brokerCredentialPhone: 'Telefon',
    brokerCredentialSave: 'Kart bilgilerini kaydet', brokerCredentialShare: '🪪 Aracı kimlik kartını paylaş (FAL lisansı)',
    brokerCredentialInvalid: 'Aracı adını ve lisans numarasını girin.', brokerCredentialSaved: 'Kart bilgileri kaydedildi.',
    brokerCredentialRequired: 'Önce kart bilgilerini girin.',
    brokerCredentialShareDisclaimer: 'Bilgiler kullanıcı tarafından sağlanmıştır ve platformca doğrulanmamıştır.',
    brokerCredentialShared: 'Paylaşım menüsü açıldı.', brokerCredentialCopied: 'Kart bilgileri kopyalandı.',
    qualifiedLeadsHeading: 'Nitelikli müşteriler ve takip (365 gün)',
    qualifiedLeadsNotice: 'Bu yerel kayıt doğrulanmamıştır. 365 gün yalnızca hatırlatmadır, yasal hak kanıtı değildir.',
    qualifiedLeadTotal: 'Toplam müşteri', qualifiedLeadCount: 'Nitelikli',
    qualifiedLeadFollowupCount: 'İlk iletişim / takip', qualifiedLeadUnqualifiedCount: 'Niteliksiz',
    qualifiedLeadAdd: '+ Müşteri ekle', qualifiedLeadName: 'Müşteri adı', qualifiedLeadPhone: 'Telefon',
    qualifiedLeadProject: 'Proje', qualifiedLeadInterest: 'İlgi (%)', qualifiedLeadStatus: 'Durum',
    qualifiedLeadStatusQualified: 'Nitelikli', qualifiedLeadStatusFollowup: 'Takipte',
    qualifiedLeadStatusUnqualified: 'Niteliksiz', qualifiedLeadStatus_qualified: 'Nitelikli',
    qualifiedLeadStatus_followup: 'Takipte', qualifiedLeadStatus_unqualified: 'Niteliksiz',
    qualifiedLeadSave: 'Müşteriyi kaydet', qualifiedLeadSaved: 'Müşteri yerel olarak kaydedildi.',
    qualifiedLeadInvalid: 'Adı, telefonu, projeyi ve oranı kontrol edin.',
    qualifiedLeadAdded: 'Eklenme tarihi', qualifiedLeadProtectionUntil: 'Hatırlatma bitişi',
    qualifiedLeadProtectionExpired: '365 günlük hatırlatma süresi doldu.',
    qualifiedLeadProtectionActive: '365 günlük hatırlatma etkin; yasal hak sağlamaz.',
    qualifiedLeadDelete: 'Müşteriyi sil', qualifiedLeadDeleted: 'Müşteri silindi.', qualifiedLeadsEmpty: 'Kayıtlı müşteri yok.',
    faqHeading: 'Sık sorulan sorular', faqPriceQuestion: 'Listelenen fiyat nasıl belirlenir?',
    faqPriceAnswer: 'Fiyatı ilan sahibi veya geliştirici verir ve değişebilir. Yazılı teklifi, stoku ve ücretleri doğrulayın.',
    faqRettQuestion: 'Fiyata gayrimenkul işlem vergisi dahil mi?',
    faqRettAnswer: 'Duruma göre vergi veya muafiyet uygulanabilir. Yetkili kuruma ya da vergi danışmanına başvurun.',
    faqAreaQuestion: 'Alanı nasıl doğrularım?', faqAreaAnswer: 'Tapu, onaylı planlar ve ölçüm belgesiyle karşılaştırın.',
    faqBookingQuestion: 'Rezervasyon ücreti iade edilir mi?',
    faqBookingAnswer: 'Yazılı sözleşmeye bağlıdır. Ödeme öncesinde iade şartlarını doğrulayın.',
    faqPaymentQuestion: 'Hangi ödeme planları var?', faqPaymentAnswer: 'Planlar bilgilendirme amaçlıdır; finansman veya ödeme garantisi değildir.',
    faqGuaranteeQuestion: 'Platform projeyi veya getiriyi garanti eder mi?',
    faqGuaranteeAnswer: 'Hayır. Lisansları, sözleşmeleri ve garantileri ilgili taraflarla doğrulayın.',
    faqEarnestQuestion: 'Kapora sözleşmesinde ne kontrol edilmeli?',
    faqEarnestAnswer: 'Tutarı, cayma şartlarını, vadeyi ve iadeyi yazılı belirleyin; imzadan önce danışın.',
    privacyLink: 'Gizlilik politikası', termsLink: 'Şartlar ve koşullar',
    intellectualPropertyLink: 'Fikri mülkiyet', policyLegalDisclaimer: 'Bilgiler sözleşme veya mali yükümlülük oluşturmaz.',
    languagePrivacyNotice: 'Arayüz çevirisi yerel olarak uygulanır; verileriniz harici çeviri hizmetine gönderilmez.',
    brokerLicenseDisplayNote: 'Platform sabit lisans numarası veya rozet göstermez. Bilgileri girin ve doğrulayın.',
    officialInviteButton: '📣 Müşteri / tüccar davet et',
    officialInviteDialogTitle: 'Resmî davet bağlantısını paylaş',
    officialInviteDialogIntro: 'Bir davet mesajı seçin. Mesajda mülk sahibi veya kişisel bilgiler bulunmaz.',
    officialInviteAudience: 'Davet edilecekler', officialInviteInvestorOption: 'Yatırımcılar ve müşteriler',
    officialInviteBusinessOption: 'Tüccarlar, aracılar ve geliştiriciler',
    officialInvitePreviewLabel: 'Davet mesajı önizlemesi', officialInviteCopy: 'Daveti kopyala',
    officialInviteWhatsApp: 'WhatsApp ile paylaş', officialInviteClose: 'Kapat',
    officialInviteCopied: 'Davet mesajı ve bağlantı kopyalandı.', officialInviteCopyFailed: 'Kopyalanamadı; metni seçip kendiniz kopyalayın.',
    officialInviteInvestorMessage: 'Merhaba, VIP Global Exchange Station üzerinden gayrimenkul ve yatırım fırsatlarını keşfedin. İlanları ve projeleri resmî bağlantıdan inceleyin:',
    officialInviteBusinessMessage: 'Merhaba, projelerinizi sunmak ve tüccarlar, aracılar ve geliştiricilerle iş birliği yapmak için VIP Global Exchange Station’a katılın:',
    posterHeading: '🎉 Rezervasyon ve işlem tamamlama posteri', posterIntro: 'Düzenlenebilir tanıtım metni oluşturun; otomatik yayın yapılmaz.',
    posterKindLabel: 'Poster türü',
    posterBooking: 'Rezervasyon kutlu olsun', posterCompleted: 'İşlem tamamlandı', posterListing: 'Gayrimenkul ilanı',
    posterBrokerName: 'Aracı adı', posterProjectName: 'Proje / mülk adı', posterPropertyTitle: 'Mülk başlığı (isteğe bağlı)',
    posterBookingHeadline: '🎉 Rezervasyon onaylandı', posterCompletedHeadline: '🎉 İşlem tamamlandı',
    posterListingHeadline: 'Gayrimenkul fırsatı', posterProperty: 'Mülk', posterCity: 'Şehir',
    posterPlan: 'Plan', posterBlock: 'Blok', posterPlot: 'Parsel', posterArea: 'Alan',
    posterUse: 'Kullanım', posterLastBid: 'Son teklif', posterOwnerPrice: 'İstenen fiyat',
    posterCreate: 'Poster oluştur', posterPreviewLabel: 'Kopyalanabilir metin önizlemesi',
    posterCopy: 'Kopyala', posterPrint: 'Yazdır', posterShare: 'Paylaş',
    posterCelebrationDisclaimer: 'Kullanıcı verileriyle oluşturuldu; yayımlamadan önce doğrulayın.',
    posterListingDisclaimer: 'Taahhütte bulunmadan önce teklifi doğrulayın.', posterCreated: 'Önizleme oluşturuldu; paylaşmadan önce inceleyin.',
    posterCreateFirst: 'Önce önizleme oluşturun.', posterCopied: 'Poster metni kopyalandı.',
    posterSharedByCopy: 'Paylaşım metni kopyalandı.', posterShareOpened: 'Paylaşım menüsü açıldı.',
    posterShareError: 'Paylaşım başarısız; metni elle kopyalayabilirsiniz.',
  },
  ur: {
    developerProjectsHeading: 'ڈویلپر منصوبے اور دستیاب یونٹس',
    developerProjectsLocalNotice: 'منصوبے اور گاہک صرف اس آلے پر محفوظ ہیں۔ یہ ریکارڈ قانونی ثبوت نہیں ہے۔',
    developerProjectAdd: 'ڈویلپر منصوبہ شامل کریں', developerProjectName: 'منصوبے کا نام', developerCompanyName: 'ڈویلپر کا نام',
    developerProjectCity: 'شہر', developerProjectDistrict: 'محلہ', developerProjectUnits: 'یونٹس کی تعداد',
    developerStartingPrice: 'ابتدائی قیمت (SAR)', developerCommission: 'کمیشن کی شرح (%)',
    developerBrochureUrl: 'PDF بروشر لنک (اختیاری)', developerAvailability: 'دستیابی',
    developerAvailable: 'دستیاب', developerReserved: 'محفوظ', developerSold: 'فروخت / دستیاب نہیں',
    developerStatus_available: 'دستیاب', developerStatus_reserved: 'محفوظ', developerStatus_sold: 'فروخت / دستیاب نہیں',
    developerProjectSave: 'منصوبہ محفوظ کریں', developerProjectSaved: 'منصوبہ اس آلے پر محفوظ ہوگیا۔',
    developerProjectInvalid: 'درج کردہ خانے اور اقدار چیک کریں۔', developerSaveError: 'مقامی طور پر محفوظ نہیں ہوسکا۔',
    developerBrochureUrlInvalid: 'بروشر کا لنک درست نہیں۔', developerBrochureHttpsRequired: 'لنک HTTPS ہونا چاہیے۔',
    developerBrochureOpen: 'بروشر کھولیں', developerShareProject: 'پیشکش شیئر کریں', developerProjectOffer: 'منصوبے کی پیشکش',
    developerShareBrokerLabel: 'ایجنٹ', developerProjectDelete: 'منصوبہ حذف کریں', developerProjectDeleted: 'منصوبہ حذف ہوگیا۔',
    developerProjectsEmpty: 'کوئی محفوظ منصوبہ نہیں۔', brokerCredentialHeading: 'ایجنٹ کا تعارفی کارڈ',
    brokerCredentialNotice: 'اپنی معلومات درج کریں۔ پلیٹ فارم فال لائسنس کی تصدیق یا سرکاری منظوری نہیں دیتا۔',
    brokerCredentialName: 'ایجنٹ کا نام', brokerCredentialLicense: 'فال لائسنس نمبر', brokerCredentialCompany: 'ادارے کا نام',
    brokerCredentialPhone: 'رابطہ فون', brokerCredentialSave: 'کارڈ محفوظ کریں',
    brokerCredentialShare: '🪪 ایجنٹ کا تعارفی کارڈ شیئر کریں (فال لائسنس)',
    brokerCredentialInvalid: 'ایجنٹ کا نام اور لائسنس نمبر درج کریں۔', brokerCredentialSaved: 'کارڈ محفوظ ہوگیا۔',
    brokerCredentialRequired: 'پہلے کارڈ کی معلومات درج کریں۔',
    brokerCredentialShareDisclaimer: 'معلومات صارف نے دی ہیں، پلیٹ فارم نے تصدیق نہیں کی۔',
    brokerCredentialShared: 'شیئر مینو کھل گیا۔', brokerCredentialCopied: 'کارڈ کی معلومات نقل ہوگئیں۔',
    qualifiedLeadsHeading: 'اہل گاہکوں کا ریکارڈ اور پیروی (365 دن)',
    qualifiedLeadsNotice: 'یہ مقامی اور غیر مصدقہ ریکارڈ ہے۔ 365 دن کی مدت یاددہانی ہے، قانونی حق کا ثبوت نہیں۔',
    qualifiedLeadTotal: 'کل گاہک', qualifiedLeadCount: 'اہل',
    qualifiedLeadFollowupCount: 'ابتدائی رابطہ / پیروی', qualifiedLeadUnqualifiedCount: 'غیر اہل',
    qualifiedLeadAdd: '+ گاہک شامل کریں', qualifiedLeadName: 'گاہک کا نام', qualifiedLeadPhone: 'فون',
    qualifiedLeadProject: 'منصوبہ', qualifiedLeadInterest: 'دلچسپی (%)', qualifiedLeadStatus: 'حیثیت',
    qualifiedLeadStatusQualified: 'اہل', qualifiedLeadStatusFollowup: 'پیروی جاری',
    qualifiedLeadStatusUnqualified: 'غیر اہل', qualifiedLeadStatus_qualified: 'اہل',
    qualifiedLeadStatus_followup: 'پیروی جاری', qualifiedLeadStatus_unqualified: 'غیر اہل',
    qualifiedLeadSave: 'گاہک محفوظ کریں', qualifiedLeadSaved: 'گاہک مقامی طور پر محفوظ ہوگیا۔',
    qualifiedLeadInvalid: 'نام، فون، منصوبہ اور شرح چیک کریں۔',
    qualifiedLeadAdded: 'شامل کیا گیا', qualifiedLeadProtectionUntil: 'یاددہانی کی آخری تاریخ',
    qualifiedLeadProtectionExpired: '365 دن کی یاددہانی ختم ہوگئی۔',
    qualifiedLeadProtectionActive: '365 دن کی یاددہانی فعال ہے؛ یہ قانونی حق ثابت نہیں کرتی۔',
    qualifiedLeadDelete: 'گاہک حذف کریں', qualifiedLeadDeleted: 'گاہک حذف ہوگیا۔', qualifiedLeadsEmpty: 'کوئی محفوظ گاہک نہیں۔',
    faqHeading: 'اکثر پوچھے گئے سوالات', faqPriceQuestion: 'درج قیمت کیسے طے ہوتی ہے؟',
    faqPriceAnswer: 'قیمت مشتہر یا ڈویلپر دیتا ہے اور بدل سکتی ہے۔ تحریری پیشکش، دستیابی اور فیس کی تصدیق کریں۔',
    faqRettQuestion: 'کیا قیمت میں رئیل اسٹیٹ ٹرانزیکشن ٹیکس شامل ہے؟',
    faqRettAnswer: 'حالت کے مطابق ٹیکس یا استثنا لاگو ہوسکتا ہے۔ متعلقہ ادارے یا ٹیکس مشیر سے رجوع کریں۔',
    faqAreaQuestion: 'رقبے کی تصدیق کیسے کریں؟', faqAreaAnswer: 'ملکیتی دستاویز، منظور شدہ نقشوں اور سروے سے موازنہ کریں۔',
    faqBookingQuestion: 'کیا بکنگ فیس واپس ہوتی ہے؟', faqBookingAnswer: 'یہ تحریری معاہدے پر منحصر ہے۔ ادائیگی سے پہلے واپسی کی شرائط معلوم کریں۔',
    faqPaymentQuestion: 'کون سے ادائیگی منصوبے دستیاب ہیں؟', faqPaymentAnswer: 'منصوبے معلوماتی ہیں؛ یہ فنانسنگ یا ادائیگی کی ضمانت نہیں۔',
    faqGuaranteeQuestion: 'کیا پلیٹ فارم منصوبے یا منافع کی ضمانت دیتا ہے؟',
    faqGuaranteeAnswer: 'نہیں۔ لائسنس، معاہدے اور ضمانتیں متعلقہ فریقوں سے براہ راست جانچیں۔',
    faqEarnestQuestion: 'بیعانہ معاہدے میں کیا دیکھنا چاہیے؟',
    faqEarnestAnswer: 'رقم، دستبرداری، ادائیگی کی تاریخ اور واپسی تحریری طور پر طے کریں؛ دستخط سے پہلے مشورہ لیں۔',
    privacyLink: 'رازداری کی پالیسی', termsLink: 'شرائط و ضوابط',
    intellectualPropertyLink: 'دانشورانہ ملکیت', policyLegalDisclaimer: 'یہ معلومات معاہدہ یا مالی ذمہ داری نہیں بناتیں۔',
    languagePrivacyNotice: 'ترجمہ مقامی طور پر لاگو ہوتا ہے؛ آپ کا ڈیٹا بیرونی ترجمہ سروس کو نہیں بھیجا جاتا۔',
    brokerLicenseDisplayNote: 'پلیٹ فارم کوئی مستقل لائسنس نمبر یا بیج نہیں دکھاتا۔ معلومات درج کریں اور تصدیق کریں۔',
    officialInviteButton: '📣 گاہک / تاجر کو دعوت دیں',
    officialInviteDialogTitle: 'سرکاری دعوتی لنک شیئر کریں',
    officialInviteDialogIntro: 'دعوت کا پیغام منتخب کریں۔ اس میں مالک کی تفصیلات یا ذاتی معلومات شامل نہیں ہوں گی۔',
    officialInviteAudience: 'مدعو افراد', officialInviteInvestorOption: 'سرمایہ کار اور گاہک',
    officialInviteBusinessOption: 'تاجر، ایجنٹ اور ڈویلپر',
    officialInvitePreviewLabel: 'دعوتی پیغام کا پیش منظر', officialInviteCopy: 'دعوت نقل کریں',
    officialInviteWhatsApp: 'واٹس ایپ پر شیئر کریں', officialInviteClose: 'بند کریں',
    officialInviteCopied: 'دعوتی پیغام اور لنک نقل ہوگئے۔', officialInviteCopyFailed: 'نقل نہیں ہوسکا؛ متن منتخب کرکے دستی طور پر نقل کریں۔',
    officialInviteInvestorMessage: 'السلام علیکم، VIP Global Exchange Station پر جائیداد اور سرمایہ کاری کے مواقع دیکھیں۔ اشتہارات اور منصوبے سرکاری لنک سے ملاحظہ کریں:',
    officialInviteBusinessMessage: 'السلام علیکم، منصوبے پیش کرنے اور تاجروں، ایجنٹوں اور ڈویلپرز کے ساتھ تعاون کے لیے VIP Global Exchange Station میں شامل ہوں:',
    posterHeading: '🎉 بکنگ اور معاہدہ مکمل ہونے کا پوسٹر', posterIntro: 'قابلِ ترمیم تشہیری متن بنائیں؛ خودکار اشاعت نہیں ہوتی۔',
    posterKindLabel: 'پوسٹر کی قسم',
    posterBooking: 'بکنگ مبارک', posterCompleted: 'معاہدہ مکمل مبارک', posterListing: 'جائیداد کی پیشکش',
    posterBrokerName: 'ایجنٹ کا نام', posterProjectName: 'منصوبہ / جائیداد', posterPropertyTitle: 'عنوان (اختیاری)',
    posterBookingHeadline: '🎉 بکنگ کی تصدیق', posterCompletedHeadline: '🎉 معاہدہ مکمل',
    posterListingHeadline: 'جائیداد کا موقع', posterProperty: 'جائیداد', posterCity: 'شہر',
    posterPlan: 'منصوبہ', posterBlock: 'بلاک', posterPlot: 'پلاٹ نمبر', posterArea: 'رقبہ',
    posterUse: 'استعمال', posterLastBid: 'آخری بولی', posterOwnerPrice: 'مالک کی مطلوبہ قیمت',
    posterCreate: 'پوسٹر بنائیں', posterPreviewLabel: 'نقل کے قابل متن کا پیش منظر',
    posterCopy: 'نقل کریں', posterPrint: 'پرنٹ', posterShare: 'شیئر کریں',
    posterCelebrationDisclaimer: 'صارف کی درج کردہ معلومات سے بنایا گیا؛ شائع کرنے سے پہلے تصدیق کریں۔',
    posterListingDisclaimer: 'کسی بھی ذمہ داری سے پہلے پیشکش کی تصدیق کریں۔',
    posterCreated: 'پوسٹر کا پیش منظر تیار ہے؛ شیئر کرنے سے پہلے جانچیں۔',
    posterCreateFirst: 'پہلے پیش منظر بنائیں۔', posterCopied: 'پوسٹر کا متن نقل ہوگیا۔',
    posterSharedByCopy: 'شیئر کرنے کے لیے متن نقل ہوگیا۔', posterShareOpened: 'شیئر مینو کھل گیا۔',
    posterShareError: 'شیئر نہیں ہوسکا؛ متن دستی طور پر نقل کریں۔',
  },
  zh: {
    developerProjectsHeading: '开发商项目与可售单元',
    developerProjectsLocalNotice: '项目和客户仅保存在此设备上，不会上传。此记录不构成法律证明。',
    developerProjectAdd: '添加开发商项目', developerProjectName: '项目名称', developerCompanyName: '开发商名称',
    developerProjectCity: '城市', developerProjectDistrict: '区域', developerProjectUnits: '单元数量',
    developerStartingPrice: '起价（沙特里亚尔）', developerCommission: '佣金比例（%）',
    developerBrochureUrl: 'PDF宣传册链接（可选）', developerAvailability: '供应状态',
    developerAvailable: '可售', developerReserved: '已预订', developerSold: '已售 / 不可用',
    developerStatus_available: '可售', developerStatus_reserved: '已预订', developerStatus_sold: '已售 / 不可用',
    developerProjectSave: '保存项目', developerProjectSaved: '项目已保存在此设备。',
    developerProjectInvalid: '请检查填写内容和数值。', developerSaveError: '无法在本地保存数据。',
    developerBrochureUrlInvalid: '宣传册链接无效。', developerBrochureHttpsRequired: '链接必须使用 HTTPS。',
    developerBrochureOpen: '打开宣传册', developerShareProject: '分享项目', developerProjectOffer: '项目介绍',
    developerShareBrokerLabel: '经纪人', developerProjectDelete: '删除项目', developerProjectDeleted: '项目已删除。',
    developerProjectsEmpty: '没有已保存的项目。', brokerCredentialHeading: '经纪人资质卡',
    brokerCredentialNotice: '请自行填写信息。平台不核验 FAL 许可证，也不颁发官方认证。',
    brokerCredentialName: '经纪人姓名', brokerCredentialLicense: 'FAL许可证号',
    brokerCredentialCompany: '公司名称', brokerCredentialPhone: '联系电话',
    brokerCredentialSave: '保存卡片信息', brokerCredentialShare: '🪪 分享经纪人资质卡（FAL许可证）',
    brokerCredentialInvalid: '请输入经纪人姓名和许可证号。', brokerCredentialSaved: '卡片信息已保存。',
    brokerCredentialRequired: '请先填写经纪人卡片信息。',
    brokerCredentialShareDisclaimer: '信息由用户提供，平台尚未核实。',
    brokerCredentialShared: '已打开分享菜单。', brokerCredentialCopied: '卡片信息已复制。',
    qualifiedLeadsHeading: '合格客户记录与经纪人跟进（365天）',
    qualifiedLeadsNotice: '此记录仅保存在本地且未经核验。365天仅为提醒，不代表法律权利证明。',
    qualifiedLeadTotal: '客户总数', qualifiedLeadCount: '合格',
    qualifiedLeadFollowupCount: '初次联系 / 跟进', qualifiedLeadUnqualifiedCount: '不合格',
    qualifiedLeadAdd: '+ 添加客户', qualifiedLeadName: '客户姓名', qualifiedLeadPhone: '电话',
    qualifiedLeadProject: '项目', qualifiedLeadInterest: '意向比例（%）', qualifiedLeadStatus: '客户状态',
    qualifiedLeadStatusQualified: '合格', qualifiedLeadStatusFollowup: '跟进中',
    qualifiedLeadStatusUnqualified: '不合格', qualifiedLeadStatus_qualified: '合格',
    qualifiedLeadStatus_followup: '跟进中', qualifiedLeadStatus_unqualified: '不合格',
    qualifiedLeadSave: '保存客户', qualifiedLeadSaved: '客户信息已保存在本地。',
    qualifiedLeadInvalid: '请检查姓名、电话、项目和意向比例。',
    qualifiedLeadAdded: '添加时间', qualifiedLeadProtectionUntil: '提醒到期时间',
    qualifiedLeadProtectionExpired: '365天提醒期已结束。',
    qualifiedLeadProtectionActive: '365天提醒有效；不代表法律权利。', qualifiedLeadDelete: '删除客户',
    qualifiedLeadDeleted: '客户已删除。', qualifiedLeadsEmpty: '没有已保存的客户。',
    faqHeading: '常见问题', faqPriceQuestion: '标价如何确定？',
    faqPriceAnswer: '价格由发布者或开发商提供且可能变更。请核实书面报价、库存和费用。',
    faqRettQuestion: '价格是否包含房地产交易税？',
    faqRettAnswer: '具体情况可能涉及税费或豁免。请咨询主管部门或税务顾问。',
    faqAreaQuestion: '如何核实房屋或土地面积？', faqAreaAnswer: '请与产权文件、批准图纸和测量报告核对。',
    faqBookingQuestion: '预订费可以退还吗？', faqBookingAnswer: '取决于书面协议。付款前请确认退款和扣款规则。',
    faqPaymentQuestion: '有哪些付款计划？', faqPaymentAnswer: '付款计划仅供参考，不构成融资、信用审批或付款担保。',
    faqGuaranteeQuestion: '平台是否担保项目或收益？', faqGuaranteeAnswer: '不担保。请向相关方核实许可证、合同和担保。',
    faqEarnestQuestion: '定金协议需要核查什么？',
    faqEarnestAnswer: '请书面明确金额、退出后果、期限和退款方式，并在签署前寻求专业意见。',
    privacyLink: '隐私政策', termsLink: '条款与条件',
    intellectualPropertyLink: '知识产权政策', policyLegalDisclaimer: '此信息不构成合同或财务义务。',
    languagePrivacyNotice: '界面翻译在本地完成；您的数据不会发送到外部翻译服务。',
    brokerLicenseDisplayNote: '平台不显示固定许可证号或认证徽章。请自行填写并核实信息。',
    officialInviteButton: '📣 邀请客户 / 商户',
    officialInviteDialogTitle: '分享官方邀请链接',
    officialInviteDialogIntro: '选择邀请文案。消息不会包含业主资料或个人信息。',
    officialInviteAudience: '邀请对象', officialInviteInvestorOption: '投资者与客户',
    officialInviteBusinessOption: '商户、经纪人与开发商',
    officialInvitePreviewLabel: '邀请消息预览', officialInviteCopy: '复制邀请',
    officialInviteWhatsApp: '通过 WhatsApp 分享', officialInviteClose: '关闭',
    officialInviteCopied: '邀请消息和链接已复制。', officialInviteCopyFailed: '复制失败，请手动选择并复制文本。',
    officialInviteInvestorMessage: '您好，欢迎通过 VIP Global Exchange Station 探索房地产及投资机会。请通过官方链接查看房源和项目：',
    officialInviteBusinessMessage: '您好，欢迎加入 VIP Global Exchange Station，展示项目并与商户、经纪人和开发商合作。官方链接：',
    posterHeading: '🎉 预订与交易完成海报', posterIntro: '创建可编辑的宣传文字；不会自动发布。',
    posterKindLabel: '海报类型',
    posterBooking: '恭喜预订', posterCompleted: '恭喜交易完成', posterListing: '房产展示',
    posterBrokerName: '经纪人姓名', posterProjectName: '项目 / 房产名称', posterPropertyTitle: '房产标题（可选）',
    posterBookingHeadline: '🎉 预订成功', posterCompletedHeadline: '🎉 交易完成',
    posterListingHeadline: '房产机会', posterProperty: '房产', posterCity: '城市',
    posterPlan: '规划', posterBlock: '区块', posterPlot: '地块编号', posterArea: '面积',
    posterUse: '用途', posterLastBid: '最新报价', posterOwnerPrice: '业主要求价格',
    posterCreate: '创建海报', posterPreviewLabel: '可复制文本预览',
    posterCopy: '复制', posterPrint: '打印', posterShare: '分享',
    posterCelebrationDisclaimer: '根据用户填写的信息生成；发布前请核实。',
    posterListingDisclaimer: '作出承诺前请核实项目信息。',
    posterCreated: '海报预览已生成，请检查后再分享。', posterCreateFirst: '请先生成预览。',
    posterCopied: '海报文字已复制。', posterSharedByCopy: '文字已复制以供分享。',
    posterShareOpened: '已打开分享菜单。', posterShareError: '分享失败，可手动复制文字。',
  },
});

const arabicInterfaceTextKeys = new Map(
  Object.entries({ ...translations.ar, ...extendedTranslations.ar })
    .filter(([, value]) => typeof value === 'string')
    .map(([key, value]) => [value.trim(), key]),
);

const localizedInterfaceTextKeys = Object.fromEntries(
  Object.keys(translations).map((language) => [
    language,
    new Map(
      Object.entries({ ...translations[language], ...extendedTranslations[language] })
        .filter(([, value]) => typeof value === 'string')
        .map(([key, value]) => [value.trim(), key]),
    ),
  ]),
);
const originalTextNodeValues = new WeakMap();
const originalElementAttributeValues = new WeakMap();
let visibleTranslationObserver;
let visibleTranslationScheduled = false;

function getV8Translation(language, key) {
  return extendedTranslations[language][key] || translations[language][key];
}

function getArabicSourceText(value, language) {
  const key = localizedInterfaceTextKeys[language]?.get(value.trim());
  return key ? getV8Translation('ar', key) || value : value;
}

function preserveTextSpacing(source, translated) {
  const leading = source.match(/^\s*/)?.[0] || '';
  const trailing = source.match(/\s*$/)?.[0] || '';
  return `${leading}${translated}${trailing}`;
}

function getVisibleTranslation(element) {
  if (!element || element.closest('[hidden], [aria-hidden="true"], script, style, noscript, template')) {
    return false;
  }
  for (let ancestor = element; ancestor; ancestor = ancestor.parentElement) {
    const style = window.getComputedStyle(ancestor);
    if (style.display === 'none' || style.visibility === 'hidden' || style.contentVisibility === 'hidden') {
      return false;
    }
  }
  return true;
}

function translateVisibleDOM(language) {
  const selectedLanguage = Object.hasOwn(translations, language) ? language : 'ar';
  document.documentElement.lang = selectedLanguage;
  document.documentElement.dir = ['ar', 'ur'].includes(selectedLanguage) ? 'rtl' : 'ltr';
  if (!document.body) return;

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
  );
  let node = walker.nextNode();
  while (node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const element = node.parentElement;
      const sourceText = node.nodeValue || '';
      if (
        element &&
        !element.closest('[data-i18n], textarea, script, style, noscript, template') &&
        getVisibleTranslation(element) &&
        sourceText.trim()
      ) {
        let record = originalTextNodeValues.get(node);
        if (!record) {
          record = {
            arabic: getArabicSourceText(sourceText, selectedLanguage),
            applied: sourceText,
          };
        } else if (sourceText !== record.applied) {
          record.arabic = getArabicSourceText(sourceText, selectedLanguage);
        }
        const key = arabicInterfaceTextKeys.get(record.arabic.trim());
        const translated = selectedLanguage === 'ar'
          ? record.arabic
          : key ? getV8Translation(selectedLanguage, key) || record.arabic : record.arabic;
        const nextText = preserveTextSpacing(sourceText, translated);
        record.applied = nextText;
        originalTextNodeValues.set(node, record);
        if (nextText !== sourceText) node.nodeValue = nextText;
      }
    } else if (node.nodeType === Node.ELEMENT_NODE && getVisibleTranslation(node)) {
      const element = node;
      let records = originalElementAttributeValues.get(element);
      if (!records) {
        records = new Map();
        originalElementAttributeValues.set(element, records);
      }
      for (const attribute of ['placeholder', 'title', 'aria-label']) {
        if (
          !element.hasAttribute(attribute) ||
          (attribute === 'placeholder' && element.hasAttribute('data-i18n-placeholder')) ||
          (attribute === 'aria-label' && element.hasAttribute('data-i18n-aria-label'))
        ) continue;
        const sourceValue = element.getAttribute(attribute) || '';
        if (!sourceValue.trim()) continue;
        let record = records.get(attribute);
        if (!record) {
          record = {
            arabic: getArabicSourceText(sourceValue, selectedLanguage),
            applied: sourceValue,
          };
        } else if (sourceValue !== record.applied) {
          record.arabic = getArabicSourceText(sourceValue, selectedLanguage);
        }
        const key = arabicInterfaceTextKeys.get(record.arabic.trim());
        const translated = selectedLanguage === 'ar'
          ? record.arabic
          : key ? getV8Translation(selectedLanguage, key) || record.arabic : record.arabic;
        const nextValue = preserveTextSpacing(sourceValue, translated);
        record.applied = nextValue;
        records.set(attribute, record);
        if (nextValue !== sourceValue) element.setAttribute(attribute, nextValue);
      }
    }
    node = walker.nextNode();
  }

  if (!visibleTranslationObserver) {
    visibleTranslationObserver = new MutationObserver(() => {
      if (visibleTranslationScheduled) return;
      visibleTranslationScheduled = true;
      requestAnimationFrame(() => {
        visibleTranslationScheduled = false;
        translateVisibleDOM(currentUiLanguage);
      });
    });
    visibleTranslationObserver.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['hidden', 'aria-hidden', 'placeholder', 'title', 'aria-label'],
    });
  }
}

function translateStaticInterfaceText(language, previousLanguage) {
  const textSelectors = 'h1,h2,h3,h4,h5,p,button,a,label,summary,option,th,td,legend,li,span,strong,small';
  for (const element of document.querySelectorAll(textSelectors)) {
    if (element.hasAttribute('data-i18n') || element.children.length > 0) continue;
    if (element.hasAttribute('aria-live') || ['status', 'alert', 'log'].includes(element.getAttribute('role'))) continue;
    const storedKey = element.dataset.autoI18nKey;
    if (storedKey) {
      const previousText = getV8Translation(previousLanguage, storedKey)
        || getV8Translation('ar', storedKey);
      if (element.textContent.trim() !== previousText) {
        delete element.dataset.autoI18nKey;
        continue;
      }
    }
    const key = storedKey || arabicInterfaceTextKeys.get(element.textContent.trim());
    if (!key) continue;
    element.dataset.autoI18nKey = key;
    const translation = getV8Translation(language, key);
    if (translation !== undefined) element.textContent = translation;
  }
  for (const element of document.querySelectorAll('[placeholder], [aria-label], [title]')) {
    if (element.hasAttribute('data-i18n') || element.hasAttribute('data-i18n-placeholder')
      || element.hasAttribute('data-i18n-aria-label')) continue;
    for (const attribute of ['placeholder', 'aria-label', 'title']) {
      if (!element.hasAttribute(attribute)) continue;
      const datasetKey = `auto${attribute.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())}Key`;
      const storedKey = element.dataset[datasetKey];
      if (storedKey) {
        const previousText = getV8Translation(previousLanguage, storedKey)
          || getV8Translation('ar', storedKey);
        if (element.getAttribute(attribute).trim() !== previousText) {
          delete element.dataset[datasetKey];
          continue;
        }
      }
      const key = storedKey || arabicInterfaceTextKeys.get(element.getAttribute(attribute).trim());
      if (!key) continue;
      element.dataset[datasetKey] = key;
      const translation = getV8Translation(language, key);
      if (translation !== undefined) element.setAttribute(attribute, translation);
    }
  }
}

function translateV8(key) {
  return getV8Translation(currentUiLanguage, key)
    || extendedTranslations.ar[key]
    || translations.ar[key]
    || key;
}

function updateFlipbookLanguage() {
  const pageTitleKeys = [
    'flipbookPage1',
    'flipbookPage2',
    'flipbookPage3',
    'flipbookPage4',
    'flipbookPage5',
    'flipbookPage6',
  ];
  const pages = [...document.querySelectorAll('.flipbook-page')];
  pages.forEach((page, index) => {
    const title = translateV8(pageTitleKeys[index]);
    page.setAttribute('aria-label', translateV8('flipbookPageAria')
      .replace('{page}', String(index + 1))
      .replace('{title}', title));
  });
  const indicator = document.getElementById('flipbook-page-indicator');
  if (indicator) {
    indicator.textContent = translateV8('flipbookPageIndicator')
      .replace('{page}', String(flipbookCurrentPage));
  }
  document.querySelectorAll('#flipbook-page-track button').forEach((button, index) => {
    const title = translateV8(pageTitleKeys[index]);
    button.title = title;
    button.setAttribute('aria-label', translateV8('flipbookPageAria')
      .replace('{page}', String(index + 1))
      .replace('{title}', title));
  });
}

function applyV8Language(language) {
  const selectedLanguage = Object.hasOwn(translations, language) ? language : 'ar';
  const previousLanguage = currentUiLanguage;
  currentUiLanguage = selectedLanguage;
  document.documentElement.lang = selectedLanguage;
  document.documentElement.dir = ['ar', 'ur'].includes(selectedLanguage) ? 'rtl' : 'ltr';
  for (const selector of document.querySelectorAll('[data-language-selector]')) {
    selector.value = selectedLanguage;
  }
  const languageTranslations = translations[selectedLanguage];
  for (const element of document.querySelectorAll('[data-i18n]')) {
    const translation = extendedTranslations[selectedLanguage][element.dataset.i18n]
      || languageTranslations[element.dataset.i18n];
    if (translation !== undefined) element.textContent = translation;
  }
  for (const element of document.querySelectorAll('[data-i18n-placeholder]')) {
    const translation = extendedTranslations[selectedLanguage][element.dataset.i18nPlaceholder]
      || languageTranslations[element.dataset.i18nPlaceholder];
    if (translation !== undefined) element.placeholder = translation;
  }
  for (const element of document.querySelectorAll('[data-i18n-aria-label]')) {
    const translation = extendedTranslations[selectedLanguage][element.dataset.i18nAriaLabel]
      || languageTranslations[element.dataset.i18nAriaLabel];
    if (translation !== undefined) element.setAttribute('aria-label', translation);
  }
  translateStaticInterfaceText(selectedLanguage, previousLanguage);
  translateVisibleDOM(selectedLanguage);
  updateFlipbookLanguage();
  updateLiveClock();
  renderDeveloperProjects();
  renderQualifiedLeads();
  if (document.getElementById('poster-preview').value) renderPosterPreview();
  updateOfficialInviteMessage();
  return selectedLanguage;
}

const fullPageDirectDictionary = {
  ar: {},
  en: {
    'السابق': 'Previous', 'التالي': 'Next', 'رقم الصفحة': 'Page number', 'صفحة 1 من 6': 'Page 1 of 6',
    'الرئيسية': 'Home', 'إضافة إعلان': 'Add listing', 'المنتجات والتسويق بالعمولة': 'Products and affiliate marketing',
    'قصص VIP': 'VIP Stories', 'السوق': 'Market', 'المكتب والدفتر': 'Office and ledger', 'الشركاء والتمويل': 'Partners and financing',
    'الوظائف': 'Careers', 'بوابة الموظفين': 'Employee portal', 'دعوة جهات الاتصال': 'Invite contacts', 'تواصل معنا': 'Contact us',
    'الرئيسية والترابط الحي': 'Home and live partnership', 'ابدأ من مركز الترابط السريع، ثم استكشف بقية صفحات المنصة عند الحاجة.': 'Start from the quick partnership center, then explore the rest of the platform as needed.',
    'مركز الترابط الحي والملخص السريع': 'Live partnership center and quick summary', 'اختر العلاقة، ثم وزّع النسب من المتبقي بعد تثبيت نصيب المنصة والمالك.': 'Choose the relationship, then distribute shares from the remaining amount after setting the platform and owner shares.',
    'دعوة عميل / تاجر للمنصة': 'Invite a customer / merchant to the platform', 'العلاقة والفرصة': 'Relationship and opportunity', 'الحصص والأطراف': 'Shares and parties', 'ملخص وانتقال': 'Summary and continue',
    'العلاقة بين الأطراف': 'Relationship between parties', 'مالك ⇄ مالك': 'Owner ⇄ Owner', 'وسيط ⇄ مالك': 'Broker ⇄ Owner', 'وسيط ⇄ وسيط': 'Broker ⇄ Broker',
    'وسيط ⇄ مستثمر': 'Broker ⇄ Investor', 'وسيط ⇄ مطور': 'Broker ⇄ Developer', 'وسيط ⇄ شركات': 'Broker ⇄ Companies', 'وسيط ⇄ جميع الأطراف': 'Broker ⇄ All parties',
    'مسار التسويق': 'Marketing route', 'عروض تسويق بنسب من الوسطاء': 'Marketing offers with broker shares', 'خيارات متاحة': 'Available options', 'خيارات وأدوات متقدمة': 'Advanced options and tools',
    'توزيع السعي بالتساوي بين سعاة المالك والمشتري': 'Equal commission distribution between owner and buyer brokers',
    'الدفتر': 'Ledger', 'المعاينة الحية': 'Live preview', 'الاشتراكات والباقات': 'Subscriptions and plans', 'حسابي': 'My account', 'السياسات': 'Policies'
  },
  fr: {
    'السابق': 'Précédent', 'التالي': 'Suivant', 'رقم الصفحة': 'Numéro de page', 'الرئيسية': 'Accueil', 'إضافة إعلان': 'Ajouter une annonce',
    'المنتجات والتسويق بالعمولة': 'Produits et marketing d’affiliation', 'قصص VIP': 'Histoires VIP', 'السوق': 'Marché', 'المكتب والدفتر': 'Bureau et registre',
    'الشركاء والتمويل': 'Partenaires et financement', 'الوظائف': 'Carrières', 'بوابة الموظفين': 'Portail employés', 'دعوة جهات الاتصال': 'Inviter des contacts', 'تواصل معنا': 'Nous contacter',
    'مركز الترابط الحي والملخص السريع': 'Centre de partenariat en direct et résumé rapide', 'العلاقة بين الأطراف': 'Relation entre les parties',
    'مالك ⇄ مالك': 'Propriétaire ⇄ Propriétaire', 'وسيط ⇄ مالك': 'Courtier ⇄ Propriétaire', 'وسيط ⇄ وسيط': 'Courtier ⇄ Courtier',
    'وسيط ⇄ مستثمر': 'Courtier ⇄ Investisseur', 'وسيط ⇄ مطور': 'Courtier ⇄ Promoteur', 'وسيط ⇄ شركات': 'Courtier ⇄ Sociétés', 'وسيط ⇄ جميع الأطراف': 'Courtier ⇄ Toutes les parties',
    'الدفتر': 'Registre', 'السوق': 'Marché', 'الاشتراكات والباقات': 'Abonnements et forfaits', 'حسابي': 'Mon compte', 'السياسات': 'Politiques'
  },
  es: {
    'السابق': 'Anterior', 'التالي': 'Siguiente', 'رقم الصفحة': 'Número de página', 'الرئيسية': 'Inicio', 'إضافة إعلان': 'Añadir anuncio',
    'المنتجات والتسويق بالعمولة': 'Productos y marketing de afiliados', 'قصص VIP': 'Historias VIP', 'السوق': 'Mercado', 'المكتب والدفتر': 'Oficina y registro',
    'الشركاء والتمويل': 'Socios y financiación', 'الوظائف': 'Empleo', 'بوابة الموظفين': 'Portal de empleados', 'دعوة جهات الاتصال': 'Invitar contactos', 'تواصل معنا': 'Contáctenos',
    'مركز الترابط الحي والملخص السريع': 'Centro de asociación en vivo y resumen rápido', 'العلاقة بين الأطراف': 'Relación entre partes',
    'مالك ⇄ مالك': 'Propietario ⇄ Propietario', 'وسيط ⇄ مالك': 'Corredor ⇄ Propietario', 'وسيط ⇄ وسيط': 'Corredor ⇄ Corredor',
    'وسيط ⇄ مستثمر': 'Corredor ⇄ Inversor', 'وسيط ⇄ مطور': 'Corredor ⇄ Promotor', 'وسيط ⇄ شركات': 'Corredor ⇄ Empresas', 'وسيط ⇄ جميع الأطراف': 'Corredor ⇄ Todas las partes',
    'الدفتر': 'Registro', 'السوق': 'Mercado', 'الاشتراكات والباقات': 'Suscripciones y planes', 'حسابي': 'Mi cuenta', 'السياسات': 'Políticas'
  },
  tr: {
    'السابق': 'Önceki', 'التالي': 'Sonraki', 'رقم الصفحة': 'Sayfa numarası', 'الرئيسية': 'Ana sayfa', 'إضافة إعلان': 'İlan ekle',
    'المنتجات والتسويق بالعمولة': 'Ürünler ve bağlı kuruluş pazarlaması', 'قصص VIP': 'VIP Hikâyeleri', 'السوق': 'Pazar', 'المكتب والدفتر': 'Ofis ve defter',
    'الشركاء والتمويل': 'Ortaklar ve finansman', 'الوظائف': 'İşler', 'بوابة الموظفين': 'Çalışan portalı', 'دعوة جهات الاتصال': 'Kişileri davet et', 'تواصل معنا': 'Bize ulaşın',
    'مركز الترابط الحي والملخص السريع': 'Canlı ortaklık merkezi ve hızlı özet', 'العلاقة بين الأطراف': 'Taraflar arasındaki ilişki',
    'مالك ⇄ مالك': 'Malik ⇄ Malik', 'وسيط ⇄ مالك': 'Komisyoncu ⇄ Malik', 'وسيط ⇄ وسيط': 'Komisyoncu ⇄ Komisyoncu',
    'وسيط ⇄ مستثمر': 'Komisyoncu ⇄ Yatırımcı', 'وسيط ⇄ مطور': 'Komisyoncu ⇄ Geliştirici', 'وسيط ⇄ شركات': 'Komisyoncu ⇄ Şirketler', 'وسيط ⇄ جميع الأطراف': 'Komisyoncu ⇄ Tüm taraflar',
    'الدفتر': 'Defter', 'السوق': 'Pazar', 'الاشتراكات والباقات': 'Abonelikler ve paketler', 'حسابي': 'Hesabım', 'السياسات': 'Politikalar'
  },
  ur: {
    'السابق': 'پچھلا', 'التالي': 'اگلا', 'رقم الصفحة': 'صفحہ نمبر', 'الرئيسية': 'مرکزی صفحہ', 'إضافة إعلان': 'اشتہار شامل کریں',
    'المنتجات والتسويق بالعمولة': 'مصنوعات اور اشتراکی مارکیٹنگ', 'قصص VIP': 'VIP کہانیاں', 'السوق': 'مارکیٹ', 'المكتب والدفتر': 'دفتر اور رجسٹر',
    'الشركاء والتمويل': 'شراکت دار اور فنانسنگ', 'الوظائف': 'ملازمتیں', 'بوابة الموظفين': 'ملازم پورٹل', 'دعوة جهات الاتصال': 'روابط کو مدعو کریں', 'تواصل معنا': 'ہم سے رابطہ کریں',
    'مركز الترابط الحي والملخص السريع': 'لائیو پارٹنرشپ مرکز اور فوری خلاصہ', 'العلاقة بين الأطراف': 'فریقین کا تعلق',
    'مالك ⇄ مالك': 'مالک ⇄ مالک', 'وسيط ⇄ مالك': 'ایجنٹ ⇄ مالک', 'وسيط ⇄ وسيط': 'ایجنٹ ⇄ ایجنٹ',
    'وسيط ⇄ مستثمر': 'ایجنٹ ⇄ سرمایہ کار', 'وسيط ⇄ مطور': 'ایجنٹ ⇄ ڈویلپر', 'وسيط ⇄ شركات': 'ایجنٹ ⇄ کمپنیاں', 'وسيط ⇄ جميع الأطراف': 'ایجنٹ ⇄ تمام فریق',
    'الدفتر': 'دفتر', 'السوق': 'مارکیٹ', 'الاشتراكات والباقات': 'سبسکرپشنز اور پیکیجز', 'حسابي': 'میرا اکاؤنٹ', 'السياسات': 'پالیسیاں'
  },
  zh: {
    'السابق': '上一页', 'التالي': '下一页', 'رقم الصفحة': '页码', 'الرئيسية': '首页', 'إضافة إعلان': '添加广告',
    'المنتجات والتسويق بالعمولة': '产品与联盟营销', 'قصص VIP': 'VIP故事', 'السوق': '市场', 'المكتب والدفتر': '办公室与账本',
    'الشركاء والتمويل': '合作伙伴与融资', 'الوظائف': '招聘', 'بوابة الموظفين': '员工门户', 'دعوة جهات الاتصال': '邀请联系人', 'تواصل معنا': '联系我们',
    'مركز الترابط الحي والملخص السريع': '实时合作中心与快速摘要', 'العلاقة بين الأطراف': '各方关系',
    'مالك ⇄ مالك': '业主 ⇄ 业主', 'وسيط ⇄ مالك': '经纪人 ⇄ 业主', 'وسيط ⇄ وسيط': '经纪人 ⇄ 经纪人',
    'وسيط ⇄ مستثمر': '经纪人 ⇄ 投资者', 'وسيط ⇄ مطور': '经纪人 ⇄ 开发商', 'وسيط ⇄ شركات': '经纪人 ⇄ 公司', 'وسيط ⇄ جميع الأطراف': '经纪人 ⇄ 所有各方',
    'الدفتر': '账本', 'السوق': '市场', 'الاشتراكات والباقات': '订阅和套餐', 'حسابي': '我的账户', 'السياسات': '政策'
  }
};

function normalizeFullText(value) {
  return String(value || '')
    .replace(/\p{Extended_Pictographic}|\p{Regional_Indicator}/gu, '')
    .replace(/[^\p{L}\p{N}⇄]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractLeadingEmoji(value) {
  return (String(value || '').match(/\p{Extended_Pictographic}|\p{Regional_Indicator}/gu) || []).join('');
}

function directFullTranslation(language, text) {
  if (language === 'ar') return String(text);
  const normalized = normalizeFullText(text);
  for (const [source, translated] of Object.entries(fullPageDirectDictionary[language] || {})) {
    if (normalizeFullText(source) === normalized) {
      const emoji = extractLeadingEmoji(text);
      return emoji ? `${emoji} ${translated}` : translated;
    }
  }
  return null;
}

function applyFullPageTranslation(language) {
  const selectedLanguage = Object.hasOwn(translations, language) ? language : 'ar';
  currentUiLanguage = selectedLanguage;
  document.documentElement.lang = selectedLanguage;
  document.documentElement.dir = ['ar', 'ur'].includes(selectedLanguage) ? 'rtl' : 'ltr';
  if (!document.body) return selectedLanguage;

  if (!window.__fullPageTranslationOriginals) {
    window.__fullPageTranslationOriginals = {
      textNodes: new WeakMap(),
      attributes: new WeakMap(),
    };
  }
  const originals = window.__fullPageTranslationOriginals;
  const records = [];

  const rememberOriginalText = (node) => {
    if (!originals.textNodes.has(node)) originals.textNodes.set(node, node.nodeValue || '');
    return originals.textNodes.get(node);
  };
  const rememberOriginalAttribute = (element, attribute) => {
    if (!originals.attributes.has(element)) originals.attributes.set(element, new Map());
    const attributeMap = originals.attributes.get(element);
    if (!attributeMap.has(attribute) && element.hasAttribute(attribute)) {
      attributeMap.set(attribute, element.getAttribute(attribute) || '');
    }
    return attributeMap.get(attribute);
  };

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
  );
  let textNode = walker.nextNode();
  while (textNode) {
    const parent = textNode.parentElement;
    if (
      parent &&
      !parent.closest('script,style,noscript,template,option') &&
      (textNode.nodeValue || '').trim()
    ) {
      const original = rememberOriginalText(textNode);
      records.push({ kind: 'text', target: textNode, original });
    }
    textNode = walker.nextNode();
  }

  for (const option of document.querySelectorAll('option')) {
    const original = rememberOriginalAttribute(option, 'textContent');
    if (!option.__fullPageOriginalText) option.__fullPageOriginalText = option.textContent || '';
    records.push({
      kind: 'attribute',
      target: option,
      attribute: 'textContent',
      original: option.__fullPageOriginalText,
    });
  }
  for (const element of document.querySelectorAll('[placeholder],[title],[aria-label],input[type="button"],input[type="submit"]')) {
    for (const attribute of ['placeholder', 'title', 'aria-label', 'value']) {
      if (attribute === 'value' && !['button', 'submit'].includes(element.type)) continue;
      if (!element.hasAttribute(attribute) && !(attribute === 'value' && element.value)) continue;
      const original = rememberOriginalAttribute(element, attribute);
      if (original !== undefined && String(original).trim()) {
        records.push({ kind: 'attribute', target: element, attribute, original: String(original) });
      }
    }
  }

  applyV8Language(selectedLanguage);

  for (const record of records) {
    const original = String(record.original || '').trim();
    if (!original) continue;
    const key = arabicInterfaceTextKeys.get(original);
    const builtIn = selectedLanguage === 'ar'
      ? String(record.original)
      : directFullTranslation(selectedLanguage, original)
        || (key ? getV8Translation(selectedLanguage, key) || original : null);
    if (builtIn) {
      if (record.kind === 'text') record.target.nodeValue = preserveTextSpacing(record.target.nodeValue || '', builtIn);
      else if (record.attribute === 'textContent') record.target.textContent = builtIn;
      else if (record.attribute === 'value') record.target.value = builtIn;
      else record.target.setAttribute(record.attribute, builtIn);
    }
  }

  if (selectedLanguage !== 'ar') {
    const unknownTexts = [];
    for (const record of records) {
      const original = String(record.original || '').trim();
      if (!original || arabicInterfaceTextKeys.has(original)) continue;
      if (/^[©|+\d\s().,:;/\-]+$/.test(original)) continue;
      if (!unknownTexts.includes(original)) unknownTexts.push(original);
    }
    if (unknownTexts.length) {
      fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ texts: unknownTexts, targetLang: selectedLanguage }),
      }).then((response) => response.ok ? response.json() : null)
        .then((data) => {
          if (!data?.success || !data.translations) return;
          for (const record of records) {
            const original = String(record.original || '').trim();
            const translated = data.translations[original];
            if (!translated) continue;
            if (record.kind === 'text') record.target.nodeValue = preserveTextSpacing(record.target.nodeValue || '', translated);
            else if (record.attribute === 'textContent') record.target.textContent = translated;
            else if (record.attribute === 'value') record.target.value = translated;
            else record.target.setAttribute(record.attribute, translated);
          }
        }).catch((error) => console.warn('Full-page translation fallback failed:', error));
    }
  }

  for (const selector of document.querySelectorAll('[data-language-selector]')) selector.value = selectedLanguage;
  try { localStorage.setItem(v7StorageKeys.language, selectedLanguage); } catch (_) {}
  if (!window.__fullPageMutationObserver) {
    let translationMutationTimer;
    window.__fullPageMutationObserver = new MutationObserver((mutations) => {
      if (!mutations.some((mutation) => mutation.type === 'childList' && mutation.addedNodes.length)) return;
      clearTimeout(translationMutationTimer);
      translationMutationTimer = setTimeout(() => {
        if (currentUiLanguage !== 'ar') applyFullPageTranslation(currentUiLanguage);
      }, 250);
    });
    window.__fullPageMutationObserver.observe(document.body, { childList: true, subtree: true });
  }
  return selectedLanguage;
}
window.applyFullPageTranslation = applyFullPageTranslation;

function initializeV8Languages() {
  const savedLanguage = readV7Storage(v7StorageKeys.language, 'ar');
  applyFullPageTranslation(savedLanguage);
  for (const selector of document.querySelectorAll('[data-language-selector]')) {
    selector.onchange = null;
    selector.addEventListener('change', () => {
      const language = applyFullPageTranslation(selector.value);
      writeV7Storage(v7StorageKeys.language, language);
    });
  }
  for (const link of document.querySelectorAll('[data-full-page-lang]')) {
    link.onclick = (event) => {
      event.preventDefault();
      const language = applyFullPageTranslation(link.dataset.fullPageLang);
      writeV7Storage(v7StorageKeys.language, language);
      for (const selector of document.querySelectorAll('[data-language-selector]')) {
        selector.value = language;
      }
    };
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
initializeDeveloperPortal();
initializeOfficialInviteDialog();
initializeConnectionCenter();
initializeDualDateControls();
initializeAgenda();
initializeV8Contacts();
initializeAmountWords();
initializeV8Languages();
initializeBiometricLock();
loadServerDealSharePolicy();

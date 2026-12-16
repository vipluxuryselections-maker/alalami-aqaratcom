'use strict';

const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
process.env.NODE_ENV = 'test';
process.env.COMPLIANCE_BYPASS_TOKEN = 'test-compliance-bypass-token';
process.env.PLATFORM_ADMIN_TOKEN = 'test-platform-admin-token';
process.env.SUPER_ADMIN_TOKEN = 'test-super-admin-token-with-32-characters';
process.env.DEAL_PLATFORM_SHARE_PERCENT = '50';
process.env.DEAL_OWNER_SHARE_PERCENT = '0';
const { createFlexibleDeal, dealSharePolicy, server: httpServer } = require('./server');

let server;
let baseUrl;

test('V8 interface includes CSP-safe localized collaboration, calendar, amount and contact flows', () => {
  const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
  const serverSource = fs.readFileSync(path.join(__dirname, 'server.js'), 'utf8');
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);

  assert.deepEqual(duplicateIds, []);
  for (const id of [
    'connection-center',
    'connection-participants',
    'connection-summary',
    'connection-dialog-workspace',
    'connection-dialog-details',
    'connection-message-form',
    'connection-chat-log',
    'connection-room-code',
    'connection-room-nudge',
    'connection-pin-details',
    'connection-copy-summary',
    'connection-share-summary',
    'agenda-form',
    'agenda-sync-key',
    'agenda-items',
    'contacts-import-form',
    'contacts-list',
    'deal-signing-date-hijri',
    'office-task-due-hijri',
  ]) {
    assert.ok(ids.includes(id), `Missing V8 element: ${id}`);
  }
  for (const language of ['ar', 'en', 'fr', 'es', 'tr', 'ur', 'zh']) {
    assert.ok(page.includes(`value="${language}"`), `Missing language selector option: ${language}`);
  }
  assert.match(page, /<script src="\/app\.js" defer><\/script>/);
  assert.doesNotMatch(page, /onclick=/i);
  assert.match(serverSource, /app\.get\('\/api\/deals\/share-policy'/);
  assert.match(serverSource, /DEAL_PLATFORM_SHARE_PERCENT/);
  assert.match(serverSource, /DEAL_OWNER_SHARE_PERCENT/);
  for (const helper of [
    'function hijriToGregorianDate',
    'function parseAmountInWords',
    'function parseVCardContacts',
    'function renderAgendaItems',
    'function renderConnectionSummary',
    'function renderConnectionMessages',
  ]) {
    assert.ok(script.includes(helper), `Missing V8 behavior: ${helper}`);
  }
  assert.match(page, /غرفة الحوار والمراسلة السريعة بين الأطراف/);
  assert.match(page, /تثبيت التفاصيل في ملخص الصفقة/);
  assert.match(script, /navigator\.share\(\{ title: 'ملخص الصفقة', text \}\)/);
});

test('V10 page book and smart notification controls are present and wired without inline scripts', () => {
  const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
  const serverSource = fs.readFileSync(path.join(__dirname, 'server.js'), 'utf8');
  for (const id of [
    'flipbook-mode-toggle',
    'flipbook-controls',
    'flipbook-previous',
    'flipbook-next',
    'flipbook-page-range',
    'flipbook-page-indicator',
    'flipbook-page-track',
    'flipbook-swipe-hint',
    'enable-mobile-notifications',
    'notification-enable-center',
    'notification-list',
  ]) {
    assert.match(page, new RegExp(`id="${id}"`), `Missing V10 element: ${id}`);
  }
  for (const title of [
    'الرئيسية والترابط الحي',
    'السوق والبورصة',
    'غرفة الصفقة وتوزيع السعي',
    'المكتب وجدول الأعمال',
    'التواصل والتسويق بالعمولة',
    'حسابي والاشتراكات',
  ]) {
    assert.ok(script.includes(title), `Missing flipbook page: ${title}`);
  }
  for (const behavior of [
    'function initializeFlipbook',
    'function enableSmartNotifications',
    'function notifySmartEvent',
    'function checkAgendaDueNotifications',
    'function areMarketItemsMatching',
    'function matchesMarketNotificationPreferences',
    'function showSmartNotification',
    'function playDealNudgeTone',
    'function showDealRoomNudge',
    'Notification.requestPermission()',
    "touchstart",
    "touchend",
  ]) {
    assert.ok(script.includes(behavior), `Missing V10 behavior: ${behavior}`);
  }
  assert.match(serverSource, /market_listing_created/);
  assert.match(serverSource, /app\.get\('\/api\/deal-dialog\/:roomCode'/);
  assert.match(serverSource, /app\.post\('\/api\/deal-dialog\/:roomCode'/);
  assert.match(serverSource, /app\.get\('\/api\/agenda'/);
  assert.match(serverSource, /app\.post\('\/api\/agenda'/);
  assert.match(serverSource, /app\.patch\('\/api\/agenda\/:id'/);
  assert.match(serverSource, /app\.delete\('\/api\/agenda\/:id'/);
  assert.match(serverSource, /CREATE TABLE IF NOT EXISTS deal_dialog_messages/);
  assert.match(serverSource, /CREATE TABLE IF NOT EXISTS user_agenda_items/);
  assert.match(script, /deal_dialog_update/);
  assert.match(script, /deal_room_nudge/);
  assert.match(script, /const flipbookMode = savedMode === 'book' \|\|\s*\(savedMode !== 'full' && savedViewMode !== 'full'\)/);
  assert.doesNotMatch(script, /aqarat-v10-flipbook-page/);
  assert.match(page, /<details class="advanced-drawer">/);
  assert.match(script, /تنويه تنظيمي: هذا المستند نموذج تنظيمي لتوثيق الاتفاق بين الأطراف/);
  assert.match(script, /Regulatory notice: This document is a template for documenting the agreement between the parties/);
  assert.match(script, /lines\.push\('', regulatoryDocumentDisclaimer, regulatoryDocumentDisclaimerEn\)/);
  assert.match(script, /summary \+= `\\n\\n\$\{regulatoryDocumentDisclaimer\}\\n\$\{regulatoryDocumentDisclaimerEn\}`/);
  assert.match(script, /content\.append\(regulatoryNotice\)/);
  assert.doesNotMatch(page, /onclick=/i);
  assert.doesNotMatch(page, /<script>[\s\S]*<\/script>/);
});

test('live call recording and chat export require room consent and stay local', () => {
  const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
  const serverSource = fs.readFileSync(path.join(__dirname, 'server.js'), 'utf8');
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);

  for (const id of [
    'live-recording-banner',
    'live-recording-consent',
    'live-recording-stop',
    'live-chat-export',
    'connection-chat-export',
  ]) {
    assert.ok(ids.includes(id), `Missing privacy/location control: ${id}`);
  }
  assert.match(page, /يتم تسجيل هذه الجلسة بموافقة الأطراف/);
  assert.match(serverSource, /participants\.every\(\(participantId\)/);
  assert.match(serverSource, /liveRoom\.messages\.length > 500/);
  assert.match(serverSource, /live_recording_stopped/);
  assert.match(script, /new MediaRecorder\(outputStream, recorderOptions\)/);
  assert.match(script, /AlAlami-Meeting-/);
  assert.match(script, /AlAlami-Chat-/);
});

test('GPS capture and local WebAuthn controls are available without overstating protection', () => {
  const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
  const manifest = fs.readFileSync(
    path.join(__dirname, 'android', 'app', 'src', 'main', 'AndroidManifest.xml'),
    'utf8',
  );
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);

  for (const id of ['listing-use-gps', 'listing-gps-status']) {
    assert.ok(ids.includes(id), `Missing location control: ${id}`);
  }
  assert.match(page, /لا يشفّر البيانات ولا يحل محل تسجيل دخول/);
  assert.match(script, /navigator\.credentials\.create/);
  assert.match(script, /navigator\.credentials\.get/);
  assert.match(script, /https:\/\/www\.google\.com\/maps\?q=/);
  assert.match(manifest, /android\.permission\.ACCESS_FINE_LOCATION/);
  assert.match(manifest, /android\.permission\.USE_BIOMETRIC/);
  assert.match(manifest, /android\.hardware\.location\.gps" android:required="false"/);
  assert.match(manifest, /android\.hardware\.fingerprint" android:required="false"/);
});

before(async () => {
  server = httpServer;
  server.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('deal dialogue and agenda routes reject malformed identifiers and missing sync credentials', async () => {
  const invalidDialogueRead = await fetch(`${baseUrl}/api/deal-dialog/short`);
  assert.equal(invalidDialogueRead.status, 400);
  assert.equal((await invalidDialogueRead.json()).code, 'INVALID_ROOM_CODE');

  const invalidDialogueWrite = await fetch(`${baseUrl}/api/deal-dialog/short`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ messageText: 'hello' }),
  });
  assert.equal(invalidDialogueWrite.status, 400);
  assert.equal((await invalidDialogueWrite.json()).code, 'INVALID_DEAL_DIALOG_ENTRY');

  const missingAgendaKey = await fetch(`${baseUrl}/api/agenda`);
  assert.equal(missingAgendaKey.status, 401);
  assert.equal((await missingAgendaKey.json()).code, 'AGENDA_AUTH_REQUIRED');

  const invalidAgendaItem = await fetch(`${baseUrl}/api/agenda`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-agenda-key': 'a'.repeat(64),
    },
    body: JSON.stringify({
      title: 'Invalid period test',
      period: 'decade',
      dueDate: '2026-12-04',
    }),
  });
  assert.equal(invalidAgendaItem.status, 400);
  assert.equal((await invalidAgendaItem.json()).code, 'INVALID_AGENDA_ITEM');

  const invalidAgendaUpdate = await fetch(`${baseUrl}/api/agenda/not-an-id`, {
    method: 'PATCH',
    headers: {
      'content-type': 'application/json',
      'x-agenda-key': 'a'.repeat(64),
    },
    body: JSON.stringify({ completed: true }),
  });
  assert.equal(invalidAgendaUpdate.status, 400);
  assert.equal((await invalidAgendaUpdate.json()).code, 'INVALID_AGENDA_UPDATE');

  const invalidAgendaDelete = await fetch(`${baseUrl}/api/agenda/not-an-id`, {
    method: 'DELETE',
    headers: { 'x-agenda-key': 'a'.repeat(64) },
  });
  assert.equal(invalidAgendaDelete.status, 400);
  assert.equal((await invalidAgendaDelete.json()).code, 'INVALID_AGENDA_ID');
});

test('website assets use same-origin CSP with an allowlisted Cairo font', async () => {
  const pageResponse = await fetch(`${baseUrl}/`);
  const page = await pageResponse.text();
  const scriptResponse = await fetch(`${baseUrl}/app.js`);
  const script = await scriptResponse.text();
  const stylesResponse = await fetch(`${baseUrl}/style.css`);
  const styles = await stylesResponse.text();
  const regionsResponse = await fetch(`${baseUrl}/saudi_regions.js`);
  const regions = await regionsResponse.text();
  const contentSecurityPolicy = pageResponse.headers.get('content-security-policy');

  assert.equal(pageResponse.status, 200);
  assert.match(page, /<script src="\/app\.js" defer><\/script>/);
  assert.match(page, /id="compliance-form"/);
  assert.match(page, /id="chamber-stamp-checkbox"/);
  assert.match(page, /id="custom-saei-flex"/);
  assert.match(page, /id="developer-bypass-checkbox" disabled/);
  assert.match(page, /id="contract-modal"/);
  assert.match(page, /id="accept-contract"/);
  assert.match(page, /id="listing-form"/);
  assert.match(page, /id="home-hub"/);
  assert.match(page, /id="live-clock"/);
  assert.match(page, /<button class="secondary-button" id="broker-create-meeting" type="button">إنشاء اجتماع عبر غرفة WebRTC<\/button>/);
  assert.doesNotMatch(page, /إنشاء اجتماع — غير متاح حالياً/);
  assert.match(page, /id="weather-city"/);
  assert.match(page, /id="weather-location-search"/);
  assert.match(page, /id="listing-location-search"/);
  assert.match(page, /id="staff-section"/);
  assert.match(page, /id="stories-section"/);
  assert.match(page, /id="story-viewer"/);
  assert.match(page, /id="affiliate-section"/);
  assert.match(page, /id="product-form"/);
  assert.match(page, /id="affiliate-referral-form"/);
  assert.match(page, /id="affiliate-partner-name"/);
  assert.match(page, /id="deal-room"/);
  assert.match(page, /class="v7-bottom-nav"/);
  assert.match(page, /id="account-section"/);
  assert.match(page, /id="office-ledger"/);
  assert.match(page, /id="task-manager"/);
  assert.match(page, /id="poster-generator"/);
  assert.match(page, /id="notifications-section"/);
  assert.match(page, /id="conversations-section"/);
  assert.match(page, /id="deal-brokers-body"/);
  assert.match(page, /id="deal-document-editor"/);
  assert.match(page, /id="deal-document-print"/);
  assert.doesNotMatch(page, /(?:deal-room|affiliate-hub)\.js/);
  assert.match(page, /id="invite-contacts"/);
  assert.match(page, /id="live-section"/);
  assert.match(page, /id="panorama-dialog"/);
  assert.match(page, /id="contrast-toggle"/);
  assert.match(page, /id="career-form"/);
  assert.match(page, /id="career-resume"/);
  assert.match(page, /id="listing-text"/);
  assert.match(page, /id="media-drop-zone"/);
  assert.match(page, /id="partners-list"/);
  assert.match(page, /id="mortgage-form"/);
  assert.match(page, /data-market-filter="favorites"/);
  assert.match(page, /value="استثمار"/);
  assert.match(page, /id="listing-results"/);
  assert.match(page, /id="bank-accounts-view"/);
  assert.match(page, /id="contacts-view"/);
  assert.match(page, /تحقق من هوية المستفيد وتفاصيل الدفع/);
  assert.doesNotMatch(page, /onclick=/i);
  assert.doesNotMatch(page, /<script>[\s\S]*<\/script>/);
  assert.ok(contentSecurityPolicy?.includes("script-src 'self'"));
  assert.ok(contentSecurityPolicy?.includes('https://fonts.googleapis.com'));
  assert.ok(contentSecurityPolicy?.includes('https://fonts.gstatic.com'));
  assert.ok(contentSecurityPolicy?.includes('https://api.open-meteo.com'));
  assert.ok(contentSecurityPolicy?.includes('ws:'));
  assert.ok(contentSecurityPolicy?.includes('wss:'));
  assert.ok(contentSecurityPolicy?.includes('blob:'));
  assert.equal(scriptResponse.status, 200);
  assert.equal(stylesResponse.status, 200);
  assert.equal(regionsResponse.status, 200);
  for (const region of [
    'الرياض',
    'مكة المكرمة',
    'المدينة المنورة',
    'القصيم',
    'المنطقة الشرقية',
    'عسير',
    'تبوك',
    'حائل',
    'الحدود الشمالية',
    'جازان',
    'نجران',
    'الباحة',
    'الجوف',
  ]) {
    assert.ok(regions.includes(`name: '${region}'`), `Missing region: ${region}`);
  }
  for (const locality of ['بيشة', 'سبت العلايا', 'تثليث', 'النماص', 'محايل عسير', 'الخرج', 'الدوادمي', 'المجمعة', 'القنفذة', 'الليث', 'ينبع', 'العلا', 'عنيزة', 'الرس', 'الهفوف', 'الجبيل', 'الخبر', 'القطيف', 'حفر الباطن', 'صبيا', 'أبو عريش', 'شرورة', 'بلجرشي', 'القريات']) {
    assert.ok(regions.includes(`'${locality}'`), `Missing example locality: ${locality}`);
  }
  assert.match(styles, /#090d16/i);
  assert.match(script, /بضائع مستوردة/);
  assert.match(script, /\/api\/ledger\/add/);
  assert.match(script, /\/api\/ai\/monitor-chat/);
  assert.match(script, /\/api\/compliance\/validate-deal-flexible/);
  assert.match(script, /draftAcknowledged: true/);
  assert.match(script, /contractModal\.addEventListener/);
  assert.match(script, /\/api\/platform\/info/);
  assert.match(script, /function loadPlatformInfo/);
  assert.match(script, /function analyzeListingText/);
  assert.match(script, /function extractMapCoordinates/);
  assert.match(script, /api\/listing-media/);
  assert.match(script, /live_signal/);
  assert.match(script, /document\.getElementById\('broker-create-meeting'\)\.addEventListener\('click', createLiveRoom\)/);
  assert.match(script, /navigator\.contacts\.select/);
  assert.match(script, /function submitStory/);
  assert.match(script, /function submitAffiliateProduct/);
  assert.match(script, /function updateLiveClock/);
  assert.match(script, /function calculateMortgage/);
  assert.match(script, /function loadPartners/);
  assert.match(script, /function initializeStatusSocket/);
  assert.match(script, /متصل بالخادم السحابي/);
  assert.match(script, /function distributeDealBrokerShares/);
  assert.match(script, /function buildDealDocument/);
  assert.match(script, /function generateAffiliateReferral/);
  assert.match(script, /\/api\/careers\/apply/);
  assert.match(script, /resumeReceived/);
  assert.match(script, /createTextNode/);
  assert.doesNotMatch(script, /\.innerHTML\s*=/);
  assert.doesNotMatch(script, /x-compliance-bypass-token/i);
});

test('careers page has a direct route and returns the application form', async () => {
  const response = await fetch(`${baseUrl}/careers`);
  const page = await response.text();

  assert.equal(response.status, 200);
  assert.match(page, /id="career-form"/);
});

test('staff APIs reject unauthenticated access and protect owner setup', async () => {
  for (const path of [
    '/api/staff/job-applications',
    '/api/staff/requests',
    '/api/staff/listings',
    '/api/staff/crm',
  ]) {
    const response = await fetch(`${baseUrl}${path}`);
    assert.equal(response.status, 401, path);
    assert.equal((await response.json()).code, 'STAFF_AUTH_REQUIRED');
  }

  const missingOwnerToken = await fetch(`${baseUrl}/api/admin/staff-users`);
  assert.equal(missingOwnerToken.status, 401);
  assert.equal((await missingOwnerToken.json()).code, 'SUPER_ADMIN_UNAUTHORIZED');

  const configuredOwner = await fetch(`${baseUrl}/api/admin/staff-users`, {
    headers: { 'x-super-admin-token': 'test-super-admin-token-with-32-characters' },
  });
  assert.equal(configuredOwner.status, 503);
  assert.equal((await configuredOwner.json()).code, 'DATABASE_NOT_CONFIGURED');
});

test('staff creation rejects unsupported privileges before touching the database', async () => {
  const response = await fetch(`${baseUrl}/api/admin/staff-users`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-super-admin-token': 'test-super-admin-token-with-32-characters',
    },
    body: JSON.stringify({
      username: 'reviewer1',
      fullName: 'Reviewer',
      password: 'a-secure-password',
      permissions: { serverSettings: true },
    }),
  });

  assert.equal(response.status, 400);
  assert.equal((await response.json()).success, false);
});

test('VIP stories require valid signed media and expose no client-controlled pin flag', async () => {
  const invalidMedia = await fetch(`${baseUrl}/api/stories`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      creatorName: 'VIP guest',
      caption: 'Story',
      pinned: true,
      media: { name: 'fake.jpg', contentType: 'image/jpeg', data: 'aW52YWxpZA==' },
    }),
  });
  assert.equal(invalidMedia.status, 400);
  assert.equal((await invalidMedia.json()).success, false);

  const invalidPin = await fetch(`${baseUrl}/api/staff/stories/not-a-uuid/pin`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ pinned: true }),
  });
  assert.equal(invalidPin.status, 401);
  assert.equal((await invalidPin.json()).code, 'STAFF_AUTH_REQUIRED');

  const publicFeed = await fetch(`${baseUrl}/api/stories`);
  assert.equal(publicFeed.status, 503);
  assert.equal((await publicFeed.json()).code, 'DATABASE_NOT_CONFIGURED');
});

test('affiliate products require the product-management permission', async () => {
  const missingPermission = await fetch(`${baseUrl}/api/staff/products`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'Product' }),
  });
  assert.equal(missingPermission.status, 401);
  assert.equal((await missingPermission.json()).code, 'STAFF_AUTH_REQUIRED');

  const publicCatalog = await fetch(`${baseUrl}/api/products`);
  assert.equal(publicCatalog.status, 503);
  assert.equal((await publicCatalog.json()).code, 'DATABASE_NOT_CONFIGURED');
});

test('direct VIP story links return the public app shell', async () => {
  const response = await fetch(`${baseUrl}/stories/${'a'.repeat(64)}`);
  const page = await response.text();

  assert.equal(response.status, 200);
  assert.match(page, /id="story-viewer"/);
});

test('live rooms return temporary high-entropy invite credentials', async () => {
  const response = await fetch(`${baseUrl}/api/live/rooms`, { method: 'POST' });
  const data = await response.json();

  assert.equal(response.status, 201);
  assert.equal(data.success, true);
  assert.match(data.roomId, /^[a-f0-9]{64}$/);
  assert.ok(Date.parse(data.expiresAt) > Date.now());
});

test('media uploads validate file content and location coordinates before persistence', async () => {
  const mediaResponse = await fetch(`${baseUrl}/api/listing-media`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: 'Bearer test-media-upload-token',
    },
    body: JSON.stringify({
      listingId: 1,
      files: [{ name: 'image.jpg', contentType: 'image/jpeg', data: 'aW52YWxpZA==' }],
    }),
  });
  assert.equal(mediaResponse.status, 400);
  assert.equal((await mediaResponse.json()).success, false);

  const locationResponse = await fetch(`${baseUrl}/api/ledger/add`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      itemType: 'إعلان',
      title: 'عقار للاختبار',
      assetCategory: 'أرض',
      dealType: 'بيع',
      price: 100,
      location: 'الرياض',
      latitude: 24.7,
    }),
  });
  assert.equal(locationResponse.status, 400);
  assert.equal((await locationResponse.json()).success, false);
});

test('health endpoint reports the API as available', async () => {
  const response = await fetch(`${baseUrl}/api/health`);

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), {
    success: true,
    service: 'aqarat-app-api',
  });
});

test('Socket.IO accepts a public status connection without opening live-room access', async () => {
  const socketUrl = `${baseUrl}/socket.io/?EIO=4&transport=polling`;
  const handshakeResponse = await fetch(`${socketUrl}&t=${Date.now()}`, {
    headers: { origin: baseUrl },
  });
  assert.equal(handshakeResponse.status, 200);
  const handshakePacket = await handshakeResponse.text();
  assert.match(handshakePacket, /^0\{/);
  const sessionId = JSON.parse(handshakePacket.slice(1)).sid;

  const connectResponse = await fetch(`${socketUrl}&sid=${encodeURIComponent(sessionId)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: '40',
  });
  assert.equal(connectResponse.status, 200);

  const namespaceResponse = await fetch(`${socketUrl}&sid=${encodeURIComponent(sessionId)}`);
  assert.equal(namespaceResponse.status, 200);
  assert.match(await namespaceResponse.text(), /^40\{"sid":/);

  await fetch(`${socketUrl}&sid=${encodeURIComponent(sessionId)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: '41',
  });
  await fetch(`${socketUrl}&sid=${encodeURIComponent(sessionId)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: '1',
  });
});

test('Socket.IO rejects a cross-origin status connection not in the allowlist', async () => {
  const socketUrl = `${baseUrl}/socket.io/?EIO=4&transport=polling&t=${Date.now()}`;
  const response = await fetch(socketUrl, {
    headers: { origin: 'https://untrusted.example' },
  });

  assert.ok(response.status >= 400 && response.status < 500);
});

test('career applications require valid data and explicit privacy consent', async () => {
  const invalidBodies = [
    {
      fullName: 'Candidate',
      email: 'candidate@example.com',
      phone: '+966500000000',
      role: 'technology',
      note: 'Experience',
      privacyConsent: false,
    },
    {
      fullName: 'Candidate',
      email: 'not-an-email',
      phone: '+966500000000',
      role: 'technology',
      note: 'Experience',
      privacyConsent: true,
    },
    {
      fullName: 'Candidate',
      email: 'candidate@example.com',
      phone: '+966500000000',
      role: 'technology',
      note: 'Experience',
      resume: {
        name: 'resume.pdf',
        contentType: 'application/pdf',
        data: 'aW52YWxpZA==',
      },
      privacyConsent: true,
    },
  ];

  for (const body of invalidBodies) {
    const response = await fetch(`${baseUrl}/api/careers/apply`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).success, false);
  }
});

test('career application reports unavailable database without claiming a save', async () => {
  const response = await fetch(`${baseUrl}/api/careers/apply`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Candidate',
      email: 'candidate@example.com',
      phone: '+966500000000',
      role: 'technology',
      note: 'Relevant experience',
      privacyConsent: true,
    }),
  });
  const data = await response.json();

  assert.equal(response.status, 503);
  assert.equal(data.success, false);
  assert.equal(data.code, 'DATABASE_NOT_CONFIGURED');
  assert.equal(data.emailNotificationSent, undefined);
});

test('public platform info returns empty defaults without invented financial details', async () => {
  const response = await fetch(`${baseUrl}/api/platform/info`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.deepEqual(data, {
    success: true,
    settings: {
      bankAccounts: [],
      contactNumbers: [],
      socialMedia: {
        twitter: '',
        tiktok: '',
        instagram: '',
        email: '',
      },
    },
  });
});

test('partner directory returns informational entries without claiming affiliation', async () => {
  const response = await fetch(`${baseUrl}/api/partners`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.success, true);
  assert.ok(Array.isArray(data.partners));
  assert.ok(data.partners.some((partner) => partner.name.includes('الهيئة العامة للعقار')));
  assert.ok(data.partners.some((partner) => partner.category === 'بنوك سعودية'));
});

test('platform settings can only be updated with the server-side admin token', async () => {
  const response = await fetch(`${baseUrl}/api/admin/update-settings`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      secretAdminToken: 'test-platform-admin-token',
      newSettings: { contactNumbers: [] },
    }),
  });

  assert.equal(response.status, 403);
  assert.equal((await response.json()).success, false);
});

test('authorized platform settings updates validate fields and are publicly readable', async () => {
  const response = await fetch(`${baseUrl}/api/admin/update-settings`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-platform-admin-token': 'test-platform-admin-token',
    },
    body: JSON.stringify({
      newSettings: {
        bankAccounts: [],
        contactNumbers: [
          { title: 'Support', value: '+966500000000' },
        ],
        socialMedia: {
          twitter: 'https://x.example',
          email: 'support@example.com',
        },
      },
    }),
  });
  const updateData = await response.json();

  assert.equal(response.status, 200);
  assert.equal(updateData.success, true);
  assert.match(updateData.message, /لن تبقى بعد إعادة تشغيله/);

  const infoResponse = await fetch(`${baseUrl}/api/platform/info`);
  const infoData = await infoResponse.json();
  assert.deepEqual(infoData.settings.contactNumbers, [
    { title: 'Support', value: '+966500000000' },
  ]);
  assert.equal(infoData.settings.socialMedia.twitter, 'https://x.example');
  assert.equal(infoData.settings.socialMedia.email, 'support@example.com');

  const clearResponse = await fetch(`${baseUrl}/api/admin/update-settings`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-platform-admin-token': 'test-platform-admin-token',
    },
    body: JSON.stringify({
      newSettings: {
        contactNumbers: [],
        socialMedia: { twitter: '', email: '' },
      },
    }),
  });
  assert.equal(clearResponse.status, 200);
});

test('platform settings reject malformed bank, contact, and social data', async () => {
  for (const newSettings of [
    {
      bankAccounts: [
        {
          bankName: 'Test bank',
          accountName: 'Test account',
          iban: 'SA6210000000000000000000',
        },
      ],
    },
    {
      bankAccounts: [
        {
          bankName: 'Al Rajhi Bank',
          accountName: 'Test account',
          iban: 'SA0000000000000000000000',
        },
      ],
    },
    {
      contactNumbers: [
        { title: 'Support', value: '+966500000000', secret: 'unexpected' },
      ],
    },
    { socialMedia: { twitter: 'http://insecure.example' } },
    { adminToken: 'unexpected' },
  ]) {
    const response = await fetch(`${baseUrl}/api/admin/update-settings`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-platform-admin-token': 'test-platform-admin-token',
      },
      body: JSON.stringify({ newSettings }),
    });

    assert.equal(response.status, 400);
    assert.equal((await response.json()).success, false);
  }
});

test('regulatory action endpoint previews all five options without claiming integration', async () => {
  for (const chosenAction of ['Sell', 'Rent', 'Mortgage', 'Develop', 'Invest']) {
    const response = await fetch(`${baseUrl}/api/regulatory/mega-connect`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        nationalId: '1234567890',
        propertyDeedNumber: 'DEED-TEST',
        chosenAction,
      }),
    });
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.previewOnly, true);
    assert.equal(data.submittedToAuthorities, false);
    assert.equal(data.deedVerified, false);
    assert.equal(data.currentAction, chosenAction);
    assert.equal(data.systemStatus, 'Not_Submitted');
    assert.equal(data.nationalId, undefined);
  }
});

test('regulatory action endpoint rejects malformed identity, deed, and action values', async () => {
  for (const body of [
    { nationalId: '123', propertyDeedNumber: 'DEED-TEST', chosenAction: 'Sell' },
    { nationalId: '1234567890', propertyDeedNumber: '', chosenAction: 'Sell' },
    {
      nationalId: '1234567890',
      propertyDeedNumber: 'DEED-TEST',
      chosenAction: 'toString',
    },
  ]) {
    const response = await fetch(`${baseUrl}/api/regulatory/mega-connect`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

    assert.equal(response.status, 400);
    assert.equal((await response.json()).success, false);
  }
});

test('subscription request does not claim activation after requesting a paid plan', async () => {
  const response = await fetch(`${baseUrl}/api/subscriptions/subscribe`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ userId: 'owner_1', planType: 'monthly' }),
  });
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.plan.price, 99);
  assert.equal(data.subscriptionActivated, false);
  assert.equal(data.paymentRequired, true);
});

test('subscription route rejects unknown plans', async () => {
  const response = await fetch(`${baseUrl}/api/subscriptions/subscribe`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ userId: 'owner_1', planType: 'toString' }),
  });

  assert.equal(response.status, 400);
});

test('each paid subscription plan exposes Tap and direct bank-transfer choices', () => {
  const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');

  for (const plan of ['weekly', 'monthly', 'yearly']) {
    assert.match(page, new RegExp(`data-pay-plan="${plan}"`));
    assert.match(page, new RegExp(`data-copy-plan-iban="${plan}"`));
  }
  assert.match(page, /مدى \/ Apple Pay \/ Visa \/ Mastercard/);
  assert.match(page, /تحويل بنكي مباشر/);
  assert.match(script, /api\/payments\/create-charge/);
  assert.match(script, /api\/payments\/verify/);
});

test('Tap checkout creates a SAR src_all charge and verifies it without activating a subscription', async () => {
  const tapEnvironment = ['TAP_SECRET_KEY', 'TAP_PUBLIC_KEY', 'TAP_MERCHANT_ID'].map(
    (key) => [key, process.env[key]],
  );
  const originalFetch = global.fetch;
  let createPayload;
  const chargeId = 'chg_test_payment_1';
  process.env.TAP_SECRET_KEY = 'test-secret-not-a-real-key';
  process.env.TAP_PUBLIC_KEY = 'test-public-key';
  process.env.TAP_MERCHANT_ID = 'test-merchant';
  global.fetch = async (input, options) => {
    const url = typeof input === 'string' ? input : input.url;
    if (url === 'https://api.tap.company/v2/charges' && options?.method === 'POST') {
      createPayload = JSON.parse(options.body);
      return new Response(
        JSON.stringify({
          id: chargeId,
          transaction: { url: 'https://checkout.tap.company/pay/test' },
        }),
        { status: 201 },
      );
    }
    if (url === `https://api.tap.company/v2/charges/${chargeId}`) {
      return new Response(
        JSON.stringify({
          id: chargeId,
          amount: 29,
          currency: 'SAR',
          status: 'CAPTURED',
          reference: { transaction: createPayload.reference.transaction },
        }),
        { status: 200 },
      );
    }
    return originalFetch(input, options);
  };

  try {
    const configResponse = await fetch(`${baseUrl}/api/payments/config`);
    const config = await configResponse.json();
    assert.deepEqual(config, {
      enabled: true,
      publicKey: 'test-public-key',
      merchantId: 'test-merchant',
    });

    const invalidRequest = await fetch(`${baseUrl}/api/payments/create-charge`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        origin: 'http://localhost:5000',
      },
      body: JSON.stringify({ planType: 'unknown', customer: {} }),
    });
    assert.equal(invalidRequest.status, 400);

    const createResponse = await fetch(`${baseUrl}/api/payments/create-charge`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        origin: 'http://localhost:5000',
      },
      body: JSON.stringify({
        planType: 'weekly',
        customer: {
          name: 'Test Customer',
          email: 'test@example.com',
          phone: '0551234567',
        },
      }),
    });
    const created = await createResponse.json();
    assert.equal(createResponse.status, 201);
    assert.equal(createPayload.amount, 29);
    assert.equal(createPayload.currency, 'SAR');
    assert.deepEqual(createPayload.source, { id: 'src_all' });
    assert.equal(createPayload.customer.phone.number, '551234567');
    assert.equal(createPayload.merchant.id, 'test-merchant');
    assert.equal(created.transaction.url, 'https://checkout.tap.company/pay/test');
    assert.equal(created.subscriptionActivated, false);

    const verifyResponse = await fetch(
      `${baseUrl}/api/payments/verify/${encodeURIComponent(chargeId)}`,
    );
    const verified = await verifyResponse.json();
    assert.equal(verifyResponse.status, 200);
    assert.equal(verified.paid, true);
    assert.equal(verified.subscriptionActivated, false);
    assert.equal(verified.plan.type, 'weekly');
  } finally {
    global.fetch = originalFetch;
    for (const [key, value] of tapEnvironment) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test('flexible deal uses the asset rate and divides broker shares exactly', async () => {
  const deal = createFlexibleDeal({
    assetType: 'realestate_sale',
    price: '1000000',
    brokerIds: ['broker_1', 'broker_2'],
  });
  assert.equal(deal.saeiAmount, 10000);
  assert.equal(deal.platformShare, 5000);
  assert.deepEqual(deal.brokerShares, [
    { brokerId: 'broker_1', amount: 2500 },
    { brokerId: 'broker_2', amount: 2500 },
  ]);
  assert.equal(deal.status, 'awaiting_payment');
  assert.equal(deal.payoutsExecuted, false);

  const response = await fetch(`${baseUrl}/api/deals/create-flexible`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'realestate_sale',
      price: '1000000',
      brokerIds: ['broker_1', 'broker_2'],
    }),
  });
  const data = await response.json();

  assert.equal(response.status, 503);
  assert.equal(data.code, 'DATABASE_NOT_CONFIGURED');
});

test('flexible deal applies the trusted server share policy before splitting brokers', () => {
  const deal = createFlexibleDeal({
    assetType: 'realestate_sale',
    price: '1000000',
    brokerIds: ['broker_1', 'broker_2'],
  }, {
    platformSharePercent: 50,
    ownerSharePercent: 25,
  });

  assert.equal(deal.platformShare, 5000);
  assert.equal(deal.platformSharePercent, 50);
  assert.equal(deal.ownerShare, 2500);
  assert.equal(deal.ownerSharePercent, 25);
  assert.deepEqual(deal.brokerShares, [
    { brokerId: 'broker_1', amount: 1250 },
    { brokerId: 'broker_2', amount: 1250 },
  ]);
  assert.equal(deal.unassignedBrokerShare, 0);
  assert.equal(dealSharePolicy.platformSharePercent, 50);
  assert.equal(dealSharePolicy.ownerSharePercent, 0);
  assert.equal(createFlexibleDeal({
    assetType: 'realestate_sale',
    price: '1000000',
    brokerIds: [],
  }, {
    platformSharePercent: 80,
    ownerSharePercent: 25,
  }), null);
});

test('flexible deal supports a custom saei and reports unassigned broker share', async () => {
  const deal = createFlexibleDeal({
    assetType: 'gold',
    price: 1000,
    customSaeiAmount: '80.25',
    brokerIds: [],
  });
  assert.equal(deal.saeiAmount, 80.25);
  assert.equal(deal.platformShare, 40.13);
  assert.equal(deal.unassignedBrokerShare, 40.12);

  const response = await fetch(`${baseUrl}/api/deals/create-flexible`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'gold',
      price: 1000,
      customSaeiAmount: '80.25',
      brokerIds: [],
    }),
  });
  const data = await response.json();

  assert.equal(response.status, 503);
  assert.equal(data.code, 'DATABASE_NOT_CONFIGURED');
});

test('flexible deal rejects invalid asset types and broker lists', async () => {
  const response = await fetch(`${baseUrl}/api/deals/create-flexible`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'unknown',
      price: 1000,
      brokerIds: ['broker_1', 'broker_1'],
    }),
  });

  assert.equal(response.status, 400);
});

test('office profile refuses to report success without a configured database', async () => {
  const response = await fetch(`${baseUrl}/api/office/profile`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ fullName: 'Test', phone: '+966500000000' }),
  });
  const data = await response.json();

  assert.equal(response.status, 503);
  assert.equal(data.success, false);
  assert.equal(data.code, 'DATABASE_NOT_CONFIGURED');
});

test('ledger accepts custom commercial categories and supported deal purposes', async () => {
  const response = await fetch(`${baseUrl}/api/ledger/add`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      itemType: 'إعلان عقاري',
      title: 'مقر شركة تجاري',
      assetCategory: 'مقر شركة تقنية',
      dealType: 'استثمار',
      price: 2500000,
      area: 1200,
      location: 'الرياض',
      ownerType: 'مالك',
    }),
  });
  const data = await response.json();

  assert.equal(response.status, 503);
  assert.equal(data.success, false);
  assert.equal(data.code, 'DATABASE_NOT_CONFIGURED');
});

test('ledger rejects unsupported deal purposes and overlong custom categories', async () => {
  for (const invalidFields of [
    { dealType: 'تداول' },
    { assetCategory: 'x'.repeat(101) },
  ]) {
    const response = await fetch(`${baseUrl}/api/ledger/add`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        itemType: 'عرض أصل',
        title: 'فرصة تجارية',
        assetCategory: 'مستودع',
        dealType: 'شراء',
        ...invalidFields,
      }),
    });

    assert.equal(response.status, 400);
    assert.equal((await response.json()).success, false);
  }
});

test('ledger does not accept a contact number without explicit privacy consent', async () => {
  const response = await fetch(`${baseUrl}/api/ledger/add`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      itemType: 'إعلان عقاري',
      title: 'إعلان تجريبي',
      assetCategory: 'أراضي',
      dealType: 'بيع',
      contactPhone: '+966500000000',
    }),
  });

  assert.equal(response.status, 400);
  assert.equal((await response.json()).success, false);
});

test('assistant endpoint reports that no AI provider is configured', async () => {
  const response = await fetch(`${baseUrl}/api/ai/assistant`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ prompt: 'أريد نصيحة عقارية' }),
  });
  const data = await response.json();

  assert.equal(response.status, 503);
  assert.equal(data.code, 'AI_ASSISTANT_NOT_CONFIGURED');
});

test('compliance route requires license information and a chamber stamp for metals', async () => {
  const missingLicenseResponse = await fetch(
    `${baseUrl}/api/compliance/validate-deal-flexible`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ assetType: 'gold', price: 10000 }),
    },
  );
  assert.equal(missingLicenseResponse.status, 422);

  const missingStampResponse = await fetch(
    `${baseUrl}/api/compliance/validate-deal-flexible`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        assetType: 'gold',
        price: 10000,
        licenseNumber: 'REG-123',
        chamberOfCommerceStampAttached: false,
      }),
    },
  );
  assert.equal(missingStampResponse.status, 422);
  assert.equal(
    (await missingStampResponse.json()).code,
    'CHAMBER_STAMP_INFORMATION_REQUIRED',
  );
});

test('compliance route accepts documentation for manual review without claiming verification', async () => {
  const response = await fetch(`${baseUrl}/api/compliance/validate-deal-flexible`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'gold',
      price: '10000',
      licenseNumber: 'REG-123',
      chamberOfCommerceStampAttached: true,
    }),
  });
  const data = await response.json();

  assert.equal(response.status, 202);
  assert.equal(data.calculatedSaei, 100);
  assert.equal(data.complianceVerified, false);
  assert.equal(data.manualReviewRequired, true);
  assert.equal(data.isBypassed, false);
  assert.equal(data.draftAcknowledged, false);
});

test('compliance route records draft acknowledgment without claiming a signature', async () => {
  const response = await fetch(`${baseUrl}/api/compliance/validate-deal-flexible`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'gold',
      price: '10000',
      licenseNumber: 'REG-123',
      chamberOfCommerceStampAttached: true,
      draftAcknowledged: true,
    }),
  });
  const data = await response.json();

  assert.equal(response.status, 202);
  assert.equal(data.draftAcknowledged, true);
  assert.equal(data.complianceVerified, false);
  assert.equal(data.manualReviewRequired, true);
});

test('compliance route rejects malformed draft acknowledgment', async () => {
  const response = await fetch(`${baseUrl}/api/compliance/validate-deal-flexible`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'gold',
      price: '10000',
      licenseNumber: 'REG-123',
      chamberOfCommerceStampAttached: true,
      draftAcknowledged: 'yes',
    }),
  });

  assert.equal(response.status, 400);
});

test('compliance route applies the configured real-estate location policy', async () => {
  const response = await fetch(`${baseUrl}/api/compliance/validate-deal-flexible`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'realestate_sale',
      price: 100000,
      userNationality: 'Non-Saudi',
      propertyLocation: 'Makkah',
      licenseNumber: 'LIC-123',
    }),
  });

  assert.equal(response.status, 403);
  assert.equal((await response.json()).code, 'REQUIRES_LEGAL_REVIEW');
});

test('compliance bypass requires its server-side token and remains pending manual review', async () => {
  const payload = {
    assetType: 'realestate_sale',
    price: 100000,
    isSuperDeveloperBypass: true,
  };
  const unauthorizedResponse = await fetch(
    `${baseUrl}/api/compliance/validate-deal-flexible`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    },
  );
  assert.equal(unauthorizedResponse.status, 403);

  const authorizedResponse = await fetch(
    `${baseUrl}/api/compliance/validate-deal-flexible`,
    {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-compliance-bypass-token': 'test-compliance-bypass-token',
      },
      body: JSON.stringify({ ...payload, customSaeiAmount: '123.45' }),
    },
  );
  const data = await authorizedResponse.json();

  assert.equal(authorizedResponse.status, 202);
  assert.equal(data.calculatedSaei, 123.45);
  assert.equal(data.isBypassed, true);
  assert.equal(data.complianceVerified, false);
  assert.equal(data.manualReviewRequired, true);
});

test('compliance route rejects malformed amounts and bypass flags', async () => {
  const response = await fetch(`${baseUrl}/api/compliance/validate-deal-flexible`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'gold',
      price: '1e6',
      isSuperDeveloperBypass: 'true',
    }),
  });

  assert.equal(response.status, 400);
});

test('deal compliance route requires licenses and scrap security-clearance information', async () => {
  const missingLicenseResponse = await fetch(
    `${baseUrl}/api/compliance/validate-deal`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ assetType: 'gold', price: 10000 }),
    },
  );
  assert.equal(missingLicenseResponse.status, 422);
  assert.match(
    (await missingLicenseResponse.json()).requiredLicense,
    /شهادة مطابقة العيار والدمغة/,
  );

  const missingSecurityClearanceResponse = await fetch(
    `${baseUrl}/api/compliance/validate-deal`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        assetType: 'scrap',
        price: 10000,
        licenseNumber: 'LICENSE-1',
        securityClearanceAttached: false,
      }),
    },
  );
  assert.equal(missingSecurityClearanceResponse.status, 422);
  assert.equal(
    (await missingSecurityClearanceResponse.json()).code,
    'SECURITY_CLEARANCE_INFORMATION_REQUIRED',
  );
});

test('deal compliance route records a manual-review request without claiming a signed draft', async () => {
  const response = await fetch(`${baseUrl}/api/compliance/validate-deal`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'scrap',
      price: '10000',
      licenseNumber: 'LICENSE-1',
      securityClearanceAttached: true,
    }),
  });
  const data = await response.json();

  assert.equal(response.status, 202);
  assert.equal(data.calculatedSaei, 200);
  assert.equal(data.complianceStatus, 'pending_manual_review');
  assert.equal(data.complianceVerified, false);
  assert.equal(data.draftStatus, 'not_generated');
  assert.equal(data.contractSigned, false);
  assert.equal(data.communicationUnlocked, false);
  assert.match(data.disclaimer, /لا ينشئ عقداً أو توقيعاً إلكترونياً/);
});

test('deal compliance route sends restricted-location cases for legal review', async () => {
  const response = await fetch(`${baseUrl}/api/compliance/validate-deal`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      assetType: 'realestate_rent',
      price: 100000,
      userNationality: 'Non-Saudi',
      propertyLocation: 'Madinah',
      licenseNumber: 'LICENSE-2',
    }),
  });
  const data = await response.json();

  assert.equal(response.status, 403);
  assert.equal(data.actionRequired, 'MANUAL_LEGAL_REVIEW');
  assert.doesNotMatch(data.message, /تم قفل|تحويل العقد/);
});

test('deal compliance route validates real-estate fields and amount', async () => {
  const missingLocationResponse = await fetch(
    `${baseUrl}/api/compliance/validate-deal`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        assetType: 'realestate_sale',
        price: 100000,
        licenseNumber: 'LICENSE-3',
      }),
    },
  );
  assert.equal(missingLocationResponse.status, 400);

  const invalidPriceResponse = await fetch(
    `${baseUrl}/api/compliance/validate-deal`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        assetType: 'stocks',
        price: 'Infinity',
        licenseNumber: 'LICENSE-4',
      }),
    },
  );
  assert.equal(invalidPriceResponse.status, 400);
});

test('Google Meet route does not return a fabricated meeting link', async () => {
  const response = await fetch(`${baseUrl}/api/meetings/google-meet`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({}),
  });
  const data = await response.json();

  assert.equal(response.status, 501);
  assert.equal(data.success, false);
  assert.equal(data.code, 'GOOGLE_MEET_NOT_CONFIGURED');
  assert.equal(data.meetUrl, undefined);
});

test('chat monitor accepts browser requests from the same origin', async () => {
  const response = await fetch(`${baseUrl}/api/ai/monitor-chat`, {
    method: 'POST',
    headers: {
      origin: baseUrl,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      chatId: 'ROOM_101',
      messageText: 'مرحباً',
      senderId: 'web_client',
    }),
  });

  assert.equal(response.status, 200);
  assert.equal((await response.json()).suspicious, false);
});

test('chat monitor flags configured phrases and reports keyword analysis', async () => {
  const response = await fetch(`${baseUrl}/api/ai/monitor-chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      chatId: 'ROOM_101',
      messageText: 'أرسل لي رقمي للتواصل',
      senderId: 'user_client',
    }),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    success: true,
    analysed: true,
    suspicious: true,
    notifiedDevelopers: 0,
    analysisMethod: 'keyword-match',
  });
});

test('chat monitor rejects missing fields', async () => {
  const response = await fetch(`${baseUrl}/api/ai/monitor-chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chatId: 'ROOM_101', messageText: 'مرحبا' }),
  });

  assert.equal(response.status, 400);
  assert.equal((await response.json()).success, false);
});

test('finance endpoint returns an exact allocation preview without claiming payment', async () => {
  const response = await fetch(`${baseUrl}/api/finance/split-saei-payment`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ dealId: 'DEAL_1', totalSaeiPaid: '1000.25' }),
  });
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.platformAmount, 500.13);
  assert.equal(data.mainBrokerAmount, 300.08);
  assert.equal(data.additionalBrokerAmount, 200.04);
  assert.equal(
    data.platformAmount + data.mainBrokerAmount + data.additionalBrokerAmount,
    data.totalSaeiPaid,
  );
  assert.equal(data.payoutsExecuted, false);
});

test('finance endpoint rejects invalid amounts', async () => {
  const response = await fetch(`${baseUrl}/api/finance/split-saei-payment`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ dealId: 'DEAL_1', totalSaeiPaid: -10 }),
  });

  assert.equal(response.status, 400);
  assert.equal((await response.json()).success, false);
});

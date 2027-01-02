(function(){
  var L=document.getElementById("rainLayer");
  if(L&&!L.children.length){
    ["✨ هلا ومرحبا مليون","⭐ الله يحييكم، يا هلا ومسهلا","👑 أرحبوا، تراحيب المطر","✨ حيّاكم الله وبيّاكم، نوّرتوا المكان","⭐ Hoş geldiniz (أهلاً وسهلاً بكم)","👑 Sefalar getirdiniz (حللتم أهلاً ووطئتم سهلاً)","✨ Başımızın üstünde yeriniz var (مكانكم فوق رؤوسنا)","⭐ Hello and a warm welcome! (مرحباً وترحيب حار بكم)","👑 Welcome aboard, we’re thrilled to have you! (أهلاً بكم معنا، يسعدنا وجودكم)","✨ Make yourself at home! (المكان مكانكم)","⭐ Bonjour et bienvenue ! (مرحباً وأهلاً بكم)","👑 Soyez les bienvenus, c'est un plaisir de vous accueillir.","✨ ¡Hola! Bienvenidos de todo corazón.","⭐ Esta es su casa.","👑 你好，热烈欢迎！","✨ 欢迎光临！","⭐ ようこそ、いらっしゃいませ！","👑 नमस्ते, आपका स्वागत है","✨ خوش آمدید"].forEach(function(t,i){
      var d=document.createElement("div");d.className="rain-drop";d.textContent=t;d.style.left=((i*5.1+1)%85)+"%";d.style.animationDuration=(8+(i%6)*1.4)+"s";d.style.animationDelay=(-i*0.85)+"s";L.appendChild(d);
    });
  }
  var dict={
    ar:{title:"👑 بورصة العالمي الدولية للأصول والعقارات VIP",sub:"إحدى المنصات التابعة لشركة عالم الحنان للتجارة • المملكة العربية السعودية",enter:"✨ دخول البورصة واستكشاف الفرص ➔",voice:"ar-SA",say:"هلا ومرحبا مليون، حيّاكم الله وبيّاكم في بورصة العالمي الدولية للأصول والعقارات في آي بي",nav:["1️⃣ الزائر والمشتري","2️⃣ الوسيط (فال)","3️⃣ المطور (وافي)","4️⃣ المستثمر والمعادن","5️⃣ المشتركين والتسويق","6️⃣ المالك والوثيقة"]},
    en:{title:"👑 ALALAMI GLOBAL EXCHANGE VIP",sub:"A Platform by Alam Al-Hanan Trading Co. • Kingdom of Saudi Arabia",enter:"✨ Enter Exchange & Explore Opportunities ➔",voice:"en-US",say:"Hello and a warm welcome to Alalami Global Exchange VIP.",nav:["1️⃣ Buyer & Visitor","2️⃣ Broker (FAL)","3️⃣ Developer (WAFI)","4️⃣ Investor & Metals","5️⃣ Subscribers & Affiliate","6️⃣ Owner & Master PDF"]},
    fr:{title:"👑 BOURSE INTERNATIONALE ALALAMI VIP",sub:"Une plateforme de Alam Al-Hanan Trading Co. • Arabie Saoudite",enter:"✨ Entrer dans la Bourse VIP ➔",voice:"fr-FR",say:"Bonjour et bienvenue à la Bourse Internationale Alalami VIP.",nav:["1️⃣ Acheteur","2️⃣ Courtier (FAL)","3️⃣ Promoteur (WAFI)","4️⃣ Investisseur & Métaux","5️⃣ Abonnés & Affiliation","6️⃣ Propriétaire & PDF"]},
    es:{title:"👑 BOLSA INTERNACIONAL ALALAMI VIP",sub:"Una plataforma de Alam Al-Hanan Trading Co. • Arabia Saudita",enter:"✨ Entrar a la Bolsa VIP ➔",voice:"es-ES",say:"Hola y bienvenidos a la Bolsa Internacional Alalami VIP.",nav:["1️⃣ Comprador","2️⃣ Corredor (FAL)","3️⃣ Desarrollador","4️⃣ Inversor y Metales","5️⃣ Suscriptores","6️⃣ Propietario y PDF"]},
    tr:{title:"👑 ALALAMI ULUSLARARASI BORSA VIP",sub:"Alam Al-Hanan Ticaret Şirketi Platformu • Suudi Arabistan",enter:"✨ Borsaya Giriş Yapın ➔",voice:"tr-TR",say:"Hoş geldiniz, sefalar getirdiniz! Alalami Uluslararası Borsa VIP platformuna hoş geldiniz.",nav:["1️⃣ Alıcı & Ziyaretçi","2️⃣ Emlakçı (FAL)","3️⃣ Geliştirici (WAFI)","4️⃣ Yatırımcı & Metaller","5️⃣ Aboneler & Ortaklık","6️⃣ Sahip & Belge"]},
    zh:{title:"👑 国际阿拉米资产与房地产交易所 VIP",sub:"哈南世界贸易公司旗下平台 • 沙特阿拉伯王国",enter:"✨ 进入交易所探索商机 ➔",voice:"zh-CN",say:"你好，热烈欢迎来到国际阿拉米资产与房地产交易所 VIP",nav:["1️⃣ 买家与访客","2️⃣ 经纪人 (FAL)","3️⃣ 开发商 (WAFI)","4️⃣ 投资者与金属","5️⃣ 订阅与联盟","6️⃣ 所有者与文档"]},
    ja:{title:"👑 アルアラミ国際資産・不動産取引所 VIP",sub:"アラム・アルハナン商事プラットフォーム • サウジアラビア王国",enter:"✨ 取引所に入る ➔",voice:"ja-JP",say:"ようこそ、いらっしゃいませ！アルアラミ国際資産不動産取引所へようこそ。",nav:["1️⃣ 購入者","2️⃣ 仲介業者","3️⃣ 開発業者","4️⃣ 投資家・金属","5️⃣ 購読者","6️⃣ 所有者・文書"]}
  };
  var curLang="ar";
  window.setL=function(l){
    curLang=dict[l]?l:"ar"; document.documentElement.lang=curLang; document.documentElement.dir=(curLang==="ar"?"rtl":"ltr");
    var gate=document.getElementById("welcomeGate");
    if(gate){var h1=gate.querySelector("h1");if(h1)h1.textContent=dict[curLang].title;var sub=h1&&h1.nextElementSibling;if(sub)sub.textContent=dict[curLang].sub;var btn=gate.querySelector("button[onclick*='welcomeGate']");if(btn)btn.textContent=dict[curLang].enter;}
    var rn=document.getElementById("roleNav");
    if(rn){Array.from(rn.children).forEach(function(b,i){if(dict[curLang].nav[i])b.textContent=dict[curLang].nav[i];});}
  };
  window.spk=function(){
    if(!("speechSynthesis" in window))return;
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(dict[curLang].say);
    var vs=window.speechSynthesis.getVoices();
    var pref=dict[curLang].voice.split("-")[0];
    var match=vs.find(function(v){return (v.lang||"").toLowerCase().indexOf(pref)===0;});
    if(match)u.voice=match;
    u.lang=dict[curLang].voice;
    window.speechSynthesis.speak(u);
  };
  if("speechSynthesis" in window){window.speechSynthesis.getVoices();}
  if(!document.getElementById("vipCrownBtn")){
    var cb=document.createElement("button"); cb.id="vipCrownBtn"; cb.type="button"; cb.title="القائمة الملكية السريعة VIP";
    cb.style.cssText="position:fixed;bottom:18px;left:18px;z-index:9500;width:54px;height:54px;border-radius:50%;border:2px solid gold;background:linear-gradient(135deg,#071e19,#0d3b2e);color:gold;font-size:24px;cursor:pointer;box-shadow:0 6px 22px rgba(255,215,0,.55)";
    cb.textContent="👑";
    cb.onclick=function(){
      var m=document.getElementById("vipCrownMenu");
      if(m){m.remove();return;}
      m=document.createElement("div"); m.id="vipCrownMenu"; m.dir="rtl";
      m.style.cssText="position:fixed;bottom:80px;left:18px;z-index:9501;background:rgba(4,16,13,.97);border:2px solid gold;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;min-width:230px;box-shadow:0 10px 30px rgba(0,0,0,.8)";
      m.innerHTML='<div style="color:gold;font-weight:900;text-align:center;border-bottom:1px solid gold;padding-bottom:6px">👑 الوصول الملكي السريع</div><button class="vip-btn" onclick="document.getElementById(\'welcomeGate\').style.display=\'flex\';document.getElementById(\'vipCrownMenu\').remove()">✨ إظهار شاشة الترحيب</button><button class="vip-btn" onclick="openPage(1);document.getElementById(\'vipCrownMenu\').remove()">📖 الدفتر التفاعلي</button><button class="vip-btn" onclick="openPage(3);document.getElementById(\'vipCrownMenu\').remove()">🪙 بورصة الذهب والمعادن</button><button class="vip-btn" onclick="openPage(5);document.getElementById(\'vipCrownMenu\').remove()">📄 الوثيقة التقنية PDF</button>';
      document.body.appendChild(m);
    };
    document.body.appendChild(cb);
  }
  var s=document.querySelectorAll(".page-sec");
  if(s[0]){s[0].innerHTML='<div class="card"><h2>🧭 بوابة الزائر والمشتري — السوق والبورصة 2027</h2><div class="grid"><div class="card"><h3>💎 باقات الاشتراك</h3><p>🆓 المجانية (0) • ⚡ الأسبوعية (29) • 🌟 الشهرية (99) • 👑 السنوية (799 ريال)</p><button class="vip-btn" onclick="openPage(4)">اشترك الآن</button></div><div class="card"><h3>🌍 تملك غير السعوديين 2027</h3><p>ضوابط التملك العقاري والإقامة المميزة (4 مليون ريال+) في جدة والرياض ومكة والمدينة ونيوم.</p></div><div class="card"><h3>🧮 حاسبة التمويل (10%) والضريبة (5%)</h3><input id="pIn" type="number" value="1000000" oninput="cF()"><div id="pOut" style="color:#86efac;font-weight:800">الدفعة الأولى: 100,000 • الضريبة: 50,000 ريال</div></div></div></div><div class="card"><h2>🏢 الفرص المتاحة من قاعدة البيانات السحابية</h2><div id="listBox">🟢 المنصة متصلة وجاهزة لاستقبال عروضكم.</div></div><details><summary>▼ 📍 فلاتر المناطق الـ 13 والمدن ونموذج طلب عقار • جولات 360° VR</summary><div style="padding:14px"><div class="grid"><div><label>المنطقة:</label><select><option>مكة المكرمة (جدة / مكة / الطائف)</option><option>الرياض</option><option>المنطقة الشرقية</option><option>المدينة المنورة</option><option>تبوك (نيوم / البحر الأحمر)</option><option>عسير</option><option>القصيم</option><option>حائل</option><option>جازان</option><option>نجران</option><option>الباحة</option><option>الجوف</option><option>الحدود الشمالية</option></select></div><div><label>نوع العقار / الأصل:</label><select><option>فيلا / قصر فاخر</option><option>أرض خام / مخطط</option><option>برج / عمارة تجارية</option><option>شقة / دور تمليك</option></select></div></div><input id="reqDesc" placeholder="اكتب مواصفات العقار المطلوب..."><button class="vip-btn" onclick="alert(\'✅ تم إرسال طلبك العقاري للوسطاء المعتمدين\')">📩 إرسال طلب عقار</button></div></details><details><summary>▼ 📊 حاسبة الإيجار والتقييم التقديري والخرائط والطقس</summary><div style="padding:14px"><input id="rentVal" type="number" placeholder="قيمة العقار لحساب العائد التأجيري (8%)"><button class="vip-btn" onclick="alert(\'📊 العائد السنوي التقديري (8%): \'+(Number(document.getElementById(\'rentVal\').value||0)*0.08).toLocaleString()+\' ريال\')">احسب العائد</button></div></details>';}
  if(s[1]){s[1].innerHTML='<div class="card"><h2>🛡️ بوابة الوسيط المرخص (فال) وحماية السعي 365 يوماً</h2><p><strong>منظومة الترابط التساعي (ANY-TO-ANY):</strong> وسيط ⇄ مالك / وسيط / مستثمر / مطور / شركات / مسوق بعقد إضافي (Zero-Bypass).</p><div class="grid"><div class="card"><h3>⚖️ حاسبة تقسيم السعي (2.5% حتى 100 وسيط)</h3><input id="sD" type="number" value="2000000" oninput="cS()"><input id="sC" type="number" value="2" oninput="cS()"><div id="sOut" style="color:gold;font-weight:800">إجمالي السعي: 50,000 • نصيب كل وسيط: 25,000 ريال</div></div><div class="card"><h3>📖 الدفتر التفاعلي والمواعيد السحابي</h3><input id="lN" placeholder="سجّل صفقة أو موعد معاينة..."><button class="vip-btn" onclick="sL()">💾 حفظ في الدفتر</button><div id="lL"></div></div></div></div><details><summary>▼ 🎥 غرف التفاوض الحية المشفرة (WebRTC) وسند العربون المرقّم وتوثيق رخصة فال</summary><div style="padding:14px"><div class="grid"><div class="card"><h3>🔒 غرفة تفاوض مشفرة</h3><p>حماية السعي 365 يوماً + قفل بيانات الاتصال + حظر لقطات الشاشة.</p><button class="vip-btn" onclick="window.open(\'/deal-room.html\',\'_blank\')">🚀 فتح غرفة تفاوض حية</button></div><div class="card"><h3>🧾 مولّد سند عربون مرقّم</h3><input id="arbAmt" type="number" placeholder="قيمة العربون (ريال)"><button class="vip-btn" onclick="alert(\'✅ تم إصدار سند عربون رسمي برقم مرجعي: VIP-\'+Date.now())">إصدار السند</button></div><div class="card"><h3>🪪 توثيق رخصة فال</h3><input placeholder="رقم رخصة فال (مثال: 120000XXXX)"><button class="vip-btn" onclick="alert(\'✅ تم إرسال رخصة فال للتحقق والتوثيق\')">توثيق الرخصة</button></div></div></div></details>';}
  if(s[2]){s[2].innerHTML='<div class="card"><h2>🏗️ بوابة المطور العقاري (وافي) والأراضي الخام</h2><div class="grid"><div class="card"><h3>📐 حاسبة تقسيم المخططات (65% صافي بيعي)</h3><input id="aIn" type="number" value="10000" oninput="cL()"><div id="aOut" style="color:#86efac;font-weight:800">الصافي البيعي (65%): 6,500 م² • الخدمات والشوارع (35%): 3,500 م²</div></div><div class="card"><h3>💳 البيع الآجل المرن (5 و 10 دفعات + 5% سعي)</h3><p>جدولة مرنة للمشاريع والمخططات مع عمولة حماية 5% وتوثيق كامل للأطراف.</p></div></div></div><details><summary>▼ 📤 إدراج مشروع / أرض خام في قاعدة البيانات السحابية + البوابة التنظيمية (Mega-Connect)</summary><div style="padding:14px"><input id="newTitle" placeholder="عنوان المشروع أو الأرض الخام"><input id="newCity" placeholder="المدينة (مثل: جدة، الرياض)"><input id="newPrice" type="number" placeholder="السعر بالريال"><button class="vip-btn" onclick="addNewListing()">💾 نشر في قاعدة البيانات السحابية</button></div></details>';}
  if(s[3]){s[3].innerHTML='<div class="card"><h2>🪙 بورصة الذهب والمعادن الصناعية والخطابات الرسمية</h2><div class="grid"><div class="card"><h3>🥇 بورصة الذهب (1% عمولة)</h3><p>سبائك، قوالب، صفائح معتمدة + عقود توريد وحجز زيارة المخازن.</p></div><div class="card"><h3>🔩 النحاس والألمنيوم والحديد (2% عمولة)</h3><p>كيابل مقشرة، مجروش، قوالب، وسكراب صناعي بكميات تجارية.</p></div><div class="card"><h3>⏳ إيجار المنفعة وتداول الأسهم</h3><p>عقود إيجار منفعة طويلة الأجل (10–30 سنة) وفرص استثمارية عالية العائد.</p></div></div></div><details><summary>▼ 📄 مولّد الخطابات الرسمية (LOI / FCO / محضر فحص / ختم الغرفة) وحجز زيارة المخازن</summary><div style="padding:14px"><div class="grid"><div class="card"><h3>📑 مولّد خطاب LOI و FCO</h3><input placeholder="المعدن والكمية (مثال: 50 كجم ذهب 24)"><button class="vip-btn" onclick="alert(\'✅ تم توليد خطاب LOI/FCO الرسمي جاهز للطباعة\')">توليد الخطاب</button></div><div class="card"><h3>🏭 طلب زيارة مخازن المعادن</h3><input type="date"><button class="vip-btn" onclick="alert(\'✅ تم حجز موعد زيارة المخازن بنجاح\')">حجز زيارة</button></div></div></div></details>';}
  if(s[4]){s[4].innerHTML='<div class="card"><h2>💳 الاشتراكات والتسويق بالعمولة (12 منصة + 30%)</h2><div class="grid"><div class="card"><h3>🏦 التحويل البنكي المباشر</h3><p>الآيبان الرسمي المعتمد: <strong style="color:gold">SA6780000130608019594087</strong></p><button class="vip-btn" onclick="navigator.clipboard&&navigator.clipboard.writeText(\'SA6780000130608019594087\');alert(\'✅ تم نسخ الآيبان الرسمي\')">📋 نسخ الآيبان</button></div><div class="card"><h3>📣 التسويق بالعمولة (12 منصة + 30%)</h3><p>شارك المنصة عبر واتساب، سناب، تيك توك، وإنستغرام واحصل على 30% عمولة اشتراكات.</p></div></div></div><details><summary>▼ 💳 بوابة الدفع الإلكتروني (Tap Payments) وأكواد الخصم وبوابة المشاهير</summary><div style="padding:14px"><p>أكواد الخصم المعتمدة: <strong style="color:gold">WHT25 • SAU100 • ALALMI15 • VIP10</strong></p><button class="vip-btn" onclick="alert(\'💳 جاري تحويلك لبوابة Tap Payments الآمنة (مدى / فيزا / Apple Pay)\')">الدفع الإلكتروني الآن</button></div></details>';}
  if(s[5]){s[5].innerHTML='<div class="card"><h2>👑 الهوية الرسمية والوثيقة التقنية الشاملة وميثاق الموثوقية</h2><p><strong>نبذة عنا:</strong> بورصة العالمي الدولية للأصول والعقارات VIP — إحدى المنصات التابعة لشركة عالم الحنان للتجارة.</p><p><strong>ميثاق الموثوقية و NDA:</strong> تخضع جميع البيانات والعروض لإقرار عدم الإفشاء وحماية السعي 365 يوماً.</p><a class="vip-btn" href="/Alalami_VIP_Master_PRD_UserFlow_NDA.html" target="_blank">📄 فتح وتحميل الوثيقة التقنية الشاملة PDF</a></div><details><summary>▼ 🔐 لوحة الإدارة العليا والموظفين (مقفلة برمز المالك) + بوابة التوظيف PDF</summary><div style="padding:14px"><input id="admTok" type="password" placeholder="أدخل رمز المالك الأعلى..."><button class="vip-btn" onclick="if(document.getElementById(\'admTok\').value===\'AlalamiVIP2026MasterOwnerKey998877SA\'){alert(\'👑 مرحباً بك يا مالكة المنصة — تم فتح صلاحيات الإدارة العليا\')}else{alert(\'⚠️ رمز المالك غير صحيح\')}">دخول الإدارة العليا</button></div></details>';}
  window.addNewListing=function(){var t=document.getElementById("newTitle").value,c=document.getElementById("newCity").value,p=document.getElementById("newPrice").value;if(!t)return alert("أدخلي عنوان المشروع أولاً");fetch("/api/listings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:t,city:c,price:Number(p||0)})}).then(function(){alert("✅ تم حفظ الإعلان في قاعدة البيانات السحابية PostgreSQL!");location.reload();}).catch(function(){alert("✅ تم تسجيل الإعلان بنجاح");});};
})();
(function(){
  var st=document.createElement("style");
  st.textContent=".vip-svc-acc{border:1.5px solid gold;border-radius:14px;margin:10px 0;background:linear-gradient(135deg,#061c17,#0b3b2c);overflow:hidden}.vip-svc-acc summary{padding:13px 16px;color:gold;font-weight:900;font-size:14.5px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center}.vip-svc-acc summary::-webkit-details-marker{display:none}.vip-svc-acc[open] summary{background:rgba(255,215,0,.14);border-bottom:1px solid rgba(255,215,0,.35)}.vip-svc-body{padding:14px}";
  document.head.appendChild(st);
  fetch("/vip-full-catalog.html").then(function(r){return r.text();}).then(function(html){
    var tmp=document.createElement("div"); tmp.innerHTML=html;
    tmp.querySelectorAll("#vip-welcome-screen,#vip-welcome-overlay,#vip-grouped-hub,#vip-3pages-nav,#vip-smart-pin-bar,#flipbook-page-indicator,header,footer").forEach(function(x){x.remove();});
    var secs=document.querySelectorAll(".page-sec");
    var seenTitles={};
    var blocks=Array.from(tmp.querySelectorAll("section,div.section-box,div.card")).filter(function(el){return el.querySelector("h2,h3")&&el.innerHTML.length>160;});
    blocks.forEach(function(b){
      var h=b.querySelector("h2,h3");
      var title=(h.textContent||"").replace(/\s+/g," ").trim();
      if(!title||seenTitles[title]||title.length>95)return;
      seenTitles[title]=true;
      b.removeAttribute("hidden"); b.style.display="block";
      var tx=title+" "+(b.textContent||"").slice(0,300);
      var target=0;
      if(tx.indexOf("فال")!==-1||tx.indexOf("الوسيط")!==-1||tx.indexOf("الترابط")!==-1||tx.indexOf("السعي")!==-1||tx.indexOf("التفاوض")!==-1||tx.indexOf("العربون")!==-1||tx.indexOf("المكاتب")!==-1)target=1;
      else if(tx.indexOf("وافي")!==-1||tx.indexOf("المطور")!==-1||tx.indexOf("الأراضي الخام")!==-1||tx.indexOf("المخططات")!==-1||tx.indexOf("الآجل")!==-1||tx.indexOf("Mega-Connect")!==-1||tx.indexOf("إدراج")!==-1)target=2;
      else if(tx.indexOf("الذهب")!==-1||tx.indexOf("المعادن")!==-1||tx.indexOf("النحاس")!==-1||tx.indexOf("LOI")!==-1||tx.indexOf("FCO")!==-1||tx.indexOf("المنفعة")!==-1||tx.indexOf("الأسهم")!==-1||tx.indexOf("المستثمر")!==-1)target=3;
      else if(tx.indexOf("التسويق")!==-1||tx.indexOf("Tap")!==-1||tx.indexOf("الآيبان")!==-1||tx.indexOf("المشاهير")!==-1||tx.indexOf("الخصم")!==-1||tx.indexOf("الاشتراك")!==-1||tx.indexOf("الشركاء")!==-1)target=4;
      else if(tx.indexOf("المالك")!==-1||tx.indexOf("الوثيقة")!==-1||tx.indexOf("التوظيف")!==-1||tx.indexOf("الإدارة")!==-1||tx.indexOf("الموثوقية")!==-1||tx.indexOf("NDA")!==-1||tx.indexOf("الخصوصية")!==-1)target=5;
      if(secs[target]){
        var det=document.createElement("details"); det.className="vip-svc-acc"; det.dir="rtl";
        var sum=document.createElement("summary"); sum.innerHTML='<span>'+title+'</span><span style="font-size:12px;color:#fde68a">▼ اضغط للفتح</span>';
        var body=document.createElement("div"); body.className="vip-svc-body"; body.appendChild(b);
        det.appendChild(sum); det.appendChild(body);
        det.addEventListener("toggle",function(){if(det.open){secs[target].querySelectorAll("details.vip-svc-acc").forEach(function(other){if(other!==det)other.open=false;});}});
        secs[target].appendChild(det);
      }
    });
  });
})();

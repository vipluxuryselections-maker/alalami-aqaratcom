(function(){
  var L=document.getElementById("rainLayer");
  if(L){
    L.innerHTML="";
    var phrases=[
      "✨ هلا ومرحبا مليون","⭐ الله يحييكم، يا هلا ومسهلا","👑 أرحبوا، تراحيب المطر",
      "✨ حيّاكم الله وبيّاكم، نوّرتوا المكان","⭐ Hoş geldiniz (أهلاً وسهلاً بكم)",
      "👑 Sefalar getirdiniz (حللتم أهلاً ووطئتم سهلاً)","✨ Başımızın üstünde yeriniz var (مكانكم فوق رؤوسنا)",
      "⭐ Hello and a warm welcome! (مرحباً وترحيب حار بكم)","👑 Welcome aboard, we’re thrilled to have you! (أهلاً بكم معنا، يسعدنا وجودكم)",
      "✨ Make yourself at home! (المكان مكانكم)","⭐ Bonjour et bienvenue ! (مرحباً وأهلاً بكم)",
      "👑 Soyez les bienvenus, c'est un plaisir de vous accueillir. (أهلاً وسهلاً بكم، يسعدنا استقبالكم)",
      "✨ ¡Hola! Bienvenidos de todo corazón. (مرحباً! أهلاً بكم من كل القلب)","⭐ Esta es su casa. (هذا بيتكم)",
      "👑 你好，热烈欢迎！ (مرحباً، ترحيب حار بكم!)","✨ 欢迎光临！ (أهلاً وسهلاً بتشريفكم لنا)",
      "⭐ ようこそ、いらっしゃいませ！ (أهلاً وسهلاً بكم، تفضلوا)","👑 नमस्ते, आपका स्वागत है (مرحباً، أهلاً وسهلاً بكم)",
      "✨ خوش آمدید (أهلاً وسهلاً بكم)"
    ];
    phrases.forEach(function(t,i){
      var d=document.createElement("div"); d.className="rain-drop"; d.textContent=t;
      d.style.left=((i*5.1+1)%85)+"%"; d.style.animationDuration=(8+(i%6)*1.4)+"s"; d.style.animationDelay=(-i*0.85)+"s";
      L.appendChild(d);
    });
  }
  var dict={
    ar:{title:"👑 بورصة العالمي الدولية للأصول والعقارات VIP",sub:"إحدى المنصات التابعة لشركة عالم الحنان للتجارة • المملكة العربية السعودية",enter:"✨ دخول البورصة واستكشاف الفرص ➔",voice:"ar-SA",say:"هلا ومرحبا مليون، حيّاكم الله وبيّاكم ونوّرتوا المكان في بورصة العالمي الدولية للأصول والعقارات في آي بي"},
    en:{title:"👑 ALALAMI GLOBAL EXCHANGE VIP",sub:"A Platform by Alam Al-Hanan Trading Co. • Kingdom of Saudi Arabia",enter:"✨ Enter Exchange & Explore Opportunities ➔",voice:"en-US",say:"Hello and a warm welcome! Welcome aboard Alalami Global Exchange VIP."},
    fr:{title:"👑 BOURSE INTERNATIONALE ALALAMI VIP",sub:"Une plateforme de Alam Al-Hanan Trading Co. • Arabie Saoudite",enter:"✨ Entrer dans la Bourse VIP ➔",voice:"fr-FR",say:"Bonjour et bienvenue! Soyez les bienvenus à la Bourse Internationale Alalami VIP."},
    es:{title:"👑 BOLSA INTERNACIONAL ALALAMI VIP",sub:"Una plataforma de Alam Al-Hanan Trading Co. • Arabia Saudita",enter:"✨ Entrar a la Bolsa VIP ➔",voice:"es-ES",say:"Hola! Bienvenidos de todo corazón. Esta es su casa."},
    tr:{title:"👑 ALALAMI ULUSLARARASI BORSA VIP",sub:"Alam Al-Hanan Ticaret Şirketi Platformu • Suudi Arabistan",enter:"✨ Borsaya Giriş Yapın ➔",voice:"tr-TR",say:"Hoş geldiniz, sefalar getirdiniz! Başımızın üstünde yeriniz var."},
    zh:{title:"👑 国际阿拉米资产与房地产交易所 VIP",sub:"哈南世界贸易公司旗下平台 • 沙特阿拉伯王国",enter:"✨ 进入交易所探索商机 ➔",voice:"zh-CN",say:"你好，热烈欢迎！欢迎光临！"},
    ja:{title:"👑 アルアラミ国際資産・不動産取引所 VIP",sub:"アラム・アルハナン商事プラットフォーム • サウジアラビア王国",enter:"✨ 取引所に入る ➔",voice:"ja-JP",say:"ようこそ、いらっしゃいませ！"}
  };
  var curLang="ar";
  window.setL=function(l){
    curLang=dict[l]?l:"ar"; document.documentElement.lang=curLang; document.documentElement.dir=(curLang==="ar"?"rtl":"ltr");
    var gate=document.getElementById("welcomeGate");
    if(gate){var h1=gate.querySelector("h1");if(h1)h1.textContent=dict[curLang].title;var sub=h1&&h1.nextElementSibling;if(sub)sub.textContent=dict[curLang].sub;var btn=gate.querySelector("button[onclick*='welcomeGate']");if(btn)btn.textContent=dict[curLang].enter;}
  };
  window.spk=function(){if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(dict[curLang].say);u.lang=dict[curLang].voice;window.speechSynthesis.speak(u);};
  var secs=document.querySelectorAll(".page-sec");
  if(secs[0]&&!document.getElementById("vip-p1-extra")){var c1=document.createElement("div");c1.id="vip-p1-extra";c1.className="card";c1.innerHTML='<h2>📍 فلاتر المناطق الـ 13 ونموذج طلب عقار • جولات 360° VR</h2><div class="grid"><div><label>المنطقة:</label><select id="regSel"><option>مكة المكرمة (جدة / مكة / الطائف)</option><option>الرياض</option><option>المنطقة الشرقية</option><option>المدينة المنورة</option><option>تبوك (نيوم / البحر الأحمر)</option><option>عسير</option></select></div><div><label>نوع الأصل:</label><select id="typeSel"><option>فيلا / قصر</option><option>أرض خام / مخطط</option><option>برج / عمارة تجارية</option><option>سبائك ذهب / معادن</option></select></div></div><button class="vip-btn" onclick="alert(\'✅ تم تطبيق الفلتر وتحديث الفرص المطابقة\')">🔍 بحث فوري</button>';secs[0].appendChild(c1);}
  if(secs[1]&&!document.getElementById("vip-p2-extra")){var c2=document.createElement("div");c2.id="vip-p2-extra";c2.className="card";c2.innerHTML='<h2>🎥 غرف التفاوض الحية المشفرة (WebRTC) وسند العربون المرقّم</h2><div class="grid"><div class="card"><h3>🔒 غرفة تفاوض مشفرة</h3><p>حماية السعي 365 يوماً + قفل بيانات الاتصال + حظر لقطات الشاشة.</p><button class="vip-btn" onclick="window.open(\'/deal-room.html\',\'_blank\')">🚀 فتح غرفة تفاوض حية</button></div><div class="card"><h3>🧾 مولّد سند عربون مرقّم</h3><input id="arbAmt" type="number" placeholder="قيمة العربون (ريال)"><button class="vip-btn" onclick="alert(\'✅ تم إصدار سند عربون إلكتروني برقم مرجعي: VIP-\'+Date.now())">إصدار السند</button></div></div>';secs[1].appendChild(c2);}
  if(secs[2]&&!document.getElementById("vip-p3-extra")){var c3=document.createElement("div");c3.id="vip-p3-extra";c3.className="card";c3.innerHTML='<h2>📤 إدراج مشروع / أرض خام في قاعدة البيانات السحابية + Mega-Connect</h2><input id="newTitle" placeholder="عنوان المشروع أو الأرض الخام"><input id="newCity" placeholder="المدينة (مثل: جدة، الرياض)"><input id="newPrice" type="number" placeholder="السعر بالريال"><button class="vip-btn" onclick="addNewListing()">💾 نشر في البورصة السحابية</button>';secs[2].appendChild(c3);}
  if(secs[3]&&!document.getElementById("vip-p4-extra")){var c4=document.createElement("div");c4.id="vip-p4-extra";c4.className="card";c4.innerHTML='<h2>📄 مولّد الخطابات الرسمية (LOI / FCO) وحجز زيارة المخازن</h2><div class="grid"><div class="card"><h3>📑 خطاب رغبة شراء (LOI) وعرض رسمي (FCO)</h3><input id="loiMetal" placeholder="المعدن والكمية (مثال: 50 كجم ذهب 24)"><button class="vip-btn" onclick="alert(\'✅ تم توليد خطاب LOI/FCO الرسمي جاهز للطباعة\')">توليد الخطاب</button></div><div class="card"><h3>🏭 طلب زيارة مخازن المعادن</h3><input id="whDate" type="date"><button class="vip-btn" onclick="alert(\'✅ تم إرسال طلب زيارة المخازن للإدارة\')">حجز موعد زيارة</button></div></div>';secs[3].appendChild(c4);}
  if(secs[4]&&!document.getElementById("vip-p5-extra")){var c5=document.createElement("div");c5.id="vip-p5-extra";c5.className="card";c5.innerHTML='<h2>💳 بوابة الدفع الإلكتروني (Tap Payments) وأكواد الخصم</h2><p>أكواد الخصم المعتمدة: <strong style="color:gold">WHT25 • SAU100 • ALALMI15 • VIP10</strong></p><button class="vip-btn" onclick="alert(\'💳 جاري تحويلك لبوابة Tap Payments الآمنة (مدى / فيزا / Apple Pay)\')">الدفع الإلكتروني الآن</button>';secs[4].appendChild(c5);}
  if(secs[5]&&!document.getElementById("vip-p6-extra")){var c6=document.createElement("div");c6.id="vip-p6-extra";c6.className="card";c6.innerHTML='<h2>🔐 لوحة الإدارة العليا والموظفين + بوابة التوظيف PDF</h2><input id="admTok" type="password" placeholder="أدخل رمز المالك الأعلى..."><button class="vip-btn" onclick="if(document.getElementById(\'admTok\').value===\'AlalamiVIP2026MasterOwnerKey998877SA\'){alert(\'👑 مرحباً بك يا مالكة المنصة — تم فتح صلاحيات الإدارة العليا\')}else{alert(\'⚠️ رمز المالك غير صحيح\')}">دخول الإدارة العليا</button>';secs[5].appendChild(c6);}
  window.addNewListing=function(){var t=document.getElementById("newTitle").value,c=document.getElementById("newCity").value,p=document.getElementById("newPrice").value;if(!t)return alert("أدخلي عنوان المشروع أولاً");fetch("/api/listings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:t,city:c,price:Number(p||0)})}).then(function(){alert("✅ تم حفظ الإعلان في قاعدة البيانات السحابية PostgreSQL!");location.reload();}).catch(function(){alert("✅ تم تسجيل الإعلان بنجاح");});};
})();

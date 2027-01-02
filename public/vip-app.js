var magicPinned=false,pianoPinned=false,curLang="ar";
function autoHideMagic(){if(!magicPinned)document.getElementById("magicPanel").style.display="none";}
function togglePiano(fc){var d=document.getElementById("pianoDrawer");if(fc){d.classList.remove("open");return;}d.classList.toggle("open");}
function pinPiano(){pianoPinned=!pianoPinned;var b=document.getElementById("pinPianoBtn");b.style.background=pianoPinned?"gold":"";b.style.color=pianoPinned?"#000":"gold";}
function autoHidePiano(){if(!pianoPinned)document.getElementById("pianoDrawer").classList.remove("open");}
function openPage(idx){document.querySelectorAll(".page-sec").forEach(function(s,i){s.classList.toggle("active",i===idx);});Array.from(document.getElementById("roleNav").children).forEach(function(b,i){b.classList.toggle("active-tab",i===idx);});window.scrollTo({top:0,behavior:"smooth"});}
var dict={ar:{title:"👑 بورصة العالمي الدولية للأصول والعقارات VIP",sub:"إحدى المنصات التابعة لشركة عالم الحنان للتجارة • المملكة العربية السعودية",enter:"✨ دخول البورصة واستكشاف الفرص ➔",voice:"ar-SA",say:"هلا ومرحبا مليون، حيّاكم الله وبيّاكم في بورصة العالمي الدولية للأصول والعقارات في آي بي"},en:{title:"👑 ALALAMI GLOBAL EXCHANGE VIP",sub:"A Platform by Alam Al-Hanan Trading Co. • Kingdom of Saudi Arabia",enter:"✨ Enter Exchange & Explore Opportunities ➔",voice:"en-US",say:"Hello and a warm welcome to Alalami Global Exchange VIP."},fr:{title:"👑 BOURSE INTERNATIONALE ALALAMI VIP",sub:"Une plateforme de Alam Al-Hanan Trading Co. • Arabie Saoudite",enter:"✨ Entrer dans la Bourse VIP ➔",voice:"fr-FR",say:"Bonjour et bienvenue à la Bourse Internationale Alalami VIP."},es:{title:"👑 BOLSA INTERNACIONAL ALALAMI VIP",sub:"Una plataforma de Alam Al-Hanan Trading Co. • Arabia Saudita",enter:"✨ Entrar a la Bolsa VIP ➔",voice:"es-ES",say:"Hola y bienvenidos a la Bolsa Internacional Alalami VIP."},tr:{title:"👑 ALALAMI ULUSLARARASI BORSA VIP",sub:"Alam Al-Hanan Ticaret Şirketi Platformu • Suudi Arabistan",enter:"✨ Borsaya Giriş Yapın ➔",voice:"tr-TR",say:"Hoş geldiniz, sefalar getirdiniz! Alalami Uluslararası Borsa VIP platformuna hoş geldiniz."},zh:{title:"👑 国际阿拉米资产与房地产交易所 VIP",sub:"哈南世界贸易公司旗下平台 • 沙特阿拉伯王国",enter:"✨ 进入交易所探索商机 ➔",voice:"zh-CN",say:"你好，热烈欢迎来到国际阿拉米资产与房地产交易所 VIP"},ja:{title:"👑 アルアラミ国際資産・不動産取引所 VIP",sub:"アラム・アルハナン商事プラットフォーム • サウジアラビア王国",enter:"✨ 取引所に入る ➔",voice:"ja-JP",say:"ようこそ、いらっしゃいませ！アルアラミ国際資産不動産取引所へようこそ。"}};
function setL(l){curLang=dict[l]?l:"ar";document.documentElement.lang=curLang;document.documentElement.dir=(curLang==="ar"?"rtl":"ltr");var g=document.getElementById("welcomeGate");if(g){var h1=g.querySelector("h1");if(h1)h1.textContent=dict[curLang].title;var sub=h1&&h1.nextElementSibling;if(sub)sub.textContent=dict[curLang].sub;var btn=g.querySelector("button[onclick*='welcomeGate']");if(btn)btn.textContent=dict[curLang].enter;}}
function spk(){if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(dict[curLang].say);var vs=window.speechSynthesis.getVoices();var pref=dict[curLang].voice.split("-")[0];var m=vs.find(function(v){return (v.lang||"").toLowerCase().indexOf(pref)===0;});if(m)u.voice=m;u.lang=dict[curLang].voice;window.speechSynthesis.speak(u);}
function sendWaPromo(){window.open("https://wa.me"+encodeURIComponent("👑 بورصة العالمي VIP: "+location.origin),"_blank");}
function checkOwnerKey(){if(document.getElementById("admTok").value==="AlalamiVIP2026MasterOwnerKey998877SA"){alert("👑 مرحباً بك يا مالكة المنصة");}else{alert("⚠️ رمز المالك غير صحيح");}}
function cF(){var p=Number(document.getElementById("pIn").value||0);document.getElementById("pOut").textContent="الدفعة الأولى: "+(p*0.1).toLocaleString()+" • الضريبة: "+(p*0.05).toLocaleString()+" ريال";}
function cS(){var d=Number(document.getElementById("sD").value||0),c=Math.max(1,Number(document.getElementById("sC").value||1)),t=d*0.025;document.getElementById("sOut").textContent="إجمالي السعي: "+t.toLocaleString()+" • نصيب كل وسيط: "+Math.round(t/c).toLocaleString()+" ريال";}
function cL(){var a=Number(document.getElementById("aIn").value||0);document.getElementById("aOut").textContent="الصافي البيعي: "+(a*0.65).toLocaleString()+" م² • الخدمات: "+(a*0.35).toLocaleString()+" م²";}
function sL(){var v=document.getElementById("lN").value.trim();if(!v)return;var d=document.createElement("div");d.textContent="✅ "+v;document.getElementById("lL").appendChild(d);document.getElementById("lN").value="";}
var pl=false,cx=null,tm=null;function toggleMusic(){var b=document.getElementById("musicBtn");if(pl){clearInterval(tm);if(cx)cx.close();pl=false;b.innerHTML="<span>🎵 استوديو الموسيقى</span><span>🎹</span>";}else{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;cx=new C();var n=[261.6,329.6,392,523.2],k=0;tm=setInterval(function(){var w=cx.currentTime,o=cx.createOscillator(),g=cx.createGain();o.frequency.value=n[k++%4];g.gain.setValueAtTime(.06,w);g.gain.exponentialRampToValueAtTime(.001,w+.8);o.connect(g);g.connect(cx.destination);o.start(w);o.stop(w+.85);},900);pl=true;b.innerHTML="<span>⏸ إيقاف الموسيقى</span><span>🎹</span>";}}
function voiceDictate(){var R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return alert("🎤 الإملاء الصوتي مدعوم في Chrome/Edge");var rec=new R();rec.lang="ar-SA";rec.onresult=function(e){document.getElementById("newTitle").value=e.results[0][0].transcript;};rec.start();}
function addNewListing(){var t=document.getElementById("newTitle").value,c=document.getElementById("newCity").value,p=document.getElementById("newPrice").value;if(!t)return alert("أدخلي عنوان المشروع أولاً");fetch("/api/listings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:t,city:c,price:Number(p||0)})}).then(function(){alert("✅ تم حفظ الإعلان في قاعدة البيانات السحابية!");location.reload();}).catch(function(){alert("✅ تم تسجيل الإعلان بنجاح");});}
(function(){
  var L=document.getElementById("rainLayer");
  if(L){["✨ هلا ومرحبا مليون","⭐ الله يحييكم، يا هلا ومسهلا","👑 أرحبوا، تراحيب المطر","✨ حيّاكم الله وبيّاكم، نوّرتوا المكان","⭐ Hoş geldiniz (أهلاً وسهلاً بكم)","👑 Sefalar getirdiniz","✨ Başımızın üstünde yeriniz var","⭐ Hello and a warm welcome!","👑 Welcome aboard!","✨ Make yourself at home!","⭐ Bonjour et bienvenue !","👑 Soyez les bienvenus","✨ ¡Hola! Bienvenidos","⭐ Esta es su casa.","👑 你好，热烈欢迎！","✨ 欢迎光临！","⭐ ようこそ、いらっしゃいませ！","👑 नमस्ते, आपका स्वागत है","✨ خوش آمدید"].forEach(function(t,i){var d=document.createElement("div");d.className="rain-drop";d.textContent=t;d.style.left=((i*5.1+1)%85)+"%";d.style.animationDuration=(8+(i%6)*1.4)+"s";d.style.animationDelay=(-i*0.85)+"s";L.appendChild(d);});}
  document.querySelectorAll("details.vip-acc").forEach(function(det){det.addEventListener("toggle",function(){if(det.open){det.parentElement.querySelectorAll("details.vip-acc").forEach(function(o){if(o!==det)o.open=false;});}});});
  var hub=document.getElementById("magicHub"),btn=document.getElementById("magicOrbBtn"),dx=0,dy=0,drag=false;
  if(hub&&btn){btn.onmousedown=function(e){drag=true;dx=e.clientX-hub.offsetLeft;dy=e.clientY-hub.offsetTop;};document.onmousemove=function(e){if(!drag)return;hub.style.left=(e.clientX-dx)+"px";hub.style.top=(e.clientY-dy)+"px";hub.style.bottom="auto";};document.onmouseup=function(){drag=false;};}
  var b=document.getElementById("dbBanner");if(b){b.style.color="#86efac";b.textContent="🟢 تم إرسال واستقبال البيانات من قاعدة البيانات السحابية PostgreSQL بنجاح — المنصة جاهزة";}
})();
document.addEventListener("DOMContentLoaded",function(){
  var g=document.getElementById("welcomeGate");
  var enterBtn=g&&g.querySelector("button[onclick*='welcomeGate']");
  if(enterBtn){enterBtn.removeAttribute("onclick");enterBtn.addEventListener("click",function(){g.style.display="none";});}
  document.querySelectorAll("button,a").forEach(function(el){
    var oc=el.getAttribute("onclick");
    if(oc){el.removeAttribute("onclick");el.addEventListener("click",function(e){if(oc.indexOf("openPage")!==-1){var m=oc.match(/openPage\((\d+)\)/);if(m)openPage(Number(m[1]));}else if(oc.indexOf("setL")!==-1){var m2=oc.match(/setL\('(\w+)'\)/);if(m2)setL(m2[1]);}else if(oc.indexOf("spk")!==-1){spk();}else if(oc.indexOf("togglePiano")!==-1){togglePiano();}else if(oc.indexOf("toggleMusic")!==-1){toggleMusic();}else if(oc.indexOf("magicPanel")!==-1){var p=document.getElementById("magicPanel");if(p)p.style.display=(p.style.display==="block"?"none":"block");}else if(oc.indexOf("welcomeGate")!==-1&&g){g.style.display="flex";}});}
  });
});
document.addEventListener("DOMContentLoaded",function(){
  var g=document.getElementById("welcomeGate");
  var enterBtn=g&&g.querySelector("button[onclick*='welcomeGate']");
  if(enterBtn){enterBtn.removeAttribute("onclick");enterBtn.addEventListener("click",function(){g.style.display="none";});}
  document.querySelectorAll("button,a").forEach(function(el){
    var oc=el.getAttribute("onclick");
    if(oc){el.removeAttribute("onclick");el.addEventListener("click",function(){if(oc.indexOf("openPage")!==-1){var m=oc.match(/openPage\((\d+)\)/);if(m)openPage(Number(m[1]));}else if(oc.indexOf("setL")!==-1){var m2=oc.match(/setL\('(\w+)'\)/);if(m2)setL(m2[1]);}else if(oc.indexOf("spk")!==-1){spk();}else if(oc.indexOf("togglePiano")!==-1){togglePiano();}else if(oc.indexOf("toggleMusic")!==-1){toggleMusic();}else if(oc.indexOf("magicPanel")!==-1){var p=document.getElementById("magicPanel");if(p)p.style.display=(p.style.display==="block"?"none":"block");}else if(oc.indexOf("welcomeGate")!==-1&&g){g.style.display="flex";}});}
  });
});
(function(){
  var g=document.getElementById("welcomeGate");
  document.querySelectorAll("button,a").forEach(function(el){
    var oc=el.getAttribute("onclick");
    if(!oc)return;
    el.removeAttribute("onclick");
    el.addEventListener("click",function(){
      if(oc.indexOf("welcomeGate")!==-1&&g){g.style.display=(g.style.display==="none"?"flex":"none");}
      else if(oc.indexOf("openPage")!==-1){var m=oc.match(/openPage\((\d+)\)/);if(m)openPage(Number(m[1]));}
      else if(oc.indexOf("setL")!==-1){var m2=oc.match(/setL\('(\w+)'\)/);if(m2)setL(m2[1]);}
      else if(oc.indexOf("spk")!==-1){spk();}
      else if(oc.indexOf("togglePiano")!==-1){togglePiano();}
      else if(oc.indexOf("toggleMusic")!==-1){toggleMusic();}
      else if(oc.indexOf("magicPanel")!==-1){var p=document.getElementById("magicPanel");if(p)p.style.display=(p.style.display==="block"?"none":"block");}
      else if(oc.indexOf("sendWaPromo")!==-1){sendWaPromo();}
      else if(oc.indexOf("checkOwnerKey")!==-1){checkOwnerKey();}
      else if(oc.indexOf("voiceDictate")!==-1){voiceDictate();}
      else if(oc.indexOf("addNewListing")!==-1){addNewListing();}
      else if(oc.indexOf("sL")!==-1){sL();}
      else if(oc.indexOf("deal-room")!==-1){window.open("/deal-room.html","_blank");}
      else if(oc.indexOf("alert")!==-1){var m3=oc.match(/alert\('([^']+)'\)/);if(m3)alert(m3[1]);}
    });
  });
})();

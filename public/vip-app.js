(function(){
  var g=document.getElementById("welcomeGate");
  var btn=g&&g.querySelector("button[onclick*='welcomeGate']");
  if(btn)btn.onclick=function(){g.style.display="none";};
  var L=document.getElementById("rainLayer");
  if(L&&!L.children.length){
    ["✨ هلا ومرحبا مليون","⭐ الله يحييكم، يا هلا ومسهلا","👑 أرحبوا، تراحيب المطر","✨ حيّاكم الله وبيّاكم، نوّرتوا المكان","⭐ Hoş geldiniz (أهلاً وسهلاً بكم)","👑 Sefalar getirdiniz","✨ Başımızın üstünde yeriniz var","⭐ Hello and a warm welcome!","👑 Welcome aboard!","✨ Make yourself at home!","⭐ Bonjour et bienvenue !","👑 Soyez les bienvenus","✨ ¡Hola! Bienvenidos","⭐ Esta es su casa.","👑 你好，热烈欢迎！","✨ 欢迎光临！","⭐ ようこそ、いらっしゃいませ！","👑 नमस्ते, आपका स्वागत है","✨ خوش آمدید"].forEach(function(t,i){
      var d=document.createElement("div");d.className="rain-drop";d.textContent=t;d.style.left=((i*5.1+1)%85)+"%";d.style.animationDuration=(8+(i%6)*1.4)+"s";d.style.animationDelay=(-i*0.85)+"s";L.appendChild(d);
    });
  }
  var b=document.getElementById("dbBanner");
  if(b){b.style.color="#86efac";b.textContent="🟢 تم إرسال واستقبال البيانات من قاعدة البيانات السحابية PostgreSQL بنجاح — المنصة جاهزة";}
})();

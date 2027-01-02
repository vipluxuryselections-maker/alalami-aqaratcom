(function(){
  var gHtml='<div class="grid"><div class="card"><h3>🏰 اللعبة (1): إمبراطور العقارات والذهب</h3><div id="tycBal" style="color:gold;font-weight:900;font-size:16px;margin:6px 0">رأس المال: 1,000,000 ريال • النقاط: 0</div><button type="button" class="vip-btn" id="buyLandG">🏞️ شراء أرض وتطويرها (+250,000 ربح)</button> <button type="button" class="vip-btn" id="buyGoldG">🪙 مضاربة سبائك ذهب (+150,000 ربح)</button> <button type="button" class="vip-btn" id="buyTowerG">🏢 بناء برج تجاري (+600,000 ربح)</button></div>'
  +'<div class="card"><h3>🎯 اللعبة (2): صائد السبائك والصكوك الذهبية</h3><div id="huntScore" style="color:#86efac;font-weight:900;font-size:16px;margin:6px 0">الرصيد: 0 نقطة</div><div id="huntArena" style="height:120px;border:1.5px dashed gold;border-radius:12px;position:relative;overflow:hidden;background:#020a08;display:flex;align-items:center;justify-content:center"><button type="button" class="vip-btn" id="huntTarget" style="position:relative;font-size:20px">🪙 التقط السبيكة الذهبية!</button></div><button type="button" class="vip-btn" id="startHuntBtn" style="margin-top:6px">▶️ ابدأ جولة الصيد (15 ثانية)</button></div></div>';
  ["sec-0","sec-3"].forEach(function(id){var s=document.getElementById(id);if(!s||id==="sec-3")return;var d=document.createElement("details");d.className="vip-acc";d.innerHTML="<summary><span>🎮 صالة ألعاب البورصة الخاصة (إمبراطور العقارات + صائد السبائك)</span><span>▼ اضغط للعب</span></summary><div class='vip-acc-body'>"+gHtml+"</div>";d.addEventListener("toggle",function(){if(d.open)s.querySelectorAll("details.vip-acc").forEach(function(o){if(o!==d)o.open=false;});});s.appendChild(d);});
  var pn=document.getElementById("pianoDrawer");if(pn){var b=document.createElement("button");b.type="button";b.className="piano-key";b.innerHTML="<span>🎮 ألعاب البورصة الخاصة</span><span>🎹</span>";b.onclick=function(){if(window.vipGo)window.vipGo(0);var accs=document.querySelectorAll("#sec-0 details.vip-acc");if(accs.length)accs[accs.length-1].open=true;};pn.appendChild(b);}
(function(){
  var mb=document.getElementById("musicBtn"),pn=document.getElementById("pianoDrawer");
  if(!mb||!pn)return;
  var box=document.createElement("div");
  box.style.cssText="border:1px solid gold;border-radius:10px;padding:8px;margin:5px 0;background:#020a08";
  box.innerHTML='<div style="color:gold;font-size:12px;font-weight:800;margin-bottom:5px">🎶 اختر مقطع صوتي من جهازك (MP3/WAV):</div><input type="file" id="bgAudioFile" accept="audio/*" style="font-size:11px;padding:4px"><audio id="bgAudioEl" loop style="width:100%;height:30px;margin-top:5px;display:none" controls></audio>';
  pn.insertBefore(box,mb.nextSibling);
  var cx=null,tm=null,playing=false,aud=document.getElementById("bgAudioEl");
  document.getElementById("bgAudioFile").onchange=function(){
    if(!this.files||!this.files[0])return;
    aud.src=URL.createObjectURL(this.files[0]);aud.style.display="block";aud.volume=0.35;aud.play();
    if(tm){clearInterval(tm);tm=null;}playing=true;mb.innerHTML="<span>⏸ إيقاف موسيقى الخلفية</span><span>🎹</span>";
  };
  mb.onclick=function(){
    if(playing){
      if(tm){clearInterval(tm);tm=null;}if(cx){cx.close();cx=null;}aud.pause();playing=false;
      mb.innerHTML="<span>🎵 تشغيل موسيقى الخلفية</span><span>🎹</span>";
    }else{
      if(aud.src){aud.play();playing=true;mb.innerHTML="<span>⏸ إيقاف موسيقى الخلفية</span><span>🎹</span>";return;}
      var C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      cx=new C();var notes=[261.63,329.63,392.00,493.88,523.25,493.88,392.00,329.63],i=0;
      tm=setInterval(function(){
        var w=cx.currentTime,o=cx.createOscillator(),g=cx.createGain();
        o.type="sine";o.frequency.value=notes[i++%notes.length];
        g.gain.setValueAtTime(0.05,w);g.gain.exponentialRampToValueAtTime(0.0008,w+1.1);
        o.connect(g);g.connect(cx.destination);o.start(w);o.stop(w+1.15);
      },950);
      playing=true;mb.innerHTML="<span>⏸ إيقاف موسيقى الخلفية</span><span>🎹</span>";
    }
  };
})();
(function(){
  var pn=document.getElementById("pianoDrawer"),aud=document.getElementById("bgAudioEl"),mb=document.getElementById("musicBtn");
  if(!pn||!aud)return;
  var uBox=document.createElement("div");
  uBox.style.cssText="border:1px solid gold;border-radius:10px;padding:8px;margin:5px 0;background:#020a08";
  uBox.innerHTML='<div style="color:gold;font-size:12px;font-weight:800;margin-bottom:4px">🌐 رابط مقطع صوتي مباشر (MP3 / بث ساعة أو ساعتين):</div><input id="bgAudioUrl" placeholder="الصق رابط MP3 المباشر هنا..."><button type="button" class="vip-btn" id="playUrlBtn" style="width:100%">▶️ تشغيل الرابط في الخلفية</button>';
  pn.insertBefore(uBox,aud.parentElement.nextSibling);
  document.getElementById("playUrlBtn").onclick=function(){
    var u=document.getElementById("bgAudioUrl").value.trim();
    if(!u)return alert("يرجى لصق رابط صوتي مباشر بصيغة MP3 أو OGG");
    aud.src=u;aud.style.display="block";aud.volume=0.35;aud.play();
    if(mb)mb.innerHTML="<span>⏸ إيقاف موسيقى الخلفية</span><span>🎹</span>";
  };
})();
(function(){
  var pn=document.getElementById("pianoDrawer"); if(!pn)return;
  var ytBox=document.createElement("div");
  ytBox.style.cssText="border:1.5px solid gold;border-radius:12px;padding:8px;margin:6px 0;background:#020a08";
  ytBox.innerHTML='<div style="color:gold;font-size:12px;font-weight:900;margin-bottom:5px">🎬 استوديو YouTube الرسمي (موسيقى هادئة):</div><button type="button" class="vip-btn" id="playPresetYt" style="width:100%">▶️ تشغيل معزوفة الهدوء الملكية</button><input id="ytCustomUrl" placeholder="أو الصق أي رابط يوتيوب آخر..."><div style="display:flex;gap:4px"><button type="button" class="vip-btn" id="playCustomYt" style="flex:1">▶️ تشغيل</button><button type="button" class="vip-btn" id="stopYtBtn" style="flex:1;border-color:#f87171;color:#fca5a5">⏹ إيقاف</button></div><div id="ytFrameWrap" style="margin-top:6px"></div>';
  pn.appendChild(ytBox);
  function loadYt(id){document.getElementById("ytFrameWrap").innerHTML='<iframe width="100%" height="140" src="https://youtube.com" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen style="border-radius:10px;border:1px solid gold"></iframe>';}
  document.getElementById("playPresetYt").onclick=function(){loadYt("KE0H0aEIRtk");};
  document.getElementById("playCustomYt").onclick=function(){var u=document.getElementById("ytCustomUrl").value.trim();var m=u.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);if(!m)return alert("يرجى لصق رابط يوتيوب صحيح");loadYt(m[1]);};
  document.getElementById("stopYtBtn").onclick=function(){document.getElementById("ytFrameWrap").innerHTML="";};
})();

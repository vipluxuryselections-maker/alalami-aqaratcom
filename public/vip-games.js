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
(function(){
  var pn=document.getElementById("pianoDrawer"); if(!pn)return;
  var offBox=document.createElement("div");
  offBox.style.cssText="border:1.5px solid gold;border-radius:12px;padding:8px;margin:6px 0;background:#04100d";
  offBox.innerHTML='<div style="color:gold;font-size:12px;font-weight:900;margin-bottom:5px">🎼 معزوفات مدمجة (تعمل بدون نت 100%):</div><select id="offTrackSel"><option value="calm">1️⃣ معزوفة الهدوء الملكي (بيانو ناعم)</option><option value="rain">2️⃣ معزوفة البيانو وصوت المطر الهادئ</option><option value="strings">3️⃣ معزوفة الوتر والتأمل الليلي</option></select><div style="display:flex;gap:4px"><button type="button" class="vip-btn" id="offPlayBtn" style="flex:1">▶️ تشغيل بالخلفية</button><button type="button" class="vip-btn" id="offStopBtn" style="flex:1;border-color:#f87171;color:#fca5a5">⏹ إيقاف</button></div>';
  pn.appendChild(offBox);
  var ac=null,iv=null,rainNode=null;
  function stopOff(){if(iv){clearInterval(iv);iv=null;}if(rainNode){try{rainNode.stop();}catch(e){}rainNode=null;}if(ac){try{ac.close();}catch(e){}ac=null;}}
  document.getElementById("offStopBtn").onclick=stopOff;
  document.getElementById("offPlayBtn").onclick=function(){
    stopOff();
    var C=window.AudioContext||window.webkitAudioContext; if(!C)return;
    ac=new C(); var mode=document.getElementById("offTrackSel").value;
    var scales={calm:[261.63,329.63,392.00,493.88,523.25,392.00,329.63,293.66],rain:[220.00,261.63,329.63,392.00,329.63,261.63],strings:[196.00,246.94,293.66,369.99,440.00,369.99,293.66]};
    var notes=scales[mode]||scales.calm, idx=0;
    if(mode==="rain"){var buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*0.015;rainNode=ac.createBufferSource();rainNode.buffer=buf;rainNode.loop=true;rainNode.connect(ac.destination);rainNode.start();}
    iv=setInterval(function(){if(!ac)return;var w=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=(mode==="strings"?"triangle":"sine");o.frequency.value=notes[idx++%notes.length];g.gain.setValueAtTime(0.055,w);g.gain.exponentialRampToValueAtTime(0.0005,w+1.4);o.connect(g);g.connect(ac.destination);o.start(w);o.stop(w+1.45);},1050);
  };
})();
(function(){
  var pn=document.getElementById("pianoDrawer"); if(!pn)return;
  var offBox=document.createElement("div");
  offBox.style.cssText="border:1.5px solid gold;border-radius:12px;padding:8px;margin:6px 0;background:#04100d";
  offBox.innerHTML='<div style="color:gold;font-size:12px;font-weight:900;margin-bottom:5px">🎼 معزوفات مدمجة (تعمل بدون نت 100%):</div><select id="offTrackSel"><option value="calm">1️⃣ معزوفة الهدوء الملكي (بيانو ناعم)</option><option value="rain">2️⃣ معزوفة البيانو وصوت المطر الهادئ</option><option value="strings">3️⃣ معزوفة الوتر والتأمل الليلي</option></select><div style="display:flex;gap:4px"><button type="button" class="vip-btn" id="offPlayBtn" style="flex:1">▶️ تشغيل بالخلفية</button><button type="button" class="vip-btn" id="offStopBtn" style="flex:1;border-color:#f87171;color:#fca5a5">⏹ إيقاف</button></div>';
  pn.appendChild(offBox);
  var ac=null,iv=null,rainNode=null;
  function stopOff(){if(iv){clearInterval(iv);iv=null;}if(rainNode){try{rainNode.stop();}catch(e){}rainNode=null;}if(ac){try{ac.close();}catch(e){}ac=null;}}
  document.getElementById("offStopBtn").onclick=stopOff;
  document.getElementById("offPlayBtn").onclick=function(){
    stopOff();
    var C=window.AudioContext||window.webkitAudioContext; if(!C)return;
    ac=new C(); var mode=document.getElementById("offTrackSel").value;
    var scales={calm:[261.63,329.63,392.00,493.88,523.25,392.00,329.63,293.66],rain:[220.00,261.63,329.63,392.00,329.63,261.63],strings:[196.00,246.94,293.66,369.99,440.00,369.99,293.66]};
    var notes=scales[mode]||scales.calm, idx=0;
    if(mode==="rain"){var buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*0.015;rainNode=ac.createBufferSource();rainNode.buffer=buf;rainNode.loop=true;rainNode.connect(ac.destination);rainNode.start();}
    iv=setInterval(function(){if(!ac)return;var w=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=(mode==="strings"?"triangle":"sine");o.frequency.value=notes[idx++%notes.length];g.gain.setValueAtTime(0.055,w);g.gain.exponentialRampToValueAtTime(0.0005,w+1.4);o.connect(g);g.connect(ac.destination);o.start(w);o.stop(w+1.45);},1050);
  };
})();
(function(){
  var sel=document.getElementById("offTrackSel");
  if(!sel)return;
  var opt=document.createElement("option");
  opt.value="dose"; opt.textContent="4️⃣ جرعة من الهدوء (نفس معزوفة الرابط — بدون نت)";
  sel.insertBefore(opt,sel.firstChild); sel.value="dose";
  var origPlay=document.getElementById("offPlayBtn").onclick;
  var ac2=null,iv2=null;
  document.getElementById("offStopBtn").addEventListener("click",function(){if(iv2){clearInterval(iv2);iv2=null;}if(ac2){try{ac2.close();}catch(e){}ac2=null;}});
  document.getElementById("offPlayBtn").onclick=function(){
    if(iv2){clearInterval(iv2);iv2=null;}if(ac2){try{ac2.close();}catch(e){}ac2=null;}
    if(sel.value!=="dose"){if(origPlay)origPlay();return;}
    document.getElementById("offStopBtn").click();
    var C=window.AudioContext||window.webkitAudioContext; if(!C)return;
    ac2=new C();
    var seq=[[220.00,110.00],[261.63,130.81],[329.63,164.81],[293.66,146.83],[246.94,123.47],[220.00,110.00],[196.00,98.00],[220.00,110.00]],k=0;
    iv2=setInterval(function(){
      if(!ac2)return; var w=ac2.currentTime,pair=seq[k++%seq.length];
      pair.forEach(function(freq,idx){
        var o=ac2.createOscillator(),g=ac2.createGain();
        o.type=(idx===0?"sine":"triangle"); o.frequency.value=freq;
        g.gain.setValueAtTime(idx===0?0.065:0.03,w);
        g.gain.exponentialRampToValueAtTime(0.0004,w+1.9);
        o.connect(g); g.connect(ac2.destination); o.start(w); o.stop(w+1.95);
      });
    },1400);
  };
})();
(function(){
  var pn=document.getElementById("pianoDrawer"); if(!pn)return;
  Array.from(pn.children).forEach(function(el,i){if(i>6)el.remove();});
  var mb=document.getElementById("musicBtn"); if(mb)mb.style.display="none";
  var det=document.createElement("details");
  det.className="vip-acc"; det.open=true;
  det.innerHTML='<summary><span>🎵 استوديو الموسيقى الخلفية (بدون نت)</span><span>▼</span></summary><div class="vip-acc-body" style="padding:10px"><select id="royalTrackSel"><option value="dose">1️⃣ جرعة من الهدوء (بيانو دافئ — بدون نت)</option><option value="calm">2️⃣ الهدوء الملكي (بيانو ناعم — بدون نت)</option><option value="rain">3️⃣ بيانو وصوت المطر الهادئ (بدون نت)</option><option value="strings">4️⃣ الوتر والتأمل الليلي (بدون نت)</option></select><div style="display:flex;gap:5px;margin-top:6px"><button type="button" class="vip-btn" id="rPlayBtn" style="flex:1">▶️ تشغيل</button><button type="button" class="vip-btn" id="rStopBtn" style="flex:1;border-color:#f87171;color:#fca5a5">⏹ إيقاف</button></div><input type="file" id="rFileIn" accept="audio/*" style="font-size:11px;margin-top:6px"><audio id="rAudEl" loop style="display:none"></audio></div>';
  pn.appendChild(det);
  var ac=null,iv=null,rn=null,aud=document.getElementById("rAudEl");
  function stopAll(){if(iv){clearInterval(iv);iv=null;}if(rn){try{rn.stop();}catch(e){}rn=null;}if(ac){try{ac.close();}catch(e){}ac=null;}aud.pause();}
  document.getElementById("rStopBtn").onclick=stopAll;
  document.getElementById("rFileIn").onchange=function(){if(!this.files||!this.files[0])return;stopAll();aud.src=URL.createObjectURL(this.files[0]);aud.volume=0.4;aud.play();};
  document.getElementById("rPlayBtn").onclick=function(){
    stopAll();
    if(aud.src&&document.getElementById("rFileIn").files.length){aud.play();return;}
    var C=window.AudioContext||window.webkitAudioContext; if(!C)return;
    ac=new C(); var m=document.getElementById("royalTrackSel").value,k=0;
    if(m==="rain"){var b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*0.015;rn=ac.createBufferSource();rn.buffer=b;rn.loop=true;rn.connect(ac.destination);rn.start();}
    var map={dose:[[220,110],[261.6,130.8],[329.6,164.8],[293.6,146.8],[246.9,123.5],[220,110]],calm:[[261.6],[329.6],[392],[493.9],[523.2],[392]],rain:[[220],[261.6],[329.6],[392],[329.6],[261.6]],strings:[[196],[246.9],[293.6],[370],[440],[370]]};
    var seq=map[m]||map.dose;
    iv=setInterval(function(){if(!ac)return;var w=ac.currentTime,pr=seq[k++%seq.length];pr.forEach(function(f,ix){var o=ac.createOscillator(),g=ac.createGain();o.type=(m==="strings"?"triangle":"sine");o.frequency.value=f;g.gain.setValueAtTime(ix===0?0.06:0.03,w);g.gain.exponentialRampToValueAtTime(0.0005,w+1.6);o.connect(g);g.connect(ac.destination);o.start(w);o.stop(w+1.65);});},1250);
  };
})();

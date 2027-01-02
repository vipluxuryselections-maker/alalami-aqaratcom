(function(){
  var s0=document.getElementById("sec-0");
  if(s0){
    var g=document.createElement("details"); g.className="vip-acc";
    g.innerHTML='<summary><span>🎮 صالة ألعاب البورصة الخاصة (إمبراطور العقارات + صائد السبائك)</span><span>▼ اضغط للعب</span></summary><div class="vip-acc-body"><div class="grid"><div class="card"><h3>🏰 إمبراطور العقارات والذهب</h3><div id="tycBal" style="color:gold;font-weight:900;margin:6px 0">رأس المال: 1,000,000 ريال • النقاط: 0</div><button type="button" class="vip-btn" id="buyLandG">🏞️ شراء أرض (+250,000)</button> <button type="button" class="vip-btn" id="buyGoldG">🪙 سبائك ذهب (+150,000)</button></div><div class="card"><h3>🎯 صائد السبائك الذهبية</h3><div id="huntScore" style="color:#86efac;font-weight:900;margin:6px 0">الرصيد: 0 نقطة</div><button type="button" class="vip-btn" id="huntTarget" style="font-size:18px">🪙 التقط السبيكة (+25 نقطة)</button></div></div></div>';
    s0.appendChild(g);
  }
  var bal=1000000,gp=0,hp=0;
  var bl=document.getElementById("buyLandG"); if(bl)bl.onclick=function(){bal+=250000;gp+=50;document.getElementById("tycBal").textContent="رأس المال: "+bal.toLocaleString()+" ريال • النقاط: "+gp;};
  var bg=document.getElementById("buyGoldG"); if(bg)bg.onclick=function(){bal+=150000;gp+=30;document.getElementById("tycBal").textContent="رأس المال: "+bal.toLocaleString()+" ريال • النقاط: "+gp;};
  var ht=document.getElementById("huntTarget"); if(ht)ht.onclick=function(){hp+=25;document.getElementById("huntScore").textContent="الرصيد: "+hp+" نقطة ذهبية!";};
  var pn=document.getElementById("pianoDrawer"); if(!pn)return;
  var mb=document.getElementById("musicBtn"); if(mb)mb.style.display="none";
  var det=document.createElement("details"); det.className="vip-acc"; det.open=true;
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
(function(){
  var aud=document.getElementById("rAudEl"),btn=document.getElementById("rPlayBtn"),stp=document.getElementById("rStopBtn");
  if(!aud||!btn)return;
  var origPlay=btn.onclick,origStop=stp.onclick;
  btn.onclick=function(){if(origStop)origStop();aud.src="/calm-piano.mp3";aud.volume=0.45;aud.play().catch(function(){if(origPlay)origPlay();});};
  stp.onclick=function(){aud.pause();aud.currentTime=0;if(origStop)origStop();};
})();
(function(){
  var sel=document.getElementById("royalTrackSel");
  if(sel){var o=document.createElement("option");o.value="mp3";o.textContent="🎵 موسيقى الهدوء المحمّلة (MP3 مدمج 7.5MB)";sel.insertBefore(o,sel.firstChild);sel.value="mp3";}
})();
(function(){
  var btn=document.getElementById("rPlayBtn"),stp=document.getElementById("rStopBtn"),sel=document.getElementById("royalTrackSel");
  if(!btn)return;
  var myAud=new Audio("/calm-piano.mp3"); myAud.loop=true; myAud.volume=0.5;
  var oldP=btn.onclick,oldS=stp.onclick;
  btn.onclick=function(){if(oldS)oldS();myAud.pause();if(!sel||sel.value==="mp3"){myAud.currentTime=0;myAud.play();return;}if(oldP)oldP();};
  stp.onclick=function(){myAud.pause();myAud.currentTime=0;if(oldS)oldS();};
})();
(function(){
  var sel=document.getElementById("royalTrackSel"),btn=document.getElementById("rPlayBtn"),stp=document.getElementById("rStopBtn");
  if(!sel||!btn)return;
  var myAud=new Audio(); myAud.loop=true; myAud.volume=0.5;
  fetch("/audio/playlist.json?v="+Date.now()).then(function(r){return r.json();}).then(function(arr){
    if(!Array.isArray(arr)||!arr.length)return;
    arr.slice().reverse().forEach(function(t,i){
      var o=document.createElement("option"); o.value=t.url; o.textContent="🎶 "+t.name;
      sel.insertBefore(o,sel.firstChild);
    });
    sel.selectedIndex=0;
  }).catch(function(){});
  var oldP=btn.onclick,oldS=stp.onclick;
  btn.onclick=function(){if(oldS)oldS();myAud.pause();if(sel.value.indexOf("/audio/")===0){myAud.src=sel.value;myAud.currentTime=0;myAud.play();return;}if(oldP)oldP();};
  stp.onclick=function(){myAud.pause();myAud.currentTime=0;if(oldS)oldS();};
})();

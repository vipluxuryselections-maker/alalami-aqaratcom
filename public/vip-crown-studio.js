(function(){
  if(window.__V_ORB__)return;window.__V_ORB__=true;
  setTimeout(function(){
    document.querySelectorAll('#vip-clean-bar,#vip-mini-player,#vip-one-player,#vip-yt-bg-bar,#vip-exclusive-bar,#vip-studio-bar').forEach(function(e){e.remove();});
    document.querySelectorAll('button').forEach(function(b){if((b.textContent||'').indexOf('خدمات التاج')!==-1&&b.parentElement)b.parentElement.remove();if((b.textContent||'').indexOf('موسيقى VIP')!==-1&&b.closest('div[style*="fixed"]'))b.closest('div[style*="fixed"]').remove();});
    var pl=false,cx=null,tm=null,yt=document.createElement('div');yt.style.cssText='position:fixed;width:1px;height:1px;opacity:.01;pointer-events:none';document.body.appendChild(yt);
    var stop=function(){if(tm){clearInterval(tm);tm=null;}if(cx){try{cx.close();}catch(_){}cx=null;}yt.innerHTML='';pl=false;};
    var play=function(id){stop();pl=true;if(id){var f=document.createElement('iframe');f.width='120';f.height='80';f.allow='autoplay';f.src='https://www.'+'youtube'+'.com/embed/'+id+'?autoplay=1&loop=1&playlist='+id;}else{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;cx=new C();var n=[261.6,329.6,392,523.2],k=0;tm=setInterval(function(){var w=cx.currentTime,o=cx.createOscillator(),g=cx.createGain();o.frequency.value=n[k++%4];g.gain.setValueAtTime(.06,w);g.gain.exponentialRampToValueAtTime(.001,w+.8);o.connect(g);g.connect(cx.destination);o.start(w);o.stop(w+.85);},900);}};
    var d=document.createElement('div');d.dir='rtl';d.style.cssText='position:fixed;bottom:20px;left:20px;z-index:2147483647;cursor:grab';
    d.innerHTML='<div id="v-box" style="display:none;position:absolute;bottom:62px;left:0;width:270px;background:#08101e;border:2px solid #ffd700;border-radius:16px;padding:10px;color:#fff;box-shadow:0 12px 35px #000"></div><button id="v-orb" type="button" style="width:52px;height:52px;border-radius:50%;background:radial-gradient(circle,#fef08a,#d4af37);border:2.5px solid #ffd700;font-size:24px;box-shadow:0 6px 22px rgba(212,175,55,.7);cursor:pointer">👑</button>';
    document.body.appendChild(d);
    var sx=0,sy=0,ox=0,oy=0;d.onpointerdown=function(e){if(e.target.closest('#v-box'))return;sx=e.clientX;sy=e.clientY;var r=d.getBoundingClientRect();ox=r.left;oy=r.top;d.setPointerCapture(e.pointerId);};d.onpointermove=function(e){if(!d.hasPointerCapture(e.pointerId))return;d.style.left=Math.max(8,ox+e.clientX-sx)+'px';d.style.top=Math.max(8,oy+e.clientY-sy)+'px';d.style.bottom='auto';};d.onpointerup=function(e){d.releasePointerCapture(e.pointerId);};
    var bx=d.querySelector('#v-box');
    d.querySelector('#v-orb').onclick=function(){
      bx.style.display=bx.style.display==='none'?'block':'none';
      var i=Math.max(0,Array.from(document.querySelectorAll('.flipbook-page')).findIndex(function(p){return !p.hidden;}));
      var T=[['🏦 حاسبة التمويل (10%)','🧮 ضريبة التصرفات (5%)'],['🛡️ حاسبة السعي (365 يوماً)','📜 سند العربون المرقّم'],['🗺️ تقسيم المخططات (65%)','📆 البيع الآجل (5 و10 دفعات)'],['🪙 الذهب (سبائك/قوالب/صفائح 1%)','🟫 النحاس (كيابل/مجروش/قوالب 2%)','⬜ الألمنيوم والحديد + خطابات LOI'],['🔗 نسخ رابط التسويق (30%)','🏦 نسخ الآيبان الرسمي للتحويل'],['📄 الوثيقة التقنية الشاملة PDF','⚖️ إقرار عدم الإفشاء NDA']][i];
      bx.innerHTML='<div style="color:#ffd700;font-weight:900;margin-bottom:6px">👑 الخدمات السريعة</div>'+T.map(function(x){return '<button class="vt" type="button" style="display:block;width:100%;text-align:right;background:#111c33;color:#ffd700;border:1px solid #ffd700;border-radius:8px;padding:7px;margin-bottom:5px;font-weight:800;font-size:12px;cursor:pointer">'+x+'</button>';}).join('')+'<div style="border-top:1px solid #ffd700;padding-top:6px;margin-top:6px;display:flex;gap:5px"><button id="vp" type="button" style="flex:1;background:#146c43;color:#fff;border:none;border-radius:7px;padding:6px;font-weight:800;cursor:pointer">'+(pl?'⏸ إيقاف':'▶ صوت الخلفية')+'</button><button id="vl" type="button" style="background:#d4af37;color:#000;border:none;border-radius:7px;padding:6px 9px;font-weight:800;cursor:pointer">📋 رابط صوتي</button></div>';
      bx.querySelectorAll('.vt').forEach(function(b){b.onclick=function(){if(b.textContent.indexOf('الوثيقة')!==-1)window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html','_blank');else if(b.textContent.indexOf('الآيبان')!==-1){navigator.clipboard.writeText('SA6780000130608019594087');alert('🏦 تم نسخ الآيبان: SA6780000130608019594087');}else alert('✅ '+b.textContent);};});
      bx.querySelector('#vp').onclick=function(){if(pl)stop();else play();bx.style.display='none';};
      bx.querySelector('#vl').onclick=function(){var u=prompt('الصق رابط الفيديو أو الصوت:');if(!u)return;var m=u.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);play(m?m[1]:null);bx.style.display='none';};
    };
  },2200);
})();


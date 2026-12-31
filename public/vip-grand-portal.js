(function(){
  if (window.__VIP_LIVING_WELCOME__) return; window.__VIP_LIVING_WELCOME__ = true;
  function mk(t,c,x,p){var d=document.createElement(t);if(c)d.style.cssText=c;if(x)d.textContent=x;if(p)p.appendChild(d);return d;}
  function start(){
    if(!document.body){setTimeout(start,100);return;}
    ['vip-cinematic-dome','vip-royal-welcome-screen','vip-creative-banner','vip-supreme-showcase','vip-luxury-crown-dock'].forEach(function(id){var e=document.getElementById(id);if(e)e.remove();});
    var oldH=document.getElementById('vip-grouped-hub'); if(oldH)oldH.style.display='none';
    var st=mk('style','','',document.head);
    st.textContent='@keyframes vRot{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes vPulse{0%,100%{transform:scale(1);box-shadow:0 0 35px rgba(255,215,0,.5)}50%{transform:scale(1.05);box-shadow:0 0 70px rgba(255,215,0,.95)}}@keyframes vGreet{0%{opacity:0;transform:translateY(16px) scale(.92)}20%,80%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-16px) scale(.95)}}@keyframes vCardIn{0%{opacity:0;transform:translateY(22px)}100%{opacity:1;transform:translateY(0)}}.v-lbtn{animation:vCardIn .6s ease both;transition:all .25s}.v-lbtn:hover{transform:translateY(-5px) scale(1.05);background:linear-gradient(135deg,#0f4c3a,#1b3b34)!important;box-shadow:0 12px 30px rgba(255,215,0,.5)!important}';

    var ov=mk('div','position:fixed;inset:0;z-index:2147483647;background:radial-gradient(circle at 50% 35%,#115441 0%,#051613 60%,#020807 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;color:#fff;text-align:center;overflow-y:auto','',document.body);
    ov.id='vip-living-welcome';ov.dir='rtl';
    mk('div','position:fixed;inset:0;background:url(/official-logo.jpg) center/cover no-repeat;opacity:0.16;mix-blend-mode:luminosity;pointer-events:none','',ov);

    var cv=mk('canvas','position:fixed;inset:0;width:100%;height:100%;pointer-events:none','',ov);
    var ctx=cv.getContext('2d'),stars=[];
    function rsz(){cv.width=window.innerWidth;cv.height=window.innerHeight;}rsz();window.addEventListener('resize',rsz);
    for(var i=0;i<60;i++)stars.push({x:Math.random()*1400,y:Math.random()*900,r:1.2+Math.random()*2.5,vy:-0.4-Math.random()*0.6,a:Math.random()*6});
    (function loop(){ctx.clearRect(0,0,cv.width,cv.height);stars.forEach(function(s){s.y+=s.vy;s.a+=0.03;if(s.y<0){s.y=cv.height;s.x=Math.random()*cv.width;}var al=0.3+0.6*Math.abs(Math.sin(s.a));ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.fillStyle='rgba(255,215,0,'+al+')';ctx.beginPath();for(var k=0;k<8;k++){var rd=k%2===0?s.r*2.3:s.r*0.8;ctx.lineTo(Math.cos(k*Math.PI/4)*rd,Math.sin(k*Math.PI/4)*rd);}ctx.closePath();ctx.fill();ctx.restore();});requestAnimationFrame(loop);})();
    var box=mk('div','position:relative;z-index:2;max-width:860px;width:100%;display:flex;flex-direction:column;align-items:center','',ov);
    var orb=mk('div','position:relative;width:210px;height:210px;display:flex;align-items:center;justify-content:center;margin-bottom:10px','',box);
    mk('div','position:absolute;inset:0;border-radius:50%;border:2.5px dashed #ffd700;animation:vRot 18s linear infinite','',orb);
    mk('div','position:absolute;inset:10px;border-radius:50%;border:1.5px solid rgba(74,222,128,.65);animation:vRot 12s linear infinite reverse','',orb);
    var core=mk('div','width:176px;height:176px;border-radius:50%;border:3px solid #ffd700;background:radial-gradient(circle,#0e4234,#041310);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;animation:vPulse 3s infinite ease-in-out','',orb);
    var im=mk('img','width:100%;height:100%;object-fit:cover','',core);im.src='/official-logo.jpg';
    im.onerror=function(){this.remove();mk('div','font-size:52px','👑',core);};

    mk('div','color:#ffd700;font-weight:900;font-size:24px;line-height:1.3;text-shadow:0 3px 14px #000','بورصة العالمي الدولية للأصول والعقارات VIP',box);
    mk('div','color:#4ade80;font-weight:900;font-size:15.5px;margin-bottom:12px;text-shadow:0 2px 10px #000','إحدى منصات شركة عالم الحنان للتجارة',box);

    var gMsg=mk('div','min-height:42px;font-size:23px;font-weight:900;color:#fef08a;margin-bottom:14px;animation:vGreet 2.4s infinite','✨ أهلاً وسهلاً ومسهلاً بكم في عالم الفرص',box);
    var greets=['✨ أهلاً وسهلاً ومسهلاً بكم في عالم الفرص','🌟 Welcome to Al-Alami Global Exchange','💎 Bienvenue dans votre monde d’opportunités','🏛️ Bienvenido a la Bolsa Internacional Al-Alami','👑 Hoş geldiniz • خوش آمدید • 欢迎光临'];
    var gi=0,gt=setInterval(function(){gi=(gi+1)%greets.length;gMsg.textContent=greets[gi];},2400);

    var spk=mk('button','background:rgba(255,215,0,.16);border:1.5px solid #ffd700;color:#ffd700;border-radius:99px;padding:6px 16px;font-size:12.5px;font-weight:800;margin-bottom:16px;cursor:pointer','🔊 استمع للترحيب الملكي',box);
    spk.type='button';spk.onclick=function(){if('speechSynthesis' in window){var u=new SpeechSynthesisUtterance('أهلاً وسهلاً ومسهلاً بكم في بورصة العالمي الدولية للأصول والعقارات VIP، إحدى منصات شركة عالم الحنان للتجارة');u.lang='ar-SA';window.speechSynthesis.speak(u);}};

    var gr=mk('div','display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:18px','',box);
    [['ar','العربية','الوضع الافتراضي'],['en','English','International'],['fr','Français','Bienvenue'],['es','Español','Bienvenido'],['tr','Türkçe','Hoş geldiniz'],['ur','اردو','خوش آمدید'],['zh','中文','欢迎']].forEach(function(lg,idx){var b=mk('button','min-width:136px;background:rgba(6,24,20,.92);border:1.5px solid #ffd700;border-radius:14px;padding:10px 14px;color:#fff;cursor:pointer','',gr);b.type='button';b.className='v-lbtn';b.style.animationDelay=(idx*0.09)+'s';mk('div','font-size:16.5px;font-weight:900;color:#ffd700',lg[1],b);mk('div','font-size:11px;color:#cbd5e1',lg[2],b);b.onclick=function(){clearInterval(gt);ov.style.display='none';document.querySelectorAll('button').forEach(function(x){if(x!==b&&(x.textContent||'').trim()===lg[1])x.click();});};});

    var go=mk('button','background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:14px;padding:12px 32px;font-weight:900;font-size:16px;cursor:pointer;box-shadow:0 10px 30px rgba(255,215,0,.55)','🚀 دخول البورصة واستكشاف الفرص ➔',box);
    go.type='button';go.onclick=function(){clearInterval(gt);ov.style.display='none';};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

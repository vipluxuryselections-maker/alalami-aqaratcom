(function(){
  if (window.__VIP_CINEMATIC_DOME__) return; window.__VIP_CINEMATIC_DOME__ = true;
  function mk(t,c,x,p){var d=document.createElement(t);if(c)d.style.cssText=c;if(x)d.textContent=x;if(p)p.appendChild(d);return d;}
  function startDome(){
    if(!document.body){setTimeout(startDome,100);return;}
    ['vip-royal-welcome-screen','vip-creative-banner','vip-supreme-showcase','vip-luxury-crown-dock'].forEach(function(id){var e=document.getElementById(id);if(e)e.remove();});
    var st=mk('style','','',document.head);
    st.textContent='@keyframes vSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes vPulse{0%,100%{transform:scale(1);box-shadow:0 0 30px rgba(255,215,0,.45)}50%{transform:scale(1.05);box-shadow:0 0 60px rgba(255,215,0,.85)}}@keyframes vWave{0%{opacity:0;transform:translateY(28px) scale(.92)}100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes vFloatTag{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}.v-tilt{animation:vWave .75s cubic-bezier(.2,1.3,.4,1) both;transition:all .28s ease}.v-tilt:hover{transform:translateY(-7px) scale(1.04)!important;border-color:#fef08a!important;box-shadow:0 14px 34px rgba(255,215,0,.45)!important}';

    var hdr=document.querySelector('header');
    if(!hdr)return;
    var dome=mk('section','position:relative;overflow:hidden;max-width:1180px;margin:12px auto;padding:26px 18px;border-radius:26px;border:2px solid #ffd700;background:radial-gradient(ellipse at 50% 25%,#115441 0%,#061b17 58%,#020908 100%);color:#fff;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.85)','',null);
    dome.id='vip-cinematic-dome';dome.dir='rtl';
    mk('div','position:absolute;inset:0;background:url(/official-logo.jpg) center/cover no-repeat;opacity:0.16;mix-blend-mode:luminosity;pointer-events:none','',dome);

    var cv=mk('canvas','position:absolute;inset:0;width:100%;height:100%;pointer-events:none','',dome);
    var ctx=cv.getContext('2d'),pts=[];
    function resize(){cv.width=dome.offsetWidth||1100;cv.height=dome.offsetHeight||520;}
    resize();window.addEventListener('resize',resize);
    for(var i=0;i<55;i++)pts.push({x:Math.random()*1100,y:Math.random()*520,r:1+Math.random()*2.6,vy:-0.35-Math.random()*0.7,vx:(Math.random()-0.5)*0.3,a:Math.random()});
    function drawStar(cx,cy,r,alpha){ctx.save();ctx.translate(cx,cy);ctx.rotate(alpha*2);ctx.fillStyle='rgba(255,215,0,'+alpha+')';ctx.beginPath();for(var k=0;k<8;k++){var rad=k%2===0?r*2.2:r*0.8;var ang=k*Math.PI/4;ctx.lineTo(Math.cos(ang)*rad,Math.sin(ang)*rad);}ctx.closePath();ctx.fill();ctx.restore();}
    (function loop(){ctx.clearRect(0,0,cv.width,cv.height);pts.forEach(function(p){p.y+=p.vy;p.x+=p.vx;p.a+=0.02;if(p.y<0){p.y=cv.height;p.x=Math.random()*cv.width;}drawStar(p.x,p.y,p.r,0.35+0.55*Math.abs(Math.sin(p.a)));});requestAnimationFrame(loop);})();
    var stage=mk('div','position:relative;z-index:2','',dome);
    var wChips=mk('div','display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:14px','',stage);
    ['✨ أهلاً وسهلاً','Welcome','Bienvenue','Bienvenido','Hoş geldiniz','خوش آمدید','欢迎'].forEach(function(w,idx){var ch=mk('span','background:rgba(255,215,0,.16);border:1px solid rgba(255,215,0,.65);color:#fef08a;border-radius:99px;padding:5px 14px;font-size:12.5px;font-weight:900;animation:vFloatTag 2.4s infinite ease-in-out',w,wChips);ch.style.animationDelay=(idx*0.22)+'s';});

    var orbBox=mk('div','position:relative;width:210px;height:210px;margin:0 auto 10px;display:flex;align-items:center;justify-content:center','',stage);
    mk('div','position:absolute;inset:0;border-radius:50%;border:2.5px dashed #ffd700;animation:vSpin 18s linear infinite','',orbBox);
    mk('div','position:absolute;inset:10px;border-radius:50%;border:1.5px solid rgba(74,222,128,.6);animation:vSpin 12s linear infinite reverse','',orbBox);
    var core=mk('div','width:176px;height:176px;border-radius:50%;border:2.5px solid #ffd700;background:radial-gradient(circle,#0e4234,#041310);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;animation:vPulse 3s infinite ease-in-out','',orbBox);
    var lgImg=mk('img','width:96px;height:96px;object-fit:cover;border-radius:50%;border:2px solid #ffd700;box-shadow:0 4px 18px rgba(255,215,0,.6)','',core);lgImg.src='/official-logo.jpg';
    mk('div','color:#ffd700;font-weight:900;font-size:11px;line-height:1.25;margin-top:5px','بورصة العالمي الدولية للأصول والعقارات VIP',core);

    mk('div','color:#4ade80;font-weight:900;font-size:16.5px;margin-bottom:6px;text-shadow:0 2px 12px #000','إحدى منصات شركة عالم الحنان للتجارة',stage);
    mk('div','color:#e2e8f0;font-size:13.5px;max-width:740px;margin:0 auto 14px','اختر لغتك المفضلة أو انطلق مباشرةً لاستكشاف فرص العقارات والأراضي والذهب والمعادن وحماية السعي 365 يوماً',stage);

    var lRow=mk('div','display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:16px','',stage);
    [['ar','العربية'],['en','English'],['fr','Français'],['es','Español'],['tr','Türkçe'],['ur','اردو'],['zh','中文']].forEach(function(lg,idx){var b=mk('button','background:rgba(7,26,22,.92);border:1.5px solid #ffd700;color:#ffd700;border-radius:12px;padding:7px 15px;font-weight:900;font-size:13px;cursor:pointer',lg[1],lRow);b.type='button';b.className='v-tilt';b.style.animationDelay=(idx*0.08)+'s';b.onclick=function(){document.querySelectorAll('button').forEach(function(x){if(x!==b&&(x.textContent||'').trim()===lg[1])x.click();});};});

    var cards=mk('div','display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px','',stage);
    [['🏛️','+500 فرصة عقارية','فلل، قصور، وأبراج استثمارية'],['🗺️','الأراضي والتطوير','أراضٍ خام ومخططات ومشاريع وافي'],['🪙','الذهب والمعادن','سبائك ذهب 1% ونحاس وألمنيوم 2%'],['🛡️','حماية السعي 365','توثيق الأسبقية وسند العربون'],['📜','إيجار المنفعة','عقود منفعة والبيع الآجل 5 و10 دفعات'],['📄','الخطابات الرسمية','LOI و FCO وختم الغرفة التجارية']].forEach(function(c,idx){var el=mk('div','background:rgba(5,20,17,.9);border:1.5px solid rgba(255,215,0,.6);border-radius:16px;padding:12px 8px;cursor:pointer','',cards);el.className='v-tilt';el.style.animationDelay=(0.2+idx*0.1)+'s';mk('div','font-size:26px;margin-bottom:4px',c[0],el);mk('div','color:#ffd700;font-weight:900;font-size:13px;margin-bottom:3px',c[1],el);mk('div','color:#cbd5e1;font-size:10.5px',c[2],el);el.onclick=function(){var m=document.querySelector('main');if(m)m.scrollIntoView({behavior:'smooth'});};});

    var goBtn=mk('button','background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:14px;padding:11px 28px;font-weight:900;font-size:15px;cursor:pointer;box-shadow:0 8px 26px rgba(255,215,0,.5)','🚀 استكشف فرص البورصة الآن ➔',stage);
    goBtn.type='button';goBtn.onclick=function(){var m=document.querySelector('main');if(m)m.scrollIntoView({behavior:'smooth'});};

    hdr.parentElement.insertBefore(dome,hdr.nextSibling);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startDome);else startDome();
})();

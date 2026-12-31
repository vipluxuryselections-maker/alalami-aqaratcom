(function(){
  if (window.__VIP_CREATIVE_LOGO_OK__) return; window.__VIP_CREATIVE_LOGO_OK__ = true;
  function mk(t,c,x,p){var d=document.createElement(t);if(c)d.style.cssText=c;if(x)d.textContent=x;if(p)p.appendChild(d);return d;}
  function start(){
    if(!document.body){setTimeout(start,100);return;}
    var st=mk('style','','',document.head);
    st.textContent='@keyframes vRot{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes vJump{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-9px) scale(1.04)}}@keyframes vStar8{0%,100%{opacity:.2;transform:scale(.7) rotate(0deg)}50%{opacity:1;transform:scale(1.3) rotate(45deg)}}@keyframes vDrop{0%{opacity:0;transform:translateY(-24px)}100%{opacity:1;transform:translateY(0)}}@keyframes vShim{0%{background-position:-200% 0}100%{background-position:200% 0}}.v-shim{background:linear-gradient(110deg,rgba(255,215,0,.06) 30%,rgba(255,245,170,.38) 50%,rgba(255,215,0,.06) 70%);background-size:200% 100%;animation:vShim 2.8s infinite linear}.v-drop{animation:vDrop .7s ease both;transition:transform .25s}.v-drop:hover{transform:translateY(-6px) scale(1.04)}#vip-luxury-crown-dock{display:none!important}';

    var ov=mk('div','position:fixed;inset:0;z-index:2147483647;background:radial-gradient(circle at 50% 35%,#104c3b 0%,#051613 62%,#020807 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;color:#fff;text-align:center;overflow-y:auto','',document.body);
    ov.id='vip-royal-welcome-screen';ov.dir='rtl';
    mk('div','position:absolute;inset:0;background:url(/official-logo.jpg) center/cover no-repeat;opacity:0.14;mix-blend-mode:luminosity;pointer-events:none','',ov);

    for(var i=0;i<24;i++){var sp=mk('div','position:fixed;color:#ffd700;font-size:'+(12+Math.random()*14)+'px;pointer-events:none;animation:vStar8 2.4s infinite ease-in-out','✦',ov);sp.style.left=(Math.random()*96)+'%';sp.style.top=(Math.random()*94)+'%';sp.style.animationDelay=(i*0.18)+'s';}

    var rw=mk('div','position:relative;width:215px;height:215px;display:flex;align-items:center;justify-content:center;margin-bottom:8px;flex-shrink:0;z-index:2','',ov);
    mk('div','position:absolute;inset:0;border-radius:50%;border:2.5px dashed rgba(255,215,0,.75);animation:vRot 16s linear infinite','',rw);
    var inn=mk('div','width:192px;height:192px;border-radius:50%;border:2.5px solid #ffd700;background:radial-gradient(circle,#0d3d30,#04120f);box-shadow:0 0 42px rgba(255,215,0,.55);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;animation:vJump 2.8s infinite ease-in-out','',rw);
    var im=mk('img','width:104px;height:104px;object-fit:cover;border-radius:50%;border:2px solid #ffd700;box-shadow:0 4px 16px rgba(255,215,0,.55)','',inn);
    im.src='/official-logo.jpg';
    mk('div','color:#ffd700;font-weight:900;font-size:11.5px;line-height:1.25;margin-top:5px','بورصة العالمي الدولية للأصول والعقارات VIP',inn);

    mk('div','position:relative;z-index:2;color:#4ade80;font-weight:900;font-size:16px;margin-bottom:10px;text-shadow:0 2px 10px #000','إحدى منصات شركة عالم الحنان للتجارة',ov);

    var wRow=mk('div','position:relative;z-index:2;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:14px','',ov);
    ['أهلاً وسهلاً','Welcome','Bienvenue','Bienvenido','Hoş geldiniz','خوش آمدید','欢迎'].forEach(function(w,idx){var tag=mk('span','background:rgba(255,215,0,.15);border:1.5px solid rgba(255,215,0,.6);color:#fef08a;border-radius:99px;padding:5px 13px;font-size:12.5px;font-weight:900;animation:vJump 2s infinite ease-in-out',w,wRow);tag.style.animationDelay=(idx*0.2)+'s';});

    mk('div','position:relative;z-index:2;color:#ffd700;font-size:21px;font-weight:900;margin-bottom:10px','اختر لغتك للدخول إلى عالم الفرص • Choose Your Language',ov);
    var gr=mk('div','position:relative;z-index:2;display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:780px;margin-bottom:16px','',ov);
    [['ar','العربية','الوضع الافتراضي'],['en','English','International'],['fr','Français','Bienvenue'],['es','Español','Bienvenido'],['tr','Türkçe','Hoş geldiniz'],['ur','اردو','خوش آمدید'],['zh','中文','欢迎']].forEach(function(lg,idx){var b=mk('button','min-width:136px;background:rgba(7,25,21,.94);border:1.5px solid #ffd700;border-radius:14px;padding:10px 15px;color:#fff;cursor:pointer','',gr);b.type='button';b.className='v-drop v-shim';b.style.animationDelay=(idx*0.1)+'s';mk('div','font-size:16.5px;font-weight:900;color:#ffd700',lg[1],b);mk('div','font-size:11px;color:#cbd5e1',lg[2],b);b.onclick=function(){ov.style.display='none';document.querySelectorAll('button').forEach(function(x){if((x.textContent||'').trim()===lg[1])x.click();});};});

    var eb=mk('button','position:relative;z-index:2;background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:14px;padding:11px 28px;font-weight:900;font-size:15px;cursor:pointer;box-shadow:0 8px 25px rgba(255,215,0,.45)','دخول المنصة مباشرة ➔',ov);
    eb.type='button';eb.onclick=function(){ov.style.display='none';};
    var hdr=document.querySelector('header');
    if(hdr&&!document.getElementById('vip-creative-banner')){
      var wrap=mk('div','position:relative;overflow:hidden;max-width:1160px;margin:10px auto;padding:20px;border-radius:22px;border:2px solid #ffd700;background:radial-gradient(circle at top,#0e4434,#051512 75%);color:#fff;text-align:center;box-shadow:0 14px 40px rgba(0,0,0,.75)','',null);
      wrap.id='vip-creative-banner';wrap.dir='rtl';
      mk('div','position:absolute;inset:0;background:url(/official-logo.jpg) center/cover no-repeat;opacity:0.12;mix-blend-mode:luminosity;pointer-events:none','',wrap);
      for(var j=0;j<16;j++){var sp=mk('span','position:absolute;color:#ffd700;font-size:14px;pointer-events:none;animation:vStar8 2.6s infinite','✦',wrap);sp.style.left=(Math.random()*95)+'%';sp.style.top=(Math.random()*90)+'%';sp.style.animationDelay=(j*0.2)+'s';}
      var cRing=mk('div','position:relative;z-index:2;width:180px;height:180px;margin:0 auto 8px;border-radius:50%;border:2.5px solid #ffd700;background:radial-gradient(circle,#0c382c,#04120f);box-shadow:0 0 36px rgba(255,215,0,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;animation:vJump 3s infinite ease-in-out','',wrap);
      var im2=mk('img','width:96px;height:96px;object-fit:cover;border-radius:50%;border:2px solid #ffd700','',cRing);im2.src='/official-logo.jpg';
      mk('div','color:#ffd700;font-weight:900;font-size:11px;line-height:1.25;margin-top:4px','بورصة العالمي الدولية للأصول والعقارات VIP',cRing);
      mk('div','position:relative;z-index:2;color:#4ade80;font-weight:900;font-size:15.5px;margin-bottom:10px','إحدى منصات شركة عالم الحنان للتجارة',wrap);
      var reW=mk('button','position:relative;z-index:2;background:rgba(255,215,0,.15);color:#ffd700;border:1px solid #ffd700;border-radius:99px;padding:5px 14px;font-size:12px;font-weight:800;margin-bottom:12px;cursor:pointer','✨ عرض شاشة الترحيب الملكية',wrap);
      reW.type='button';reW.onclick=function(){ov.style.display='flex';};
      var stats=mk('div','position:relative;z-index:2;display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px;margin-bottom:12px','',wrap);
      [['+500','فرصة استثمارية'],['+15','شريك تمويلي وبنكي'],['365','يوماً حماية السعي'],['7','بوابات ولغات عالمية']].forEach(function(s,idx){var bx=mk('div','background:rgba(4,16,13,.9);border:1.5px solid rgba(255,215,0,.55);border-radius:14px;padding:10px','',stats);bx.className='v-drop v-shim';bx.style.animationDelay=(idx*0.12)+'s';mk('div','color:#ffd700;font-size:20px;font-weight:900',s[0],bx);mk('div','font-size:11.5px;color:#cbd5e1',s[1],bx);});
      var gg=mk('div','position:relative;z-index:2;display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px','',wrap);
      [['🏛️','بوابة العقارات','فلل، قصور، وأبراج سكنية وتجارية'],['🗺️','الأراضي والتطوير','أراضٍ خام ومخططات ومشاريع وافي'],['🪙','الذهب والمعادن','سبائك ذهب، نحاس، ألمنيوم، وحديد'],['🤝','الوسطاء (فال)','حفظ السعي 365 يوماً وسند العربون'],['📜','إيجار المنفعة','عقود منفعة 5 و10 دفعات والبيع الآجل'],['📄','الخطابات الرسمية','LOI، FCO، محاضر الفحص، وختم الغرفة'],['💎','التسويق والباقات','عمولة 30% واشتراكات Tap Payments']].forEach(function(g,idx){var c=mk('div','background:rgba(7,28,23,.92);border:1.5px solid rgba(255,215,0,.6);border-radius:16px;padding:12px 8px;cursor:pointer','',gg);c.className='v-drop v-shim';c.style.animationDelay=(idx*0.1)+'s';mk('div','font-size:26px;margin-bottom:4px',g[0],c);mk('div','color:#ffd700;font-weight:900;font-size:13px;margin-bottom:3px',g[1],c);mk('div','color:#cbd5e1;font-size:10.5px',g[2],c);c.onclick=function(){var m=document.querySelector('main');if(m)m.scrollIntoView({behavior:'smooth'});};});
      hdr.parentElement.insertBefore(wrap,hdr.nextSibling);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

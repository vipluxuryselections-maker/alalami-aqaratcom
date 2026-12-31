(function(){
  if (window.__VIP_GRAND_EXPERIENCE__) return; window.__VIP_GRAND_EXPERIENCE__ = true;
  function mk(t,c,x,p){var d=document.createElement(t);if(c)d.style.cssText=c;if(x)d.textContent=x;if(p)p.appendChild(d);return d;}
  function bootGrand(){
    if(!document.body){setTimeout(bootGrand,100);return;}
    var st=mk('style','','',document.head);
    st.textContent='@keyframes vPulse{0%,100%{transform:scale(1);box-shadow:0 0 25px rgba(255,215,0,.35)}50%{transform:scale(1.04);box-shadow:0 0 45px rgba(255,215,0,.75)}}@keyframes vWord{0%{opacity:0;transform:translateY(12px)}30%,70%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-12px)}}#vip-luxury-crown-dock{display:none!important}';
    if(!sessionStorage.getItem('vip_grand_done')){
      var ov=mk('div','position:fixed;inset:0;z-index:2147483647;background:radial-gradient(circle at center,#0d3b2e 0%,#051412 65%,#020807 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;color:#fff;text-align:center','',document.body);
      ov.dir='rtl';
      var ring=mk('div','width:170px;height:170px;border-radius:50%;border:2.5px solid #ffd700;background:rgba(6,24,20,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;animation:vPulse 3s infinite ease-in-out;margin-bottom:14px','',ov);
      ring.innerHTML='<div style="font-size:42px;line-height:1">👑</div><div style="color:#ffd700;font-weight:900;font-size:15px;margin-top:4px">بورصة العالمي</div><div style="color:#fef08a;font-size:10px;letter-spacing:1.5px">ALALAMI VIP</div>';
      var floatW=mk('div','color:#ffd700;font-size:22px;font-weight:900;min-height:34px;margin-bottom:6px;animation:vWord 2s infinite','أهلاً وسهلاً • Welcome',ov);
      var words=['أهلاً وسهلاً • Welcome','مرحباً بك • Bienvenue','استثمر بأمان • Bienvenido','خوش آمدید • Hoş geldiniz','أهلاً بكم في عالم الفرص • 欢迎'];
      var wi=0,wt=setInterval(function(){wi=(wi+1)%words.length;floatW.textContent=words[wi];},1600);
      mk('div','font-size:26px;font-weight:900;color:#fff;margin-bottom:4px','اختر لغتك',ov);
      mk('div','font-size:14px;color:#4ade80;margin-bottom:18px','Choose your language • Choisissez votre langue',ov);
      var grid=mk('div','display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:780px','',ov);
      [['ar','العربية','الوضع الافتراضي'],['en','English','International'],['fr','Français','Bienvenue'],['es','Español','Bienvenido'],['tr','Türkçe','Hoş geldiniz'],['ur','اردو','خوش آمدید'],['zh','中文','欢迎']].forEach(function(lg){
        var b=mk('button','min-width:140px;background:rgba(10,32,27,.92);border:1.5px solid #ffd700;border-radius:14px;padding:11px 16px;color:#fff;cursor:pointer','',grid);
        b.type='button';b.innerHTML='<div style="font-size:17px;font-weight:900;color:#ffd700">'+lg[1]+'</div><div style="font-size:11px;color:#cbd5e1">'+lg[2]+'</div>';
        b.onclick=function(){sessionStorage.setItem('vip_grand_done',lg[0]);clearInterval(wt);ov.remove();document.querySelectorAll('button').forEach(function(x){if((x.textContent||'').trim()===lg[1])x.click();});};
      });
      var sk=mk('button','position:fixed;bottom:20px;left:20px;background:#0a201b;color:#ffd700;border:1.5px solid #ffd700;border-radius:12px;padding:8px 18px;font-weight:800;cursor:pointer','تخطي ➔',ov);
      sk.type='button';sk.onclick=function(){sessionStorage.setItem('vip_grand_done','ar');clearInterval(wt);ov.remove();};
    }
    var hdr=document.querySelector('header');
    if(hdr&&!document.getElementById('vip-grand-hero')){
      var u=JSON.parse(localStorage.getItem('vip_profile_data')||'null');
      var hero=mk('div','background:linear-gradient(145deg,#061c17,#0b3b2c 55%,#07151a);border:2px solid #ffd700;border-radius:20px;padding:22px;margin:10px auto;max-width:1140px;color:#fff;text-align:center;box-shadow:0 12px 35px rgba(0,0,0,.65)','',null);
      hero.id='vip-grand-hero';hero.dir='rtl';
      hero.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px"><div style="color:#ffd700;font-weight:900;font-size:16px">👑 بورصة العالمي الدولية للأصول والعقارات VIP</div><div id="vh-auth">'+(u?'<span style="color:#4ade80;font-weight:800;margin-left:8px">✅ '+u.name+' ('+u.role+')</span><button id="vh-out" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:800;cursor:pointer">خروج</button>':'<button id="vh-login" type="button" style="background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:12px;padding:9px 20px;font-weight:900;cursor:pointer">تسجيل الدخول / إكمال الملف ➔</button>')+'</div></div>'
        +'<h2 style="color:#ffd700;font-size:26px;font-weight:900;margin:6px 0">لأنك تستثمر في المستقبل — بوابتك الموحدة للأصول والعقارات والمعادن</h2>'
        +'<p style="color:#e2e8f0;font-size:13.5px;max-width:760px;margin:0 auto 16px">منصة رقمية متكاملة تجمع العقارات، الأراضي الخام، التطوير، الأسهم، سبائك الذهب، المعادن، وإيجار المنفعة بحماية سعي 365 يوماً.</p>'
        +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:10px">'
        +'<div style="background:rgba(5,18,15,.85);border:1px solid rgba(255,215,0,.45);border-radius:12px;padding:10px"><div style="color:#ffd700;font-size:20px;font-weight:900">+500</div><div style="font-size:12px;color:#cbd5e1">فرصة استثمارية</div></div>'
        +'<div style="background:rgba(5,18,15,.85);border:1px solid rgba(255,215,0,.45);border-radius:12px;padding:10px"><div style="color:#ffd700;font-size:20px;font-weight:900">+15</div><div style="font-size:12px;color:#cbd5e1">شريك تمويلي ومصرفي</div></div>'
        +'<div style="background:rgba(5,18,15,.85);border:1px solid rgba(255,215,0,.45);border-radius:12px;padding:10px"><div style="color:#ffd700;font-size:20px;font-weight:900">23</div><div style="font-size:12px;color:#cbd5e1">مجال تداول وأصول</div></div>'
        +'<div style="background:rgba(5,18,15,.85);border:1px solid rgba(255,215,0,.45);border-radius:12px;padding:10px"><div style="color:#ffd700;font-size:20px;font-weight:900">7</div><div style="font-size:12px;color:#cbd5e1">بوابات ولغات عالمية</div></div></div>';
      hdr.parentElement.insertBefore(hero,hdr.nextSibling);
      if(hero.querySelector('#vh-out'))hero.querySelector('#vh-out').onclick=function(){localStorage.removeItem('vip_profile_data');location.reload();};
      if(hero.querySelector('#vh-login'))hero.querySelector('#vh-login').onclick=function(){
        var md=mk('div','position:fixed;inset:0;z-index:2147483647;background:rgba(2,8,7,.9);display:flex;align-items:center;justify-content:center;padding:16px','',document.body);md.dir='rtl';
        md.innerHTML='<div style="background:linear-gradient(145deg,#061c17,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:22px;width:100%;max-width:400px;text-align:center;color:#fff"><div style="font-size:32px">👑</div><h3 style="color:#ffd700;margin:6px 0">أكمل ملفك الشخصي / الدخول السريع</h3><p style="font-size:12px;color:#cbd5e1;margin-bottom:12px">أدخل بريدك الإلكتروني وبياناتك الأساسية دون تعقيد كلمة مرور</p><input id="vp-em" type="email" placeholder="البريد الإلكتروني: name@example.com" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ffd700;background:#091f1a;color:#fff;margin-bottom:8px;direction:ltr"><input id="vp-nm" placeholder="الاسم الكامل *" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ffd700;background:#091f1a;color:#fff;margin-bottom:8px"><input id="vp-ph" placeholder="رقم الهاتف المحمول (05xxxxxxxx) *" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ffd700;background:#091f1a;color:#fff;margin-bottom:8px"><select id="vp-rl" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ffd700;background:#091f1a;color:#ffd700;margin-bottom:12px"><option>عميل يتطلع إلى التملك أو الاستثمار</option><option>وسيط عقاري مرخص (فال)</option><option>مطور عقاري (وافي)</option><option>مستثمر / تاجر ذهب ومعادن</option></select><button id="vp-sv" type="button" style="width:100%;background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:10px;padding:11px;font-weight:900;cursor:pointer">حفظ والدخول فوراً ➔</button><button id="vp-cl" type="button" style="margin-top:10px;background:transparent;color:#94a3b8;border:none;cursor:pointer">إغلاق ✕</button></div>';
        md.querySelector('#vp-cl').onclick=function(){md.remove();};
        md.querySelector('#vp-sv').onclick=function(){var em=(md.querySelector('#vp-em').value||'').trim(),nm=(md.querySelector('#vp-nm').value||'').trim(),ph=(md.querySelector('#vp-ph').value||'').trim(),rl=md.querySelector('#vp-rl').value;if(!em||!nm||!ph){alert('يرجى إدخال البريد الإلكتروني والاسم ورقم الجوال.');return;}localStorage.setItem('vip_profile_data',JSON.stringify({email:em,name:nm,phone:ph,role:rl}));location.reload();};
      };
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootGrand);else bootGrand();
})();

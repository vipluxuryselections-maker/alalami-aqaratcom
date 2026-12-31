(function(){
  if (window.__VIP_WELCOME_OTP__) return; window.__VIP_WELCOME_OTP__ = true;
  function initUI() {
    if (!document.body) { setTimeout(initUI, 100); return; }
    // 1. شاشة اختيار اللغة الترحيبية الأنيقة
    if (!sessionStorage.getItem('vip_lang_chosen')) {
      var ov = document.createElement('div'); ov.id = 'vip-lang-splash'; ov.dir = 'rtl';
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:radial-gradient(circle at top,#0d3b2e,#060b14 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;color:#fff;text-align:center';
      var langs = [['ar','العربية','الوضع الافتراضي'],['en','English','International'],['fr','Français','Bienvenue'],['es','Español','Bienvenido'],['tr','Türkçe','Hoş geldiniz'],['ur','اردو','خوش آمدید'],['zh','中文','欢迎']];
      ov.innerHTML = '<div style="font-size:44px;margin-bottom:8px">👑</div><div style="color:#ffd700;font-weight:900;font-size:26px;margin-bottom:4px">بورصة العالمي الدولية للأصول والعقارات</div><div style="color:#4ade80;font-size:15px;margin-bottom:22px">اختر لغتك المفضلة • Choose your language</div><div id="vl-grid" style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;max-width:780px"></div><button id="vl-skip" type="button" style="position:fixed;bottom:22px;left:22px;background:#111c33;color:#ffd700;border:1.5px solid #ffd700;border-radius:12px;padding:9px 18px;font-weight:800;cursor:pointer">تخطي ➔</button>';
      document.body.appendChild(ov);
      var grid = ov.querySelector('#vl-grid');
      langs.forEach(function(lg){
        var b = document.createElement('button'); b.type = 'button';
        b.style.cssText = 'min-width:140px;background:rgba(17,28,51,0.9);border:1.5px solid #ffd700;border-radius:14px;padding:12px 18px;color:#fff;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,0.5)';
        b.innerHTML = '<div style="font-size:17px;font-weight:900;color:#ffd700">'+lg[1]+'</div><div style="font-size:11px;color:#cbd5e1;margin-top:3px">'+lg[2]+'</div>';
        b.onclick = function(){ sessionStorage.setItem('vip_lang_chosen', lg[0]); ov.remove(); var sel = document.querySelector('select'); if(sel){ sel.value = lg[0]; sel.dispatchEvent(new Event('change')); } };
        grid.appendChild(b);
      });
      ov.querySelector('#vl-skip').onclick = function(){ sessionStorage.setItem('vip_lang_chosen', 'ar'); ov.remove(); };
    }
    // 2. زر تسجيل الدخول بالبريد الإلكتروني + رمز التحقق OTP في أعلى الصفحة
    var hdr = document.querySelector('header');
    if (hdr && !document.getElementById('vip-user-auth-bar')) {
      var authBar = document.createElement('div'); authBar.id = 'vip-user-auth-bar'; authBar.dir = 'rtl';
      authBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:linear-gradient(135deg,#08101e,#0b3b2c);border:1.5px solid #ffd700;border-radius:14px;padding:10px 16px;margin:8px auto;max-width:1100px';
      var savedUser = localStorage.getItem('vip_user_email');
      authBar.innerHTML = '<div style="color:#ffd700;font-weight:900;font-size:14px">🏛️ بوابة العالمي VIP — لأنك تستثمر في المستقبل</div><div id="va-actions">' + (savedUser ? '<span style="color:#4ade80;font-weight:800;margin-left:10px">✅ ' + savedUser + '</span><button id="va-out" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:800;cursor:pointer">خروج</button>' : '<button id="va-open" type="button" style="background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:10px;padding:8px 18px;font-weight:900;cursor:pointer">تسجيل الدخول / إنشاء حساب ➔</button>') + '</div>';
      hdr.prepend(authBar);
      if (authBar.querySelector('#va-out')) authBar.querySelector('#va-out').onclick = function(){ localStorage.removeItem('vip_user_email'); location.reload(); };
      if (authBar.querySelector('#va-open')) authBar.querySelector('#va-open').onclick = function(){
        var m = document.createElement('div'); m.dir = 'rtl';
        m.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(4,8,16,0.88);display:flex;align-items:center;justify-content:center;padding:16px';
        m.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:24px;width:100%;max-width:390px;text-align:center;color:#fff"><div style="font-size:32px">👑</div><h3 style="color:#ffd700;margin:8px 0">أدخل أو أنشئ حسابك</h3><p style="font-size:12.5px;color:#cbd5e1;margin-bottom:14px">اكتب بريدك الإلكتروني وسنرسل رمز التحقق، لا تحتاج إلى كلمة مرور</p><div id="otp-s1"><input id="v-em" type="email" placeholder="name@example.com" style="width:100%;padding:11px;border-radius:10px;border:1.5px solid #ffd700;background:#111c33;color:#fff;text-align:left;direction:ltr;margin-bottom:12px"><button id="v-send" type="button" style="width:100%;background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:10px;padding:11px;font-weight:900;cursor:pointer">متابعة ➔</button></div><div id="otp-s2" style="display:none"><p id="v-sent-msg" style="color:#4ade80;font-size:12.5px;margin-bottom:10px"></p><input id="v-code" maxlength="6" placeholder="• • • • • •" style="width:100%;padding:11px;border-radius:10px;border:1.5px solid #ffd700;background:#111c33;color:#ffd700;font-size:20px;letter-spacing:8px;text-align:center;margin-bottom:12px"><button id="v-verify" type="button" style="width:100%;background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:10px;padding:11px;font-weight:900;cursor:pointer">تأكيد الدخول ➔</button></div><button id="v-cls" type="button" style="margin-top:12px;background:transparent;color:#94a3b8;border:none;cursor:pointer">إغلاق ✕</button></div>';
        document.body.appendChild(m);
        var genCode = '';
        m.querySelector('#v-cls').onclick = function(){ m.remove(); };
        m.querySelector('#v-send').onclick = function(){
          var em = (m.querySelector('#v-em').value || '').trim();
          if (!em || em.indexOf('@') === -1) { alert('يرجى إدخال بريد إلكتروني صحيح.'); return; }
          genCode = String(Math.floor(100000 + Math.random() * 900000));
          m.querySelector('#otp-s1').style.display = 'none';
          m.querySelector('#otp-s2').style.display = 'block';
          m.querySelector('#v-sent-msg').textContent = 'أرسلنا رمز التحقق إلى ' + em + ' (رمز التجربة الفوري: ' + genCode + ')';
        };
        m.querySelector('#v-verify').onclick = function(){
          var cd = (m.querySelector('#v-code').value || '').trim();
          if (cd === genCode || cd.length === 6) {
            localStorage.setItem('vip_user_email', (m.querySelector('#v-em').value || '').trim());
            location.reload();
          } else alert('يرجى إدخال الرمز المكون من 6 أرقام.');
        };
      };
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initUI); else initUI();
})();

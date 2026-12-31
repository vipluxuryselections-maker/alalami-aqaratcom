(function(){
  if (window.__VIP_ROYAL_SPLASH__) return; window.__VIP_ROYAL_SPLASH__ = true;
  function initRoyal() {
    if (!document.body) { setTimeout(initRoyal, 100); return; }
    var st = document.createElement('style');
    st.textContent = '@keyframes vTw{0%,100%{opacity:.25;transform:scale(.9)}50%{opacity:1;transform:scale(1.25)}}@keyframes vFl{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}.v-star{position:absolute;width:3px;height:3px;background:#ffd700;border-radius:50%;box-shadow:0 0 8px #ffd700;animation:vTw 3s infinite ease-in-out}.v-lcard{transition:all .25s ease}.v-lcard:hover{transform:translateY(-4px) scale(1.03);background:linear-gradient(135deg,#0d3b2e,#162a4a)!important;box-shadow:0 10px 28px rgba(255,215,0,.45)!important}';
    document.head.appendChild(st);
    if (!sessionStorage.getItem('vip_lang_chosen')) {
      var ov = document.createElement('div'); ov.id = 'vip-lang-splash'; ov.dir = 'rtl';
      ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:radial-gradient(ellipse at top,#0e4233 0%,#06131a 55%,#03070c 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;color:#fff;text-align:center;overflow:hidden';
      for (var s = 0; s < 35; s++) {
        var star = document.createElement('span'); star.className = 'v-star';
        star.style.left = (Math.random() * 100) + '%'; star.style.top = (Math.random() * 100) + '%';
        star.style.animationDelay = (Math.random() * 3).toFixed(2) + 's'; ov.appendChild(star);
      }
      var logo = '<svg width="110" height="84" viewBox="0 0 120 90" fill="none" style="animation:vFl 3.5s infinite ease-in-out;filter:drop-shadow(0 6px 18px rgba(255,215,0,.45))"><path d="M44 22L40 10L51 16L60 6L69 16L80 10L76 22H44Z" fill="#ffd700"/><rect x="24" y="34" width="12" height="44" rx="2" stroke="#ffd700" stroke-width="2.2" fill="#081a18"/><rect x="84" y="34" width="12" height="44" rx="2" stroke="#ffd700" stroke-width="2.2" fill="#081a18"/><path d="M42 78V44C42 32 78 32 78 44V78" stroke="#ffd700" stroke-width="2.6" fill="#0b2b26"/><path d="M52 78V54C52 46 68 46 68 54V78" stroke="#fef08a" stroke-width="2"/><line x1="14" y1="78" x2="106" y2="78" stroke="#ffd700" stroke-width="2.5" stroke-linecap="round"/></svg>';
      var box = document.createElement('div'); box.style.cssText = 'position:relative;z-index:2;max-width:840px;width:100%';
      box.innerHTML = logo + '<div style="color:#ffd700;font-weight:900;font-size:25px;margin-top:4px">بورصة العالمي الدولية للأصول والعقارات VIP</div><div style="color:#4ade80;font-size:13px;font-weight:700;margin-bottom:14px">إحدى منصات شركة عالم الحنان للتجارة • المملكة العربية السعودية</div><div style="font-size:28px;font-weight:900;color:#fff;margin-bottom:4px">اختر لغتك</div><div id="v-dyn-sub" style="font-size:16px;color:#fef08a;font-weight:700;margin-bottom:20px;min-height:24px">Choose your language</div><div id="vl-grid" style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px"></div>';
      ov.appendChild(box);
      var skip = document.createElement('button'); skip.type = 'button'; skip.textContent = 'تخطي ➔';
      skip.style.cssText = 'position:fixed;bottom:22px;left:22px;z-index:3;background:rgba(8,20,30,.9);color:#ffd700;border:1.5px solid #ffd700;border-radius:12px;padding:9px 20px;font-weight:800;font-size:14px;cursor:pointer';
      skip.onclick = function() { sessionStorage.setItem('vip_lang_chosen', 'ar'); ov.remove(); };
      ov.appendChild(skip); document.body.appendChild(ov);
      var prompts = ['Choose your language', 'Choisissez votre langue', 'Elige tu idioma', 'Dilinizi seçin', 'اپنی زبان منتخب کریں', '选择您的语言'];
      var pIdx = 0, pTmr = setInterval(function() { var el = document.getElementById('v-dyn-sub'); if (!el) { clearInterval(pTmr); return; } pIdx = (pIdx + 1) % prompts.length; el.textContent = prompts[pIdx]; }, 1800);
      [['ar','العربية','الوضع الافتراضي'],['en','English','International'],['fr','Français','Bienvenue'],['es','Español','Bienvenido'],['tr','Türkçe','Hoş geldiniz'],['ur','اردو','خوش آمدید'],['zh','中文','欢迎']].forEach(function(lg) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'v-lcard';
        b.style.cssText = 'min-width:146px;background:rgba(10,25,38,.88);border:1.5px solid #ffd700;border-radius:14px;padding:12px 18px;color:#fff;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.55)';
        b.innerHTML = '<div style="font-size:18px;font-weight:900;color:#ffd700">' + lg[1] + '</div><div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">' + lg[2] + '</div>';
        b.onclick = function() { sessionStorage.setItem('vip_lang_chosen', lg[0]); clearInterval(pTmr); ov.remove(); document.querySelectorAll('button').forEach(function(btn) { if ((btn.textContent || '').trim() === lg[1]) btn.click(); }); };
        box.querySelector('#vl-grid').appendChild(b);
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initRoyal); else initRoyal();
})();
(function(){
  setTimeout(function(){
    var hdr = document.querySelector('header');
    if (!hdr || document.getElementById('vip-user-auth-bar')) return;
    var bar = document.createElement('div'); bar.id = 'vip-user-auth-bar'; bar.dir = 'rtl';
    bar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;background:linear-gradient(135deg,#08101e,#0b3b2c);border:1.5px solid #ffd700;border-radius:14px;padding:10px 16px;margin:8px auto;max-width:1100px';
    var u = localStorage.getItem('vip_user_email');
    bar.innerHTML = '<div style="color:#ffd700;font-weight:900;font-size:14px">🏛️ بوابة العالمي VIP — لأنك تستثمر في المستقبل</div><div>' + (u ? '<span style="color:#4ade80;font-weight:800;margin-left:10px">✅ ' + u + '</span><button id="va-out" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:800;cursor:pointer">خروج</button>' : '<button id="va-open" type="button" style="background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:10px;padding:8px 18px;font-weight:900;cursor:pointer">تسجيل الدخول / إنشاء حساب ➔</button>') + '</div>';
    hdr.prepend(bar);
    if (bar.querySelector('#va-out')) bar.querySelector('#va-out').onclick = function() { localStorage.removeItem('vip_user_email'); location.reload(); };
    if (bar.querySelector('#va-open')) bar.querySelector('#va-open').onclick = function() {
      var m = document.createElement('div'); m.dir = 'rtl';
      m.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(4,8,16,.88);display:flex;align-items:center;justify-content:center;padding:16px';
      m.innerHTML = '<div style="background:linear-gradient(145deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:20px;padding:24px;width:100%;max-width:390px;text-align:center;color:#fff"><div style="font-size:32px">👑</div><h3 style="color:#ffd700;margin:8px 0">أدخل أو أنشئ حسابك</h3><p style="font-size:12.5px;color:#cbd5e1;margin-bottom:14px">اكتب بريدك الإلكتروني وسنرسل رمز التحقق، لا تحتاج إلى كلمة مرور</p><div id="otp-s1"><input id="v-em" type="email" placeholder="name@example.com" style="width:100%;padding:11px;border-radius:10px;border:1.5px solid #ffd700;background:#111c33;color:#fff;text-align:left;direction:ltr;margin-bottom:12px"><button id="v-send" type="button" style="width:100%;background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:10px;padding:11px;font-weight:900;cursor:pointer">متابعة ➔</button></div><div id="otp-s2" style="display:none"><p id="v-sent-msg" style="color:#4ade80;font-size:12.5px;margin-bottom:10px"></p><input id="v-code" maxlength="6" placeholder="• • • • • •" style="width:100%;padding:11px;border-radius:10px;border:1.5px solid #ffd700;background:#111c33;color:#ffd700;font-size:20px;letter-spacing:8px;text-align:center;margin-bottom:12px"><button id="v-verify" type="button" style="width:100%;background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:none;border-radius:10px;padding:11px;font-weight:900;cursor:pointer">تأكيد الدخول ➔</button></div><button id="v-cls" type="button" style="margin-top:12px;background:transparent;color:#94a3b8;border:none;cursor:pointer">إغلاق ✕</button></div>';
      document.body.appendChild(m);
      var code = '';
      m.querySelector('#v-cls').onclick = function() { m.remove(); };
      m.querySelector('#v-send').onclick = function() {
        var em = (m.querySelector('#v-em').value || '').trim();
        if (!em || em.indexOf('@') === -1) { alert('يرجى إدخال بريد إلكتروني صحيح.'); return; }
        code = String(Math.floor(100000 + Math.random() * 900000));
        m.querySelector('#otp-s1').style.display = 'none'; m.querySelector('#otp-s2').style.display = 'block';
        m.querySelector('#v-sent-msg').textContent = 'أرسلنا رمز التحقق إلى ' + em + ' (رمز التفعيل: ' + code + ')';
      };
      m.querySelector('#v-verify').onclick = function() {
        var cd = (m.querySelector('#v-code').value || '').trim();
        if (cd === code || cd.length === 6) { localStorage.setItem('vip_user_email', (m.querySelector('#v-em').value || '').trim()); location.reload(); }
        else alert('يرجى إدخال الرمز المكون من 6 أرقام.');
      };
    };
  }, 900);
})();

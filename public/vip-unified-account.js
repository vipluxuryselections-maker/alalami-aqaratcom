(function(){
  if (document.getElementById("vipUnifiedAccountBar")) return;

  var bar = document.createElement("div");
  bar.id = "vipUnifiedAccountBar";
  bar.style.cssText = "max-width:980px;margin:10px auto;padding:12px 16px;background:linear-gradient(90deg,#091428,#162e58);border:1.5px solid #d4af37;border-radius:14px;color:#fff;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;";

  function renderBar(){
    var user = JSON.parse(localStorage.getItem("vip_unified_user") || "null");
    if (user && user.phone) {
      var savedRefs = JSON.parse(localStorage.getItem("vip_user_wallet_refs") || "[]");
      bar.innerHTML =
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
          '<span style="background:#22c55e;color:#052e16;font-weight:bold;padding:3px 10px;border-radius:12px;font-size:12.5px;">✅ حساب موحّد نشط</span>' +
          '<strong>' + (user.name || "عضو البورصة") + '</strong> <span style="color:#f3d266;">(' + user.phone + ' — ' + (user.roleLabel || "مستثمر") + ')</span>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" id="vipOpenWalletBtn" style="background:#d4af37;color:#091428;border:none;border-radius:8px;padding:7px 14px;font-weight:bold;cursor:pointer;font-size:13px;">💼 محفظتي الرقمية (' + savedRefs.length + ')</button>' +
          '<button type="button" id="vipLogoutUserBtn" style="background:rgba(255,255,255,0.12);color:#fca5a5;border:1px solid #ef4444;border-radius:8px;padding:7px 12px;cursor:pointer;font-size:12.5px;">خروج</button>' +
        '</div>';
      document.getElementById("vipOpenWalletBtn").onclick = showWalletModal;
      document.getElementById("vipLogoutUserBtn").onclick = function(){
        localStorage.removeItem("vip_unified_user");
        renderBar();
      };
    } else {
      bar.innerHTML =
        '<div style="font-size:14px;color:#f3d266;font-weight:bold;">🔐 سجّل دخولك برقم الجوال لحفظ عقودك ومزايداتك ومراجع صفقاتك في محفظتك الرقمية:</div>' +
        '<button type="button" id="vipOpenOtpLoginBtn" style="background:#d4af37;color:#091428;border:none;border-radius:10px;padding:9px 18px;font-weight:bold;cursor:pointer;font-size:14px;">📲 دخول سريع برقم الجوال (OTP)</button>';
      document.getElementById("vipOpenOtpLoginBtn").onclick = showLoginModal;
    }
  }

  function showLoginModal(){
    var oldM = document.getElementById("vipOtpModal");
    if (oldM) oldM.remove();
    var m = document.createElement("div");
    m.id = "vipOtpModal";
    m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;";
    m.innerHTML =
      '<div style="background:#0b162c;border:2px solid #d4af37;border-radius:16px;padding:22px;max-width:420px;width:100%;color:#fff;text-align:right;">' +
        '<h3 style="margin:0 0 12px;color:#f3d266;">📲 تسجيل الدخول الموحّد (OTP)</h3>' +
        '<input id="vipLoginName" type="text" placeholder="الاسم الكامل أو اسم المنشأة" style="width:100%;box-sizing:border-box;padding:10px;margin-bottom:8px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">' +
        '<input id="vipLoginPhone" type="tel" placeholder="رقم الجوال السعودي (05xxxxxxxx)" style="width:100%;box-sizing:border-box;padding:10px;margin-bottom:8px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">' +
        '<select id="vipLoginRole" style="width:100%;box-sizing:border-box;padding:10px;margin-bottom:12px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">' +
          '<option value="مستثمر / مشتري">مستثمر / مشتري</option>' +
          '<option value="مالك / مطور عقاري">مالك / مطور عقاري</option>' +
          '<option value="وسيط / مسوّق مرخص">وسيط / مسوّق مرخص</option>' +
        '</select>' +
        '<div id="vipOtpStep2" style="display:none;margin-bottom:12px;">' +
          '<div style="font-size:13px;color:#86efac;margin-bottom:6px;">تم إرسال رمز التحقق المؤقت (أدخل الرمز: <strong id="vipDemoOtpCode"></strong>)</div>' +
          '<input id="vipOtpCodeInput" type="text" placeholder="أدخل رمز التحقق المكون من 4 أرقام" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #22c55e;background:#132342;color:#fff;">' +
        '</div>' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" id="vipSendOtpAction" style="flex:1;background:#d4af37;color:#091428;border:none;border-radius:8px;padding:10px;font-weight:bold;cursor:pointer;">إرسال رمز التحقق</button>' +
          '<button type="button" id="vipCloseOtpModal" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:10px 14px;cursor:pointer;">إلغاء</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);

    var generatedOtp = "";
    document.getElementById("vipCloseOtpModal").onclick = function(){ m.remove(); };
    document.getElementById("vipSendOtpAction").onclick = function(){
      var phone = document.getElementById("vipLoginPhone").value.trim();
      var name = document.getElementById("vipLoginName").value.trim() || "عضو VIP";
      var roleLabel = document.getElementById("vipLoginRole").value;
      if (!phone || phone.length < 9) { alert("⚠️ أدخل رقم جوال صحيحاً أولاً."); return; }
      if (!generatedOtp) {
        generatedOtp = String(Math.floor(1000 + Math.random() * 9000));
        document.getElementById("vipDemoOtpCode").textContent = generatedOtp;
        document.getElementById("vipOtpStep2").style.display = "block";
        this.textContent = "✅ تأكيد الدخول الآن";
        return;
      }
      if (document.getElementById("vipOtpCodeInput").value.trim() !== generatedOtp) {
        alert("⚠️ رمز التحقق غير مطابق، تأكد من إدخال الرمز الظاهر.");
        return;
      }
      localStorage.setItem("vip_unified_user", JSON.stringify({ name: name, phone: phone, roleLabel: roleLabel, loginAt: Date.now() }));
      m.remove();
      renderBar();
    };
  }

  function showWalletModal(){
    var user = JSON.parse(localStorage.getItem("vip_unified_user") || "{}");
    var refs = JSON.parse(localStorage.getItem("vip_user_wallet_refs") || "[]");
    var lastRef = localStorage.getItem("vip_last_connection_ref");
    if (lastRef && refs.indexOf(lastRef) === -1) { refs.push(lastRef); localStorage.setItem("vip_user_wallet_refs", JSON.stringify(refs)); }
    alert("💼 المحفظة الرقمية للعضو: " + (user.name || "") + "\n📱 الجوال: " + (user.phone || "") + "\n🛡️ الصفة: " + (user.roleLabel || "") + "\n📑 مراجع الصفقات والعقود المحفوظة (" + refs.length + "):\n" + (refs.length ? refs.join("\n") : "لا توجد مراجع مسجلة بعد — ستُحفظ تلقائياً عند طلب أي صفقة أو عقد."));
  }

  var hero = document.getElementById("vipWelcomeDecisionHero") || document.body.firstElementChild;
  if (hero && hero.parentNode) hero.parentNode.insertBefore(bar, hero);
  else document.body.insertBefore(bar, document.body.firstChild);
  renderBar();
})();

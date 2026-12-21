(function(){
  if (document.getElementById("vipWelcomeDecisionHero")) return;

  var style = document.createElement("style");
  style.textContent = `
    @keyframes vipPulse { 0%{box-shadow:0 0 0 0 rgba(34,197,94,0.7);} 70%{box-shadow:0 0 0 10px rgba(34,197,94,0);} 100%{box-shadow:0 0 0 0 rgba(34,197,94,0);} }
    .vip-pulse-dot { display:inline-block; width:11px; height:11px; background:#22c55e; border-radius:50%; margin-inline-end:8px; animation:vipPulse 1.8s infinite; }
    .vip-hero-card { background:linear-gradient(135deg,#091428 0%,#13284c 100%); border:1.5px solid #d4af37; border-radius:16px; padding:22px 20px; margin:14px auto 18px; max-width:980px; color:#fff; box-shadow:0 12px 30px rgba(0,0,0,0.28); text-align:right; }
    .vip-hero-actions { display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:12px; margin-top:16px; }
    .vip-act-btn { border:none; border-radius:12px; padding:13px 16px; font-weight:bold; font-size:15px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; transition:transform .15s; }
    .vip-act-btn:hover { transform:translateY(-2px); }
    .vip-role-bar { display:flex; flex-wrap:wrap; gap:8px; margin-top:14px; padding-top:12px; border-top:1px solid rgba(212,175,55,0.3); align-items:center; }
    .vip-role-pill { background:rgba(255,255,255,0.08); color:#f3d266; border:1px solid rgba(212,175,55,0.5); border-radius:20px; padding:6px 14px; font-size:13px; cursor:pointer; }
    .vip-role-pill.active { background:#d4af37; color:#091428; font-weight:bold; }
  `;
  document.head.appendChild(style);

  var hero = document.createElement("section");
  hero.id = "vipWelcomeDecisionHero";
  hero.className = "vip-hero-card";
  hero.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
      <span style="background:rgba(34,197,94,0.15);border:1px solid #22c55e;color:#86efac;padding:4px 12px;border-radius:20px;font-size:13px;font-weight:bold;">
        <span class="vip-pulse-dot"></span>أصحاب القرار ومستشارو الصفقات متصلون الآن
      </span>
      <span style="color:#f3d266;font-size:13px;">وجهتك المباشرة للصفقات المعتمدة</span>
    </div>
    <h2 style="margin:6px 0 8px;font-size:21px;color:#fff;line-height:1.4;">أهلاً بك.. لقد وصلت لوجهتك، وأنت لست وحدك!</h2>
    <p style="margin:0;color:#cbd5e1;font-size:14.5px;line-height:1.6;">نربطك مباشرةً بصاحب الصفقة أو صاحب القرار بكل وضوح وأمان. اختر مسارك الفوري الآن:</p>
    <div class="vip-hero-actions">
      <button type="button" id="vipDirectCallBtn" class="vip-act-btn" style="background:#22c55e;color:#052e16;">📞 اتصال مباشر / معاينة حية مع صاحب القرار</button>
      <button type="button" id="vipDirectMsgBtn" class="vip-act-btn" style="background:#d4af37;color:#091428;">💬 مراسلة فورية مع صاحب الصفقة</button>
      <button type="button" id="vipBrowseDealsBtn" class="vip-act-btn" style="background:#1e3a8a;color:#fff;border:1px solid #60a5fa;">🔍 تصفح الصفقات والـ 360° VR</button>
    </div>
    <div class="vip-role-bar">
      <span style="font-size:13px;color:#94a3b8;">تخصيص الواجهة حسب صفتك:</span>
      <button type="button" class="vip-role-pill active" data-vip-role="visitor">👤 زائر / مستثمر (واجهة مبسطة)</button>
      <button type="button" class="vip-role-pill" data-vip-role="owner">🏢 مالك / مطور</button>
      <button type="button" class="vip-role-pill" data-vip-role="broker">🤝 وسيط / مسوّق محترف</button>
    </div>
  `;

  var mainEl = document.querySelector("main") || document.body;
  mainEl.insertBefore(hero, mainEl.firstChild);

  function logAndConnect(mode) {
    var refCode = "VIP-" + Math.floor(100000 + Math.random() * 900000);
    localStorage.setItem("vip_last_connection_ref", refCode);
    if (mode === "call") {
      var liveSec = document.querySelector("[id*='live'], [id*='meeting'], [id*='preview']");
      if (liveSec) liveSec.scrollIntoView({ behavior: "smooth" });
      alert("🟢 تم تسجيل طلب الربط المباشر برقم مرجعي (" + refCode + ") لحفظ حق الأطراف.\nسيتم نقلك الآن لقناة المعاينة الحية والاتصال بصاحب القرار.");
    } else if (mode === "msg") {
      var chatSec = document.querySelector("[id*='chat'], [id*='negotiation'], [id*='contact']");
      if (chatSec) chatSec.scrollIntoView({ behavior: "smooth" });
      alert("💬 تم فتح قناة المراسلة الفورية برقم مرجعي (" + refCode + ").\nيمكنك إرسال رسالتك مباشرة لصاحب العرض أو مستشار الصفقة.");
    } else {
      var mktSec = document.querySelector("[id*='market'], [id*='listings'], [id*='feed']");
      if (mktSec) mktSec.scrollIntoView({ behavior: "smooth" });
    }
  }

  document.getElementById("vipDirectCallBtn").onclick = function(){ logAndConnect("call"); };
  document.getElementById("vipDirectMsgBtn").onclick = function(){ logAndConnect("msg"); };
  document.getElementById("vipBrowseDealsBtn").onclick = function(){ logAndConnect("browse"); };

  var staffUnlocked = false;
  function hideStaffSections() {
    if (staffUnlocked) return;
    document.querySelectorAll("section, div, button, a").forEach(function(el){
      var txt = (el.textContent || "").trim();
      if ((txt === "بوابة الموظفين" || txt === "إدارة الموظفين والبوابة الداخلية") && el.children.length === 0) {
        var box = el.closest("section") || el;
        box.style.display = "none";
        box.dataset.vipAdminHidden = "1";
      }
    });
  }
  hideStaffSections();

  var tapCount = 0, tapTimer;
  document.addEventListener("click", function(e){
    var h = e.target.closest("h1, header");
    if (h) {
      tapCount++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(function(){ tapCount = 0; }, 1500);
      if (tapCount >= 5) {
        staffUnlocked = true;
        document.querySelectorAll("[data-vip-admin-hidden='1']").forEach(function(el){ el.style.display = ""; });
        alert("🔓 تم إظهار بوابة الإدارة والموظفين المفوضين.");
        tapCount = 0;
      }
    }
  });

  function applyRoleView(role) {
    localStorage.setItem("vip_user_role", role);
    document.querySelectorAll(".vip-role-pill").forEach(function(b){
      b.classList.toggle("active", b.getAttribute("data-vip-role") === role);
    });
    document.querySelectorAll("section").forEach(function(sec){
      if (sec.id === "vipWelcomeDecisionHero" || sec.dataset.vipAdminHidden === "1") return;
      var t = sec.textContent || "";
      var isBrokerOnly = t.indexOf("حفظ حق الوسيط") !== -1 || t.indexOf("توزيع السعي بالتساوي") !== -1;
      if (role === "visitor" && isBrokerOnly) sec.style.display = "none";
      else sec.style.display = "";
    });
  }

  document.querySelectorAll(".vip-role-pill").forEach(function(btn){
    btn.addEventListener("click", function(){ applyRoleView(btn.getAttribute("data-vip-role")); });
  });

  var savedRole = localStorage.getItem("vip_user_role") || "visitor";
  applyRoleView(savedRole);
})();

(function(){
  function mountWelcomeHero(){
    if (document.getElementById("vipWelcomeDecisionHero")) return;
    var targetH = Array.from(document.querySelectorAll("h1,h2,h3,div,section")).find(function(el){
      return el.textContent && el.textContent.trim().indexOf("الرئيسية والترابط الحي") === 0 && el.children.length <= 2;
    });
    var container = targetH ? (targetH.closest("section") || targetH.parentElement) : document.body;

    var style = document.createElement("style");
    style.textContent = `
      @keyframes vipPulse { 0%{box-shadow:0 0 0 0 rgba(34,197,94,0.7);} 70%{box-shadow:0 0 0 10px rgba(34,197,94,0);} 100%{box-shadow:0 0 0 0 rgba(34,197,94,0);} }
      .vip-pulse-dot { display:inline-block; width:11px; height:11px; background:#22c55e; border-radius:50%; margin-inline-end:8px; animation:vipPulse 1.8s infinite; }
      .vip-hero-card { background:linear-gradient(135deg,#091428 0%,#13284c 100%); border:2px solid #d4af37; border-radius:16px; padding:20px 18px; margin:12px auto 18px; max-width:980px; color:#fff; box-shadow:0 12px 30px rgba(0,0,0,0.3); text-align:right; }
      .vip-hero-actions { display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:12px; margin-top:16px; }
      .vip-act-btn { border:none; border-radius:12px; padding:13px 16px; font-weight:bold; font-size:15px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; }
      .vip-role-bar { display:flex; flex-wrap:wrap; gap:8px; margin-top:14px; padding-top:12px; border-top:1px solid rgba(212,175,55,0.3); align-items:center; }
      .vip-role-pill { background:rgba(255,255,255,0.08); color:#f3d266; border:1px solid rgba(212,175,55,0.5); border-radius:20px; padding:6px 14px; font-size:13px; cursor:pointer; }
      .vip-role-pill.active { background:#d4af37; color:#091428; font-weight:bold; }
    `;
    document.head.appendChild(style);

    var hero = document.createElement("div");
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
        <span style="font-size:13px;color:#94a3b8;">صفتك الحالية:</span>
        <button type="button" class="vip-role-pill active" data-vip-role="visitor">👤 زائر / مستثمر</button>
        <button type="button" class="vip-role-pill" data-vip-role="owner">🏢 مالك / مطور</button>
        <button type="button" class="vip-role-pill" data-vip-role="broker">🤝 وسيط / مسوّق محترف</button>
      </div>
    `;

    if (container && container.parentNode && container !== document.body) {
      container.parentNode.insertBefore(hero, container);
    } else {
      document.body.insertBefore(hero, document.body.firstChild);
    }

    function goPage(num, msg) {
      var ref = "VIP-" + Math.floor(100000 + Math.random() * 900000);
      var btn = Array.from(document.querySelectorAll("button")).find(function(b){ return b.textContent.trim() === String(num); });
      if (btn) btn.click();
      if (msg) alert(msg + "\nرقم المرجع لحفظ الحقوق: " + ref);
    }
    document.getElementById("vipDirectCallBtn").onclick = function(){ goPage(2, "🟢 تم تسجيل طلب الربط المباشر وجاري نقلك لغرفة المعاينة الحية والاتصال بصاحب القرار."); };
    document.getElementById("vipDirectMsgBtn").onclick = function(){ goPage(3, "💬 تم فتح قناة المراسلة الفورية والتفاوض مع صاحب الصفقة."); };
    document.getElementById("vipBrowseDealsBtn").onclick = function(){ goPage(2, ""); };
    document.querySelectorAll(".vip-role-pill").forEach(function(b){
      b.onclick = function(){
        document.querySelectorAll(".vip-role-pill").forEach(function(x){ x.classList.remove("active"); });
        b.classList.add("active");
      };
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountWelcomeHero);
  else mountWelcomeHero();
  setTimeout(mountWelcomeHero, 500);
})();

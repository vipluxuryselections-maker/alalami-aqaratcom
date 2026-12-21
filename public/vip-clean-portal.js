(function(){
  function buildCleanPortal(){
    if (document.getElementById("vipCleanPortalToggle")) return;

    var style = document.createElement("style");
    style.textContent = `
      .vip-clean-bar { max-width:980px; margin:10px auto; padding:10px 14px; background:#0b162c; border:1px solid #d4af37; border-radius:12px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; color:#fff; }
      .vip-drawer-btn { background:#d4af37; color:#0b162c; border:none; border-radius:10px; padding:9px 16px; font-weight:bold; font-size:14px; cursor:pointer; }
      .vip-collapsed-area { display:none !important; }
      body.vip-pro-expanded .vip-collapsed-area { display:block !important; }
    `;
    document.head.appendChild(style);

    var bar = document.createElement("div");
    bar.id = "vipCleanPortalToggle";
    bar.className = "vip-clean-bar";
    bar.innerHTML = `
      <div style="font-size:14px;color:#f3d266;font-weight:bold;">✨ الوضع المبسّط مُفعّل لسهولة التصفح</div>
      <button type="button" id="vipToggleProDrawerBtn" class="vip-drawer-btn">☰ فتح القائمة الشاملة وأدوات المحترفين (6 أقسام)</button>
    `;

    var hero = document.getElementById("vipWelcomeDecisionHero");
    if (hero && hero.parentNode) hero.parentNode.insertBefore(bar, hero.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);

    var allSections = Array.from(document.querySelectorAll("section, fieldset"));
    allSections.forEach(function(sec, idx){
      if (sec.id === "vipWelcomeDecisionHero") return;
      var txt = (sec.textContent || "");
      var isEssential = idx === 0 || txt.indexOf("السوق واستكشاف الفرص") !== -1 || txt.indexOf("إضافة عقار أو أصل") !== -1;
      if (!isEssential) sec.classList.add("vip-collapsed-area");
    });

    var btn = document.getElementById("vipToggleProDrawerBtn");
    btn.addEventListener("click", function(){
      var expanded = document.body.classList.toggle("vip-pro-expanded");
      btn.textContent = expanded ? "✖ إغلاق القائمة المتقدمة والعودة للواجهة المبسّطة" : "☰ فتح القائمة الشاملة وأدوات المحترفين (6 أقسام)";
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buildCleanPortal);
  else buildCleanPortal();
  setTimeout(buildCleanPortal, 700);
})();

(function(){
  function applyUnifiedBrandIdentity(){
    if (document.getElementById("vipBrandIdentityHub")) return;

    var fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = "https://googleapis.com";
    document.head.appendChild(fontLink);

    var st = document.createElement("style");
    st.textContent = `
      body, button, input, select, textarea { font-family: 'Cairo', Tahoma, sans-serif !important; }
      .vip-brand-banner {
        max-width: 980px; margin: 14px auto; padding: 20px 22px;
        background: linear-gradient(135deg, #050b18 0%, #0d1f3d 60%, #162e58 100%);
        border: 2px solid #d4af37; border-radius: 18px; color: #fff;
        box-shadow: 0 16px 40px rgba(0,0,0,0.45);
      }
      .vip-logo-crest {
        width: 56px; height: 56px; border-radius: 14px;
        background: linear-gradient(135deg, #d4af37, #f3d266);
        color: #050b18; font-weight: 800; font-size: 20px;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 15px rgba(212,175,55,0.4); flex-shrink: 0;
      }
      .vip-unified-tabs {
        display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px;
        padding-top: 14px; border-top: 1px solid rgba(212,175,55,0.35);
      }
      .vip-utab-btn {
        background: rgba(255,255,255,0.07); color: #f3d266;
        border: 1px solid rgba(212,175,55,0.45); border-radius: 10px;
        padding: 9px 14px; font-weight: 700; font-size: 13.5px; cursor: pointer;
      }
      .vip-utab-btn.active {
        background: linear-gradient(90deg, #d4af37, #f3d266);
        color: #050b18; border-color: #f3d266;
      }
    `;
    document.head.appendChild(st);

    var hub = document.createElement("div");
    hub.id = "vipBrandIdentityHub";
    hub.className = "vip-brand-banner";
    hub.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="vip-logo-crest">VIP</div>
          <div>
            <div style="font-size:12px;color:#f3d266;font-weight:700;letter-spacing:0.5px;">ALALAMI GLOBAL EXCHANGE • البورصة العالمية ستيشن</div>
            <h1 style="margin:2px 0;font-size:21px;font-weight:800;color:#fff;">بورصة العالمي الدولية للأصول والعقارات</h1>
            <div style="font-size:13px;color:#cbd5e1;">إحدى منصات <strong>شركة عالم الحنان للتجارة</strong> — المملكة العربية السعودية</div>
          </div>
        </div>
        <div style="text-align:left;">
          <span style="display:inline-block;background:rgba(34,197,94,0.18);border:1px solid #22c55e;color:#86efac;padding:5px 12px;border-radius:20px;font-size:12.5px;font-weight:700;">🟢 منصة معتمدة ومتصلة مباشرة</span>
        </div>
      </div>
      <div class="vip-unified-tabs">
        <button type="button" class="vip-utab-btn active" data-tab="deals">🏆 الفرص والمزادات الحية</button>
        <button type="button" class="vip-utab-btn" data-tab="syndicates">🏛️ المحافظ الاستثمارية المشتركة</button>
        <button type="button" class="vip-utab-btn" data-tab="matching">🎯 المطابقة الذكية والجدوى (ROI)</button>
        <button type="button" class="vip-utab-btn" data-tab="contracts">📜 العقود الذكية والفواتير (QR)</button>
        <button type="button" class="vip-utab-btn" data-tab="network">🏢 إدارة الفرق والشبكة المهنية</button>
      </div>
    `;

    document.body.insertBefore(hub, document.body.firstChild);

    var tabMap = {
      deals: ["vipSeedDealsSection", "vipRoiAndAuctionSection"],
      syndicates: ["vipSyndicatesSection"],
      matching: ["vipSmartMatchingSection", "vipRoiAndAuctionSection"],
      contracts: ["vipSmartContractSection", "vipReferralAndZatcaSection"],
      network: ["vipLuxuryAndAgencySection", "vipReferralAndZatcaSection"]
    };

    var allControlledIds = ["vipSeedDealsSection", "vipSyndicatesSection", "vipRoiAndAuctionSection", "vipSmartMatchingSection", "vipSmartContractSection", "vipReferralAndZatcaSection", "vipLuxuryAndAgencySection"];

    function switchVipTab(tabKey){
      document.querySelectorAll(".vip-utab-btn").forEach(function(b){
        b.classList.toggle("active", b.getAttribute("data-tab") === tabKey);
      });
      var showIds = tabMap[tabKey] || [];
      allControlledIds.forEach(function(id){
        var el = document.getElementById(id);
        if (!el) return;
        if (showIds.indexOf(id) !== -1) {
          el.style.display = (id === "vipRoiAndAuctionSection" || id === "vipReferralAndZatcaSection" || id === "vipLuxuryAndAgencySection") ? "grid" : "block";
        } else {
          el.style.display = "none";
        }
      });
    }

    hub.querySelectorAll(".vip-utab-btn").forEach(function(btn){
      btn.addEventListener("click", function(){ switchVipTab(btn.getAttribute("data-tab")); });
    });

    setTimeout(function(){ switchVipTab("deals"); }, 900);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyUnifiedBrandIdentity);
  else applyUnifiedBrandIdentity();
  setTimeout(applyUnifiedBrandIdentity, 800);
})();
(function(){
  function injectRealLogo(){
    var crest = document.querySelector(".vip-logo-crest");
    if (!crest || crest.querySelector("img")) return;
    crest.style.padding = "0";
    crest.style.overflow = "hidden";
    crest.style.border = "2px solid #f3d266";
    crest.innerHTML = '<img src="/vip-official-logo.png?v=1" alt="شعار بورصة العالمي الدولية" style="width:100%;height:100%;object-fit:cover;display:block;">';
  }
  setTimeout(injectRealLogo, 500);
  setTimeout(injectRealLogo, 1500);
})();

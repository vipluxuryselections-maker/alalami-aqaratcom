(function(){
  if (window.__vipCleanLayoutDone) return;
  window.__vipCleanLayoutDone = true;

  var font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://googleapis.com";
  document.head.appendChild(font);

  var st = document.createElement("style");
  st.textContent = `
    body, button, input, select, textarea { font-family: 'Cairo', Tahoma, sans-serif !important; }
    #vipCleanBrandCard {
      max-width: 980px; margin: 14px auto; padding: 20px;
      background: linear-gradient(135deg, rgba(5,11,24,0.92), rgba(14,34,68,0.88)), url('/vip-featured-banner.png?v=1') center/cover;
      border: 2px solid #d4af37; border-radius: 18px; color: #fff;
      box-shadow: 0 12px 32px rgba(0,0,0,0.4);
    }
    .vip-logo-frame {
      width: 66px; height: 66px; border-radius: 16px; border: 2px solid #f3d266;
      overflow: hidden; background: #091428; flex-shrink: 0;
    }
    .vip-logo-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .vip-quick-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(212,175,55,0.35); }
    .vip-qpill { background: #d4af37; color: #050b18; border: none; border-radius: 10px; padding: 8px 14px; font-weight: 700; font-size: 13.5px; cursor: pointer; }
    .vip-qpill.alt { background: rgba(255,255,255,0.12); color: #f3d266; border: 1px solid #d4af37; }
  `;
  document.head.appendChild(st);

  function mountCleanHeader() {
    if (document.getElementById("vipCleanBrandCard")) return;
    var card = document.createElement("div");
    card.id = "vipCleanBrandCard";
    card.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="vip-logo-frame"><img src="/vip-official-logo.png?v=999" alt="VIP"></div>
          <div>
            <div style="font-size:12px;color:#f3d266;font-weight:700;">ALALAMI GLOBAL EXCHANGE • البورصة العالمية ستيشن</div>
            <h2 style="margin:2px 0;font-size:20px;font-weight:800;color:#fff;">بورصة العالمي الدولية للأصول والعقارات</h2>
            <div style="font-size:13px;color:#cbd5e1;">إحدى منصات <strong>شركة عالم الحنان للتجارة</strong> — المملكة العربية السعودية</div>
          </div>
        </div>
        <span style="background:rgba(34,197,94,0.2);border:1px solid #22c55e;color:#86efac;padding:5px 12px;border-radius:20px;font-size:12.5px;font-weight:700;">🟢 متصل بالخادم السحابي</span>
      </div>
      <div class="vip-quick-pills">
        <button type="button" class="vip-qpill" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='2')b.click()})">🛒 استعراض السوق والفرص</button>
        <button type="button" class="vip-qpill alt" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='3')b.click()})">🎥 المعاينة الحية والاجتماعات</button>
        <button type="button" class="vip-qpill alt" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='4')b.click()})">📒 المكتب والدفتر</button>
        <button type="button" class="vip-qpill alt" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='5')b.click()})">🏦 الشركاء والتمويل</button>
        <button type="button" class="vip-qpill alt" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='6')b.click()})">👤 حسابي والاشتراكات</button>
      </div>
    `;
    var header = document.querySelector("header");
    if (header && header.parentNode) header.parentNode.insertBefore(card, header.nextSibling);
    else document.body.insertBefore(card, document.body.firstChild);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountCleanHeader);
  else mountCleanHeader();
  setTimeout(mountCleanHeader, 500);
})();

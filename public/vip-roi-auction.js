(function(){
  if (document.getElementById("vipRoiAndAuctionSection")) return;

  var box = document.createElement("section");
  box.id = "vipRoiAndAuctionSection";
  box.style.cssText = "max-width:980px;margin:18px auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px;";
  box.innerHTML = `
    <div style="background:#0b162c;border:1.5px solid #d4af37;border-radius:16px;padding:18px;color:#fff;">
      <h3 style="margin:0 0 10px;color:#f3d266;font-size:18px;">📊 مستشار التقييم والجدوى الاستثمارية (ROI)</h3>
      <p style="margin:0 0 12px;font-size:13px;color:#cbd5e1;">احسب سعر المتر والعائد السنوي المتوقع وفترة استرداد رأس المال فوراً:</p>
      <div style="display:grid;gap:8px;">
        <input id="vipRoiPrice" type="number" placeholder="إجمالي سعر العقار / المشروع (ريال)" style="padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
        <input id="vipRoiArea" type="number" placeholder="المساحة الإجمالية (م²)" style="padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
        <input id="vipRoiRent" type="number" placeholder="الدخل الإيجاري السنوي المتوقع (ريال)" style="padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
        <button type="button" id="vipCalcRoiBtn" style="background:#d4af37;color:#0b162c;border:none;border-radius:8px;padding:10px;font-weight:bold;cursor:pointer;">احسب الجدوى والعائد الآن</button>
      </div>
      <div id="vipRoiResult" style="margin-top:12px;padding:10px;background:#132342;border-radius:8px;font-size:13.5px;color:#86efac;display:none;"></div>
    </div>

    <div style="background:#0b162c;border:1.5px solid #ef4444;border-radius:16px;padding:18px;color:#fff;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="margin:0;color:#fca5a5;font-size:18px;">🔨 قاعة المزادات الزمنية الحية</h3>
        <span id="vipAuctionTimer" style="background:#991b1b;color:#fff;padding:3px 10px;border-radius:12px;font-size:12.5px;font-weight:bold;">ينتهي خلال: 02:45:00</span>
      </div>
      <div style="background:#132342;border:1px solid rgba(239,68,68,0.4);border-radius:10px;padding:12px;margin-bottom:10px;">
        <div style="font-weight:bold;color:#fff;font-size:15px;">أرض تجارية زاوية — الرياض (حي الياسمين)</div>
        <div style="font-size:13px;color:#cbd5e1;margin-top:4px;">المساحة: 2,400 م² | صك إلكتروني محدث</div>
        <div style="font-size:16px;font-weight:bold;color:#f3d266;margin-top:6px;">أعلى سوم حالي: <span id="vipHighestBid">8,450,000</span> ريال</div>
      </div>
      <div style="display:flex;gap:8px;">
        <input id="vipNewBidInput" type="number" placeholder="أدخل مبلغ المزايدة (ريال)" style="flex:1;padding:9px;border-radius:8px;border:1px solid #ef4444;background:#132342;color:#fff;">
        <button type="button" id="vipPlaceBidBtn" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:9px 16px;font-weight:bold;cursor:pointer;">زايد الآن</button>
      </div>
    </div>
  `;

  var contractSec = document.getElementById("vipSmartContractSection") || document.body;
  if (contractSec && contractSec.parentNode && contractSec !== document.body) contractSec.parentNode.insertBefore(box, contractSec.nextSibling);
  else document.body.appendChild(box);

  document.getElementById("vipCalcRoiBtn").onclick = function(){
    var price = Number(document.getElementById("vipRoiPrice").value || 0);
    var area = Number(document.getElementById("vipRoiArea").value || 0);
    var rent = Number(document.getElementById("vipRoiRent").value || 0);
    if (!price) { alert("أدخل سعر العقار أولاً"); return; }
    var meterPrice = area > 0 ? Math.round(price / area).toLocaleString("en-US") + " ريال/م²" : "غير محدد";
    var roiPct = rent > 0 ? ((rent / price) * 100).toFixed(2) + "%" : "غير محدد";
    var payback = rent > 0 ? (price / rent).toFixed(1) + " سنة" : "غير محدد";
    var res = document.getElementById("vipRoiResult");
    res.style.display = "block";
    res.innerHTML = "• سعر المتر المربع: <strong>" + meterPrice + "</strong><br>• العائد الاستثماري السنوي (ROI): <strong>" + roiPct + "</strong><br>• فترة استرداد رأس المال: <strong>" + payback + "</strong>";
  };

  var currentBid = 8450000;
  document.getElementById("vipPlaceBidBtn").onclick = function(){
    var val = Number(document.getElementById("vipNewBidInput").value || 0);
    if (val <= currentBid) { alert("⚠️ يجب أن يكون مبلغ المزايدة أعلى من السوم الحالي (" + currentBid.toLocaleString("en-US") + " ريال)."); return; }
    currentBid = val;
    document.getElementById("vipHighestBid").textContent = currentBid.toLocaleString("en-US");
    document.getElementById("vipNewBidInput").value = "";
    alert("🎉 تم تسجيل سومك الجديد بنجاح (" + currentBid.toLocaleString("en-US") + " ريال) في سجل المزاد الحي!");
  };

  var secs = 9900;
  setInterval(function(){
    if (secs <= 0) return;
    secs--;
    var h = String(Math.floor(secs / 3600)).padStart(2, "0");
    var m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
    var s = String(secs % 60).padStart(2, "0");
    var el = document.getElementById("vipAuctionTimer");
    if (el) el.textContent = "ينتهي خلال: " + h + ":" + m + ":" + s;
  }, 1000);
})();

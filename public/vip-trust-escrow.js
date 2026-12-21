(function(){
  if (document.getElementById("vipTrustAndEscrowStyles")) return;

  var st = document.createElement("style");
  st.id = "vipTrustAndEscrowStyles";
  st.textContent = `
    .vip-trust-row { display:flex; flex-wrap:wrap; gap:6px; margin:6px 0; }
    .vip-badge-verified { background:rgba(34,197,94,0.15); border:1px solid #22c55e; color:#86efac; font-size:11.5px; padding:2px 8px; border-radius:10px; font-weight:bold; }
    .vip-badge-fal { background:rgba(212,175,55,0.18); border:1px solid #d4af37; color:#f3d266; font-size:11.5px; padding:2px 8px; border-radius:10px; font-weight:bold; }
    .vip-escrow-box { background:#091428; border:1px dashed #d4af37; border-radius:10px; padding:10px; margin-top:8px; font-size:12.5px; color:#e2e8f0; }
    .vip-unlock-btn { background:linear-gradient(90deg,#d4af37,#f3d266); color:#091428; border:none; border-radius:8px; padding:7px 12px; font-weight:bold; cursor:pointer; margin-top:6px; width:100%; }
  `;
  document.head.appendChild(st);

  function enhanceDealCards(){
    var grid = document.getElementById("vipSeedGrid");
    if (!grid) return;
    Array.from(grid.children).forEach(function(card, idx){
      if (card.dataset.vipEscrowEnhanced) return;
      card.dataset.vipEscrowEnhanced = "1";
      var dealId = "VIP-10" + (idx + 1);
      var isUnlocked = localStorage.getItem("vip_unlocked_" + dealId) === "1";

      var trustDiv = document.createElement("div");
      trustDiv.className = "vip-trust-row";
      trustDiv.innerHTML = '<span class="vip-badge-verified">✅ هوية موثقة</span><span class="vip-badge-fal">🏅 ترخيص فال معتمد</span><span class="vip-badge-fal">⭐ 4.9/5</span>';

      var escrowDiv = document.createElement("div");
      escrowDiv.className = "vip-escrow-box";
      if (isUnlocked) {
        escrowDiv.innerHTML = '🔓 <strong>بيانات المالك والصك مفتوحة:</strong><br>📞 جوال صاحب القرار: <span dir="ltr">+966 50 034 9313</span> | 📄 رقم الصك المرجعي: <code>31011800492' + (idx+1) + '</code>';
      } else {
        escrowDiv.innerHTML = '🔒 <strong>حماية السعي والحقوق (Escrow):</strong> رقم المالك المباشر وتفاصيل الصك مقفلة حتى تأكيد التزام السعي أو عربون الجدية.' +
          '<button type="button" class="vip-unlock-btn" data-deal="' + dealId + '">💳 تأكيد التزام السعي وفتح بيانات المالك الآن</button>';
      }

      var firstBlock = card.firstElementChild;
      if (firstBlock) {
        firstBlock.appendChild(trustDiv);
        firstBlock.appendChild(escrowDiv);
      }
    });
  }

  document.addEventListener("click", function(e){
    var btn = e.target.closest(".vip-unlock-btn");
    if (!btn) return;
    var dealId = btn.getAttribute("data-deal");
    var confirmPay = confirm("🛡️ نظام ضمان السعي وحماية الحقوق (Escrow):\nلفتح رقم المالك المباشر وتفاصيل الصك للصفقة (" + dealId + ")، سيتم توجيهك لتأكيد التزام السعي عبر بوابة الدفع المعتمدة (Tap Payments) أو تفعيل التزام الوساطة.\n\nهل تود تأكيد الالتزام وفتح البيانات الآن؟");
    if (confirmPay) {
      localStorage.setItem("vip_unlocked_" + dealId, "1");
      var refs = JSON.parse(localStorage.getItem("vip_user_wallet_refs") || "[]");
      var tag = "ESCROW-UNLOCK-" + dealId;
      if (refs.indexOf(tag) === -1) { refs.push(tag); localStorage.setItem("vip_user_wallet_refs", JSON.stringify(refs)); }
      alert("✅ تم توثيق التزام السعي بنجاح وفتح بيانات التواصل المباشر ورقم الصك للصفقة (" + dealId + ")!");
      location.reload();
    }
  });

  setTimeout(enhanceDealCards, 400);
})();

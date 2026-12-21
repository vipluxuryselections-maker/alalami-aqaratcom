(function(){
  if (document.getElementById("vipLuxuryAndAgencySection")) return;

  var luxStyle = document.createElement("style");
  luxStyle.textContent = `
    body {
      background: radial-gradient(circle at top right, #0f2347 0%, #060d1c 55%, #030711 100%) !important;
      color: #f8fafc;
    }
    section, .vip-hero-card, .vip-clean-bar {
      backdrop-filter: blur(12px) !important;
      -webkit-backdrop-filter: blur(12px) !important;
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(212, 175, 55, 0.25) !important;
    }
    button {
      transition: all 0.2s ease !important;
    }
    button:hover {
      filter: brightness(1.08);
    }
  `;
  document.head.appendChild(luxStyle);

  var teamMembers = JSON.parse(localStorage.getItem("vip_agency_team") || '[{"name":"سعود العتيبي — مدير مبيعات الرياض","role":"وسيط أول (فال)","deals":4},{"name":"نورة القحطاني — مستشارة استثمار جدة","role":"مستشارة أصول","deals":6}]');
  var feedPosts = JSON.parse(localStorage.getItem("vip_market_feed") || '[{"author":"مكتب العالمي — الرياض","time":"منذ 12 دقيقة","text":"🔥 مطلوب بشكل عاجل أرض تجارية على طريق الملك فهد أو العليا بمساحة 3000م² — المشتري جاهز للإفراغ الفوري."},{"author":"مجموعة التطوير العقاري — جدة","time":"منذ 35 دقيقة","text":"🏗️ تم افتتاح باب الشراكة والوساطة لمشروع واجهة أبحر السكني (24 فيلا مودرن) بسعي مجزٍ للوسطاء المعتمدين."}]');

  var sec = document.createElement("section");
  sec.id = "vipLuxuryAndAgencySection";
  sec.style.cssText = "max-width:980px;margin:18px auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px;";
  sec.innerHTML = `
    <div style="background:rgba(11,22,44,0.88);border:1.5px solid #d4af37;border-radius:16px;padding:18px;color:#fff;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;color:#f3d266;font-size:18px;">🏢 إدارة فريق المكتب والوساطة (Agency Team)</h3>
        <span style="font-size:12px;color:#86efac;">توزيع الصفقات والمتابعة</span>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <input id="vipNewMemberName" type="text" placeholder="اسم المسوّق / الوسيط والمدينة" style="flex:1;padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;">
        <button type="button" id="vipAddMemberBtn" style="background:#d4af37;color:#091428;border:none;border-radius:8px;padding:9px 14px;font-weight:bold;cursor:pointer;">+ إضافة</button>
      </div>
      <div id="vipTeamListBox" style="display:grid;gap:8px;"></div>
    </div>

    <div style="background:rgba(11,22,44,0.88);border:1.5px solid #38bdf8;border-radius:16px;padding:18px;color:#fff;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;color:#7dd3fc;font-size:18px;">🌐 نبض السوق والشبكة المهنية الحية</h3>
        <span style="font-size:12px;color:#cbd5e1;">تحديثات الوسطاء والمطورين</span>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <input id="vipNewPostInput" type="text" placeholder="انشر طلباً عاجلاً أو تحديثاً لشبكة الوسطاء..." style="flex:1;padding:9px;border-radius:8px;border:1px solid #38bdf8;background:#132342;color:#fff;">
        <button type="button" id="vipPublishPostBtn" style="background:#38bdf8;color:#091428;border:none;border-radius:8px;padding:9px 14px;font-weight:bold;cursor:pointer;">نشر</button>
      </div>
      <div id="vipFeedListBox" style="display:grid;gap:8px;max-height:230px;overflow-y:auto;"></div>
    </div>
  `;

  var synSec = document.getElementById("vipSyndicatesSection") || document.body;
  if (synSec && synSec.parentNode && synSec !== document.body) synSec.parentNode.insertBefore(sec, synSec.nextSibling);
  else document.body.appendChild(sec);

  function renderTeam(){
    var box = document.getElementById("vipTeamListBox");
    box.innerHTML = "";
    teamMembers.forEach(function(m, i){
      var row = document.createElement("div");
      row.style.cssText = "background:#132342;border:1px solid rgba(212,175,55,0.35);border-radius:8px;padding:9px 12px;display:flex;justify-content:space-between;align-items:center;font-size:13.5px;";
      row.innerHTML = '<div><strong>' + m.name + '</strong><div style="font-size:12px;color:#94a3b8;">' + m.role + ' • صفقات مسندة: ' + m.deals + '</div></div>' +
        '<button type="button" data-i="' + i + '" class="vip-assign-deal" style="background:rgba(34,197,94,0.2);color:#86efac;border:1px solid #22c55e;border-radius:6px;padding:4px 10px;cursor:pointer;font-size:12px;">+ إسناد صفقة</button>';
      box.appendChild(row);
    });
  }

  function renderFeed(){
    var box = document.getElementById("vipFeedListBox");
    box.innerHTML = "";
    feedPosts.forEach(function(p){
      var item = document.createElement("div");
      item.style.cssText = "background:#132342;border-right:3px solid #38bdf8;border-radius:8px;padding:10px;font-size:13px;";
      item.innerHTML = '<div style="display:flex;justify-content:space-between;color:#7dd3fc;font-weight:bold;font-size:12px;margin-bottom:4px;"><span>' + p.author + '</span><span>' + p.time + '</span></div><div>' + p.text + '</div>';
      box.appendChild(item);
    });
  }

  document.getElementById("vipAddMemberBtn").onclick = function(){
    var v = document.getElementById("vipNewMemberName").value.trim();
    if (!v) return;
    teamMembers.push({ name: v, role: "مسوّق معتمد بالفريق", deals: 1 });
    localStorage.setItem("vip_agency_team", JSON.stringify(teamMembers));
    document.getElementById("vipNewMemberName").value = "";
    renderTeam();
  };

  document.getElementById("vipTeamListBox").onclick = function(e){
    var b = e.target.closest(".vip-assign-deal");
    if (!b) return;
    var idx = Number(b.getAttribute("data-i"));
    teamMembers[idx].deals += 1;
    localStorage.setItem("vip_agency_team", JSON.stringify(teamMembers));
    renderTeam();
    alert("✅ تم إسناد صفقة جديدة للعضو (" + teamMembers[idx].name + ") بنجاح!");
  };

  document.getElementById("vipPublishPostBtn").onclick = function(){
    var txt = document.getElementById("vipNewPostInput").value.trim();
    if (!txt) return;
    var u = JSON.parse(localStorage.getItem("vip_unified_user") || "null");
    feedPosts.unshift({ author: (u && u.name) ? u.name : "عضو البورصة VIP", time: "الآن", text: txt });
    localStorage.setItem("vip_market_feed", JSON.stringify(feedPosts));
    document.getElementById("vipNewPostInput").value = "";
    renderFeed();
  };

  renderTeam();
  renderFeed();
})();

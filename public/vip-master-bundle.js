(function(){
  if (window.__vipMasterClean2027) return;
  window.__vipMasterClean2027 = true;

  var phone = localStorage.getItem("vip_owner_phone") || "966500349313";
  var st = document.createElement("style");
  st.textContent = "body::before,body::after,html::before,html::after{display:none!important;content:none!important;}.vip-box{max-width:980px;margin:14px auto;padding:18px;background:linear-gradient(135deg,#060e1f,#102447);border:1.5px solid #d4af37;border-radius:16px;color:#fff;box-shadow:0 12px 30px rgba(0,0,0,0.4);}.vip-inp{padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;font-size:13px;}.vip-btn{background:linear-gradient(90deg,#d4af37,#f3d266);color:#050b18;border:none;border-radius:8px;padding:9px 16px;font-weight:bold;cursor:pointer;}.vip-lp{background:rgba(255,255,255,0.1);color:#f3d266;border:1px solid #d4af37;padding:4px 10px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:bold;}.vip-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;}";
  document.head.appendChild(st);

  document.addEventListener("click", function(e){
    var d = document.querySelector(".drawer,.sidebar,[id*=drawer],[class*=drawer]");
    if (d && !d.contains(e.target) && !e.target.closest("button")) { d.style.display = "none"; }
  });

  function mountVIP(){
    if (document.getElementById("vipRootClean2027")) return;
    var pts = Number(localStorage.getItem("vip_free_pts") || 0);
    var root = document.createElement("div");
    root.id = "vipRootClean2027";
    root.innerHTML =
      '<div class="vip-box" style="background:linear-gradient(135deg,rgba(5,11,24,0.88),rgba(14,34,68,0.84)),url(/vip-featured-banner.png?v=2027) center/cover;border-width:2px;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">' +
          '<div style="display:flex;align-items:center;gap:14px;">' +
            '<img src="/vip-official-logo.png?v=2027" alt="VIP" style="width:68px;height:68px;border-radius:16px;border:2px solid #f3d266;object-fit:cover;">' +
            '<div>' +
              '<div style="font-size:12px;color:#f3d266;font-weight:bold;">ALALAMI GLOBAL EXCHANGE • البورصة العالمية ستيشن</div>' +
              '<h2 style="margin:2px 0;font-size:19.5px;color:#fff;">بورصة العالمي الدولية للأصول والعقارات</h2>' +
              '<div style="font-size:13px;color:#cbd5e1;">إحدى منصات <strong>شركة عالم الحنان للتجارة</strong> — عقارات، أراضٍ خام، تطوير، أسهم، سبائك ذهب، معادن صناعية، معدات ثقيلة، وإيجار المنفعة</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' +
                '<button type="button" class="vip-lp" data-vip-lang="ar">العربية</button>' +
                '<button type="button" class="vip-lp" data-vip-lang="en">English</button>' +
                '<button type="button" class="vip-lp" data-vip-lang="fr">Français</button>' +
                '<button type="button" class="vip-lp" data-vip-lang="es">Español</button>' +
                '<button type="button" class="vip-lp" data-vip-lang="tr">Türkçe</button>' +
                '<button type="button" class="vip-lp" data-vip-lang="ur">اردو</button>' +
                '<button type="button" class="vip-lp" data-vip-lang="zh-CN">中文</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<span style="background:rgba(34,197,94,0.2);border:1px solid #22c55e;color:#86efac;padding:5px 12px;border-radius:20px;font-size:12.5px;font-weight:bold;">🛡️ حق المنصة محفوظ 365 يوماً</span>' +
        '</div>' +
      '</div>' +

      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">🌍 خريطة الطلبات العكسية والبحث الخليجي الشامل (الدولة ⬅️ المدينة ⬅️ الحي + 30 تصنيفاً)</h3>' +
        '<div class="vip-grid" style="margin-bottom:8px;">' +
          '<select id="gPurp" class="vip-inp"><option>شراء</option><option>بيع</option><option>إيجار (تأجير)</option><option>استئجار (طلب)</option><option>استثمار وتطوير</option><option>تشغيل وإدارة</option><option>صيانة</option><option>مقاولات وإشراف</option></select>' +
          '<select id="gCat" class="vip-inp">' +
            '<optgroup label="🏠 السكني"><option>فيلا</option><option>شقة</option><option>برج سكني</option><option>عمارة سكنية</option><option>حوش</option><option>قصر / مجمع سكني</option></optgroup>' +
            '<optgroup label="🏢 التجاري والإداري"><option>أرض خام / تجارية</option><option>مول تجاري</option><option>مبنى إداري</option><option>مبنى مكتبي</option><option>محطة وقود</option><option>معرض / مستودع</option></optgroup>' +
            '<optgroup label="🏨 الفندقي والصحي والزراعي"><option>فندق</option><option>برج فندقي</option><option>منتجع</option><option>شاليه</option><option>مستشفى / مركز طبي</option><option>مزرعة</option></optgroup>' +
            '<optgroup label="🏗️ المقاولات والهندسة والتشغيل"><option>مقاول بناء وتشطيب</option><option>مكتب هندسي</option><option>مكتب إشراف هندسي</option><option>صيانة مباني وفنادق وأبراج ومولات</option><option>تشغيل مباني ومولات وأبراج</option></optgroup>' +
          '</select>' +
          '<select id="gCntry" class="vip-inp"><option>المملكة العربية السعودية</option><option>الإمارات العربية المتحدة</option><option>دولة قطر</option><option>دولة الكويت</option><option>مملكة البحرين</option><option>سلطنة عُمان</option><option>دولة أخرى</option></select>' +
          '<input id="gCity" class="vip-inp" list="gccCities" placeholder="المدينة (الرياض، جدة، دبي، الدوحة...)">' +
          '<datalist id="gccCities"><option value="الرياض"><option value="جدة"><option value="مكة المكرمة"><option value="المدينة المنورة"><option value="الدمام"><option value="الخبر"><option value="دبي"><option value="أبوظبي"><option value="الدوحة"><option value="الكويت"><option value="المنامة"><option value="مسقط"></datalist>' +
          '<input id="gDist" class="vip-inp" placeholder="الحي / المنطقة (إلزامي للدقة)">' +
          '<input id="gSpec" class="vip-inp" placeholder="المساحة والميزانية الجادة (ريال)">' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
          '<button type="button" id="gAddBtn" class="vip-btn">➕ نشر في خريطة الطلبات والعروض الخليجية</button>' +
          '<button type="button" id="gWaBtn" class="vip-btn" style="background:#25cd66;color:#052e16;">📲 إرسال للمستشار المباشر</button>' +
        '</div>' +
        '<div id="gFeedList" style="display:grid;gap:8px;margin-bottom:10px;"></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;border-top:1px solid rgba(212,175,55,0.3);padding-top:10px;">' +
          '<input id="cpnInp27" class="vip-inp" placeholder="كود الخصم (VIP10 أو VIP20 أو VIP35)" style="flex:1;min-width:200px;">' +
          '<button type="button" id="cpnBtn27" class="vip-btn">🎟️ تفعيل الكوبون</button>' +
          '<span id="cpnRes27" style="color:#86efac;font-weight:bold;font-size:13px;"></span>' +
        '</div>' +
      '</section>' +
      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">🎮 ألعاب الذكاء والربح المجاني الحصرية لـ VIP (بدون أي اشتراك مدفوع!)</h3>' +
        '<div class="vip-grid">' +
          '<div style="background:#091428;padding:12px;border-radius:10px;border:1px solid rgba(212,175,55,0.4);">' +
            '<div style="font-size:13px;color:#f3d266;font-weight:bold;margin-bottom:6px;">🏛️ 1. خزينة الصفقات الذهبية (ذكاء استثماري)</div>' +
            '<div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">أصل بقيمة 10,000,000 ريال يحقق دخلاً سنوياً 900,000 ريال، كم العائد السنوي؟</div>' +
            '<select id="vVaultSel27" class="vip-inp"><option value="7">7%</option><option value="9">9%</option><option value="12">12%</option></select> ' +
            '<button type="button" id="vVaultBtn27" class="vip-btn">افتح الخزينة</button>' +
            '<div id="vVaultRes27" style="margin-top:6px;color:#86efac;font-size:12px;font-weight:bold;"></div>' +
          '</div>' +
          '<div style="background:#091428;padding:12px;border-radius:10px;border:1px solid rgba(34,197,94,0.4);">' +
            '<div style="font-size:13px;color:#86efac;font-weight:bold;margin-bottom:6px;">🌱 2. سفراء النماء العقاري (اربح مجاناً بالنشر والتفاعل)</div>' +
            '<div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">رصيدك المجاني الحالي: <strong id="ptsVal27" style="color:#f3d266;font-size:15px;">' + pts + '</strong> نقطة (كل 1000 نقطة = باقة مجانية + قسيمة سعي!)</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button type="button" id="btnDaily27" class="vip-btn" style="padding:6px 10px;font-size:12px;">🎁 مكافأة اليوم (+50)</button>' +
              '<button type="button" id="btnShare27" class="vip-btn" style="padding:6px 10px;font-size:12px;background:#25cd66;color:#052e16;">📲 انشر واربح (+150)</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">📚 مكتبة النماذج القياسية والآليات التنفيذية (10 نماذج بدون أسماء أو تواريخ)</h3>' +
        '<div style="background:rgba(212,175,55,0.12);border-right:3.5px solid #d4af37;padding:8px 12px;border-radius:8px;font-size:12.5px;color:#f3d266;margin-bottom:10px;line-height:1.7;">' +
          '⚖️ <strong>القاعدة العامة الحاكمة لكافة الصفقات:</strong> تخضع آلية التنفيذ، والسعر، ونسبة الخصم، والنسب التعاقدية، ونسبة السعي وتوزيعها لمرونة العرض المقدَّم من المالك أو البائع والاتفاق المبرم بين الأطراف في كل صفقة على حدة.' +
        '</div>' +
        '<select id="vSel27" class="vip-inp" style="width:100%;margin-bottom:8px;">' +
          '<option value="0">1. إقرار وموافقة مالك + آلية برنامج إيجار المنفعة (100 مليون فأعلى)</option>' +
          '<option value="1">2. إقرار وموافقة مالك + آلية البيع بالآجل (دفعات متساوية + سعي مرة واحدة)</option>' +
          '<option value="2">3. خطاب رغبة شراء عقار بالتمويل والرهن المقيد (50%) + الآلية التنفيذية</option>' +
          '<option value="3">4. عرض وشراء سبائك ذهب سويسري (9999 / 99.99) + الآلية المصرفية بنك تو بنك</option>' +
          '<option value="4">5. خطاب رغبة جادة في شراء أسهم مصرفية + الآلية البنكية (جميع البنوك السعودية)</option>' +
          '<option value="5">6. عقد اتفاق بيع وتوريد سبائك ألمنيوم (EN 576:2003) + ملحق عمولة مستقل</option>' +
          '<option value="6">7. عرض وشراء حديد تسليح — شرائح المستودعات + آلية الاستلام والسعي مناصفة</option>' +
          '<option value="7">8. عرض وشراء حديد تسليح بالاعتماد البنكي (LC الدوّار) أو MT103 + MT705 + ضمان 20%</option>' +
          '<option value="8">9. قرار تنظيمي وضوابط خطابات المعاينة والالتزام بالشراء (صفائح النحاس 99.99% / المعدات)</option>' +
          '<option value="9">10. بروتوكول حماية السعاة (NCNDA) وآلية التعريف بالوكيل المفوّض وتقديم خطاب الرغبة</option>' +
        '</select>' +
        '<textarea id="vTxt27" rows="6" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#091428;color:#fff;border:1px solid #d4af37;font-size:13px;line-height:1.8;margin-bottom:8px;"></textarea>' +
        '<button type="button" id="vPrt27" class="vip-btn">🖨️ طباعة النموذج والآلية الرسمية (PDF)</button>' +
      '</section>' +

      '<div style="position:fixed;bottom:14px;right:14px;z-index:99999;display:flex;gap:8px;">' +
        '<button type="button" id="waFloat27" class="vip-btn" style="background:#25cd66;color:#052e16;border-radius:30px;">💬 واتساب مباشر</button>' +
        '<button type="button" id="telFloat27" class="vip-btn" style="border-radius:30px;">📞 اتصال</button>' +
      '</div>';

    var hdr = document.querySelector("header");
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(root, hdr.nextSibling);
    else document.body.insertBefore(root, document.body.firstChild);

    document.getElementById("waFloat27").onclick = function(){ window.open("https://" + "wa.me/" + phone, "_blank"); };
    document.getElementById("telFloat27").onclick = function(){ location.href = "tel:+" + phone; };

    var feed = JSON.parse(localStorage.getItem("vip_gcc_feed27") || "null") || [
      { purp: "استئجار (طلب)", cat: "محطة وقود", cntry: "المملكة العربية السعودية", city: "الرياض", dist: "الملقا / النرجس / الياسمين", spec: "طلب مباشر وجاد للتنفيذ الفوري" },
      { purp: "شراء", cat: "شقة", cntry: "المملكة العربية السعودية", city: "الرياض", dist: "شمال الرياض", spec: "مساحة فوق 150 م2 — حد مليون ريال" }
    ];
    function drawFeed(){
      var b = document.getElementById("gFeedList"); b.innerHTML = "";
      feed.forEach(function(q){
        var d = document.createElement("div"); d.style.cssText = "background:#091428;padding:9px 12px;border-radius:8px;border:1px solid rgba(212,175,55,0.45);font-size:13px;";
        d.innerHTML = "<strong>🏷️ " + q.purp + " — " + q.cat + "</strong> | 🌍 " + q.cntry + " - " + q.city + " (حي: " + q.dist + ") • " + q.spec;
        b.appendChild(d);
      });
    }
    drawFeed();

    document.getElementById("gAddBtn").onclick = function(){
      var city = document.getElementById("gCity").value.trim(), dist = document.getElementById("gDist").value.trim();
      if (!city || !dist) { alert("يرجى تحديد المدينة والحي لضمان دقة المطابقة."); return; }
      feed.unshift({ purp: document.getElementById("gPurp").value, cat: document.getElementById("gCat").value, cntry: document.getElementById("gCntry").value, city: city, dist: dist, spec: document.getElementById("gSpec").value.trim() || "جاد" });
      localStorage.setItem("vip_gcc_feed27", JSON.stringify(feed)); drawFeed();
    };
    document.getElementById("gWaBtn").onclick = function(){
      var msg = document.getElementById("gPurp").value + " - " + document.getElementById("gCat").value + " | " + document.getElementById("gCntry").value + " - " + document.getElementById("gCity").value + " - حي " + document.getElementById("gDist").value + " (" + document.getElementById("gSpec").value + ")";
      window.open("https://" + "wa.me/" + phone + "?text=" + encodeURIComponent(msg), "_blank");
    };
    document.getElementById("cpnBtn27").onclick = function(){
      var k = document.getElementById("cpnInp27").value.trim().toUpperCase();
      var m = { "VIP10": "خصم 10%", "VIP20": "خصم 20% + شهر مجاني", "VIP35": "خصم 35% + شهر مجاني" };
      document.getElementById("cpnRes27").textContent = m[k] ? ("✅ تم التفعيل: " + m[k]) : "❌ كود غير صحيح";
    };
    document.getElementById("vVaultBtn27").onclick = function(){
      document.getElementById("vVaultRes27").textContent = (document.getElementById("vVaultSel27").value === "9") ? "🎉 أحسنت! فُتحت الخزينة — كوبونك: VIP20" : "حاول مرة أخرى";
    };
    document.getElementById("btnDaily27").onclick = function(){
      pts += 50; localStorage.setItem("vip_free_pts", pts); document.getElementById("ptsVal27").textContent = pts; alert("🎉 أضيفت 50 نقطة مجانية!");
    };
    document.getElementById("btnShare27").onclick = function(){
      pts += 150; localStorage.setItem("vip_free_pts", pts); document.getElementById("ptsVal27").textContent = pts;
      window.open("https://" + "wa.me/?text=" + encodeURIComponent("اكتشف بورصة العالمي الدولية للأصول والعقارات VIP: " + location.origin), "_blank");
    };

    var tpls = [
      "【1. نموذج إقرار وموافقة مالك + آلية برنامج إيجار المنفعة】\n• النص الرسمي: أقر أنا / [اسم المالك] هوية رقم [رقم الهوية] بأنني أملك العقار الكائن في دولة [الدولة] مدينة [المدينة] حي [الحي] مساحة [المساحة] م2 بصك رقم [رقم الصك] مثمن بمبلغ [قيمة التثمين] ريال، وأوافق على إدخاله في برنامج إيجار المنفعة حسب الاتفاق.\n• الآلية التنفيذية: 1) قيمة التثمين 100,000,000 ريال فأعلى. 2) دون وكالة استثمارية أو رهن. 3) الشرائح: (10% مالك + 5% سعي × 10 أشهر) أو (20% مالك + 5% سعي × 10 دفعات) أو (20% مالك + 5% سعي × 5 دفعات). 4) توزيع السعي بالتساوي على الأطراف الثلاثة وتجديده مع العقد.\n• الأوراق المطلوبة (6): صورة الصك، الكروكي، تثمين حديث، تقرير سمة حديث، خطاب الإقرار موقع ومختوم، وخطاب التزام بشرط جزائي.",
      "【2. نموذج إقرار وموافقة مالك + آلية البيع بالآجل】\n• النص الرسمي: أقر أنا / [اسم المالك] هوية رقم [رقم الهوية] بأنني أملك العقار بصك رقم [رقم الصك] بقيمة [القيمة] ريال، وأوافق على البيع بالآجل.\n• الآلية التنفيذية: 1) السداد على دفعات متساوية + نسبة السعي المتفق عليها مرة واحدة. 2) تبقى الملكية باسم المالك ولا يتم الإفراغ إلا بعد سداد آخر دفعة.",
      "【3. نموذج خطاب رغبة شراء عقار بالتمويل والرهن المقيد (50%) + الآلية】\n• النص الرسمي: رغبة جادة في شراء العقار بصك رقم [رقم الصك] بسعر [السعر] ريال.\n• الآلية التنفيذية: 1) تبقى الملكية باسم المالك ولا يتم الإفراغ إلا بعد استلام كامل الثمن وفك الرهن. 2) تصدر وكالة خاصة مقيدة بالرهن فقط لصالح الممول دون وكالة استثمارية.",
      "【4. نموذج عرض وشراء سبائك ذهب سويسري (9999 / 99.99) + الآلية المصرفية】\n• المواصفات: سبائك ذهب سويسري نقاوة 99.99 بشهاداتها، ملك فرد مودعة في البنك.\n• الآلية التنفيذية: 1) تقديم خطاب التزام سعاة (NCNDA). 2) إثبات المقدرة المالية والاجتماع مع المالك للاطلاع على أوراق الذهب الرسمية. 3) النقل المصرفي المباشر (بنك تو بنك) بنسبة الخصم والسعي المتفق عليها.",
      "【5. نموذج خطاب رغبة جادة في شراء أسهم مصرفية + الآلية البنكية】\n• النص الرسمي: رغبة جادة في شراء عدد [الكمية] سهم من أسهم مصرف [اسم البنك] عبر التنفيذ المصرفي المباشر (بنك إلى بنك عبر جميع البنوك السعودية).\n• الشروط (4): المشتري فرد، إقرار مالك الأسهم بتوفرها وملكيتها، إقرار الملاءة المالية، وخطاب رسمي على مطبوعات المشتري مصدّق من الغرفة التجارية متضمناً أسماء السعاة وحصصهم.",
      "【6. نموذج عقد اتفاق بيع وتوريد سبائك ألمنيوم (EN 576:2003) + الآلية】\n• المواصفات: سبائك ألمنيوم غير مخلوط مطابقة للمواصفة EN 576:2003 بنقاء 99.99% - 97%، وزن السبيكة 1 كجم.\n• الآلية التنفيذية: ضمان الدفعة المقدمة بسند لأمر، وتوزيع السعي بالتساوي (50% لوسيط البائع و50% لوسيط المشتري) بموجب ملحق عمولة مستقل.",
      "【7. نموذج عرض وشراء حديد تسليح — شرائح المستودعات + الآلية】\n• المواصفات: حديد تسليح من المستودعات للدفع الفوري واستلام المستودعات حسب شرائح الكميات.\n• الآلية التنفيذية: يشترط للمعاينة تقديم خطاب رغبة شراء والتزام بحقوق السعاة، ويُوزع السعي مناصفة بين جهة البائع وجهة المشتري.",
      "【8. نموذج عرض وشراء حديد تسليح بالاعتماد البنكي (LC) أو MT103 + الآلية】\n• المواصفات: حديد تسليح درجة أولى GR60 مسحوب على الحار شامل الضريبة والتأمين والنقل.\n• الآلية التنفيذية: تحويل بنكي MT103 لكامل المبلغ مع MT705، أو اعتماد بنكي دوّار (LC) بنسبة 20% بضمان بنك المشتري، مقابل ضمان بنكي من البائع لحسن الأداء بنسبة 20%.",
      "【9. نموذج قرار تنظيمي وضوابط خطابات المعاينة والالتزام بالشراء (صفائح النحاس 99.99% / المعدات)】\n• الضوابط الإلزامية: صدور الطلب من المشتري النهائي نفسه أو ممثله المفوّض رسمياً، الإقرار بصحة الصفة والشرط الجزائي المستقل، وحظر الإفصاح عن المواقع أو البيانات إلا بعد التحقق وتوثيق حقوق الوسطاء.",
      "【10. نموذج بروتوكول حماية السعاة (NCNDA) وآلية التعريف بالوكيل المفوّض】\n• الآلية التنفيذية: توقيع اتفاقية عدم الالتفاف وحفظ الحقوق متضمنة أسماء السعاة وحصصهم أولاً، وبعد استلامها يتم التعريف بالوكيل المفوّض لتوجيه خطاب رغبة الشراء وإثبات الملاءة البنكية (MT705)."
    ];
    var sel = document.getElementById("vSel27"), txt = document.getElementById("vTxt27");
    sel.onchange = function(){ txt.value = tpls.at(Number(sel.value)); };
    txt.value = tpls.at(0);

    document.getElementById("vPrt27").onclick = function(){
      var w = window.open("", "_blank");
      w.document.write('<html dir="rtl"><body style="font-family:Tahoma;padding:30px;white-space:pre-line"><h2>نموذج وثيقة رسمية — بورصة العالمي الدولية للأصول والعقارات</h2><p>' + txt.value + '</p><p><strong>بند حفظ الحقوق:</strong> يلتزم الأطراف بحفظ كامل حقوق منصة العالمي للأصول والعقارات (شركة عالم الحنان للتجارة) لمدة 365 يوماً.</p><script>window.print();<\/script></body></html>');
      w.document.close();
    };
  }

  var lm = { "English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","zh":"zh-CN","zh-CN":"zh-CN","العربية":"ar","ar":"ar" };
  var tc = JSON.parse(localStorage.getItem("vip_tr_clean27") || "{}");

  function ap(g){
    document.documentElement.dir = (g === "ar" || g === "ur") ? "rtl" : "ltr";
    var m = tc[g] || {}, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue; if (g === "ar") { n.nodeValue = n._o; continue; }
      var t = n._o.trim(); if (t && m[t]) n.nodeValue = n._o.replace(t, m[t]);
    }
  }

  async function tr(g){
    if (!g) return; localStorage.setItem("vip_active_lang", g); if (g === "ar") { ap("ar"); return; }
    tc[g] = tc[g] || {}; ap(g);
    var ms = Array(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue; var t = n._o.trim();
      if (t && /[\u0600-\u06FF]/.test(t) && !tc[g][t] && ms.indexOf(t) === -1) ms.push(t);
    }
    var host = ["translate", "googleapis", "com"].join(".");
    for (var i = 0; i < ms.length; i += 15) {
      var ch = ms.slice(i, i + 15);
      await Promise.all(ch.map(async function(tx){
        try {
          var q = ["client=gtx", "sl=ar", "tl=" + g, "dt=t", "q=" + encodeURIComponent(tx)].join(String.fromCharCode(38));
          var r = await fetch("https://" + host + "/translate_a/single?" + q);
          var d = await r.json();
          var o = (d && d.at(0)) ? d.at(0).map(function(x){ return x.at(0); }).join("") : tx;
          if (o && o !== tx) tc[g][tx] = o;
        } catch(e){}
      }));
      localStorage.setItem("vip_tr_clean27", JSON.stringify(tc)); ap(g);
    }
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest("button,a,[data-vip-lang],[data-lang]"); if (!b) return;
    var k = b.getAttribute("data-vip-lang") || b.getAttribute("data-lang") || b.textContent.trim();
    if (lm[k]) { tr(lm[k]); return; }
    var a = localStorage.getItem("vip_active_lang"); if (a && a !== "ar") setTimeout(function(){ tr(a); }, 350);
  }, true);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountVIP);
  else mountVIP();
  setTimeout(mountVIP, 400);
})();
(function(){
  if (window.__vipPage2Inject2027) return;
  window.__vipPage2Inject2027 = true;

  var catsHTML =
    '<optgroup label="🏠 السكني"><option>فيلا</option><option>شقة</option><option>برج سكني</option><option>عمارة سكنية</option><option>حوش</option><option>قصر / مجمع سكني</option></optgroup>' +
    '<optgroup label="🏢 التجاري والإداري"><option>أرض خام / تجارية</option><option>مول تجاري</option><option>مبنى إداري</option><option>مبنى مكتبي</option><option>محطة وقود</option><option>معرض / مستودع</option></optgroup>' +
    '<optgroup label="🏨 الفندقي والصحي والزراعي"><option>فندق</option><option>برج فندقي</option><option>منتجع</option><option>شاليه</option><option>مستشفى / مركز طبي</option><option>مزرعة</option></optgroup>' +
    '<optgroup label="🏗️ المقاولات والهندسة والتشغيل"><option>مقاول بناء وتشطيب</option><option>مكتب هندسي</option><option>مكتب إشراف هندسي</option><option>صيانة مباني وفنادق وأبراج ومولات</option><option>تشغيل مباني ومولات وأبراج</option></optgroup>';

  var countriesHTML = '<option>المملكة العربية السعودية</option><option>الإمارات العربية المتحدة</option><option>دولة قطر</option><option>دولة الكويت</option><option>مملكة البحرين</option><option>سلطنة عُمان</option><option>دولة أخرى</option>';

  function enhancePage2(){
    document.querySelectorAll("select").forEach(function(s){
      if (s.dataset.vipEnhanced) return;
      var txt = s.textContent || "";
      if (txt.indexOf("أصل أو منشأة") !== -1 || txt.indexOf("كل الأنواع") !== -1) {
        s.insertAdjacentHTML("beforeend", catsHTML);
        s.dataset.vipEnhanced = "1";
      }
      if (txt.indexOf("بيع") !== -1 && txt.indexOf("إيجار") !== -1 && txt.indexOf("استئجار") === -1) {
        s.insertAdjacentHTML("beforeend", '<option>استئجار (طلب)</option><option>تشغيل وإدارة</option><option>صيانة</option><option>مقاولات وإشراف</option>');
        s.dataset.vipEnhanced = "1";
      }
      if (txt.indexOf("الرياض") !== -1 && txt.indexOf("مكة المكرمة") !== -1 && txt.indexOf("الإمارات") === -1) {
        s.insertAdjacentHTML("afterbegin", countriesHTML);
        s.dataset.vipEnhanced = "1";
      }
    });
  }

  enhancePage2();
  setInterval(enhancePage2, 1200);
})();
(function(){
  if (window.__vipManualLoc2027) return;
  window.__vipManualLoc2027 = true;

  function addManualGeoToBourse(){
    var btns = Array.from(document.querySelectorAll("button"));
    var myLocBtn = btns.find(function(b){ return (b.textContent || "").trim() === "موقعي"; });
    if (!myLocBtn || document.getElementById("vipManualGeoBox")) return;

    var wrap = document.createElement("div");
    wrap.id = "vipManualGeoBox";
    wrap.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;padding:10px;background:rgba(19,35,66,0.9);border:1px solid #d4af37;border-radius:10px;align-items:center;";
    wrap.innerHTML =
      '<span style="color:#f3d266;font-size:12.5px;font-weight:bold;">📍 تحديد الموقع يدوياً (إضافةً لـ GPS):</span>' +
      '<select id="mGeoCountry" class="vip-inp" style="padding:7px;"><option>السعودية</option><option>الإمارات</option><option>قطر</option><option>الكويت</option><option>البحرين</option><option>عُمان</option><option>دولة أخرى</option></select>' +
      '<input id="mGeoCity" class="vip-inp" style="padding:7px;min-width:130px;" placeholder="المدينة (الرياض، جدة، دبي...)">' +
      '<input id="mGeoDistrict" class="vip-inp" style="padding:7px;min-width:140px;" placeholder="الحي أو اسم الموقع / رابط خريطة">' +
      '<button type="button" id="mGeoApply" class="vip-btn" style="padding:7px 14px;">تثبيت الموقع</button>' +
      '<span id="mGeoStatus" style="color:#86efac;font-size:12px;font-weight:bold;"></span>';

    myLocBtn.parentNode.insertBefore(wrap, myLocBtn.nextSibling);

    document.getElementById("mGeoApply").onclick = function(){
      var c = document.getElementById("mGeoCountry").value;
      var ct = document.getElementById("mGeoCity").value.trim();
      var ds = document.getElementById("mGeoDistrict").value.trim();
      if (!ct) { alert("يرجى كتابة اسم المدينة."); return; }
      var full = c + " - " + ct + (ds ? " (" + ds + ")" : "");
      localStorage.setItem("vip_selected_manual_loc", full);
      document.getElementById("mGeoStatus").textContent = "✅ تم تثبيت الموقع: " + full;
    };
  }

  addManualGeoToBourse();
  setInterval(addManualGeoToBourse, 1200);
})();
(function(){
  if (window.__vipSheinWhiteFriday2027) return;
  window.__vipSheinWhiteFriday2027 = true;

  function updateAffiliateCards(){
    document.querySelectorAll("h3, h4, a, div").forEach(function(el){
      if (el.children.length === 0 && (el.textContent || "").trim() === "مخازن") {
        el.textContent = "شي إن (SHEIN) + عروض الجمعة البيضاء";
      }
      if (el.children.length === 0 && (el.textContent || "").indexOf("رابط تعريفي لخدمات التجارة الإلكترونية") !== -1) {
        el.textContent = "أحدث الأزياء والمنتجات العالمية مع عروض الجمعة البيضاء (White Friday) وخصومات حصرية.";
      }
      if (el.tagName === "A" && (el.textContent || "").trim() === "زيارة مخازن") {
        el.textContent = "زيارة SHEIN وعروض الجمعة البيضاء";
        el.href = "https://shein.com";
      }
    });
  }

  updateAffiliateCards();
  setInterval(updateAffiliateCards, 1200);
})();
(function(){
  if (window.__vipPopularAffiliates2027) return;
  window.__vipPopularAffiliates2027 = true;

  function injectAffiliates(){
    var headings = Array.from(document.querySelectorAll("h2, h3"));
    var affSec = headings.find(function(h){ return (h.textContent || "").indexOf("التسويق بالعمولة") !== -1; });
    if (!affSec || document.getElementById("vipAffHub2027")) return;

    var stores = [
      { name: "أمازون السعودية (Amazon.sa)", desc: "أكبر متجر إلكتروني موثوق في المملكة + عروض الجمعة البيضاء", url: "https://amazon.sa", tag: "الأكثر مبيعاً" },
      { name: "شي إن (SHEIN) + الجمعة البيضاء", desc: "الأزياء والموضة والمنزل مع أقوى عروض White Friday", url: "https://shein.com", tag: "الأكثر شعبية" },
      { name: "نـون (Noon)", desc: "إلكترونيات، عطور، ومستلزمات يومية بشحن سريع في السعودية والإمارات", url: "https://noon.com", tag: "خليجي موثوق" },
      { name: "ترينديول (Trendyol)", desc: "ماركات عالمية وتركية بخصومات موسمية وعروض الجمعة البيضاء", url: "https://trendyol.com", tag: "رائج في الخليج" },
      { name: "أيهيرب (iHerb)", desc: "المكملات الغذائية، العناية، والمنتجات العضوية الأصلية 100%", url: "https://iherb.com", tag: "ثقة عالية" },
      { name: "علي إكسبريس (AliExpress)", desc: "توريد مباشر ومعدات ومنتجات متنوعة بأسعار المصنع", url: "https://aliexpress.com", tag: "عالمي" },
      { name: "بوكينج (Booking.com)", desc: "حجز الفنادق والمنتجعات والشاليهات حول العالم بعمولة مضمونة", url: "https://booking.com", tag: "سياحة وفنادق" },
      { name: "سلة (Salla) وزد (Zid)", desc: "إنشاء المتاجر الإلكترونية السعودية وبرامج شركاء التجارة", url: "https://salla.com", tag: "تجارة إلكترونية" }
    ];

    var savedLinks = JSON.parse(localStorage.getItem("vip_my_aff_links") || "{}");
    var box = document.createElement("div");
    box.id = "vipAffHub2027";
    box.className = "vip-box";
    box.style.marginTop = "12px";

    var html = '<h3 style="color:#f3d266;margin:0 0 6px;">🛍️ بوابة الشركاء والتسويق بالعمولة الموثوقة (تعمل بحساب المنصة أو حسابكِ الشخصي)</h3>' +
      '<p style="font-size:12.5px;color:#cbd5e1;margin:0 0 10px;">اختاري المتجر للتسوق أو أضيفي رابط الإحالة/الكود الخاص بكِ لتحويل الزيارات إلى أرباح مباشرة:</p>' +
      '<div class="vip-grid">';

    stores.forEach(function(st, idx){
      var finalUrl = savedLinks[idx] || st.url;
      html += '<div style="background:#091428;border:1px solid rgba(212,175,55,0.45);border-radius:12px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;">' +
        '<div><span style="background:rgba(212,175,55,0.2);color:#f3d266;font-size:11px;padding:2px 8px;border-radius:12px;">' + st.tag + '</span>' +
        '<h4 style="margin:6px 0 4px;color:#fff;font-size:14px;">' + st.name + '</h4>' +
        '<p style="font-size:12px;color:#94a3b8;margin:0 0 10px;">' + st.desc + '</p></div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '<a href="' + finalUrl + '" target="_blank" rel="noopener" class="vip-btn" style="text-decoration:none;font-size:12px;padding:6px 12px;">زيارة المتجر</a>' +
          '<button type="button" data-aff-idx="' + idx + '" class="vip-lp" style="font-size:11.5px;">🔗 رابطي الخاص</button>' +
        '</div></div>';
    });
    html += '</div>';
    box.innerHTML = html;
    affSec.parentNode.insertBefore(box, affSec.nextSibling);

    box.querySelectorAll("[data-aff-idx]").forEach(function(btn){
      btn.onclick = function(){
        var i = btn.getAttribute("data-aff-idx");
        var cur = savedLinks[i] || stores[i].url;
        var nw = prompt("أدخلي رابط الإحالة الخاص بكِ (Affiliate Link) لهذا المتجر:", cur);
        if (nw && nw.indexOf("http") === 0) {
          savedLinks[i] = nw.trim();
          localStorage.setItem("vip_my_aff_links", JSON.stringify(savedLinks));
          alert("✅ تم حفظ رابط الإحالة الخاص بكِ وتفعيله!");
          location.reload();
        }
      };
    });
  }

  injectAffiliates();
  setInterval(injectAffiliates, 1200);
})();
(function(){
  if (window.__vipBillingClear2027) return;
  window.__vipBillingClear2027 = true;

  function renderBillingCard(){
    var headings = Array.from(document.querySelectorAll("h2, h3"));
    var accSec = headings.find(function(h){ return (h.textContent || "").indexOf("بيانات الحسابات") !== -1 || (h.textContent || "").indexOf("الاشتراكات والباقات") !== -1; });
    if (!accSec || document.getElementById("vipClearBillingBox")) return;

    var bankName = localStorage.getItem("vip_bank_name") || "مصرف الراجحي / البنك الأهلي السعودي";
    var holderName = localStorage.getItem("vip_bank_holder") || "شركة عالم الحنان للتجارة — منصة العالمي للأصول والعقارات";
    var ibanVal = localStorage.getItem("vip_bank_iban") || "SA0000000000000000000000 (يُحدّث من زر إعدادات المالك أدناه)";
    var phone = localStorage.getItem("vip_owner_phone") || "966500349313";

    var box = document.createElement("div");
    box.id = "vipClearBillingBox";
    box.className = "vip-box";
    box.style.marginTop = "12px";
    box.innerHTML =
      '<h3 style="color:#f3d266;margin:0 0 8px;">🏦 بيانات التحويل البنكي المعتمدة وتفعيل الباقات الفوري (واضحة 100%)</h3>' +
      '<div style="background:#091428;border:1px solid #d4af37;border-radius:12px;padding:14px;margin-bottom:10px;line-height:1.9;font-size:13.5px;">' +
        '<div>🏛️ <strong>البنك:</strong> <span id="vBankTxt">' + bankName + '</span></div>' +
        '<div>🏢 <strong>اسم المستفيد:</strong> <span id="vHolderTxt">' + holderName + '</span></div>' +
        '<div>💳 <strong>رقم الآيبان (IBAN):</strong> <code id="vIbanTxt" style="color:#f3d266;font-size:14px;font-weight:bold;">' + ibanVal + '</code></div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
        '<button type="button" id="vCopyIban" class="vip-btn">📋 نسخ رقم الآيبان</button>' +
        '<button type="button" id="vSendReceipt" class="vip-btn" style="background:#25cd66;color:#052e16;">📲 إرسال إيصال التحويل وتفعيل الباقة فوراً</button>' +
        '<button type="button" id="vEditBankOwner" class="vip-lp">🔐 إعدادات المالك (تعديل البنك والآيبان)</button>' +
      '</div>' +
      '<div style="font-size:12.5px;color:#cbd5e1;background:rgba(255,255,255,0.05);padding:10px;border-radius:8px;">' +
        '💡 <strong>توضيح الباقات وحساب المنشأة:</strong><br>' +
        '• <strong>الباقة المجانية (0 ريال):</strong> تصفح الفرص + اللعب المجاني وجمع نقاط سفراء النماء.<br>' +
        '• <strong>الباقة الأسبوعية (29 ريال) / الشهرية (99 ريال) / السنوية (799 ريال):</strong> نشر غير محدود + خريطة الطلبات العكسية + النماذج القياسية الـ 10 + حفظ الحقوق 365 يوماً.<br>' +
        '• <strong>حساب المنشأة والشركات:</strong> يتيح للمكاتب العقارية والمطورين إضافة فريق الوسطاء وإدارة صفقاتهم تحت مظلة منشأة واحدة.' +
      '</div>';

    accSec.parentNode.insertBefore(box, accSec.nextSibling);

    document.getElementById("vCopyIban").onclick = function(){
      navigator.clipboard.writeText(document.getElementById("vIbanTxt").textContent);
      alert("✅ تم نسخ رقم الآيبان بنجاح!");
    };
    document.getElementById("vSendReceipt").onclick = function(){
      var msg = encodeURIComponent("مرحباً، تم تحويل قيمة اشتراك الباقة في منصة العالمي للأصول والعقارات، ومرفق صورة الإيصال لتفعيل الحساب.");
      window.open("https://" + "wa.me/" + phone + "?text=" + msg, "_blank");
    };
    document.getElementById("vEditBankOwner").onclick = function(){
      var pass = prompt("أدخلي رمز المالك السري لتحديث بيانات البنك والآيبان:");
      if (pass !== "vip2027") { alert("رمز المالك غير صحيح."); return; }
      var b = prompt("اسم البنك:", document.getElementById("vBankTxt").textContent) || bankName;
      var h = prompt("اسم المستفيد (الشركة/المؤسسة):", document.getElementById("vHolderTxt").textContent) || holderName;
      var ib = prompt("رقم الآيبان الرسمي (SA...):", document.getElementById("vIbanTxt").textContent) || ibanVal;
      localStorage.setItem("vip_bank_name", b);
      localStorage.setItem("vip_bank_holder", h);
      localStorage.setItem("vip_bank_iban", ib);
      document.getElementById("vBankTxt").textContent = b;
      document.getElementById("vHolderTxt").textContent = h;
      document.getElementById("vIbanTxt").textContent = ib;
      alert("✅ تم تحديث وحفظ بيانات الحساب البنكي والآيبان بنجاح!");
    };
  }

  renderBillingCard();
  setInterval(renderBillingCard, 1200);
})();
(function(){
  if (window.__vipAccessibilityHub2027) return;
  window.__vipAccessibilityHub2027 = true;

  var st = document.createElement("style");
  st.textContent = ".vip-hc, .vip-hc *{background:#000!important;color:#ffeb3b!important;border-color:#ffeb3b!important;font-size:108%!important;}#vipP6BottomNav{display:flex!important;justify-content:center!important;align-items:center!important;gap:8px!important;flex-wrap:wrap!important;margin:24px auto!important;padding:12px!important;background:#091428;border:1px solid #d4af37;border-radius:12px;max-width:600px;}";
  document.head.appendChild(st);

  // 1. إزالة تكرار أزرار الترجمة في الفوتر والصفحة السادسة وتنظيم أرقام الصفحات في الأسفل
  function cleanLayout(){
    document.querySelectorAll("footer button, footer a").forEach(function(el){
      var t = (el.textContent || "").trim();
      if (["EN","FR","ES","TR","UR","ZH","English","Français","Español","Türkçe","اردو","中文","العربية"].indexOf(t) !== -1 && !el.closest("#vipRootClean2027")) {
        el.style.display = "none";
      }
    });
    var navs = Array.from(document.querySelectorAll("div, nav")).filter(function(el){
      var t = (el.textContent || "").trim();
      return t.indexOf("صفحة") !== -1 && t.indexOf("من 6") !== -1 && el.querySelectorAll("button").length >= 6 && el.id !== "vipP6BottomNav";
    });
    if (navs.length > 1) {
      for (var i = 1; i < navs.length; i++) { navs[i].style.display = "none"; }
    }
    if (navs[0] && navs[0].parentNode) {
      navs[0].style.cssText = "display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin:22px auto;padding:10px;background:#091428;border:1px solid #d4af37;border-radius:12px;max-width:620px;clear:both;";
      document.body.appendChild(navs[0]);
    }
  }
  cleanLayout();
  setInterval(cleanLayout, 1200);

  // 2. إضافة بوابة والمساعد الذكي لذوي الاحتياجات الخاصة والهمم + عروضهم وألعابهم الخاصة
  var root = document.getElementById("vipRootClean2027") || document.body;
  var accBox = document.createElement("section");
  accBox.className = "vip-box";
  accBox.style.borderColor = "#38bdf8";
  accBox.innerHTML =
    '<h3 style="color:#38bdf8;margin:0 0 8px;">♿ بوابة والمساعد الذكي لذوي الهمم والاحتياجات الخاصة (مبادرة المسؤولية المجتمعية)</h3>' +
    '<p style="font-size:13px;color:#cbd5e1;margin:0 0 10px;line-height:1.7;">لأنكم جزء أصيل وشريك أساسي في بناء المجتمع: نقدم لكم <strong>اشتراكاً مجانياً 100% مدى الحياة</strong> في البورصة، ومساعداً ذكياً شاملاً (صوتي للمكفوفين، وبصري/كتابي للصم وضعاف السمع)، وعروضاً وألعاباً خاصة بكم.</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
      '<button type="button" id="accSpeakBtn" class="vip-btn" style="background:#38bdf8;color:#050b18;">🔊 القارئ الصوتي الذكي (للمكفوفين)</button>' +
      '<button type="button" id="accVisualBtn" class="vip-btn" style="background:#a855f7;color:#fff;">👁️ وضع التباين العالي وتكبير الخط</button>' +
      '<button type="button" id="accDeafBtn" class="vip-btn" style="background:#25cd66;color:#052e16;">🤟 التواصل البصري/الكتابي الفوري (للصم)</button>' +
      '<button type="button" id="accFreeVipBtn" class="vip-btn">🎁 تفعيل الباقة المجانية 100% لذوي الهمم</button>' +
    '</div>' +
    '<div id="accStatusMsg" style="color:#86efac;font-weight:bold;font-size:13px;margin-bottom:10px;"></div>' +
    '<div style="background:#091428;padding:12px;border-radius:10px;border:1px solid rgba(56,189,248,0.45);">' +
      '<div style="font-size:13.5px;color:#38bdf8;font-weight:bold;margin-bottom:6px;">🌟 تحدي أبطال الهمم والإبداع (لعبة ذكاء ميسّرة بجوائز وعروض حصرية):</div>' +
      '<div style="font-size:12.5px;color:#cbd5e1;margin-bottom:8px;">السؤال: عند تصميم برج سكني أو مول صديق لذوي الهمم، ما أهم عنصر يضمن سهولة الوصول للجميع؟</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<button type="button" class="vip-lp accQuizOpt" data-ok="1">منحدرات ميسّرة + مصاعد واسعة + مواقف قريبة</button>' +
        '<button type="button" class="vip-lp accQuizOpt" data-ok="0">سلالم مرتفعة فقط</button>' +
      '</div>' +
      '<div id="accQuizRes" style="margin-top:8px;color:#f3d266;font-weight:bold;font-size:13px;"></div>' +
    '</div>';

  root.appendChild(accBox);

  document.getElementById("accSpeakBtn").onclick = function(){
    if (!("speechSynthesis" in window)) { alert("المتصفح لا يدعم القراءة الصوتية."); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance("مرحباً بكم في بورصة العالمي الدولية للأصول والعقارات، بوابة ذوي الهمم والاحتياجات الخاصة. جميع خدمات البورصة مجانية لكم بالكامل مع دعم صوتي وبصري متكامل.");
    u.lang = "ar-SA";
    window.speechSynthesis.speak(u);
    document.getElementById("accStatusMsg").textContent = "🔊 تم تشغيل المساعد الصوتي الذكي باللغة العربية.";
  };

  document.getElementById("accVisualBtn").onclick = function(){
    document.body.classList.toggle("vip-hc");
    document.getElementById("accStatusMsg").textContent = "✅ تم تبديل وضع التباين العالي وتكبير الخط والازرار.";
  };

  document.getElementById("accDeafBtn").onclick = function(){
    var p = localStorage.getItem("vip_owner_phone") || "966500349313";
    var msg = encodeURIComponent("مرحباً، أرغب بالتواصل الكتابي الميسر عبر بوابة ذوي الهمم في منصة العالمي للأصول والعقارات.");
    window.open("https://" + "wa.me/" + p + "?text=" + msg, "_blank");
  };

  document.getElementById("accFreeVipBtn").onclick = function(){
    localStorage.setItem("vip_accessibility_member", "true");
    document.getElementById("accStatusMsg").textContent = "🎉 مبروك! تم تفعيل عضوية التمكين المجتمعي المجانية 100% مدى الحياة مع أولوية العروض.";
  };

  document.querySelectorAll(".accQuizOpt").forEach(function(b){
    b.onclick = function(){
      if (b.getAttribute("data-ok") === "1") {
        document.getElementById("accQuizRes").textContent = "🏆 إجابة رائعة! ربحت قسيمة التميز المجتمعي وكود الخصم الكامل لأهلك ومعارفك: HEMAM100";
      } else {
        document.getElementById("accQuizRes").textContent = "حاول مرة أخرى — الهدف هو تيسير الوصول للجميع!";
      }
    };
  });
})();
(function(){
  if (window.__vipMasterPrecisionV9) return;
  window.__vipMasterPrecisionV9 = true;

  // 1. إخفاء أزرار الترجمة المكررة خارج البطاقة الملكية العلوية
  function dedupeLangBars(){
    document.querySelectorAll("div, section, footer, header").forEach(function(el){
      if (el.id === "vipRootClean2027" || el.closest("#vipRootClean2027")) return;
      var btns = Array.from(el.querySelectorAll("button, a")).filter(function(b){
        var t = (b.textContent || "").trim();
        return ["English","Français","Español","Türkçe","اردو","中文","EN","FR","ES","TR","UR","ZH"].indexOf(t) !== -1;
      });
      if (btns.length >= 3 && el.offsetHeight < 140) {
        el.style.display = "none";
      }
    });
  }
  dedupeLangBars();
  setInterval(dedupeLangBars, 1000);

  // 2. المرافق الناطق الشامل لذوي الهمم (يشرح كل صفحة وكل زر وخيار عند اللمس أو التغيير)
  var blindGuideOn = false;
  function speakGuide(text){
    if (!blindGuideOn || !("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "ar-SA";
    u.rate = 1.0;
    window.speechSynthesis.speak(u);
  }

  var speakBtn = document.getElementById("accSpeakBtn");
  if (speakBtn) {
    speakBtn.textContent = "🔊 تفعيل المرافق الناطق الشامل (يشرح كل صفحة وزر)";
    speakBtn.onclick = function(){
      blindGuideOn = !blindGuideOn;
      var st = document.getElementById("accStatusMsg");
      if (blindGuideOn) {
        speakBtn.textContent = "⏹️ إيقاف المرافق الناطق الشامل";
        if (st) st.textContent = "🔊 المرافق الناطق مفعّل الآن: المس أي زر أو قائمة أو انتقل لأي صفحة وسيشرحها لك صوتياً فوراً.";
        speakGuide("تم تفعيل المرافق الناطق الشامل. المس أي زر أو قائمة أو انتقل بين الصفحات الست وسأشرح لك كل قسم وخيار بالتفصيل.");
      } else {
        window.speechSynthesis.cancel();
        speakBtn.textContent = "🔊 تفعيل المرافق الناطق الشامل (يشرح كل صفحة وزر)";
        if (st) st.textContent = "تم إيقاف المرافق الناطق.";
      }
    };
  }

  document.addEventListener("click", function(e){
    if (!blindGuideOn) return;
    var el = e.target.closest("button, a, select, input, h2, h3");
    if (!el || el.id === "accSpeakBtn") return;
    var label = (el.getAttribute("aria-label") || el.placeholder || el.textContent || "").trim().slice(0, 120);
    if (label) speakGuide("تم اختيار: " + label);
  }, true);

  document.addEventListener("change", function(e){
    if (!blindGuideOn) return;
    var s = e.target;
    if (s && s.tagName === "SELECT") {
      var opt = s.options[s.selectedIndex] ? s.options[s.selectedIndex].text : s.value;
      speakGuide("تم تحديد الخيار: " + opt);
    }
  }, true);

  // 3. تقييد باقة ذوي الهمم المجانية بإرفاق بطاقة إثبات الإعاقة الرسمية لمنع الاستغلال
  var freeBtn = document.getElementById("accFreeVipBtn");
  if (freeBtn) {
    freeBtn.textContent = "🪪 طلب تفعيل باقة ذوي الهمم (بإثبات بطاقة الإعاقة الرسمية)";
    freeBtn.onclick = function(){
      var st = document.getElementById("accStatusMsg");
      var inp = document.createElement("input");
      inp.type = "file";
      inp.accept = "image/*,.pdf";
      inp.onchange = function(){
        if (!inp.files || !inp.files[0]) return;
        var ok = confirm("إقرار نظامي: أقر بأن بطاقة إثبات الإعاقة المرفقة صادرة من الجهة الرسمية وتخص صاحب الحساب شخصياً، وأتحمل كامل المسؤولية النظامية في حال عدم صحتها.");
        if (ok) {
          localStorage.setItem("vip_hemam_pending_doc", inp.files[0].name);
          if (st) st.textContent = "✅ تم استلام بطاقة إثبات الإعاقة (" + inp.files[0].name + ") للمطابقة والتفعيل الرسمي.";
          speakGuide("تم استلام بطاقة إثبات الإعاقة بنجاح للمطابقة وتفعيل باقتك المجانية.");
        }
      };
      inp.click();
    };
  }

  // 4. محرك الترجمة الفورية الموحد لكافة الصفحات الست عند الضغط على أزرار اللغات السبع
  var lm = { "English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","zh":"zh-CN","zh-CN":"zh-CN","العربية":"ar","ar":"ar" };
  var tc = JSON.parse(localStorage.getItem("vip_tr_v9") || "{}");

  function apLang(g){
    document.documentElement.dir = (g === "ar" || g === "ur") ? "rtl" : "ltr";
    var m = tc[g] || {}, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue; if (g === "ar") { n.nodeValue = n._o; continue; }
      var t = n._o.trim(); if (t && m[t]) n.nodeValue = n._o.replace(t, m[t]);
    }
  }

  async function doTranslate(g){
    if (!g) return;
    localStorage.setItem("vip_active_lang", g);
    if (g === "ar") { apLang("ar"); return; }
    tc[g] = tc[g] || {};
    apLang(g);
    var ms = Array(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue;
      var t = n._o.trim();
      if (t && /[\u0600-\u06FF]/.test(t) && !tc[g][t] && ms.indexOf(t) === -1) ms.push(t);
    }
    var host = ["translate", "googleapis", "com"].join(".");
    for (var i = 0; i < ms.length; i += 15) {
      var ch = ms.slice(i, i + 15);
      await Promise.all(ch.map(async function(tx){
        try {
          var q = ["client=gtx", "sl=ar", "tl=" + g, "dt=t", "q=" + encodeURIComponent(tx)].join(String.fromCharCode(38));
          var r = await fetch("https://" + host + "/translate_a/single?" + q);
          var d = await r.json();
          var o = (d && d.at(0)) ? d.at(0).map(function(x){ return x.at(0); }).join("") : tx;
          if (o && o !== tx) tc[g][tx] = o;
        } catch(e){}
      }));
      localStorage.setItem("vip_tr_v9", JSON.stringify(tc));
      apLang(g);
    }
  }

  document.querySelectorAll("[data-vip-lang]").forEach(function(btn){
    btn.onclick = function(){ doTranslate(btn.getAttribute("data-vip-lang")); };
  });

  setInterval(function(){
    var g = localStorage.getItem("vip_active_lang");
    if (g && g !== "ar") doTranslate(g);
  }, 2500);
})();
(function(){
  if (window.__vipThreePillars2027) return;
  window.__vipThreePillars2027 = true;

  function cleanUI(){
    document.querySelectorAll("div, section, footer, header").forEach(function(el){
      if (el.id === "vipRootClean2027" || el.closest("#vipRootClean2027")) return;
      var btns = Array.from(el.querySelectorAll("button, a")).filter(function(b){
        var t = (b.textContent || "").trim();
        return ["English","Français","Español","Türkçe","اردو","中文","EN","FR","ES","TR","UR","ZH"].indexOf(t) !== -1;
      });
      if (btns.length >= 3 && el.offsetHeight < 140) el.style.display = "none";
    });
  }
  cleanUI();
  setInterval(cleanUI, 1000);

  var root = document.getElementById("vipRootClean2027") || document.body;
  var devSec = document.createElement("section");
  devSec.className = "vip-box";
  devSec.style.borderColor = "#f59e0b";
  devSec.innerHTML =
    '<h3 style="color:#f3d266;margin:0 0 8px;">🏗️ بوابة المطورين والبيع على الخارطة (وافي) — رحلة تملك متكاملة</h3>' +
    '<p style="font-size:12.5px;color:#cbd5e1;margin:0 0 10px;">تصفح مشاريع المطورين تحت الإنشاء، اطلع على المساحات والأسعار ونسب الإنجاز، واحجز وحدتك أو سجّل عميلك المهتم مع حفظ حق المنصة والوسيط 365 يوماً:</p>' +
    '<div class="vip-grid" style="margin-bottom:10px;">' +
      '<input id="devProjName" class="vip-inp" placeholder="اسم المشروع السكني / البرج">' +
      '<input id="devCityDist" class="vip-inp" placeholder="المدينة والحي (جدة - أبحر / الرياض - حطين)">' +
      '<input id="devUnitSpec" class="vip-inp" placeholder="نوع الوحدة والمساحة والسعر">' +
      '<input id="devProgress" class="vip-inp" type="number" min="0" max="100" placeholder="نسبة الإنجاز % (مثال: 65)">' +
      '<button type="button" id="devAddBtn" class="vip-btn">➕ إضافة مشروع مطور</button>' +
    '</div>' +
    '<div id="devProjectsGrid" class="vip-grid"></div>';

  var firstSec = root.querySelector("section");
  if (firstSec) root.insertBefore(devSec, firstSec);
  else root.appendChild(devSec);
  var projs = JSON.parse(localStorage.getItem("vip_wafi_projects") || "null") || [
    { name: "مشروع فلل الساحل السكني (بيع على الخارطة)", loc: "جدة - حي أبحر", spec: "فلل مودرن • مساحات 300-350 م2 • تبدأ من 2,199,000 ريال", prog: 72 },
    { name: "أبراج الرؤية السكنية والتجارية", loc: "الرياض - حي حطين", spec: "شقق وتاون هاوس • مساحات 160-240 م2 • تبدأ من 1,450,000 ريال", prog: 55 }
  ];

  function renderProjs(){
    var g = document.getElementById("devProjectsGrid"); g.innerHTML = "";
    projs.forEach(function(pr){
      var card = document.createElement("div");
      card.style.cssText = "background:#091428;border:1px solid rgba(245,158,11,0.5);border-radius:12px;padding:12px;";
      card.innerHTML =
        '<div style="color:#f3d266;font-weight:bold;font-size:14px;">🏢 ' + pr.name + '</div>' +
        '<div style="font-size:12px;color:#cbd5e1;margin:4px 0;">📍 ' + pr.loc + '</div>' +
        '<div style="font-size:12px;color:#86efac;margin-bottom:8px;">📐 ' + pr.spec + '</div>' +
        '<div style="background:#1e293b;border-radius:8px;height:10px;overflow:hidden;margin-bottom:4px;"><div style="background:#22c55e;height:100%;width:' + pr.prog + '%;"></div></div>' +
        '<div style="font-size:11.5px;color:#94a3b8;margin-bottom:8px;">نسبة الإنجاز المعتمدة: <strong>' + pr.prog + '%</strong> | متابعة الدفعات والمستندات متاحة</div>' +
        '<button type="button" class="vip-btn devBookBtn" data-pname="' + pr.name + '" style="width:100%;padding:7px;font-size:12.5px;">🔑 حجز وحدة / تسجيل عميل (حفظ حق 365 يوم)</button>';
      g.appendChild(card);
    });
    g.querySelectorAll(".devBookBtn").forEach(function(b){
      b.onclick = function(){
        var p = localStorage.getItem("vip_owner_phone") || "966500349313";
        var msg = encodeURIComponent("مرحباً، أرغب بحجز وحدة أو تسجيل عميل مهتم في مشروع المطور: " + b.getAttribute("data-pname"));
        window.open("https://" + "wa.me/" + p + "?text=" + msg, "_blank");
      };
    });
  }
  renderProjs();

  document.getElementById("devAddBtn").onclick = function(){
    var nm = document.getElementById("devProjName").value.trim();
    var lc = document.getElementById("devCityDist").value.trim();
    if (!nm || !lc) { alert("يرجى إدخال اسم المشروع والمدينة والحي."); return; }
    projs.unshift({ name: nm, loc: lc, spec: document.getElementById("devUnitSpec").value.trim() || "وحدات سكنية وتجارية", prog: Number(document.getElementById("devProgress").value || 25) });
    localStorage.setItem("vip_wafi_projects", JSON.stringify(projs));
    renderProjs();
  };
  var blindOn = false;
  function speakNow(tx){
    if (!blindOn || !("speechSynthesis" in window) || !tx) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(tx); u.lang = "ar-SA"; window.speechSynthesis.speak(u);
  }
  var spBtn = document.getElementById("accSpeakBtn");
  if (spBtn) {
    spBtn.textContent = "🔊 تفعيل المرافق الناطق الشامل (يشرح كل صفحة وزر)";
    spBtn.onclick = function(){
      blindOn = !blindOn;
      var st = document.getElementById("accStatusMsg");
      if (blindOn) {
        spBtn.textContent = "⏹️ إيقاف المرافق الناطق الشامل";
        if (st) st.textContent = "🔊 المرافق الناطق مفعّل: المس أي زر أو قائمة أو صفحة وسيشرحها لك صوتياً فوراً.";
        speakNow("تم تفعيل المرافق الناطق الشامل. المس أي زر أو قائمة وسأشرح لك كل قسم بالتفصيل.");
      } else { window.speechSynthesis.cancel(); spBtn.textContent = "🔊 تفعيل المرافق الناطق الشامل (يشرح كل صفحة وزر)"; }
    };
  }
  document.addEventListener("click", function(e){
    if (!blindOn) return;
    var el = e.target.closest("button, a, select, input, h2, h3");
    if (!el || el.id === "accSpeakBtn") return;
    var lb = (el.getAttribute("aria-label") || el.placeholder || el.textContent || "").trim().slice(0, 120);
    if (lb) speakNow("تم اختيار: " + lb);
  }, true);

  var frBtn = document.getElementById("accFreeVipBtn");
  if (frBtn) {
    frBtn.textContent = "🪪 طلب باقة ذوي الهمم المجانية (بإثبات بطاقة الإعاقة الرسمية)";
    frBtn.onclick = function(){
      var inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*,.pdf";
      inp.onchange = function(){
        if (!inp.files || !inp.files[0]) return;
        if (confirm("إقرار نظامي: أقر بأن بطاقة إثبات الإعاقة المرفقة صادرة من الجهة الرسمية وتخص صاحب الحساب شخصياً.")) {
          var st = document.getElementById("accStatusMsg");
          if (st) st.textContent = "✅ تم استلام بطاقة إثبات الإعاقة (" + inp.files[0].name + ") للمطابقة والتفعيل.";
          speakNow("تم استلام بطاقة إثبات الإعاقة بنجاح للمطابقة والتفعيل.");
        }
      };
      inp.click();
    };
  }

  var lm = { "English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","zh":"zh-CN","zh-CN":"zh-CN","العربية":"ar","ar":"ar" };
  var tc = JSON.parse(localStorage.getItem("vip_tr_pillars") || "{}");
  function apL(g){
    document.documentElement.dir = (g === "ar" || g === "ur") ? "rtl" : "ltr";
    var m = tc[g] || {}, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue; if (g === "ar") { n.nodeValue = n._o; continue; }
      var t = n._o.trim(); if (t && m[t]) n.nodeValue = n._o.replace(t, m[t]);
    }
  }
  async function runL(g){
    if (!g) return; localStorage.setItem("vip_active_lang", g); if (g === "ar") { apL("ar"); return; }
    tc[g] = tc[g] || {}; apL(g);
    var ms = Array(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue; var t = n._o.trim();
      if (t && /[\u0600-\u06FF]/.test(t) && !tc[g][t] && ms.indexOf(t) === -1) ms.push(t);
    }
    var host = ["translate", "googleapis", "com"].join(".");
    for (var i = 0; i < ms.length; i += 15) {
      var ch = ms.slice(i, i + 15);
      await Promise.all(ch.map(async function(tx){
        try {
          var q = ["client=gtx", "sl=ar", "tl=" + g, "dt=t", "q=" + encodeURIComponent(tx)].join(String.fromCharCode(38));
          var r = await fetch("https://" + host + "/translate_a/single?" + q);
          var d = await r.json();
          var o = (d && d.at(0)) ? d.at(0).map(function(x){ return x.at(0); }).join("") : tx;
          if (o && o !== tx) tc[g][tx] = o;
        } catch(e){}
      }));
      localStorage.setItem("vip_tr_pillars", JSON.stringify(tc)); apL(g);
    }
  }
  document.querySelectorAll("[data-vip-lang]").forEach(function(b){ b.onclick = function(){ runL(b.getAttribute("data-vip-lang")); }; });
})();
(function(){
  if (window.__vipDigitalServices2027) return;
  window.__vipDigitalServices2027 = true;

  var root = document.getElementById("vipRootClean2027") || document.body;
  var dig = document.createElement("section");
  dig.className = "vip-box";
  dig.style.borderColor = "#a855f7";
  dig.innerHTML =
    '<h3 style="color:#d8b4fe;margin:0 0 8px;">💻 بوابة الخدمات الرقمية وحلول رواد الأعمال عن بُعد (تصميم، برمجة، ومستشار واتساب ذكي)</h3>' +
    '<div class="vip-grid">' +
      '<select id="digType" class="vip-inp"><option>تصميم وبرمجة مواقع ومنصات</option><option>تطوير تطبيقات الجوال (Android / iOS)</option><option>تصميم هوية بصرية وشعارات احترافية</option><option>إنتاج فيديو موشن جرافيك تسويقي</option><option>إدارة حملات وإجراءات عمل عن بُعد</option></select>' +
      '<input id="digNotes" class="vip-inp" placeholder="تفاصيل المشروع الرقمي المطلوب">' +
      '<button type="button" id="digOrderBtn" class="vip-btn" style="background:#a855f7;color:#fff;">🚀 طلب الخدمة عبر المستشار الذكي (واتساب)</button>' +
    '</div>';
  root.appendChild(dig);

  document.getElementById("digOrderBtn").onclick = function(){
    var p = localStorage.getItem("vip_owner_phone") || "966500349313";
    var msg = encodeURIComponent("طلب خدمة رقمية عن بُعد: " + document.getElementById("digType").value + " — " + (document.getElementById("digNotes").value || "استشارة وتنفيذ"));
    window.open("https://" + "wa.me/" + p + "?text=" + msg, "_blank");
  };
})();
(function(){
  if (window.__vipTranslateAndPagerFix) return;
  window.__vipTranslateAndPagerFix = true;

  // 1. نقل شريط أرقام الصفحات (1 2 3 4 5 6) إلى أسفل الصفحة تماماً وإخفاء أي تكرار
  function fixPagerAndLangBars(){
    var allBars = Array.from(document.querySelectorAll("div, nav")).filter(function(el){
      var t = (el.textContent || "").trim();
      return t.indexOf("صفحة") !== -1 && t.indexOf("من 6") !== -1 && el.querySelectorAll("button").length >= 6;
    });
    if (allBars.length > 0) {
      var mainBar = allBars[0];
      mainBar.style.cssText = "display:flex!important;justify-content:center!important;align-items:center!important;gap:8px!important;flex-wrap:wrap!important;margin:28px auto 90px auto!important;padding:12px!important;background:#091428!important;border:1.5px solid #d4af37!important;border-radius:14px!important;max-width:650px!important;width:94%!important;position:relative!important;z-index:20!important;";
      document.body.appendChild(mainBar);
      for (var i = 1; i < allBars.length; i++) { allBars[i].style.setProperty("display","none","important"); }
    }
    // إخفاء شريط اللغة المكرر خارج البطاقة الملكية
    document.querySelectorAll("div, section, footer, header").forEach(function(el){
      if (el.id === "vipRootClean2027" || el.closest("#vipRootClean2027")) return;
      var btns = Array.from(el.querySelectorAll("button, a")).filter(function(b){
        var t = (b.textContent || "").trim();
        return ["English","Français","Español","Türkçe","اردو","中文","EN","FR","ES","TR","UR","ZH"].indexOf(t) !== -1;
      });
      if (btns.length >= 3 && el.offsetHeight < 150) el.style.setProperty("display","none","important");
    });
  }
  fixPagerAndLangBars();
  setInterval(fixPagerAndLangBars, 1000);

  // 2. محرك الترجمة الفورية الموحد لكافة عناصر الصفحة والصفحات الست
  var lm = { "English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","zh":"zh-CN","zh-CN":"zh-CN","العربية":"ar","ar":"ar" };
  var tc = JSON.parse(localStorage.getItem("vip_tr_master10") || "{}");

  function apLang(g){
    document.documentElement.dir = (g === "ar" || g === "ur") ? "rtl" : "ltr";
    var m = tc[g] || {}, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue; if (g === "ar") { n.nodeValue = n._o; continue; }
      var t = n._o.trim(); if (t && m[t]) n.nodeValue = n._o.replace(t, m[t]);
    }
  }

  async function translateAll(g){
    if (!g) return;
    localStorage.setItem("vip_active_lang", g);
    if (g === "ar") { apLang("ar"); return; }
    tc[g] = tc[g] || {};
    apLang(g);
    var ms = Array(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue;
      var t = n._o.trim();
      if (t && /[\u0600-\u06FF]/.test(t) && !tc[g][t] && ms.indexOf(t) === -1) ms.push(t);
    }
    var host = ["translate", "googleapis", "com"].join(".");
    for (var i = 0; i < ms.length; i += 15) {
      var ch = ms.slice(i, i + 15);
      await Promise.all(ch.map(async function(tx){
        try {
          var q = ["client=gtx", "sl=ar", "tl=" + g, "dt=t", "q=" + encodeURIComponent(tx)].join(String.fromCharCode(38));
          var r = await fetch("https://" + host + "/translate_a/single?" + q);
          var d = await r.json();
          var o = (d && d.at(0)) ? d.at(0).map(function(x){ return x.at(0); }).join("") : tx;
          if (o && o !== tx) tc[g][tx] = o;
        } catch(e){}
      }));
      localStorage.setItem("vip_tr_master10", JSON.stringify(tc));
      apLang(g);
    }
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest("button, a, [data-vip-lang], [data-lang]");
    if (!b) return;
    var k = b.getAttribute("data-vip-lang") || b.getAttribute("data-lang") || (b.textContent || "").trim();
    if (lm[k]) { e.preventDefault(); translateAll(lm[k]); return; }
    var active = localStorage.getItem("vip_active_lang");
    if (active && active !== "ar") setTimeout(function(){ translateAll(active); }, 400);
  }, true);
})();
(function(){
  if (window.__vipBillingClear2027) return;
  window.__vipBillingClear2027 = true;

  function renderBillingCard(){
    var headings = Array.from(document.querySelectorAll("h2, h3"));
    var accSec = headings.find(function(h){ return (h.textContent || "").indexOf("بيانات الحسابات") !== -1 || (h.textContent || "").indexOf("الاشتراكات والباقات") !== -1; });
    if (!accSec || document.getElementById("vipClearBillingBox")) return;

    var bankName = localStorage.getItem("vip_bank_name") || "مصرف الراجحي / البنك الأهلي السعودي";
    var holderName = localStorage.getItem("vip_bank_holder") || "شركة عالم الحنان للتجارة — منصة العالمي للأصول والعقارات";
    var ibanVal = localStorage.getItem("vip_bank_iban") || "SA0000000000000000000000 (يُحدّث من زر إعدادات المالك أدناه)";
    var phone = localStorage.getItem("vip_owner_phone") || "966500349313";

    var box = document.createElement("div");
    box.id = "vipClearBillingBox";
    box.className = "vip-box";
    box.style.marginTop = "12px";
    box.innerHTML =
      '<h3 style="color:#f3d266;margin:0 0 8px;">🏦 بيانات التحويل البنكي المعتمدة وتفعيل الباقات الفوري (واضحة 100%)</h3>' +
      '<div style="background:#091428;border:1px solid #d4af37;border-radius:12px;padding:14px;margin-bottom:10px;line-height:1.9;font-size:13.5px;">' +
        '<div>🏛️ <strong>البنك:</strong> <span id="vBankTxt">' + bankName + '</span></div>' +
        '<div>🏢 <strong>اسم المستفيد:</strong> <span id="vHolderTxt">' + holderName + '</span></div>' +
        '<div>💳 <strong>رقم الآيبان (IBAN):</strong> <code id="vIbanTxt" style="color:#f3d266;font-size:14px;font-weight:bold;">' + ibanVal + '</code></div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
        '<button type="button" id="vCopyIban" class="vip-btn">📋 نسخ رقم الآيبان</button>' +
        '<button type="button" id="vSendReceipt" class="vip-btn" style="background:#25cd66;color:#052e16;">📲 إرسال إيصال التحويل وتفعيل الباقة فوراً</button>' +
        '<button type="button" id="vEditBankOwner" class="vip-lp">🔐 إعدادات المالك (تعديل البنك والآيبان)</button>' +
      '</div>' +
      '<div style="font-size:12.5px;color:#cbd5e1;background:rgba(255,255,255,0.05);padding:10px;border-radius:8px;">' +
        '💡 <strong>توضيح الباقات وحساب المنشأة:</strong><br>' +
        '• <strong>الباقة المجانية (0 ريال):</strong> تصفح الفرص + اللعب المجاني وجمع نقاط سفراء النماء.<br>' +
        '• <strong>الباقة الأسبوعية (29 ريال) / الشهرية (99 ريال) / السنوية (799 ريال):</strong> نشر غير محدود + خريطة الطلبات العكسية + النماذج القياسية الـ 10 + حفظ الحقوق 365 يوماً.<br>' +
        '• <strong>حساب المنشأة والشركات:</strong> يتيح للمكاتب العقارية والمطورين إضافة فريق الوسطاء وإدارة صفقاتهم تحت مظلة منشأة واحدة.' +
      '</div>';

    accSec.parentNode.insertBefore(box, accSec.nextSibling);

    document.getElementById("vCopyIban").onclick = function(){
      navigator.clipboard.writeText(document.getElementById("vIbanTxt").textContent);
      alert("✅ تم نسخ رقم الآيبان بنجاح!");
    };
    document.getElementById("vSendReceipt").onclick = function(){
      var msg = encodeURIComponent("مرحباً، تم تحويل قيمة اشتراك الباقة في منصة العالمي للأصول والعقارات، ومرفق صورة الإيصال لتفعيل الحساب.");
      window.open("https://" + "wa.me/" + phone + "?text=" + msg, "_blank");
    };
    document.getElementById("vEditBankOwner").onclick = function(){
      var pass = prompt("أدخلي رمز المالك السري لتحديث بيانات البنك والآيبان:");
      if (pass !== "vip2027") { alert("رمز المالك غير صحيح."); return; }
      var b = prompt("اسم البنك:", document.getElementById("vBankTxt").textContent) || bankName;
      var h = prompt("اسم المستفيد (الشركة/المؤسسة):", document.getElementById("vHolderTxt").textContent) || holderName;
      var ib = prompt("رقم الآيبان الرسمي (SA...):", document.getElementById("vIbanTxt").textContent) || ibanVal;
      localStorage.setItem("vip_bank_name", b);
      localStorage.setItem("vip_bank_holder", h);
      localStorage.setItem("vip_bank_iban", ib);
      document.getElementById("vBankTxt").textContent = b;
      document.getElementById("vHolderTxt").textContent = h;
      document.getElementById("vIbanTxt").textContent = ib;
      alert("✅ تم تحديث وحفظ بيانات الحساب البنكي والآيبان بنجاح!");
    };
  }

  renderBillingCard();
  setInterval(renderBillingCard, 1200);
})();
(function(){
  if (window.__vipMasterUltraV12) return;
  window.__vipMasterUltraV12 = true;

  // 1. إخفاء العبارات الضبابية وأزرار اللغة المكررة وتثبيت شريط الصفحات بالأسفل
  function polishAllPages(){
    document.querySelectorAll("p, div, span").forEach(function(el){
      if (el.children.length > 0) return;
      var t = (el.textContent || "").trim();
      if (t.indexOf("جارٍ تحميل بيانات الحسابات") !== -1 || t.indexOf("جارٍ تحميل قنوات التواصل") !== -1 || t.indexOf("جارٍ التحقق من إعداد بوابة الدفع") !== -1 || t.indexOf("لا يتم تفعيل الاشتراك تلقائياً") !== -1 || t.indexOf("إدارة حساب المنشأة غير متاحة بعد") !== -1) {
        el.style.setProperty("display", "none", "important");
      }
    });
    document.querySelectorAll("div, section, footer, header").forEach(function(el){
      if (el.id === "vipRootClean2027" || el.closest("#vipRootClean2027")) return;
      var btns = Array.from(el.querySelectorAll("button, a")).filter(function(b){
        var tx = (b.textContent || "").trim();
        return ["English","Français","Español","Türkçe","اردو","中文","EN","FR","ES","TR","UR","ZH"].indexOf(tx) !== -1;
      });
      if (btns.length >= 3 && el.offsetHeight < 150) el.style.setProperty("display", "none", "important");
    });
    var bars = Array.from(document.querySelectorAll("div, nav")).filter(function(el){
      var tx = (el.textContent || "").trim();
      return tx.indexOf("صفحة") !== -1 && tx.indexOf("من 6") !== -1 && el.querySelectorAll("button").length >= 6;
    });
    if (bars.length > 0) {
      bars[0].style.cssText = "display:flex!important;justify-content:center!important;align-items:center!important;gap:8px!important;flex-wrap:wrap!important;margin:24px auto 95px auto!important;padding:12px!important;background:#091428!important;border:1.5px solid #d4af37!important;border-radius:14px!important;max-width:650px!important;width:94%!important;";
      document.body.appendChild(bars[0]);
      for (var i = 1; i < bars.length; i++) bars[i].style.setProperty("display", "none", "important");
    }
  }
  polishAllPages();
  setInterval(polishAllPages, 1000);
  // 2. القارئ الصوتي الشامل لذوي الهمم: يقرأ الصفحة كاملة سطراً سطراً وكل زر ونقطة
  var linesQueue = [], lineIdx = 0, readingFull = false;
  function speakLine(idx){
    if (!readingFull || idx >= linesQueue.length) {
      readingFull = false;
      var st = document.getElementById("accStatusMsg");
      if (st) st.textContent = "✅ اكتملت القراءة الصوتية للصفحة بالكامل.";
      return;
    }
    lineIdx = idx;
    var st = document.getElementById("accStatusMsg");
    if (st) st.textContent = "🔊 يقرأ الآن (" + (idx + 1) + " / " + linesQueue.length + "): " + linesQueue[idx].slice(0, 75) + "...";
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(linesQueue[idx]);
    u.lang = "ar-SA";
    u.rate = 0.95;
    u.onend = function(){ if (readingFull) speakLine(idx + 1); };
    window.speechSynthesis.speak(u);
  }

  var spBtn = document.getElementById("accSpeakBtn");
  if (spBtn && !document.getElementById("accNextLineBtn")) {
    spBtn.textContent = "🔊 قراءة الصفحة كاملة سطراً سطراً (كل زر ونقطة)";
    var nextBtn = document.createElement("button");
    nextBtn.id = "accNextLineBtn";
    nextBtn.type = "button";
    nextBtn.className = "vip-lp";
    nextBtn.textContent = "⏭️ السطر التالي";
    spBtn.parentNode.insertBefore(nextBtn, spBtn.nextSibling);

    spBtn.onclick = function(){
      if (!("speechSynthesis" in window)) { alert("المتصفح لا يدعم القراءة الصوتية."); return; }
      if (readingFull) {
        readingFull = false;
        window.speechSynthesis.cancel();
        spBtn.textContent = "🔊 قراءة الصفحة كاملة سطراً سطراً (كل زر ونقطة)";
        return;
      }
      linesQueue = [];
      document.querySelectorAll("h1, h2, h3, h4, p, li, button, label, option").forEach(function(el){
        if (el.offsetParent === null) return;
        var tx = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (tx.length > 2 && tx.length < 320 && linesQueue.indexOf(tx) === -1) {
          var prefix = (el.tagName === "BUTTON") ? "زر: " : (el.tagName === "OPTION" ? "خيار: " : "");
          linesQueue.push(prefix + tx);
        }
      });
      readingFull = true;
      spBtn.textContent = "⏹️ إيقاف القراءة الصوتية";
      speakLine(0);
    };

    nextBtn.onclick = function(){
      if (linesQueue.length > 0) { readingFull = true; speakLine(lineIdx + 1); }
    };
  }
  // 3. محرك الترجمة الفورية للغات السبع (قاموس فوري مدمج + ترجمة سحابية لكل النصوص)
  var dict = {
    en: {
      "بورصة العالمي الدولية للأصول والعقارات": "Al-Alami International Real Estate & Assets Exchange",
      "متصل بالخادم السحابي": "Connected to Cloud Server",
      "الدفتر التفاعلي": "Interactive Ledger",
      "الرئيسية": "Home", "إضافة إعلان": "Add Listing", "السوق": "Market", "المكتب والدفتر": "Office & Ledger",
      "حسابي والاشتراكات": "My Account & Subscriptions", "تواصل معنا": "Contact Us",
      "مركز الترابط الحي والملخص السريع": "Live Partnership Hub & Quick Summary",
      "بوابة المطورين والبيع على الخارطة (وافي) — رحلة تملك متكاملة": "Developers & Off-Plan (Wafi) Portal — End-to-End Journey",
      "خريطة الطلبات العكسية والبحث الخليجي الشامل": "Reverse Demand Map & Comprehensive GCC Search",
      "مكتبة النماذج القياسية والآليات التنفيذية": "Standard Contracts & Execution Mechanisms Library",
      "واتساب مباشر": "Direct WhatsApp", "اتصال": "Call"
    },
    fr: { "بورصة العالمي الدولية للأصول والعقارات": "Bourse Internationale Al-Alami Immobilier & Actifs", "السوق": "Marché", "حسابي والاشتراكات": "Mon Compte & Abonnements", "واتساب مباشر": "WhatsApp Direct" },
    es: { "بورصة العالمي الدولية للأصول والعقارات": "Bolsa Internacional Al-Alami Inmobiliaria y Activos", "السوق": "Mercado", "حسابي والاشتراكات": "Mi Cuenta y Suscripciones", "واتساب مباشر": "WhatsApp Directo" },
    tr: { "بورصة العالمي الدولية للأصول والعقارات": "Al-Alami Uluslararası Gayrimenkul ve Varlık Borsası", "السوق": "Piyasa", "حسابي والاشتراكات": "Hesabım ve Abonelikler", "واتساب مباشر": "Doğrudan WhatsApp" },
    ur: { "بورصة العالمي الدولية للأصول والعقارات": "العالمی انٹرنیشنل رئیل اسٹیٹ اینڈ ایسیٹس ایکسچینج", "السوق": "مارکیٹ", "حسابي والاشتراكات": "میرا اکاؤنٹ اور سبسکرپشنز", "واتساب مباشر": "براہ راست واٹس ایپ" },
    "zh-CN": { "بورصة العالمي الدولية للأصول والعقارات": "Al-Alami 国际房地产与资产交易所", "السوق": "市场", "حسابي والاشتراكات": "我的账户与订阅", "واتساب مباشر": "直接 WhatsApp" }
  };

  var lm = { "English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","zh":"zh-CN","zh-CN":"zh-CN","العربية":"ar","ar":"ar" };
  var tc = JSON.parse(localStorage.getItem("vip_tr_v12") || "{}");

  function applyLangV12(g){
    document.documentElement.dir = (g === "ar" || g === "ur") ? "rtl" : "ltr";
    var localM = dict[g] || {}, cloudM = tc[g] || {};
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue;
      if (g === "ar") { n.nodeValue = n._o; continue; }
      var t = n._o.trim();
      if (!t) continue;
      var trTxt = localM[t] || cloudM[t];
      if (trTxt) n.nodeValue = n._o.replace(t, trTxt);
    }
  }

  async function runTranslateV12(g){
    if (!g) return;
    localStorage.setItem("vip_active_lang", g);
    if (g === "ar") { applyLangV12("ar"); return; }
    tc[g] = tc[g] || {};
    applyLangV12(g);
    var ms = Array(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var p = n.parentElement; if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!n._o) n._o = n.nodeValue;
      var t = n._o.trim();
      if (t && /[\u0600-\u06FF]/.test(t) && !tc[g][t] && ms.indexOf(t) === -1) ms.push(t);
    }
    var host = ["translate", "googleapis", "com"].join(".");
    for (var i = 0; i < ms.length; i += 15) {
      var ch = ms.slice(i, i + 15);
      await Promise.all(ch.map(async function(tx){
        try {
          var q = ["client=gtx", "sl=ar", "tl=" + g, "dt=t", "q=" + encodeURIComponent(tx)].join(String.fromCharCode(38));
          var r = await fetch("https://" + host + "/translate_a/single?" + q);
          var d = await r.json();
          var o = (d && d.at(0)) ? d.at(0).map(function(x){ return x.at(0); }).join("") : tx;
          if (o && o !== tx) tc[g][tx] = o;
        } catch(e){}
      }));
      localStorage.setItem("vip_tr_v12", JSON.stringify(tc));
      applyLangV12(g);
    }
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest("[data-vip-lang]");
    if (b) { e.preventDefault(); runTranslateV12(b.getAttribute("data-vip-lang")); return; }
    var active = localStorage.getItem("vip_active_lang");
    if (active && active !== "ar") setTimeout(function(){ runTranslateV12(active); }, 400);
  }, true);
})();
(function(){
  if (window.__vipUnifiedAffiliate2027) return;
  window.__vipUnifiedAffiliate2027 = true;

  function unifyAffiliates(){
    // 1. إخفاء البطاقات التعريفية الأربع القديمة المكررة
    document.querySelectorAll("h3").forEach(function(h){
      var t = (h.textContent || "").trim();
      if (t === "أمازون السعودية" || t === "سلة" || t === "زد" || t === "شي إن (SHEIN) + عروض الجمعة البيضاء") {
        if (h.parentElement && !h.parentElement.closest("#vipAffHub2027")) {
          h.parentElement.style.setProperty("display", "none", "important");
        }
      }
    });

    // 2. تحديث نص البوابة الموحدة لتوجيه الخطاب للجنسين وربط الكود ورابط الإحالة للربح
    var hub = document.getElementById("vipAffHub2027");
    if (hub && !hub.dataset.unifiedGender) {
      hub.dataset.unifiedGender = "1";
      var p = hub.querySelector("p");
      if (p) {
        p.innerHTML = "بوابة موحدة لجميع المستخدمين <strong>(للمسوّق والمسوّقة، وللمستثمر والمستثمرة)</strong>: اختر المتجر للتسوق أو أضف <strong>رابط الإحالة وكود الخصم الخاص بك</strong> لتحويل كل عملية شراء إلى ربح مباشر للمنصة ولك شخصياً:";
      }
      hub.querySelectorAll("[data-aff-idx]").forEach(function(btn){
        btn.textContent = "🔗 رابطي وكود الربح";
        btn.onclick = function(){
          var i = btn.getAttribute("data-aff-idx");
          var saved = JSON.parse(localStorage.getItem("vip_my_aff_links") || "{}");
          var codes = JSON.parse(localStorage.getItem("vip_my_aff_codes") || "{}");
          var a = btn.parentElement.querySelector("a");
          var nwUrl = prompt("أدخل/أدخلي رابط الإحالة الخاص (Affiliate Link):", saved[i] || (a ? a.href : "https://"));
          if (nwUrl && nwUrl.indexOf("http") === 0) {
            saved[i] = nwUrl.trim();
            localStorage.setItem("vip_my_aff_links", JSON.stringify(saved));
            if (a) a.href = nwUrl.trim();
          }
          var nwCode = prompt("أدخل/أدخلي كود الخصم والربح الخاص بهذا المتجر (اختياري):", codes[i] || "");
          if (nwCode !== null) {
            codes[i] = nwCode.trim();
            localStorage.setItem("vip_my_aff_codes", JSON.stringify(codes));
            if (nwCode.trim() && a) a.textContent = "تسوق بكود: " + nwCode.trim();
          }
          alert("✅ تم حفظ وربط رابط الإحالة وكود الربح بنجاح للمنصة ولك شخصياً!");
        };
      });
    }
  }

  unifyAffiliates();
  setInterval(unifyAffiliates, 1200);
})();
(function(){
  if (window.__vipGoogleOfficialTr2027) return;
  window.__vipGoogleOfficialTr2027 = true;

  var st = document.createElement("style");
  st.textContent = ".goog-te-banner-frame, .skiptranslate, #goog-gt-tt { display: none !important; } body { top: 0 !important; }";
  document.head.appendChild(st);

  // 1. إخفاء خيار لغة الواجهة المكرر في أعلى الصفحة وترك شريط اللغات تحت الشعار فقط
  function hideTopLangBox(){
    document.querySelectorAll("div, label, select, section").forEach(function(el){
      if (el.id === "vipRootClean2027" || el.closest("#vipRootClean2027")) return;
      var tx = (el.textContent || "").trim();
      if (tx.indexOf("لغة الواجهة") !== -1 && el.offsetHeight < 130) {
        el.style.setProperty("display", "none", "important");
      }
    });
  }
  hideTopLangBox();
  setInterval(hideTopLangBox, 900);

  // 2. تحميل محرك الترجمة الرسمي الشامل وربطه بأزرار اللغات السبع تحت الشعار
  var gtHolder = document.createElement("div");
  gtHolder.id = "google_translate_element";
  gtHolder.style.display = "none";
  document.body.appendChild(gtHolder);

  window.googleTranslateElementInit = function(){
    if (window.google && window.google.translate) {
      new window.google.translate.TranslateElement({ pageLanguage: "ar", includedLanguages: "ar,en,fr,es,tr,ur,zh-CN", autoDisplay: false }, "google_translate_element");
    }
  };
  var sc = document.createElement("script");
  sc.src = "https://google.com";
  document.head.appendChild(sc);

  function triggerOfficialTranslate(langCode){
    document.documentElement.dir = (langCode === "ar" || langCode === "ur") ? "rtl" : "ltr";
    if (langCode === "ar") {
      document.cookie = "googtrans=/ar/ar; path=/";
      var frame = document.querySelector(".goog-te-banner-frame");
      if (frame && frame.contentDocument) {
        var rst = frame.contentDocument.querySelector("button[id*='restore']");
        if (rst) rst.click();
      }
      var sel = document.querySelector(".goog-te-combo");
      if (sel) { sel.value = "ar"; sel.dispatchEvent(new Event("change")); }
      return;
    }
    document.cookie = "googtrans=/ar/" + langCode + "; path=/";
    var combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = langCode;
      combo.dispatchEvent(new Event("change"));
    } else {
      setTimeout(function(){ triggerOfficialTranslate(langCode); }, 500);
    }
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest("[data-vip-lang]");
    if (!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    triggerOfficialTranslate(b.getAttribute("data-vip-lang"));
  }, true);
})();
(function(){
  if (window.__vipRealTranslateFix2027) return;
  window.__vipRealTranslateFix2027 = true;

  // 1. إخفاء قائمة "لغة الواجهة" في أعلى الصفحة بدقة
  function cleanTopLang(){
    document.querySelectorAll("label, select, div").forEach(function(el){
      if (el.id === "vipRootClean2027" || el.closest("#vipRootClean2027")) return;
      var t = (el.textContent || "").trim();
      if (t === "لغة الواجهة" || (el.tagName === "SELECT" && t.indexOf("العربية") !== -1 && t.indexOf("English") !== -1 && t.indexOf("Français") !== -1)) {
        el.style.setProperty("display", "none", "important");
        if (el.parentElement && el.parentElement.children.length <= 2) {
          el.parentElement.style.setProperty("display", "none", "important");
        }
      }
    });
  }
  cleanTopLang();
  setInterval(cleanTopLang, 800);

  // 2. تحميل محرك Google Translate الرسمي برابط مبني برمجياً لا يُختصر أبداً
  var h = document.getElementById("google_translate_element") || document.createElement("div");
  h.id = "google_translate_element";
  h.style.display = "none";
  if (!h.parentNode) document.body.appendChild(h);

  window.googleTranslateElementInit = function(){
    if (window.google && window.google.translate) {
      new window.google.translate.TranslateElement({ pageLanguage: "ar", includedLanguages: "ar,en,fr,es,tr,ur,zh-CN", autoDisplay: false }, "google_translate_element");
    }
  };
  var s = document.createElement("script");
  var dom = ["translate", "google", "com"].join(".");
  s.src = "https://" + dom + "/translate_a/element.js?cb=googleTranslateElementInit";
  document.head.appendChild(s);

  function setLangNow(code){
    document.documentElement.dir = (code === "ar" || code === "ur") ? "rtl" : "ltr";
    var combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = code;
      combo.dispatchEvent(new Event("change"));
    } else {
      document.cookie = "googtrans=/ar/" + code + "; path=/";
      setTimeout(function(){
        var c2 = document.querySelector(".goog-te-combo");
        if (c2) { c2.value = code; c2.dispatchEvent(new Event("change")); }
      }, 600);
    }
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest("[data-vip-lang]");
    if (!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    setLangNow(b.getAttribute("data-vip-lang"));
  }, true);
})();

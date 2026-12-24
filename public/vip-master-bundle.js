(function(){
  if (window.__vipFinalPure2027) return;
  window.__vipFinalPure2027 = true;

  var phone = localStorage.getItem("vip_owner_phone") || "966500349313";
  var st = document.createElement("style");
  st.textContent = "body::before,body::after,html::before,html::after{display:none!important;content:none!important;}#vipEmergencyClose{display:none!important;}.vip-box{max-width:980px;margin:14px auto;padding:18px;background:linear-gradient(135deg,#060e1f,#102447);border:1.5px solid #d4af37;border-radius:16px;color:#fff;box-shadow:0 12px 30px rgba(0,0,0,0.4);}.vip-inp{padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;font-size:13px;}.vip-btn{background:linear-gradient(90deg,#d4af37,#f3d266);color:#050b18;border:none;border-radius:8px;padding:9px 16px;font-weight:bold;cursor:pointer;}.vip-lp{background:rgba(255,255,255,0.1);color:#f3d266;border:1px solid #d4af37;padding:4px 10px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:bold;}.vip-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;}";
  document.head.appendChild(st);

  document.addEventListener("click", function(e){
    var d = document.querySelector(".drawer,.sidebar,[id*=drawer],[class*=drawer]");
    if (d && !d.contains(e.target) && !e.target.closest("button")) {
      d.classList.remove("open","active");
      d.style.display = "none";
    }
  });

  function mountVIP(){
    if (document.getElementById("vipRootFinal2027")) return;
    var pts = Number(localStorage.getItem("vip_free_pts") || 0);
    var root = document.createElement("div");
    root.id = "vipRootFinal2027";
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
        '<h3 style="color:#f3d266;margin:0 0 8px;">📍 خريطة الطلبات العكسية + 📒 الدفتر الذكي والكوبونات</h3>' +
        '<div class="vip-grid" style="margin-bottom:8px;">' +
          '<select id="reqType27" class="vip-inp"><option>شراء عقار / أرض خام</option><option>إيجار تجاري / محطة / سكن</option><option>استثمار / تطوير عقاري</option><option>سجل تجاري نشط للتنازل بالمشاركة</option><option>مقاولات / كهرباء / سباكة / تشطيب</option><option>صفقة أصول / ذهب / أسهم / معادن</option></select>' +
          '<input id="reqCity27" class="vip-inp" placeholder="المدينة والحي (الرياض، جدة، الدمام)">' +
          '<input id="reqSpec27" class="vip-inp" placeholder="المساحة والميزانية الجادة (ريال)">' +
        '</div>' +
        '<button type="button" id="reqAdd27" class="vip-btn">➕ نشر الطلب الجاد</button>' +
        '<div id="reqList27" style="margin:10px 0;display:grid;gap:8px;"></div>' +
        '<div style="background:rgba(212,175,55,0.12);border-right:3px solid #d4af37;padding:8px 12px;border-radius:8px;font-size:12.5px;color:#f3d266;margin-bottom:10px;">' +
          '🏆 <strong>شرائح الأداء التحفيزية:</strong> الفضية (أقل من 5 ملايين: <strong>2%</strong>) • الذهبية (5 إلى أقل من 10 ملايين: <strong>2.5%</strong>) • البلاتينية (10 ملايين فأكثر: <strong>3%</strong>) — أضف عميلك المهتم ولو 50% ويُحفظ حقك وحق المنصة <strong>365 يوماً</strong>.' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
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
            '<div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">رصيدك المجاني الحالي: <strong id="ptsVal27" style="color:#f3d266;font-size:15px;">' + pts + '</strong> نقطة (كل 1000 نقطة = باقة مجانية + قسيمة سعي مضمونة!)</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button type="button" id="btnDaily27" class="vip-btn" style="padding:6px 10px;font-size:12px;">🎁 مكافأة اليوم (+50)</button>' +
              '<button type="button" id="btnShare27" class="vip-btn" style="padding:6px 10px;font-size:12px;background:#25cd66;color:#052e16;">📲 انشر واربح (+150)</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">📚 مكتبة نماذج العقود والخطابات المعتمدة (10 نماذج قياسية بدون أسماء أو تواريخ)</h3>' +
        '<div style="background:rgba(212,175,55,0.12);border-right:3.5px solid #d4af37;padding:8px 12px;border-radius:8px;font-size:12.5px;color:#f3d266;margin-bottom:10px;line-height:1.7;">' +
          '⚖️ <strong>القاعدة العامة الحاكمة لكافة الصفقات:</strong> تخضع آلية التنفيذ، والسعر، ونسبة الخصم، والنسب التعاقدية، ونسبة السعي وتوزيعها لمرونة العرض المقدَّم من المالك أو البائع والاتفاق المبرم بين الأطراف في كل صفقة على حدة.' +
        '</div>' +
        '<select id="vSel27" class="vip-inp" style="width:100%;margin-bottom:8px;">' +
          '<option value="0">1. إقرار وموافقة مالك — برنامج إيجار المنفعة (بدون وكالة استثمارية أو رهن)</option>' +
          '<option value="1">2. إقرار وموافقة مالك — البيع بالآجل (دفعات متساوية + سعي مرة واحدة)</option>' +
          '<option value="2">3. خطاب رغبة شراء عقار بالتمويل والرهن المقيد (50%) + موافقة مبدئية</option>' +
          '<option value="3">4. عرض وشراء سبائك ذهب سويسري (9999 / 99.99 — ملك فرد — بنك تو بنك)</option>' +
          '<option value="4">5. خطاب رغبة شراء أسهم مصرفية (جميع البنوك السعودية — بنك إلى بنك)</option>' +
          '<option value="5">6. عقد اتفاق بيع وتوريد سبائك ألمنيوم (EN 576:2003) + ملحق عمولة مستقل</option>' +
          '<option value="6">7. عرض وشراء حديد تسليح — شرائح المستودعات (السعي مناصفة)</option>' +
          '<option value="7">8. عرض وشراء حديد تسليح بالاعتماد البنكي (LC الدوّار) أو MT103 + MT705 + ضمان 20%</option>' +
          '<option value="8">9. قرار تنظيمي وضوابط خطابات المعاينة والالتزام بالشراء (صفائح النحاس 99.99% / المعدات)</option>' +
          '<option value="9">10. بروتوكول حماية السعاة (NCNDA) قبل التعريف بالوكيل المفوّض وتقديم خطاب الرغبة</option>' +
        '</select>' +
        '<textarea id="vTxt27" rows="4" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#091428;color:#fff;border:1px solid #d4af37;font-size:13px;line-height:1.8;margin-bottom:8px;"></textarea>' +
        '<button type="button" id="vPrt27" class="vip-btn">🖨️ طباعة النموذج الرسمي المعتمد (PDF)</button>' +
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

    var reqs = JSON.parse(localStorage.getItem("vip_rev_reqs27") || "null") || [{ type: "شراء شقة تمليك", city: "شمال الرياض", spec: "فوق 150 م2 — حد مليون ريال" }];
    function drawReqs(){
      var b = document.getElementById("reqList27"); b.innerHTML = "";
      reqs.forEach(function(q){
        var d = document.createElement("div"); d.style.cssText = "background:#091428;padding:8px 12px;border-radius:8px;border:1px solid rgba(212,175,55,0.4);font-size:13px;";
        d.innerHTML = "<strong>📌 " + q.type + "</strong> — " + q.city + " (" + q.spec + ")";
        b.appendChild(d);
      });
    }
    drawReqs();

    document.getElementById("reqAdd27").onclick = function(){
      var c = document.getElementById("reqCity27").value.trim(); if (!c) return;
      reqs.unshift({ type: document.getElementById("reqType27").value, city: c, spec: document.getElementById("reqSpec27").value.trim() || "جاد" });
      localStorage.setItem("vip_rev_reqs27", JSON.stringify(reqs)); drawReqs();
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
      pts += 50; localStorage.setItem("vip_free_pts", pts); document.getElementById("ptsVal27").textContent = pts;
      alert("🎉 أضيفت 50 نقطة مجانية لرصيدك!");
    };
    document.getElementById("btnShare27").onclick = function(){
      pts += 150; localStorage.setItem("vip_free_pts", pts); document.getElementById("ptsVal27").textContent = pts;
      var msg = encodeURIComponent("اكتشف بورصة العالمي الدولية للأصول والعقارات VIP: " + location.origin);
      window.open("https://" + "wa.me/?text=" + msg, "_blank");
    };

    var tpls = [
      "نموذج إقرار وموافقة مالك (برنامج إيجار المنفعة): أقر أنا / [اسم المالك] هوية رقم [رقم الهوية] بأنني أملك العقار الكائن في مدينة [المدينة] حي [الحي] مساحة [المساحة] م2 بصك رقم [رقم الصك] مثمن بمبلغ [قيمة التثمين] ريال، وأوافق على إدخاله في برنامج إيجار المنفعة دون وكالة استثمارية أو رهن، وتُوزع نسبة السعي على الأطراف الثلاثة وتُجدد مع تجديد العقد.",
      "نموذج إقرار وموافقة مالك (البيع بالآجل): أقر أنا / [اسم المالك] بأنني أملك العقار بصك رقم [رقم الصك] بقيمة [القيمة] ريال، وأوافق على البيع بالآجل على دفعات متساوية + نسبة السعي المتفق عليها مرة واحدة.",
      "نموذج خطاب رغبة شراء عقار بالتمويل والرهن المقيد: رغبة جادة في شراء العقار بصك رقم [رقم الصك] بسعر [السعر] ريال مع وكالة خاصة مقيدة بالرهن فقط لصالح الممول دون وكالة استثمارية.",
      "نموذج عرض وشراء سبائك ذهب سويسري (9999 / 99.99): سبائك ذهب سويسري نقاوة 99.99 بشهاداتها ملك فرد مودعة في البنك — التنفيذ بنك تو بنك بعد خطاب التزام السعاة وإثبات المقدرة المالية.",
      "نموذج خطاب إبداء رغبة جادة في شراء أسهم مصرفية: شراء أسهم مصرفية عبر التنفيذ المصرفي المباشر (بنك إلى بنك عبر جميع البنوك السعودية) بنسبة الخصم والسعي المتفق عليها.",
      "نموذج عقد اتفاق بيع وتوريد سبائك ألمنيوم: توريد سبائك ألمنيوم غير مخلوط مطابقة للمواصفة EN 576:2003 بنقاء 99.99% - 97% والسعي مناصفة بموجب ملحق عمولة مستقل.",
      "نموذج عرض وشراء حديد تسليح — شرائح المستودعات: توريد حديد تسليح للدفع الفوري واستلام المستودعات حسب شرائح الكميات، والسعي مناصفة.",
      "نموذج عرض وشراء حديد تسليح بالاعتماد البنكي (LC) أو MT103: توريد حديد تسليح GR60 شامل الضريبة والتأمين والنقل عبر MT103 مع MT705 أو اعتماد بنكي دوار LC مقابل ضمان حسن أداء 20%.",
      "نموذج قرار تنظيمي وضوابط خطابات المعاينة والالتزام بالشراء (صفائح النحاس 99.99% / المعدات): يشترط صدور الطلب من المشتري النهائي أو ممثله المفوض مع الإقرار بصحة الصفة والشرط الجزائي المستقل.",
      "نموذج بروتوكول حماية السعاة (NCNDA): توقيع اتفاقية عدم الالتفاف وحفظ الحقوق أولاً قبل التعريف بالوكيل المفوض وتقديم خطاب الرغبة وMT705."
    ];
    var sel = document.getElementById("vSel27"), txt = document.getElementById("vTxt27");
    sel.onchange = function(){ txt.value = tpls.at(Number(sel.value)); };
    txt.value = tpls.at(0);

    document.getElementById("vPrt27").onclick = function(){
      var w = window.open("", "_blank");
      w.document.write('<html dir="rtl"><body style="font-family:Tahoma;padding:30px"><h2>نموذج وثيقة رسمية — بورصة العالمي الدولية للأصول والعقارات</h2><p>' + txt.value + '</p><p><strong>بند حفظ الحقوق:</strong> يلتزم الأطراف بحفظ كامل حقوق منصة العالمي للأصول والعقارات (شركة عالم الحنان للتجارة) لمدة 365 يوماً.</p><script>window.print();<\/script></body></html>');
      w.document.close();
    };
  }

  var lm = { "English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","zh":"zh-CN","zh-CN":"zh-CN","العربية":"ar","ar":"ar" };
  var tc = JSON.parse(localStorage.getItem("vip_tr_pure27") || "{}");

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
      localStorage.setItem("vip_tr_pure27", JSON.stringify(tc)); ap(g);
    }
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest("button,a,[data-vip-lang],[data-lang]"); if (!b) return;
    var k = b.getAttribute("data-vip-lang") || b.getAttribute("data-lang") || b.textContent.trim();
    if (lm[k]) { tr(lm[k]); return; }
    var a = localStorage.getItem("vip_active_lang"); if (a && a !== "ar") setTimeout(function(){ tr(a); }, 350);
  }, true);

  var obs = new MutationObserver(function(){
    var g = localStorage.getItem("vip_active_lang");
    if (g && g !== "ar") tr(g);
  });
  obs.observe(document.body, { childList: true, subtree: true });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountVIP);
  else mountVIP();
  setTimeout(mountVIP, 400);
})();
(function(){
  if (window.__vipGeoCat2027) return;
  window.__vipGeoCat2027 = true;

  var box = document.getElementById("vipRootFinal2027") || document.body;
  var sec = document.createElement("section");
  sec.className = "vip-box";
  sec.innerHTML =
    '<h3 style="color:#f3d266;margin:0 0 8px;">🌍 البحث والمطابقة الخليجية الشاملة (الدولة ⬅️ المدينة ⬅️ الحي + 30 تصنيفاً عقارياً وهندسياً)</h3>' +
    '<div class="vip-grid" style="margin-bottom:8px;">' +
      '<select id="gPurpose" class="vip-inp">' +
        '<option>شراء</option><option>بيع</option><option>إيجار</option><option>استئجار</option>' +
        '<option>استثمار وتطوير</option><option>تشغيل وإدارة</option><option>صيانة</option><option>مقاولات وإشراف</option>' +
      '</select>' +
      '<select id="gCat" class="vip-inp">' +
        '<optgroup label="🏠 السكني">' +
          '<option>فيلا</option><option>شقة</option><option>برج سكني</option><option>عمارة سكنية</option><option>حوش</option><option>قصر / مجمع سكني</option>' +
        '</optgroup>' +
        '<optgroup label="🏢 التجاري والإداري">' +
          '<option>أرض خام / تجارية</option><option>مول تجاري</option><option>مبنى إداري</option><option>مبنى مكتبي</option><option>محطة وقود</option><option>معرض / مستودع</option>' +
        '</optgroup>' +
        '<optgroup label="🏨 الفندقي والصحي والزراعي">' +
          '<option>فندق</option><option>برج فندقي</option><option>منتجع</option><option>شاليه</option><option>مستشفى / مركز طبي</option><option>مزرعة</option>' +
        '</optgroup>' +
        '<optgroup label="🏗️ المقاولات والهندسة والتشغيل">' +
          '<option>مقاول بناء وتشطيب</option><option>مكتب هندسي</option><option>مكتب إشراف هندسي</option>' +
          '<option>صيانة مباني وفنادق وأبراج ومولات</option><option>تشغيل مباني ومولات وأبراج</option>' +
        '</optgroup>' +
      '</select>' +
      '<select id="gCountry" class="vip-inp">' +
        '<option>المملكة العربية السعودية</option><option>الإمارات العربية المتحدة</option><option>دولة قطر</option>' +
        '<option>دولة الكويت</option><option>مملكة البحرين</option><option>سلطنة عُمان</option><option>دولة أخرى</option>' +
      '</select>' +
      '<input id="gCity" class="vip-inp" list="gccCities" placeholder="المدينة (الرياض، جدة، دبي، الدوحة...)">' +
      '<datalist id="gccCities">' +
        '<option value="الرياض"><option value="جدة"><option value="مكة المكرمة"><option value="المدينة المنورة"><option value="الدمام"><option value="الخبر">' +
        '<option value="دبي"><option value="أبوظبي"><option value="الشارقة"><option value="الدوحة"><option value="الكويت"><option value="المنامة"><option value="مسقط">' +
      '</datalist>' +
      '<input id="gDistrict" class="vip-inp" placeholder="الحي / المنطقة (إلزامي للدقة)">' +
      '<input id="gDetails" class="vip-inp" placeholder="المساحة / الميزانية / المواصفات">' +
    '</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button type="button" id="gPubBtn" class="vip-btn">🚀 نشر في البورصة الخليجية</button>' +
      '<button type="button" id="gWaBtn" class="vip-btn" style="background:#25cd66;color:#052e16;">📲 إرسال للمستشار المباشر</button>' +
    '</div>' +
    '<div id="gFeed" style="margin-top:10px;display:grid;gap:8px;"></div>';

  var firstSec = box.querySelector("section");
  if (firstSec) box.insertBefore(sec, firstSec);
  else box.appendChild(sec);

  var items = JSON.parse(localStorage.getItem("vip_gcc_feed") || "[]");
  function renderFeed(){
    var f = document.getElementById("gFeed"); f.innerHTML = "";
    items.forEach(function(it){
      var d = document.createElement("div");
      d.style.cssText = "background:#091428;padding:9px 12px;border-radius:8px;border:1px solid rgba(212,175,55,0.45);font-size:13px;";
      d.innerHTML = "<strong>🏷️ " + it.purpose + " — " + it.cat + "</strong> | 🌍 " + it.country + " - " + it.city + " (حي: " + it.district + ") " + (it.details ? "• " + it.details : "");
      f.appendChild(d);
    });
  }
  renderFeed();

  document.getElementById("gPubBtn").onclick = function(){
    var city = document.getElementById("gCity").value.trim(), dist = document.getElementById("gDistrict").value.trim();
    if (!city || !dist) { alert("يرجى تحديد المدينة والحي لضمان دقة المطابقة."); return; }
    items.unshift({
      purpose: document.getElementById("gPurpose").value,
      cat: document.getElementById("gCat").value,
      country: document.getElementById("gCountry").value,
      city: city,
      district: dist,
      details: document.getElementById("gDetails").value.trim()
    });
    localStorage.setItem("vip_gcc_feed", JSON.stringify(items));
    renderFeed();
  };

  document.getElementById("gWaBtn").onclick = function(){
    var p = localStorage.getItem("vip_owner_phone") || "966500349313";
    var msg = document.getElementById("gPurpose").value + " - " + document.getElementById("gCat").value + " | " + document.getElementById("gCountry").value + " - " + document.getElementById("gCity").value + " - حي " + document.getElementById("gDistrict").value + " (" + document.getElementById("gDetails").value + ")";
    window.open("https://" + "wa.me/" + p + "?text=" + encodeURIComponent(msg), "_blank");
  };
})();
(function(){
  var sel = document.getElementById("vSel27"), txt = document.getElementById("vTxt27");
  if (!sel || !txt) return;
  var fullModels = [
    "【1. نموذج إقرار وموافقة مالك + آلية برنامج إيجار المنفعة】\n• النص الرسمي: أقر أنا / [اسم المالك] هوية رقم [رقم الهوية] بأنني أملك العقار الكائن في دولة [الدولة] مدينة [المدينة] حي [الحي] مساحة [المساحة] م2 بصك رقم [رقم الصك] مثمن بمبلغ [قيمة التثمين] ريال، وأوافق على إدخاله في برنامج إيجار المنفعة حسب العرض والاتفاق المبرم.\n• الآلية التنفيذية: 1) يشترط ألا تقل قيمة التثمين عن 100,000,000 ريال. 2) دون وكالة استثمارية أو رهن على العقار. 3) الشرائح المتاحة: (10% مالك + 5% سعي × 10 أشهر) أو (20% مالك + 5% سعي × 10 دفعات) أو (20% مالك + 5% سعي × 5 دفعات) أو حسب مرونة العرض. 4) تُوزع نسبة السعي على الأطراف الثلاثة بالتساوي (الجهة التنفيذية، جهة المالك، وسطاء الربط — ممثل واحد لكل طرف) وتُجدد مع تجديد العقد. 5) الرد خلال 3 أيام عمل.\n• الأوراق المطلوبة (6): صورة الصك، الكروكي المعتمد، تثمين حديث، تقرير سمة حديث، خطاب الإقرار موقع ومختوم، وخطاب التزام بشرط جزائي.",
    "【2. نموذج إقرار وموافقة مالك + آلية البيع بالآجل】\n• النص الرسمي: أقر أنا / [اسم المالك] هوية رقم [رقم الهوية] بأنني أملك العقار الكائن في مدينة [المدينة] حي [الحي] مساحة [المساحة] م2 بصك رقم [رقم الصك] بقيمة [القيمة] ريال، وأوافق على البيع بالآجل وفق الشروط المتفق عليها.\n• الآلية التنفيذية: 1) يُسدد الثمن على دفعات متساوية (10% شهرياً لمدة 10 أشهر أو 20% شهرياً لمدة 5 أشهر أو حسب الاتفاق) + نسبة السعي المتفق عليها (5% أو حسب الاتفاق) تُدفع مرة واحدة. 2) تبقى الملكية باسم المالك ولا يتم الإفراغ إلا بعد استلام آخر دفعة.",
    "【3. نموذج خطاب رغبة شراء عقار بالتمويل والرهن المقيد (50%) + الآلية】\n• النص الرسمي: نفيدكم برغبتنا الجادة في شراء العقار الكائن في مدينة [المدينة] حي [الحي] مساحة [المساحة] م2 بصك رقم [رقم الصك] بسعر [السعر] ريال.\n• الآلية التنفيذية: 1) تبقى الملكية باسم المالك ولا يتم الإفراغ إلا بعد استلام كامل الثمن وفك الرهن. 2) تصدر وكالة خاصة مقيدة بالرهن فقط (50% أو حسب التمويل) لصالح الممول دون وكالة استثمارية. 3) يُسدد الثمن على دفعات متفق عليها + نسبة السعي المستقلة.",
    "【4. نموذج عرض وشراء سبائك ذهب سويسري (9999 / 99.99) + الآلية المصرفية】\n• المواصفات: سبائك ذهب سويسري نقاوة 99.99 بشهاداتها، ملك فرد مودعة في البنك.\n• الآلية التنفيذية: 1) تقديم خطاب التزام سعاة (NCNDA) لحفظ الحقوق أولاً. 2) إحضار إثبات المقدرة المالية والاجتماع مع المالك للاطلاع على أوراق الذهب الرسمية. 3) التوجه للبنك لإتمام النقل المصرفي المباشر (بنك تو بنك) بنسبة الخصم والسعي المتفق عليها حسب مرونة العرض والاتفاق.",
    "【5. نموذج خطاب رغبة جادة في شراء أسهم مصرفية + الآلية البنكية】\n• النص الرسمي: نفيدكم برغبتنا الجادة في شراء عدد [الكمية] سهم من أسهم مصرف [اسم البنك] عبر التنفيذ المصرفي المباشر.\n• الآلية التنفيذية: 1) التنفيذ المباشر (بنك إلى بنك — سواء نفس البنك كالراجحي أو الأهلي أو بين جميع البنوك السعودية المعتمدة) بنسبة الخصم والسعي المتفق عليها في ملحق حفظ الحقوق المستقل. 2) الشروط (4): أن يكون المشتري فرداً، تقديم إقرار مالك الأسهم بتوفرها وملكيتها، تقديم إقرار الملاءة المالية من المشتري، وتوجيه خطاب رسمي على مطبوعات المشتري مصدّق من الغرفة التجارية متضمناً أسماء السعاة وحصصهم.",
    "【6. نموذج عقد اتفاق بيع وتوريد سبائك ألمنيوم (EN 576:2003) + الآلية】\n• المواصفات: سبائك ألمنيوم غير مخلوط مطابقة للمواصفة القياسية EN 576:2003 بنقاء 99.99% كحد أقصى و97% كحد أدنى، وزن السبيكة 1 كجم، بكمية [الكمية] طن متري وسعر [سعر الطن] ريال شامل الضريبة والسعي.\n• الآلية التنفيذية: 1) ضمان الدفعة المقدمة بسند لأمر يُرد عند التوريد. 2) يُوزع السعي بالتساوي (50% لوسيط البائع و50% لوسيط المشتري) بموجب ملحق عمولة مستقل دون ذكر أسماء الوسطاء في العقد الأساسي.",
    "【7. نموذج عرض وشراء حديد تسليح (شرائح المستودعات) + الآلية】\n• المواصفات: حديد تسليح من المستودعات للدفع الفوري واستلام المستودعات حسب شرائح الكميات (من 100 ألف طن فأعلى مع مدة إيجار المستودعات المتفق عليها لكل شريحة).\n• الآلية التنفيذية: 1) يُشترط للمعاينة تقديم خطاب رغبة شراء رسمي والتزام بحقوق السعاة. 2) يُوزع السعي مناصفة بين جهة البائع وجهة المشتري حسب الاتفاق.",
    "【8. نموذج عرض وشراء حديد تسليح بالاعتماد البنكي (LC) أو MT103 + الآلية】\n• المواصفات: حديد تسليح درجة أولى GR60 مسحوب على الحار شامل الضريبة والتأمين والنقل.\n• الآلية التنفيذية: تحويل بنكي MT103 لكامل المبلغ مع إرفاق خطاب ملاءة بنكية MT705، أو اعتماد بنكي دوّار (LC) بنسبة 20% بضمان بنك المشتري لكامل المتبقي، مقابل ضمان بنكي من البائع لحسن الأداء والتنفيذ بنسبة 20% مثبت في العقد.",
    "【9. نموذج قرار تنظيمي وضوابط خطابات المعاينة والالتزام بالشراء (صفائح النحاس 99.99% / المعدات)】\n• الضوابط الإلزامية: 1) صدور خطاب طلب المعاينة والتعهد بالشراء من المشتري النهائي نفسه أو ممثله النظامي المفوّض رسمياً. 2) الإقرار بصحة الصفة والبيانات وتحمل المسؤولية النظامية والشرط الجزائي المستقل. 3) حظر الإفصاح عن مواقع البضاعة أو بيانات البائع إلا بعد التحقق من الصفة واستلام المستندات وتوثيق حقوق الوسطاء في اتفاق مستقل.",
    "【10. نموذج بروتوكول حماية السعاة (NCNDA) وآلية التعريف بالوكيل المفوّض】\n• الآلية التنفيذية: 1) توقيع اتفاقية عدم الالتفاف وحفظ الحقوق (NCNDA) متضمنة أسماء السعاة وحصصهم أولاً. 2) بعد استلامها يتم التعريف بالوكيل المفوّض لتوجيه خطاب رغبة الشراء وإثبات الملاءة البنكية (MT705) وتحديد موعد الاجتماع الرسمي للتنفيذ مع حفظ كامل حقوق السعاة والمنصة لمدة 365 يوماً."
  ];
  sel.onchange = function(){ txt.value = fullModels.at(Number(sel.value)); };
  txt.value = fullModels.at(0);
})();

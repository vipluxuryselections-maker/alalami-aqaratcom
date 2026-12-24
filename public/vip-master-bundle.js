(function(){
  if (window.__vipFinalLiveV99) return;
  window.__vipFinalLiveV99 = true;

  var phone = localStorage.getItem("vip_owner_phone") || "966500349313";
  var st = document.createElement("style");
  st.textContent = ".vip-box{max-width:980px;margin:14px auto;padding:18px;background:linear-gradient(135deg,#060e1f,#102447);border:1.5px solid #d4af37;border-radius:16px;color:#fff;box-shadow:0 12px 30px rgba(0,0,0,0.4);}.vip-inp{padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;font-size:13px;}.vip-btn{background:linear-gradient(90deg,#d4af37,#f3d266);color:#050b18;border:none;border-radius:8px;padding:9px 16px;font-weight:bold;cursor:pointer;}.vip-lpill{background:rgba(255,255,255,0.1);color:#f3d266;border:1px solid #d4af37;padding:4px 10px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:bold;}";
  document.head.appendChild(st);

  function mountVIP(){
    if (document.getElementById("vipRootFinalV99")) return;
    var root = document.createElement("div");
    root.id = "vipRootFinalV99";
    root.innerHTML =
      '<div class="vip-box" style="background:linear-gradient(135deg,rgba(5,11,24,0.88),rgba(14,34,68,0.84)),url(/vip-featured-banner.png?v=99) center/cover;border-width:2px;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">' +
          '<div style="display:flex;align-items:center;gap:14px;">' +
            '<img src="/vip-official-logo.png?v=99" alt="VIP" style="width:68px;height:68px;border-radius:16px;border:2px solid #f3d266;object-fit:cover;">' +
            '<div>' +
              '<div style="font-size:12px;color:#f3d266;font-weight:bold;">ALALAMI GLOBAL EXCHANGE • البورصة العالمية ستيشن</div>' +
              '<h2 style="margin:2px 0;font-size:19.5px;color:#fff;">بورصة العالمي الدولية للأصول والعقارات</h2>' +
              '<div style="font-size:13px;color:#cbd5e1;">إحدى منصات <strong>شركة عالم الحنان للتجارة</strong> — عقارات، أراضٍ خام، تطوير، أسهم، سبائك ذهب، معادن صناعية، معدات ثقيلة، وإيجار المنفعة</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' +
                '<button type="button" class="vip-lpill" data-vip-lang="ar">العربية</button>' +
                '<button type="button" class="vip-lpill" data-vip-lang="en">English</button>' +
                '<button type="button" class="vip-lpill" data-vip-lang="fr">Français</button>' +
                '<button type="button" class="vip-lpill" data-vip-lang="es">Español</button>' +
                '<button type="button" class="vip-lpill" data-vip-lang="tr">Türkçe</button>' +
                '<button type="button" class="vip-lpill" data-vip-lang="ur">اردو</button>' +
                '<button type="button" class="vip-lpill" data-vip-lang="zh-CN">中文</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<span style="background:rgba(34,197,94,0.2);border:1px solid #22c55e;color:#86efac;padding:5px 12px;border-radius:20px;font-size:12.5px;font-weight:bold;">🟢 متصل بالخادم السحابي</span>' +
        '</div>' +
      '</div>' +

      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">📚 مكتبة نماذج العقود والخطابات المعتمدة (10 نماذج قياسية بدون أسماء أو تواريخ)</h3>' +
        '<div style="background:rgba(212,175,55,0.12);border-right:3.5px solid #d4af37;padding:8px 12px;border-radius:8px;font-size:12.5px;color:#f3d266;margin-bottom:10px;line-height:1.7;">' +
          '⚖️ <strong>القاعدة العامة الحاكمة لكافة الصفقات:</strong> تخضع آلية التنفيذ، والسعر، ونسبة الخصم، والنسب التعاقدية، ونسبة السعي وتوزيعها لمرونة العرض المقدَّم من المالك أو البائع والاتفاق المبرم بين الأطراف في كل صفقة على حدة، وتُثبَّت تلك الشروط في العقد الأساسي وملحق السعي وحفظ الحقوق المستقل.' +
        '</div>' +
        '<select id="vSel99" class="vip-inp" style="width:100%;margin-bottom:8px;">' +
          '<option value="0">1. نموذج إقرار وموافقة مالك — برنامج إيجار المنفعة (بدون وكالة استثمارية أو رهن)</option>' +
          '<option value="1">2. نموذج إقرار وموافقة مالك — البيع بالآجل (دفعات متساوية + سعي مرة واحدة)</option>' +
          '<option value="2">3. نموذج خطاب رغبة شراء عقار بالتمويل والرهن المقيد (50%) + موافقة مبدئية</option>' +
          '<option value="3">4. نموذج عرض وشراء سبائك ذهب سويسري (9999 / 99.99 — ملك فرد — بنك تو بنك)</option>' +
          '<option value="4">5. نموذج خطاب إبداء رغبة جادة في شراء أسهم مصرفية (جميع البنوك السعودية — بنك إلى بنك)</option>' +
          '<option value="5">6. نموذج عقد اتفاق بيع وتوريد سبائك ألمنيوم (EN 576:2003) + ملحق عمولة مستقل</option>' +
          '<option value="6">7. نموذج عرض وشراء حديد تسليح — شرائح المستودعات (مع إيجار المستودعات والسعي مناصفة)</option>' +
          '<option value="7">8. نموذج عرض وشراء حديد تسليح بالاعتماد البنكي (LC الدوّار) أو MT103 + MT705 + ضمان 20%</option>' +
          '<option value="8">9. نموذج قرار تنظيمي وضوابط خطابات المعاينة والالتزام بالشراء (صفائح النحاس 99.99% / المعدات)</option>' +
          '<option value="9">10. نموذج بروتوكول حماية السعاة (NCNDA) قبل التعريف بالوكيل المفوّض وتقديم خطاب الرغبة</option>' +
        '</select>' +
        '<textarea id="vTxt99" rows="5" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#091428;color:#fff;border:1px solid #d4af37;font-size:13px;line-height:1.8;margin-bottom:8px;"></textarea>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
          '<canvas id="sCv99" width="280" height="80" style="background:#fff;border-radius:8px;cursor:crosshair;touch-action:none;"></canvas>' +
          '<div>' +
            '<div style="font-size:12px;color:#cbd5e1;margin-bottom:4px;">ارسم توقيعك الحي أو ارفع صورة الختم/التوقيع (معالجة محلية لحماية الخصوصية):</div>' +
            '<input id="sSt99" type="file" accept="image/*" style="color:#fff;font-size:12px;"><br>' +
            '<button type="button" id="vPrt99" class="vip-btn" style="margin-top:8px;">🖨️ طباعة النموذج الرسمي الموقّع والمختوم (PDF)</button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">🏦 حاسبة برنامج إيجار المنفعة (الأصول 100 مليون فأعلى — الرد خلال 3 أيام عمل)</h3>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<input id="uVal99" class="vip-inp" type="number" placeholder="قيمة التثمين (100,000,000 فأعلى)" style="flex:1;min-width:200px;">' +
          '<select id="uTier99" class="vip-inp"><option value="10">10% مالك + 5% سعي × 10 أشهر</option><option value="20">20% مالك + 5% سعي × 10 دفعات</option><option value="20_5">20% مالك + 5% سعي × 5 دفعات</option></select>' +
          '<button type="button" id="uBtn99" class="vip-btn">احسب الدفعات وتوزيع السعي على الأطراف الثلاثة</button>' +
        '</div>' +
        '<div id="uRes99" style="margin-top:8px;color:#86efac;font-weight:bold;font-size:13.5px;"></div>' +
      '</section>' +

      '<div style="position:fixed;bottom:14px;right:14px;z-index:99999;display:flex;gap:8px;">' +
        '<a href="https://wa.me' + phone + '" target="_blank" style="background:#25cd66;color:#052e16;padding:10px 16px;border-radius:30px;text-decoration:none;font-weight:bold;box-shadow:0 4px 15px rgba(0,0,0,0.4);">💬 واتساب مباشر</a>' +
        '<a href="tel:+' + phone + '" style="background:#d4af37;color:#050b18;padding:10px 14px;border-radius:30px;text-decoration:none;font-weight:bold;box-shadow:0 4px 15px rgba(0,0,0,0.4);">📞 اتصال</a>' +
      '</div>';

    var hdr = document.querySelector("header");
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(root, hdr.nextSibling);
    else document.body.insertBefore(root, document.body.firstChild);

    var tpls = [
      "نموذج إقرار وموافقة مالك (برنامج إيجار المنفعة): أقر أنا / [اسم المالك] هوية رقم [رقم الهوية] بأنني أملك العقار الكائن في مدينة [المدينة] حي [الحي] مساحة [المساحة] م2 بصك رقم [رقم الصك] مثمن بمبلغ [قيمة التثمين] ريال، وأوافق على إدخاله في برنامج إيجار المنفعة دون وكالة استثمارية أو رهن، وتُوزع نسبة السعي على الأطراف الثلاثة (الجهة التنفيذية، جهة المالك، وسطاء الربط — ممثل واحد لكل طرف) وتُجدد مع تجديد العقد. الأوراق المطلوبة (6): صورة الصك، الكروكي المعتمد، تثمين حديث، تقرير سمة حديث، خطاب الإقرار موقع ومختوم، وخطاب التزام بشرط جزائي.",
      "نموذج إقرار وموافقة مالك (البيع بالآجل): أقر أنا / [اسم المالك] هوية رقم [رقم الهوية] بأنني أملك العقار الكائن في مدينة [المدينة] حي [الحي] مساحة [المساحة] م2 بصك رقم [رقم الصك] بقيمة [القيمة] ريال، وأوافق على البيع بالآجل على دفعات متساوية + نسبة السعي المتفق عليها مرة واحدة، ويبقى العقار باسم المالك ولا يتم الإفراغ إلا بعد سداد آخر دفعة.",
      "نموذج خطاب رغبة شراء عقار بالتمويل والرهن المقيد: نفيدكم برغبتنا الجادة في شراء العقار الكائن في مدينة [المدينة] حي [الحي] مساحة [المساحة] م2 بصك رقم [رقم الصك] بسعر [السعر] ريال، على أن تبقى الملكية باسم المالك ولا يتم الإفراغ إلا بعد استلام كامل الثمن وفك الرهن، وتصدر وكالة خاصة مقيدة بالرهن فقط لصالح الممول دون وكالة استثمارية، ويُسدد الثمن على دفعات متفق عليها + نسبة السعي المستقلة.",
      "نموذج عرض وشراء سبائك ذهب سويسري (9999 / 99.99): سبائك ذهب سويسري نقاوة 99.99 بشهاداتها، ملك فرد مودعة في البنك. الآلية: تقديم خطاب التزام سعاة، إحضار إثبات المقدرة المالية والاجتماع مع المالك للاطلاع على أوراق الذهب الرسمية، ثم التوجه للبنك لإتمام النقل المصرفي (بنك تو بنك) بنسبة الخصم والسعي المتفق عليها حسب الاتفاق.",
      "نموذج خطاب إبداء رغبة جادة في شراء أسهم مصرفية: نفيدكم برغبتنا الجادة في شراء عدد [الكمية] سهم من أسهم مصرف [اسم البنك] عبر آلية التنفيذ المصرفي المباشر (بنك إلى بنك — سواء نفس البنك كالراجحي/الأهلي أو بين البنوك السعودية المعتمدة) بنسبة الخصم والسعي المتفق عليها في ملحق حفظ الحقوق المستقل. المتطلبات: أن يكون المشتري فرداً، تقديم إقرار مالك الأسهم بتوفرها وملكيتها، تقديم إقرار الملاءة المالية من المشتري، وتوجيه خطاب رسمي على مطبوعات المشتري مصدّق من الغرفة التجارية متضمناً أسماء السعاة وحصصهم.",

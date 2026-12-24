(function(){
  if (window.__vipOriginalSuite2027) return;
  window.__vipOriginalSuite2027 = true;

  var phone = localStorage.getItem("vip_owner_phone") || "966500349313";
  var st = document.createElement("style");
  st.textContent = ".vip-box{max-width:980px;margin:14px auto;padding:18px;background:linear-gradient(135deg,#060e1f,#102447);border:1.5px solid #d4af37;border-radius:16px;color:#fff;box-shadow:0 12px 30px rgba(0,0,0,0.4);}.vip-inp{padding:9px;border-radius:8px;border:1px solid #d4af37;background:#132342;color:#fff;font-size:13px;}.vip-btn{background:linear-gradient(90deg,#d4af37,#f3d266);color:#050b18;border:none;border-radius:8px;padding:9px 16px;font-weight:bold;cursor:pointer;}.vip-lpill{background:rgba(255,255,255,0.1);color:#f3d266;border:1px solid #d4af37;padding:4px 10px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:bold;}.vip-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;}";
  document.head.appendChild(st);

  function mountVIP(){
    if (document.getElementById("vipRootOriginal2027")) return;
    var root = document.createElement("div");
    root.id = "vipRootOriginal2027";
    root.innerHTML =
      '<div class="vip-box" style="background:linear-gradient(135deg,rgba(5,11,24,0.88),rgba(14,34,68,0.84)),url(/vip-featured-banner.png?v=105) center/cover;border-width:2px;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">' +
          '<div style="display:flex;align-items:center;gap:14px;">' +
            '<img src="/vip-official-logo.png?v=105" alt="VIP" style="width:68px;height:68px;border-radius:16px;border:2px solid #f3d266;object-fit:cover;">' +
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
          '<span style="background:rgba(34,197,94,0.2);border:1px solid #22c55e;color:#86efac;padding:5px 12px;border-radius:20px;font-size:12.5px;font-weight:bold;">🛡️ حق المنصة محفوظ 365 يوماً</span>' +
        '</div>' +
      '</div>' +

      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">📍 خريطة الطلبات والطلب العكسي الذكي (ابدأ بطلبك ليصلك الوسطاء المرخصون)</h3>' +
        '<div class="vip-grid" style="margin-bottom:8px;">' +
          '<select id="reqType105" class="vip-inp"><option>شراء عقار / أرض خام</option><option>إيجار تجاري / محطة / سكن</option><option>استثمار / تطوير عقاري</option><option>سجل تجاري نشط للتنازل بالمشاركة</option><option>مقاولات / كهرباء / سباكة / تشطيب</option><option>صفقة أصول / ذهب / أسهم / معادن</option></select>' +
          '<input id="reqCity105" class="vip-inp" placeholder="المدينة والحي (مثلاً: الرياض، جدة، الدمام)">' +
          '<input id="reqSpec105" class="vip-inp" placeholder="المساحة والميزانية الجادة (ريال)">' +
        '</div>' +
        '<button type="button" id="reqAdd105" class="vip-btn">➕ نشر الطلب الجاد على خريطة الطلبات</button>' +
        '<div id="reqList105" style="margin-top:10px;display:grid;gap:8px;"></div>' +
      '</section>' +

      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">📒 دفتر الوسيط الذكي وشرائح العمولات + الكوبونات ورموز الخصم</h3>' +
        '<div style="background:rgba(212,175,55,0.12);border-right:3px solid #d4af37;padding:8px 12px;border-radius:8px;font-size:12.5px;color:#f3d266;margin-bottom:10px;">' +
          '🏆 <strong>شرائح الأداء التحفيزية:</strong> الفضية (أقل من 5 ملايين: <strong>2%</strong>) • الذهبية (من 5 إلى أقل من 10 ملايين: <strong>2.5%</strong>) • البلاتينية (10 ملايين فأكثر: <strong>3%</strong>) — أضف عميلك المهتم ولو بنسبة 50% ويُحفظ حقك وحق المنصة <strong>365 يوماً</strong>.' +
        '</div>' +
        '<div class="vip-grid" style="margin-bottom:10px;">' +
          '<input id="crmName105" class="vip-inp" placeholder="اسم العميل / المستثمر الجاد">' +
          '<select id="crmStage105" class="vip-inp"><option>مهتم 50% (متابعة أولية)</option><option>مهتم 80% (معاينة / زيارة موقع)</option><option>جاهز للإقفال (توقيع عقد)</option></select>' +
          '<button type="button" id="crmSave105" class="vip-btn">💾 حفظ في الدفتر وتثبيت الحماية 365 يوم</button>' +
        '</div>' +
        '<div id="crmList105" style="font-size:12.5px;color:#cbd5e1;margin-bottom:12px;"></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;border-top:1px solid rgba(212,175,55,0.3);padding-top:10px;">' +
          '<input id="cpnInp105" class="vip-inp" placeholder="أدخل كود الخصم (VIP10 أو VIP20 أو VIP35)" style="flex:1;min-width:210px;">' +
          '<button type="button" id="cpnBtn105" class="vip-btn">🎟️ تفعيل كوبون الخصم</button>' +
          '<span id="cpnRes105" style="color:#86efac;font-weight:bold;font-size:13px;"></span>' +
        '</div>' +
      '</section>' +

      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">📚 مكتبة نماذج العقود والخطابات المعتمدة (10 نماذج قياسية بدون أسماء أو تواريخ)</h3>' +
        '<div style="background:rgba(212,175,55,0.12);border-right:3.5px solid #d4af37;padding:8px 12px;border-radius:8px;font-size:12.5px;color:#f3d266;margin-bottom:10px;line-height:1.7;">' +
          '⚖️ <strong>القاعدة العامة الحاكمة لكافة الصفقات:</strong> تخضع آلية التنفيذ، والسعر، ونسبة الخصم، والنسب التعاقدية، ونسبة السعي وتوزيعها لمرونة العرض المقدَّم من المالك أو البائع والاتفاق المبرم بين الأطراف في كل صفقة على حدة، وتُثبَّت تلك الشروط في العقد الأساسي وملحق السعي وحفظ الحقوق المستقل.' +
        '</div>' +
        '<select id="vSel105" class="vip-inp" style="width:100%;margin-bottom:8px;">' +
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
        '<textarea id="vTxt105" rows="4" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;background:#091428;color:#fff;border:1px solid #d4af37;font-size:13px;line-height:1.8;margin-bottom:8px;"></textarea>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
          '<canvas id="sCv105" width="280" height="80" style="background:#fff;border-radius:8px;cursor:crosshair;touch-action:none;"></canvas>' +
          '<div>' +
            '<div style="font-size:12px;color:#cbd5e1;margin-bottom:4px;">ارسم توقيعك الحي أو ارفع صورة الختم/التوقيع (معالجة محلية لحماية الخصوصية):</div>' +
            '<input id="sSt105" type="file" accept="image/*" style="color:#fff;font-size:12px;"><br>' +
            '<button type="button" id="vPrt105" class="vip-btn" style="margin-top:8px;">🖨️ طباعة النموذج الرسمي الموقّع والمختوم (PDF)</button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="vip-box">' +
        '<h3 style="color:#f3d266;margin:0 0 8px;">🏦 حاسبة برنامج إيجار المنفعة (100 مليون فأعلى) + 🏛️ تحدي خزينة الصفقات الذهبية</h3>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
          '<input id="uVal105" class="vip-inp" type="number" placeholder="قيمة التثمين (100,000,000 فأعلى)" style="flex:1;min-width:200px;">' +
          '<select id="uTier105" class="vip-inp"><option value="10">10% مالك + 5% سعي × 10 أشهر</option><option value="20">20% مالك + 5% سعي × 10 دفعات</option><option value="20_5">20% مالك + 5% سعي × 5 دفعات</option></select>' +
          '<button type="button" id="uBtn105" class="vip-btn">احسب الدفعات والسعي الـ 5%</button>' +
        '</div>' +
        '<div id="uRes105" style="margin-bottom:10px;color:#86efac;font-weight:bold;font-size:13.5px;"></div>' +
        '<div style="background:#091428;padding:12px;border-radius:10px;border:1px solid rgba(212,175,55,0.4);">' +
/* VIP Ready */
(function(){
  var L={
    en:{"بورصة العالمي الدولية للأصول والعقارات":"AlAlami Global Assets & Real Estate Exchange","منصة الأصول والعقارات":"Assets & Real Estate Platform","متصل بالخادم السحابي":"Connected to Cloud Server","الدفتر التفاعلي":"Interactive Ledger","تنبيهات الجوال مفعلة":"Mobile Alerts Active","دعوة عميل / تاجر للمنصة":"Invite Client / Merchant","لغة الواجهة":"Interface Language","السابق":"Previous","التالي":"Next","رقم الصفحة":"Page Number","صفحة 1 من 6":"Page 1 of 6","الرئيسية والترابط الحي":"Home & Live Hub","ابدأ من مركز الترابط السريع، ثم استكشف بقية صفحات المنصة عند الحاجة.":"Start from the Quick Hub, then explore other pages.","مركز الترابط الحي والملخص السريع":"Live Partnership Hub & Quick Summary","اختر العلاقة، ثم وزّع النسب من المتبقي بعد تثبيت نصيب المنصة والمالك. هذا ملخص حسابي محلي، وليس عقداً أو اعتماداً أو تحصيلاً.":"Select a relationship, then distribute shares from the remainder after platform and owner allocations.","العلاقة والفرصة":"Relationship & Opportunity","الحصص والأطراف":"Shares & Parties","ملخص وانتقال":"Summary & Action","العلاقة بين الأطراف":"Party Relationship","مالك ⇄ مالك":"Owner ⇄ Owner","وسيط ⇄ مالك":"Broker ⇄ Owner","وسيط ⇄ وسيط":"Broker ⇄ Broker","وسيط ⇄ مستثمر":"Broker ⇄ Investor","وسيط ⇄ مطور":"Broker ⇄ Developer","وسيط ⇄ شركات":"Broker ⇄ Companies","وسيط ⇄ جميع الأطراف":"Broker ⇄ All Parties","مسار التسويق":"Marketing Track","عروض تسويق بنسب من الوسطاء":"Commission Marketing Offers","خيارات متاحة":"Available Options","خيارات وأدوات متقدمة":"Advanced Options & Tools","الرئيسية":"Home","إضافة إعلان":"Add Listing","المنتجات والتسويق بالعمولة":"Products & Affiliate","قصص VIP":"VIP Stories","السوق":"Marketplace","المكتب والدفتر":"Office & Ledger","الشركاء والتمويل":"Partners & Finance","الوظائف":"Careers","بوابة الموظفين":"Staff Portal","دعوة جهات الاتصال":"Invite Contacts","تواصل معنا":"Contact Us","حفظ في الدفتر":"Save to Ledger","حسابي":"My Account","الاشتراكات والباقات":"Subscriptions & Plans"},
    fr:{"السابق":"Précédent","التالي":"Suivant","رقم الصفحة":"Page","الرئيسية":"Accueil","إضافة إعلان":"Publier","السوق":"Marché","المكتب والدفتر":"Bureau","الشركاء والتمويل":"Finance","الوظائف":"Emplois","بوابة الموظفين":"Équipe","تواصل معنا":"Contact","مركز الترابط الحي والملخص السريع":"Centre de partenariat","دعوة عميل / تاجر للمنصة":"Inviter un client","العلاقة بين الأطراف":"Relation"},
    es:{"السابق":"Anterior","التالي":"Siguiente","رقم الصفحة":"Página","الرئيسية":"Inicio","إضافة إعلان":"Publicar","السوق":"Mercado","المكتب والدفتر":"Oficina","الشركاء والتمويل":"Finanzas","الوظائف":"Empleos","بوابة الموظفين":"Personal","تواصل معنا":"Contacto","مركز الترابط الحي والملخص السريع":"Centro de alianzas","دعوة عميل / تاجر للمنصة":"Invitar cliente","العلاقة بين الأطراف":"Relación"},
    tr:{"السابق":"Önceki","التالي":"Sonraki","رقم الصفحة":"Sayfa","الرئيسية":"Ana Sayfa","إضافة إعلان":"İlan Ekle","السوق":"Pazar","المكتب والدفتر":"Ofis","الشركاء والتمويل":"Finans","الوظائف":"Kariyer","بوابة الموظفين":"Personel","تواصل معنا":"İletişim","مركز الترابط الحي والملخص السريع":"Ortaklık Merkezi","دعوة عميل / تاجر للمنصة":"Müşteri Davet Et","العلاقة بين الأطراف":"İlişki"},
    ur:{"السابق":"پچھلا","التالي":"اگلا","رقم الصفحة":"صفحہ","الرئيسية":"ہوم","إضافة إعلان":"اشتہار شامل کریں","السوق":"مارکیٹ","المكتب والدفتر":"دفتر","الشركاء والتمويل":"فنانس","الوظائف":"ملازمتیں","بوابة الموظفين":"عملہ","تواصل معنا":"رابطہ کریں","مركز الترابط الحي والملخص السريع":"لائیو پارٹنرشپ حب","دعوة عميل / تاجر للمنصة":"کلائنٹ کو مدعو کریں","العلاقة بين الأطراف":"فریقین کا تعلق"},
    zh:{"السابق":"上一页","التالي":"下一页","رقم الصفحة":"页码","الرئيسية":"首页","إضافة إعلان":"发布房源","السوق":"市场","المكتب والدفتر":"办公室","الشركاء والتمويل":"金融","الوظائف":"招聘","بوابة الموظفين":"员工","تواصل معنا":"联系我们","مركز الترابط الحي والملخص السريع":"实时合作中心","دعوة عميل / تاجر للمنصة":"邀请客户","العلاقة بين الأطراف":"关系"}
  };
  var map={"English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh","zh":"zh","العربية":"ar","ar":"ar"};
  function tr(g){
    if(!g)return;
    document.documentElement.lang=g;
    document.documentElement.dir=(g==="ar"||g==="ur")?"rtl":"ltr";
    var m=L[g]||{};
    var keys=Object.keys(m).sort(function(a,b){return b.length-a.length;});
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
    var n;
    while((n=w.nextNode())){
      var p=n.parentElement;
      if(!p||p.tagName==="SCRIPT"||p.tagName==="STYLE")continue;
      if(!n._o)n._o=n.nodeValue;
      var s=n._o;
      if(g==="ar"){n.nodeValue=s;continue;}
      for(var i=0;i<keys.length;i++){if(s.indexOf(keys[i])!==-1)s=s.split(keys[i]).join(m[keys[i]]);}
      n.nodeValue=s;
    }
    document.querySelectorAll("option").forEach(function(o){
      if(!o.dataset.o)o.dataset.o=o.textContent;
      var s=o.dataset.o;
      if(g==="ar"){o.textContent=s;return;}
      for(var i=0;i<keys.length;i++){if(s.indexOf(keys[i])!==-1)s=s.split(keys[i]).join(m[keys[i]]);}
      o.textContent=s;
    });
  }
  document.addEventListener("change",function(e){
    if(e.target&&e.target.tagName==="SELECT"){
      var v=e.target.value;
      var t=e.target.options[e.target.selectedIndex]?e.target.options[e.target.selectedIndex].text.trim():"";
      if(map[v]||map[t])tr(map[v]||map[t]);
    }
  },true);
  document.addEventListener("click",function(e){
    var el=e.target.closest("button,a,[data-lang]");
    if(!el)return;
    var t=el.textContent.trim();
    var d=el.getAttribute("data-lang");
    if(map[t]||map[d])tr(map[t]||map[d]);
  },true);
})();

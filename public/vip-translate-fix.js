(function(){
  var L={
    en:{"السابق":"Previous","التالي":"Next","رقم الصفحة":"Page","الرئيسية":"Home","إضافة إعلان":"Add Listing","السوق":"Market","المكتب والدفتر":"Office","الشركاء والتمويل":"Finance","الوظائف":"Jobs","بوابة الموظفين":"Staff","تواصل معنا":"Contact","الرئيسية والترابط الحي":"Home & Hub","مركز الترابط الحي والملخص السريع":"Live Hub & Summary","دعوة عميل / تاجر للمنصة":"Invite Client","العلاقة والفرصة":"Relation","الحصص والأطراف":"Shares","ملخص وانتقال":"Summary"},
    fr:{"السابق":"Précédent","التالي":"Suivant","رقم الصفحة":"Page","الرئيسية":"Accueil","إضافة إعلان":"Publier","السوق":"Marché","المكتب والدفتر":"Bureau","الشركاء والتمويل":"Finance","الوظائف":"Emplois","بوابة الموظفين":"Équipe","تواصل معنا":"Contact","مركز الترابط الحي والملخص السريع":"Centre de partenariat","دعوة عميل / تاجر للمنصة":"Inviter un client"},
    es:{"السابق":"Anterior","التالي":"Siguiente","رقم الصفحة":"Página","الرئيسية":"Inicio","إضافة إعلان":"Publicar","السوق":"Mercado","المكتب والدفتر":"Oficina","الشركاء والتمويل":"Finanzas","الوظائف":"Empleos","بوابة الموظفين":"Personal","تواصل معنا":"Contacto","مركز الترابط الحي والملخص السريع":"Centro de alianzas","دعوة عميل / تاجر للمنصة":"Invitar cliente"},
    tr:{"السابق":"Önceki","التالي":"Sonraki","رقم الصفحة":"Sayfa","الرئيسية":"Ana Sayfa","إضافة إعلان":"İlan Ekle","السوق":"Pazar","المكتب والدفتر":"Ofis","الشركاء والتمويل":"Finans","الوظائف":"Kariyer","بوابة الموظفين":"Personel","تواصل معنا":"İletişim","مركز الترابط الحي والملخص السريع":"Ortaklık Merkezi","دعوة عميل / تاجر للمنصة":"Müşteri Davet Et"},
    ur:{"السابق":"پچھلا","التالي":"اگلا","رقم الصفحة":"صفحہ","الرئيسية":"ہوم","إضافة إعلان":"اشتہار شامل کریں","السوق":"مارکیٹ","المكتب والدفتر":"دفتر","الشركاء والتمويل":"فنانس","الوظائف":"ملازمتیں","بوابة الموظفين":"عملہ","تواصل معنا":"رابطہ کریں","مركز الترابط الحي والملخص السريع":"لائیو پارٹنرشپ حب","دعوة عميل / تاجر للمنصة":"کلائنٹ کو مدعو کریں"},
    zh:{"السابق":"上一页","التالي":"下一页","رقم الصفحة":"页码","الرئيسية":"首页","إضافة إعلان":"发布房源","السوق":"市场","المكتب والدفتر":"办公室","الشركاء والتمويل":"金融","الوظائف":"招聘","بوابة الموظفين":"员工","تواصل معنا":"联系我们","مركز الترابط الحي والملخص السريع":"实时合作中心","دعوة عميل / تاجر للمنصة":"邀请客户"}
  };
  function tr(g){
    document.documentElement.dir=(g==="ar"||g==="ur")?"rtl":"ltr";
    var m=L[g]||{};
    document.querySelectorAll("button,a,h1,h2,h3,label,span,p,option").forEach(function(e){
      if(e.children.length>0)return;
      if(!e.dataset.o)e.dataset.o=e.textContent;
      var s=e.dataset.o;
      if(g==="ar"){e.textContent=s;return;}
      Object.keys(m).forEach(function(k){if(s.indexOf(k)!==-1)s=s.split(k).join(m[k]);});
      e.textContent=s;
    });
  }
  document.addEventListener("click",function(e){
    var t=(e.target&&e.target.textContent||"").trim();
    var map={"English":"en","Français":"fr","Español":"es","Türkçe":"tr","اردو":"ur","中文":"zh","العربية":"ar"};
    if(map[t])tr(map[t]);
  },true);
})();

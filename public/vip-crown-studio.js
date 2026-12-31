(function(){
  if (window.__VIP_CROWN_STUDIO_IND__) return; window.__VIP_CROWN_STUDIO_IND__ = true;
  function drag(b){
    var sx=0,sy=0,ox=0,oy=0;
    b.onpointerdown=function(e){if(['BUTTON','INPUT'].indexOf(e.target.tagName)!==-1)return;sx=e.clientX;sy=e.clientY;var r=b.getBoundingClientRect();ox=r.left;oy=r.top;b.setPointerCapture(e.pointerId);};
    b.onpointermove=function(e){if(!b.hasPointerCapture||!b.hasPointerCapture(e.pointerId))return;b.style.left=Math.max(4,Math.min(window.innerWidth-b.offsetWidth-4,ox+(e.clientX-sx)))+'px';b.style.top=Math.max(4,Math.min(window.innerHeight-b.offsetHeight-4,oy+(e.clientY-sy)))+'px';b.style.right='auto';b.style.bottom='auto';};
    b.onpointerup=function(e){if(b.hasPointerCapture&&b.hasPointerCapture(e.pointerId))b.releasePointerCapture(e.pointerId);};
  }
  setTimeout(function(){
    var pages = Array.from(document.querySelectorAll('.flipbook-page'));
    if (pages.length >= 6 && !document.getElementById('p1-sub-box')) {
      var sc = document.createElement('div'); sc.id='p1-sub-box'; sc.dir='rtl';
      sc.style.cssText='background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:14px;padding:12px;margin:10px 0;color:#fff';
      sc.innerHTML='<b style="color:#ffd700">💎 باقات الاشتراك:</b> 🆓 المجانية (0) • ⚡ الأسبوعية (29 ريال) • 🌟 الشهرية (99 ريال) • 👑 السنوية (799 ريال) <button id="p1-go5" type="button" style="background:#ffd700;color:#000;border:none;border-radius:8px;padding:5px 12px;font-weight:800;margin-right:8px;cursor:pointer">💳 اشترك الآن ➔</button>';
      pages[0].prepend(sc);
      sc.querySelector('#p1-go5').onclick=function(){var b=document.querySelectorAll('#v6-spec-bar button')[4];if(b)b.click();};

      var mt = document.createElement('div'); mt.id='p4-met-box'; mt.dir='rtl';
      mt.style.cssText='background:linear-gradient(135deg,#08101e,#1e1b4b);border:2px solid #ffd700;border-radius:14px;padding:12px;margin:10px 0;color:#fff;font-size:13px';
      mt.innerHTML='<b style="color:#ffd700">🪙 بورصة المعادن والذهب والخطابات الرسمية (365 يوماً):</b><br>• <b>الذهب (1%):</b> سبائك ذهب • قوالب ذهب • صفائح ذهب.<br>• <b>النحاس (2%):</b> كيابل نحاس مقشرة • نحاس مجروش • صفائح وقوالب نحاس.<br>• <b>الألمنيوم والحديد (2%):</b> صفائح • قوالب • سكراب صناعي.<br>• <b>الخطابات المعتمدة:</b> خطاب رغبة شراء (LOI) • عرض بيع (FCO) • محضر فحص • ختم الغرفة التجارية وحفظ حق المنصة.';
      pages[3].prepend(mt);
    }
    var cr = document.createElement('div'); cr.dir='rtl'; cr.style.cssText='position:fixed;top:145px;right:14px;z-index:2147483646;cursor:grab';
    cr.innerHTML='<button id="vcb" type="button" style="background:linear-gradient(135deg,#d4af37,#fef08a);color:#000;border:2px solid #fff;border-radius:99px;padding:9px 15px;font-weight:900;box-shadow:0 8px 25px rgba(255,215,0,.5);cursor:pointer">👑 خدمات التاج السريعة</button><div id="vcm" style="display:none;margin-top:8px;background:rgba(8,16,30,.97);border:2px solid #ffd700;border-radius:14px;padding:10px;width:265px;color:#fff"></div>';
    document.body.appendChild(cr); drag(cr);
    var vcm = cr.querySelector('#vcm');
    cr.querySelector('#vcb').onclick = function(){
      vcm.style.display = vcm.style.display==='none'?'block':'none';
      var activeIdx = Array.from(document.querySelectorAll('.flipbook-page')).findIndex(function(p){return !p.hidden;});
      var lists = [
        [['🏦 حاسبة التمويل العقاري (10%)','سعر العقار: 1,400,000 ➔ الدفعة الأولى: 140,000 ريال'],['🧮 ضريبة التصرفات العقارية (5%)','قيمة العقار: 2,000,000 ➔ الضريبة: 100,000 ريال']],
        [['🛡️ حاسبة السعي وحق المنصة (365 يوماً)','نسبة السعي 2.5% وحفظ الأسبقية لمدة 365 يوماً'],['📜 إصدار مسودة سند العربون','سند عربون مرقّم لحفظ حقوق الوسيط والمنصة']],
        [['🗺️ تقسيم الأراضي والمخططات (65%)','صافي المساحة القابلة للبيع 65% من الأرض الخام'],['📆 حاسبة البيع الآجل (5 و10 دفعات)','تقسيط على 5 أو 10 دفعات + 5% سعي']],
        [['🪙 الذهب (سبائك • قوالب • صفائح — 1%)','عمولة المنصة 1% + ختم الغرفة التجارية'],['🟫 النحاس (كيابل مقشرة • مجروش • صفائح/قوالب — 2%)','عمولة المنصة 2% + محضر فحص ومطابقة'],['⬜ الألمنيوم والحديد (صفائح • قوالب • سكراب — 2%)','خطابات LOI / FCO وختم الغرفة التجارية']],
        [['🔗 نسخ رابط التسويق الذكي (30%)','تم نسخ https://onrender.com'],['🏦 نسخ الآيبان الرسمي للتحويل','SA6780000130608019594087 — شركة عالم الحنان للتجارة']],
        [['📄 فتح الوثيقة التقنية الشاملة (PDF)','فتح وثيقة PRD & NDA الرسمية'],['⚖️ إقرار عدم الإفشاء والملكية (NDA)','حماية الملكية الفكرية وحق السعي 365 يوماً']]
      ];
      var items = lists[activeIdx >= 0 ? activeIdx : 0];
      vcm.innerHTML = '<div style="color:#ffd700;font-weight:900;margin-bottom:6px">👑 خدمات الصفحة الحالية</div>';
      items.forEach(function(it){
        var b=document.createElement('button');b.type='button';b.textContent=it[0];
        b.style.cssText='display:block;width:100%;text-align:right;background:#111c33;color:#ffd700;border:1px solid #ffd700;border-radius:8px;padding:7px;margin-bottom:5px;font-weight:800;font-size:12px;cursor:pointer';
        b.onclick=function(){vcm.style.display='none';if(it[0].indexOf('الوثيقة')!==-1)window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html','_blank');else alert(it[1]);};
        vcm.appendChild(b);
      });
    };
  }, 1800);
})();

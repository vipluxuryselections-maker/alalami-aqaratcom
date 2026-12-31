(function(){
  if(window.__VIP_MASTER_OK__)return;window.__VIP_MASTER_OK__=true;
  function mk(t,c,x,p){var d=document.createElement(t);if(c)d.style.cssText=c;if(x)d.textContent=x;if(p)p.appendChild(d);return d;}
  function drag(b){var sx=0,sy=0,ox=0,oy=0,mv=false;b.onpointerdown=function(e){if(e.target.closest('#v-orb-box'))return;sx=e.clientX;sy=e.clientY;var r=b.getBoundingClientRect();ox=r.left;oy=r.top;mv=false;b.setPointerCapture(e.pointerId);};b.onpointermove=function(e){if(!b.hasPointerCapture||!b.hasPointerCapture(e.pointerId))return;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>4||Math.abs(dy)>4)mv=true;b.style.left=Math.max(8,Math.min(window.innerWidth-b.offsetWidth-8,ox+dx))+'px';b.style.top=Math.max(8,Math.min(window.innerHeight-b.offsetHeight-8,oy+dy))+'px';b.style.right='auto';b.style.bottom='auto';};b.onpointerup=function(e){if(b.hasPointerCapture&&b.hasPointerCapture(e.pointerId))b.releasePointerCapture(e.pointerId);if(mv){b.dataset.mv='1';setTimeout(function(){delete b.dataset.mv;},120);}};}
  setTimeout(function(){
    var st=mk('style','','',document.head);st.textContent='#vip-grouped-hub,#vip-3pages-nav,#vip-official-crest,#flipbook-page-indicator,[data-flipbook-page]{display:none!important}';
    var hdr=document.querySelector('header'),mq=document.getElementById('vip-marquee-bar');
    if(hdr&&document.body){hdr.style.setProperty('display','block','important');if(mq)document.body.insertBefore(hdr,mq.nextSibling);else document.body.insertBefore(hdr,document.body.firstChild);}
    var pages=Array.from(document.querySelectorAll('.flipbook-page'));if(pages.length<6||document.getElementById('v6-master-bar'))return;
    var specs=[
      {t:'1️⃣ الزائر والمشتري',b:'🧭 بوابة الزائر والمشتري — استكشف الفرص واطلب عقارك أو اشترك فوراً',s:'1️⃣ تصفح الفرص ➔ 2️⃣ عاين 360° ➔ 3️⃣ احسب التمويل والضريبة ➔ 4️⃣ اطلب أو اشترك',tools:[['🏦 حاسبة التمويل (10%)','الدفعة الأولى: 10% مع دعم سكني'],['🧮 ضريبة التصرفات (5%)','ضريبة التصرفات العقارية المعتمدة 5%']]},
      {t:'2️⃣ الوسيط (فال)',b:'🤝 جناح الوسيط (فال) — إدارة العملاء وحفظ السعي وحق المنصة 365 يوماً',s:'1️⃣ وثّق بطاقة فال ➔ 2️⃣ أدرج عروضك ➔ 3️⃣ تفاوض بأمان ➔ 4️⃣ سند العربون وحفظ السعي 365 يوماً',tools:[['🛡️ حاسبة السعي (365 يوماً)','نسبة السعي 2.5% وحفظ الأسبقية وحق المنصة 365 يوماً'],['📜 مسودة سند العربون','سند عربون مرقّم لحفظ الحقوق']]},
      {t:'3️⃣ المطور (وافي)',b:'🏗️ جناح المطور (وافي) — المشاريع والمخططات والبيع الآجل',s:'1️⃣ أدرج مشروعك أو أرضك ➔ 2️⃣ حدد نسب المسوقين ➔ 3️⃣ البيع الآجل ➔ 4️⃣ تابع الحجوزات',tools:[['🗺️ تقسيم المخططات (65%)','صافي المساحة القابلة للبيع 65% من الأرض الخام'],['📆 البيع الآجل (5 و10 دفعات)','تقسيط مرن على 5 أو 10 دفعات + 5% سعي']]},
      {t:'4️⃣ المستثمر والمعادن',b:'💰 جناح المستثمر وبورصة المعادن — ذهب • نحاس (كيابل/مجروش/قوالب) • ألمنيوم • حديد',s:'1️⃣ اختر المعدن وشكله ➔ 2️⃣ احسب الجدوى ➔ 3️⃣ خطاب LOI/FCO ➔ 4️⃣ ختم الغرفة التجارية',tools:[['🪙 الذهب (سبائك/قوالب/صفائح 1%)','عمولة المنصة 1% + ختم الغرفة التجارية'],['🟫 النحاس (كيابل مقشرة/مجروش/قوالب 2%)','عمولة المنصة 2% + محضر فحص ومطابقة'],['⬜ الألمنيوم والحديد + خطابات LOI','صفائح/قوالب/سكراب (2%) + خطابات LOI و FCO']]},
      {t:'5️⃣ المشتركين والتسويق',b:'💳 بوابة المشتركين والمدفوعات والتسويق بالعمولة (12 منصة + 30%)',s:'1️⃣ اختر باقتك ➔ 2️⃣ سدّد عبر Tap Payments أو الآيبان ➔ 3️⃣ رابطك الذكي ➔ 4️⃣ أرباح 30%',tools:[['🔗 نسخ رابط التسويق الذكي (30%)','COPY_AFF'],['🏦 نسخ الآيبان الرسمي للتحويل','COPY_IBAN']]},
      {t:'6️⃣ المالك والوثيقة',b:'👑 جناح المالك العام والوثيقة التقنية الشاملة والسياسات وحماية الملكية الفكرية',s:'1️⃣ الهوية (نبذة عنا • الرؤية • الهدف) ➔ 2️⃣ الوثيقة الشاملة PDF ➔ 3️⃣ الملكية الفكرية ➔ 4️⃣ الإدارة',tools:[['📄 فتح الوثيقة التقنية الشاملة PDF','OPEN_PRD'],['⚖️ إقرار عدم الإفشاء والملكية NDA','حفظ الملكية الفكرية وحق السعي 365 يوماً موثق']]}
    ];
    var sc=mk('div','background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:14px;padding:12px;margin:10px 0;color:#fff','',null);sc.dir='rtl';
    mk('span','color:#ffd700;font-weight:800','💎 باقات الاشتراك: 🆓 المجانية (0) • ⚡ الأسبوعية (29 ريال) • 🌟 الشهرية (99 ريال) • 👑 السنوية (799 ريال) ',sc);
    var go5=mk('button','background:#ffd700;color:#000;border:none;border-radius:8px;padding:5px 12px;font-weight:800;margin-right:8px;cursor:pointer','💳 اشترك الآن ➔',sc);go5.type='button';pages[0].insertBefore(sc,pages[0].firstChild);
    var mt=mk('div','background:linear-gradient(135deg,#08101e,#1e1b4b);border:2px solid #ffd700;border-radius:14px;padding:12px;margin:10px 0;color:#fff;font-size:13px;line-height:1.8','',null);mt.dir='rtl';
    mk('div','color:#ffd700;font-weight:900','🪙 بورصة المعادن والذهب والخطابات الرسمية (365 يوماً):',mt);
    mk('div','','• الذهب (1%): سبائك ذهب • قوالب ذهب • صفائح ذهب.',mt);
    mk('div','','• النحاس (2%): كيابل نحاس مقشرة • نحاس مجروش • صفائح وقوالب نحاس.',mt);
    mk('div','','• الألمنيوم والحديد (2%): صفائح • قوالب • سكراب صناعي.',mt);
    mk('div','color:#4ade80','• الخطابات المعتمدة: خطاب رغبة شراء (LOI) • عرض بيع (FCO) • محضر فحص • ختم الغرفة التجارية وحفظ حق المنصة.',mt);
    pages[3].insertBefore(mt,pages[3].firstChild);
    var bar=mk('div','background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:10px;margin:8px auto;max-width:1140px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px','',null);bar.id='v6-master-bar';bar.dir='rtl';
    var go=function(idx){var sp=specs[idx];window.__CUR_SP=sp.t;pages.forEach(function(p,k){var on=k===idx;p.hidden=!on;p.inert=!on;p.style.setProperty('display',on?'block':'none','important');if(on&&!p.querySelector('.v-shd')){var d=mk('div','background:linear-gradient(135deg,#070d19,#0d3b2e);border:2px solid #ffd700;border-radius:14px;padding:10px;margin-bottom:10px','',null);d.className='v-shd';d.dir='rtl';mk('div','font-size:15px;font-weight:900;color:#ffd700',sp.b,d);mk('div','font-size:12px;color:#4ade80;font-weight:700;margin-top:3px',sp.s,d);p.insertBefore(d,p.firstChild);}});Array.from(bar.children).forEach(function(b,k){b.style.background=k===idx?'#ffd700':'#162038';b.style.color=k===idx?'#000':'#ffd700';});};
    specs.forEach(function(sp,i){var b=mk('button','border:1.5px solid #ffd700;border-radius:10px;padding:8px 12px;font-weight:800;font-size:12.5px;cursor:pointer',sp.t,bar);b.type='button';b.onclick=function(){go(i);};});
    go5.onclick=function(){go(4);};if(hdr&&hdr.parentElement)hdr.parentElement.insertBefore(bar,hdr.nextSibling);go(0);
    var pl=false,cx=null,tm=null,yt=mk('div','position:fixed;width:1px;height:1px;opacity:.01;pointer-events:none','',document.body);
    var earn=function(p){var c=Number(localStorage.getItem('v_rev')||0)+p;localStorage.setItem('v_rev',String(c));return(c*0.25).toFixed(2);};
    var stop=function(){if(tm){clearInterval(tm);tm=null;}if(cx){try{cx.close();}catch(_){}cx=null;}yt.innerHTML='';pl=false;};
    var play=function(id){stop();earn(1);pl=true;if(id){var f=mk('iframe','','',yt);f.width='120';f.height='80';f.allow='autoplay';f.src='https://www.'+'youtube'+'.com/embed/'+id+'?autoplay=1&loop=1&playlist='+id;}else{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;cx=new C();var n=[261.6,329.6,392,523.2],k=0;tm=setInterval(function(){var w=cx.currentTime,o=cx.createOscillator(),g=cx.createGain();o.frequency.value=n[k++%4];g.gain.setValueAtTime(.06,w);g.gain.exponentialRampToValueAtTime(.001,w+.8);o.connect(g);g.connect(cx.destination);o.start(w);o.stop(w+.85);},900);}};
    var dock=mk('div','position:fixed;bottom:20px;left:20px;z-index:2147483647;cursor:grab','',document.body);dock.dir='rtl';
    var bx=mk('div','display:none;position:absolute;bottom:62px;left:0;width:280px;background:rgba(8,16,30,.98);border:2px solid #ffd700;border-radius:16px;padding:11px;color:#fff;box-shadow:0 14px 38px #000','',dock);bx.id='v-orb-box';
    var orb=mk('button','width:52px;height:52px;border-radius:50%;background:radial-gradient(circle,#fef08a,#d4af37);border:2.5px solid #ffd700;font-size:24px;box-shadow:0 6px 22px rgba(212,175,55,.75);cursor:pointer','👑',dock);orb.type='button';drag(dock);
    orb.onclick=function(){
      if(dock.dataset.mv)return;bx.style.display=bx.style.display==='none'?'block':'none';
      var i=Math.max(0,pages.findIndex(function(p){return !p.hidden;})),sp=specs[i];bx.innerHTML='';
      mk('div','color:#ffd700;font-weight:900;margin-bottom:6px','👑 '+sp.t,bx);
      sp.tools.forEach(function(pr){var b=mk('button','display:block;width:100%;text-align:right;background:#111c33;color:#ffd700;border:1px solid #ffd700;border-radius:8px;padding:7px;margin-bottom:5px;font-weight:800;font-size:12px;cursor:pointer',pr[0],bx);b.type='button';b.onclick=function(){earn(1);if(pr[1]==='OPEN_PRD')window.open('/Alalami_VIP_Master_PRD_UserFlow_NDA.html','_blank');else if(pr[1]==='COPY_IBAN'){navigator.clipboard.writeText('SA6780000130608019594087');alert('🏦 تم نسخ الآيبان: SA6780000130608019594087');}else if(pr[1]==='COPY_AFF'){navigator.clipboard.writeText(location.origin+'/?aff=vip');alert('🔗 تم نسخ رابط الإحالة الخاص بك');}else alert('✅ '+pr[1]);};});
      var row=mk('div','border-top:1px solid #ffd700;padding-top:6px;margin-top:6px;display:flex;gap:5px','',bx);
      var bP=mk('button','flex:1;background:#146c43;color:#fff;border:none;border-radius:7px;padding:6px;font-weight:800;cursor:pointer',pl?'⏸ إيقاف':'▶ صوت الخلفية',row);
      var bL=mk('button','background:#d4af37;color:#000;border:none;border-radius:7px;padding:6px 9px;font-weight:800;cursor:pointer','📋 رابط صوتي',row);
      mk('div','color:#4ade80;font-size:11px;margin-top:5px;font-weight:700','💰 أرباح التفاعل (30%): '+earn(0)+' ريال',bx);
      bP.onclick=function(){if(pl)stop();else play();bx.style.display='none';};
      bL.onclick=function(){var u=prompt('الصق رابط الفيديو أو الصوت:');if(!u)return;earn(3);var m=u.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);play(m?m[1]:null);bx.style.display='none';};
    };
  },1400);
})();

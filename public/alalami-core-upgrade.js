(function(){if(window.__ALALAMI_V4__)return;window.__ALALAMI_V4__=true;let speaking=false;const ss=window.speechSynthesis;const origSpeak=ss?ss.speak.bind(ss):null;const origCancel=ss?ss.cancel.bind(ss):null;const LANG_MAP={"العربية":"ar","English":"en","Français":"fr","Español":"es","Türkçe":"tr","اردو":"ur","中文":"zh"};if(ss){ss.getVoices();ss.onvoiceschanged=()=>ss.getVoices()}function getLang(){const combo=document.querySelector("select.goog-te-combo");if(combo&&combo.value)return combo.value.toLowerCase().startsWith("zh")?"zh":combo.value.split("-")[0].toLowerCase();const m=document.cookie.match(/googtrans=\/[^\/]+\/([a-zA-Z-]+)/);if(m&&m[1])return m[1].toLowerCase().startsWith("zh")?"zh":m[1].split("-")[0].toLowerCase();const saved=localStorage.getItem("alalami_lang");if(saved)return saved;const hl=(document.documentElement.lang||"ar").toLowerCase();return hl.startsWith("zh")?"zh":hl.split("-")[0]||"ar"}function showStop(v){let b=document.getElementById("alalami-kill-speech");if(!b){b=document.createElement("button");b.id="alalami-kill-speech";b.type="button";b.style.cssText="display:none;position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#dc2626;color:#fff;border:2px solid #fff;border-radius:999px;padding:12px 24px;font-weight:800;font-size:15px;box-shadow:0 8px 25px rgba(0,0,0,.5);cursor:pointer";b.textContent="⏹ إيقاف الصوت فوراً | Stop Voice";b.addEventListener("pointerdown",function(e){e.preventDefault();e.stopImmediatePropagation();killSpeech()},true);document.body.appendChild(b)}b.style.display=v?"block":"none"}function killSpeech(){speaking=false;if(origCancel){origCancel();setTimeout(origCancel,60)}showStop(false);document.querySelectorAll("button,a,[role=button]").forEach(el=>{if(/⏹|إيقاف القراءة|Stop Reading/i.test(el.textContent||""))el.textContent=getLang()==="ar"?"🔊 قراءة الصفحة":"🔊 Read Page"})}document.addEventListener("click",function(e){const el=e.target.closest("button,a,[role=button],option");if(!el)return;const code=LANG_MAP[(el.textContent||"").trim()];if(code){killSpeech();localStorage.setItem("alalami_lang",code)}},true);if(ss&&origSpeak){ss.speak=function(u){if(speaking){killSpeech();return}const l=getLang();const bcpMap={ar:"ar-SA",en:"en-US",fr:"fr-FR",es:"es-ES",tr:"tr-TR",ur:"ur-PK",zh:"zh-CN"};const bcp=bcpMap[l]||"ar-SA";u.lang=bcp;const prefix=bcp.split("-")[0].toLowerCase();const v=(ss.getVoices()||[]).find(x=>x.lang&&x.lang.toLowerCase().startsWith(prefix));u.voice=v||null;const visibleTxt=((document.querySelector("main")||document.body).innerText||"").replace(/⏹ إيقاف الصوت فوراً \| Stop Voice/g,"").replace(/\s+/g," ").trim();if(!u._keepText&&visibleTxt)u.text=visibleTxt.slice(0,3500);u.onstart=()=>{speaking=true;showStop(true)};u.onend=()=>killSpeech();u.onerror=()=>killSpeech();speaking=true;showStop(true);origCancel();origSpeak(u)}}window.addEventListener("pointerdown",function(e){const el=e.target.closest("button,a,[role=button]");if(!el)return;if(/قراءة الصفحة|إيقاف القراءة|Read Page|Stop Reading/i.test(el.textContent||"")){if(speaking||(ss&&ss.speaking)){e.preventDefault();e.stopImmediatePropagation();killSpeech()}else{setTimeout(()=>{if(speaking)el.textContent=getLang()==="ar"?"⏹ إيقاف القراءة":"⏹ Stop Reading"},100)}}},true);["dragenter","dragover","drop","paste","copy"].forEach(ev=>{window.addEventListener(ev,function(e){const m=document.getElementById("alalami-smart-modal");if(m&&m.classList.contains("open")&&m.contains(e.target))e.stopImmediatePropagation()},true)});function ui(){if(document.getElementById("alalami-smart-btn"))return;const btn=document.createElement("button");btn.id="alalami-smart-btn";btn.type="button";btn.style.cssText="position:fixed;bottom:84px;left:16px;z-index:2147483646;background:linear-gradient(135deg,#0b3b2c,#146c43);color:#fff;border:2px solid #d4af37;border-radius:50px;padding:13px 20px;font-weight:800;font-size:14px;box-shadow:0 8px 25px rgba(0,0,0,.45);cursor:pointer";btn.textContent="📋 استيراد ذكي (واتساب / صورة)";document.body.appendChild(btn);const modal=document.createElement("div");modal.id="alalami-smart-modal";modal.style.cssText="display:none;position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.75);align-items:center;justify-content:center;padding:14px;direction:rtl";const box=document.createElement("div");box.style.cssText="background:#fff;color:#111;width:100%;max-width:660px;max-height:90vh;overflow-y:auto;border-radius:18px;border:2px solid #d4af37;padding:18px";const top=document.createElement("div");top.style.cssText="display:flex;justify-content:space-between;align-items:center";const h=document.createElement("h3");h.style.cssText="margin:0;color:#0b3b2c";h.textContent="⚡ السحب والإفلات الذكي (واتساب + صور)";const cls=document.createElement("button");cls.type="button";cls.textContent="✕";cls.style.cssText="border:none;background:#eee;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:bold";cls.onclick=()=>{modal.style.display="none";modal.classList.remove("open")};top.append(h,cls);const dz=document.createElement("div");dz.style.cssText="border:2.5px dashed #146c43;background:#f4fbf7;border-radius:14px;padding:18px;text-align:center;cursor:pointer;margin:10px 0;font-weight:bold;color:#0b3b2c";dz.textContent="🖼️ اسحب وأفلت صورة العرض أو النص هنا مباشرةً (أو اضغط لاختيار صورة)";const fi=document.createElement("input");fi.type="file";fi.accept="image/*";fi.style.display="none";const st=document.createElement("div");st.style.cssText="font-size:13px;color:#0b3b2c;font-weight:bold;margin:6px 0";const ta=document.createElement("textarea");ta.style.cssText="width:100%;min-height:130px;border:1.5px solid #bbb;border-radius:12px;padding:12px;font-size:14px;box-sizing:border-box;user-select:text";ta.placeholder="أو الصق هنا عروض وطلبات واتساب (Ctrl+V)...";const row=document.createElement("div");row.style.cssText="display:flex;gap:8px;margin-top:8px";const b1=document.createElement("button");b1.type="button";b1.textContent="📋 لصق من الحافظة";b1.style.cssText="background:#0b3b2c;color:#fff;border:none;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer";const b2=document.createElement("button");b2.type="button";b2.textContent="🔍 تحليل وتعبئة الحقول";b2.style.cssText="background:#b8860b;color:#fff;border:none;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer";const resDiv=document.createElement("div");row.append(b1,b2);box.append(top,dz,fi,st,ta,row,resDiv);modal.appendChild(box);document.body.appendChild(modal);btn.onclick=()=>{modal.style.display="flex";modal.classList.add("open")};dz.onclick=()=>fi.click();async function scanImg(f){if(!f)return;st.textContent="⏳ جارٍ استخراج النص من الصورة...";if(!window.Tesseract){await new Promise((r,j)=>{const s=document.createElement("script");s.src=["https://","cdn.jsdelivr.net","/npm/tesseract.js@5/dist/tesseract.min.js"].join("");s.onload=r;s.onerror=j;document.head.appendChild(s)})}try{const out=await window.Tesseract.recognize(f,"ara+eng");ta.value=out.data.text;st.textContent="✅ تم استخراج النص بنجاح!";parseAll(ta.value)}catch(_){st.textContent="⚠️ تعذرت قراءة الصورة بوضوح، يرجى استخدام صورة أوضح أو لصق النص."}}fi.onchange=e=>scanImg(e.target.files[0]);box.ondragover=e=>{e.preventDefault();dz.style.background="#d1fae5"};box.ondragleave=()=>{dz.style.background="#f4fbf7"};box.ondrop=e=>{e.preventDefault();dz.style.background="#f4fbf7";if(e.dataTransfer.files&&e.dataTransfer.files.length){scanImg(e.dataTransfer.files[0]);return}const t=e.dataTransfer.getData("text/plain");if(t){ta.value=t;parseAll(t)}};function parseAll(txt){resDiv.innerHTML="";const blocks=txt.split(/\n\s*(?:[-=─_]{3,}|\n)\s*/).map(x=>x.trim()).filter(x=>x.length>8);if(!blocks.length){resDiv.textContent="لم يتم العثور على نص كافٍ.";return}blocks.forEach((blk,i)=>{const isReq=/مطلوب|نبحث|رغبة|مشتري/.test(blk);const city=(["الرياض","جدة","مكة","المدينة","الدمام","الخبر","الطائف","تبوك","أبها","نيوم"].find(c=>blk.includes(c)))||"";const phone=(blk.match(/(?:\+?966|0)?5\d{8}/)||[""])[0];const card=document.createElement("div");card.style.cssText="border:1px solid #d4af37;background:#faf8f2;border-radius:10px;padding:10px;margin-top:8px;font-size:13px";card.textContent=(i+1)+". ["+(isReq?"طلب":"عرض")+"] "+(city?"المدينة: "+city+" | ":"")+(phone?"الجوال: "+phone+" | ":"")+blk.slice(0,90);const fill=document.createElement("button");fill.type="button";fill.textContent=" ✍️ تعبئة النموذج ";fill.style.cssText="margin-right:8px;background:#0b3b2c;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer";fill.onclick=()=>{document.querySelectorAll("input,textarea").forEach(el=>{const ph=(el.placeholder||el.name||el.id||"");if(city&&/المدينة|الموقع/.test(ph))el.value=city;if(phone&&/الجوال|التواصل/.test(ph))el.value=phone;if(/عنوان/.test(ph))el.value=blk.split("\n")[0].slice(0,60);if(/تفاصيل|المحلل|وصف/.test(ph))el.value=blk;el.dispatchEvent(new Event("input",{bubbles:true}))});modal.style.display="none";modal.classList.remove("open");alert("✅ تمت تعبئة الحقول تلقائياً!")};card.appendChild(fill);resDiv.appendChild(card)})}b1.onclick=async()=>{try{ta.value=await navigator.clipboard.readText();parseAll(ta.value)}catch(_){alert("يرجى الضغط داخل المربع ثم Ctrl+V للصق.")}};b2.onclick=()=>parseAll(ta.value)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ui);else ui()})();

;(function(){const b=document.createElement('button');b.id='alalami-voice-dock';b.type='button';b.style.cssText='position:fixed;bottom:140px;left:16px;z-index:2147483646;background:#1e3a8a;color:#fff;border:2px solid #d4af37;border-radius:50px;padding:12px 18px;font-weight:800;font-size:14px;cursor:pointer';b.textContent='🔊 قراءة الصفحة الحالية';let on=false;b.onclick=()=>{const ss=window.speechSynthesis;if(on||ss.speaking){ss.cancel();on=false;b.textContent='🔊 قراءة الصفحة الحالية';b.style.background='#1e3a8a';return}const m={ar:'ar-SA',en:'en-US',fr:'fr-FR',es:'es-ES',tr:'tr-TR',ur:'ur-PK',zh:'zh-CN'};const l=(localStorage.getItem('alalami_lang')||'ar');const vis=Array.from(document.querySelectorAll('section,article,[role=tabpanel],.tab-pane,.page,.view,main>div')).filter(e=>!e.closest('nav,aside,header,footer')&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>140&&e.getBoundingClientRect().top<innerHeight&&e.getBoundingClientRect().bottom>0).sort((a,c)=>c.getBoundingClientRect().height-a.getBoundingClientRect().height)[0];const txt=((vis||document.querySelector('main')||document.body).innerText||'').replace(/\s+/g,' ').trim().slice(0,3000);const u=new SpeechSynthesisUtterance(txt);u.lang=m[l]||'ar-SA';u.onend=u.onerror=()=>{on=false;b.textContent='🔊 قراءة الصفحة الحالية';b.style.background='#1e3a8a'};on=true;b.textContent='⏹ إيقاف الصوت';b.style.background='#dc2626';ss.cancel();ss.speak(u)};document.body.appendChild(b)})();

;(function(){if(document.getElementById('alalami-tap-read-btn'))return;const tBtn=document.createElement('button');tBtn.id='alalami-tap-read-btn';tBtn.type='button';tBtn.style.cssText='position:fixed;bottom:192px;left:16px;z-index:2147483646;background:#0f766e;color:#fff;border:2px solid #d4af37;border-radius:50px;padding:11px 18px;font-weight:800;font-size:13px;box-shadow:0 8px 25px rgba(0,0,0,.45);cursor:pointer';tBtn.textContent='👆 قراءة بالنقر على أي نص';let tapMode=false;const ss=window.speechSynthesis;tBtn.onclick=(e)=>{e.stopPropagation();tapMode=!tapMode;ss.cancel();tBtn.style.background=tapMode?'#dc2626':'#0f766e';tBtn.textContent=tapMode?'⏹ إيقاف وضع النقر':'👆 قراءة بالنقر على أي نص'};document.addEventListener('click',function(e){if(!tapMode||e.target.closest('#alalami-tap-read-btn,#alalami-voice-dock,#alalami-smart-btn,#alalami-smart-modal'))return;const el=e.target.closest('article,section,.card,[class*=card],p,li,h1,h2,h3,h4,td,tr,div');if(!el)return;const clone=el.cloneNode(true);clone.querySelectorAll('script,style,select,button').forEach(x=>x.remove());const txt=(clone.innerText||'').replace(/\s+/g,' ').trim();if(!txt||txt.length<3)return;ss.cancel();const m={ar:'ar-SA',en:'en-US',fr:'fr-FR',es:'es-ES',tr:'tr-TR',ur:'ur-PK',zh:'zh-CN'};const l=localStorage.getItem('alalami_lang')||'ar';const u=new SpeechSynthesisUtterance(txt.slice(0,1500));u.lang=m[l]||'ar-SA';const oldOut=el.style.outline;el.style.outline='2px solid #d4af37';u.onend=u.onerror=()=>{el.style.outline=oldOut};u._keepText=true;ss.speak(u)},true);document.body.appendChild(tBtn)})();

;(function(){const st=document.createElement('style');st.textContent='@keyframes alalamiPulse{0%,100%{opacity:.42;backdrop-filter:blur(6px)}50%{opacity:.96;backdrop-filter:blur(12px)}}#alalami-magic-orb{animation:alalamiPulse 3.6s ease-in-out infinite}#alalami-magic-orb:hover,#alalami-magic-tray:hover .alalami-pulse-btn{animation:none!important;opacity:1!important}.alalami-pulse-btn{animation:alalamiPulse 3.2s ease-in-out infinite;backdrop-filter:blur(8px);background:rgba(11,59,44,.78)!important}';document.head.appendChild(st);const ids=['alalami-tap-read-btn','alalami-voice-dock','alalami-smart-btn'];const btns=ids.map(id=>document.getElementById(id)).filter(Boolean);if(!btns.length||document.getElementById('alalami-magic-orb'))return;const orb=document.createElement('button');orb.id='alalami-magic-orb';orb.type='button';orb.title='أدوات العالمي الذكية';orb.textContent='👑';orb.style.cssText='position:fixed;bottom:24px;left:18px;width:54px;height:54px;border-radius:50%;z-index:2147483647;background:rgba(11,59,44,.75);color:#ffd700;border:2px solid rgba(212,175,55,.85);font-size:24px;box-shadow:0 8px 25px rgba(0,0,0,.4);cursor:grab;transition:transform .25s';const tray=document.createElement('div');tray.id='alalami-magic-tray';tray.style.cssText='position:fixed;bottom:88px;left:18px;z-index:2147483646;display:flex;flex-direction:column;gap:10px;opacity:0;pointer-events:none;transform:translateY(16px) scale(.92);transition:all .3s ease';btns.forEach((b,i)=>{b.classList.add('alalami-pulse-btn');b.style.animationDelay=(i*0.45)+'s';b.style.position='static';b.style.width='230px';b.style.justifyContent='center';tray.appendChild(b)});let open=false,moved=false,sx=0,sy=0,ol=18,ob=24;orb.addEventListener('pointerdown',e=>{moved=false;sx=e.clientX;sy=e.clientY;const r=orb.getBoundingClientRect();ol=r.left;ob=innerHeight-r.bottom;orb.setPointerCapture(e.pointerId)});orb.addEventListener('pointermove',e=>{if(!orb.hasPointerCapture(e.pointerId))return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>5||Math.abs(dy)>5){moved=true;const nl=Math.max(8,Math.min(innerWidth-62,ol+dx));const nb=Math.max(8,Math.min(innerHeight-62,ob-dy));orb.style.left=nl+'px';orb.style.bottom=nb+'px';tray.style.left=Math.min(nl,innerWidth-245)+'px';tray.style.bottom=(nb+64)+'px'}});orb.addEventListener('pointerup',e=>{if(orb.hasPointerCapture(e.pointerId))orb.releasePointerCapture(e.pointerId);if(moved)return;open=!open;orb.style.transform=open?'rotate(18deg) scale(1.08)':'scale(1)';tray.style.opacity=open?'1':'0';tray.style.pointerEvents=open?'auto':'none';tray.style.transform=open?'translateY(0) scale(1)':'translateY(16px) scale(.92)'});document.body.append(tray,orb)})();

;(function(){function sweepFloating(){const tray=document.getElementById('alalami-magic-tray');if(!tray)return;document.querySelectorAll('a,button,[role=button],div').forEach(el=>{if(el.closest('#alalami-magic-tray,#alalami-magic-orb,#alalami-smart-modal,nav,header,footer'))return;const st=getComputedStyle(el);if(st.position==='fixed'&&(el.offsetWidth>0&&el.offsetWidth<290&&el.offsetHeight<90)){const txt=(el.innerText||el.getAttribute('aria-label')||el.title||'').trim();const href=(el.getAttribute('href')||'');if(/واتس|اتصال|تواصل|دعوة|مشاركة|whatsapp|tel:|wa\.me|مساعد/i.test(txt+href)){el.classList.add('alalami-pulse-btn');el.style.position='static';el.style.width='230px';el.style.margin='0';el.style.justifyContent='center';tray.appendChild(el)}}})}setTimeout(sweepFloating,800);setTimeout(sweepFloating,2500)})();

;(function(){const origFetch=window.fetch;window.fetch=async function(input,init){init=init||{};const tok=localStorage.getItem('alalami_sub_token');if(tok){init.headers=Object.assign({},init.headers,{'x-subscription-token':tok})}const res=await origFetch.call(this,input,init);try{const clone=res.clone();const data=await clone.json();if(data&&data.subscriptionToken){localStorage.setItem('alalami_sub_token',data.subscriptionToken)}}catch(_){}return res}})();

;(function(){
  document.addEventListener('click', async function(e){
    const btn = e.target.closest('button');
    if(!btn || !(btn.textContent||'').includes('الدعم الفني المباشر')) return;
    e.stopImmediatePropagation();
    const m = document.getElementById('alalami-comm-modal');
    if(m) m.style.display = 'none';
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.92);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = `<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:18px;width:100%;max-width:480px;color:#fff">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <h3 style="margin:0;color:#d4af37">🎧 مركز الدعم الفني المباشر VIP</h3>
        <button id="cls-sp" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:6px 12px;cursor:pointer">✕</button>
      </div>
      <p style="font-size:12px;color:#ffd700;margin:6px 0">🛡️ محمي بنظام حفظ حقوق السعي والملكية الفكرية لمنصة العالمي</p>
      <div id="sp-chat" style="background:#050811;border:1px solid #334155;border-radius:12px;padding:12px;height:150px;overflow-y:auto;font-size:13px;margin-bottom:10px">
        <div style="color:#ffd700">🤖 مساعد الدعم VIP: أهلاً بك في منصة العالمي، كيف نخدمك اليوم؟</div>
      </div>
      <div style="display:flex;gap:8px">
        <input id="sp-in" placeholder="اكتب رسالتك للدعم الفني..." style="flex:1;padding:10px;border-radius:8px;border:1px solid #475569;background:#162038;color:#fff">
        <button id="sp-go" style="background:#15803d;color:#fff;border:none;border-radius:8px;padding:10px 16px;font-weight:bold;cursor:pointer">إرسال</button>
      </div>
    </div>`;
    document.body.appendChild(ov);
    ov.querySelector('#cls-sp').onclick = () => ov.remove();
    ov.querySelector('#sp-go').onclick = async () => {
      const inp = ov.querySelector('#sp-in');
      const msg = inp.value.replace(/(?:\+?966|0)?5\d{8}/g, '[🔒 محجب لحماية السعي]').trim();
      if(!msg) return;
      const log = ov.querySelector('#sp-chat');
      log.innerHTML += '<div style="margin-top:6px;color:#fff">👤 أنت: ' + msg + '</div>';
      inp.value = '';
      try { await fetch('/api/appointments', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name:'دعم مباشر VIP', notes:msg, date: new Date().toISOString().slice(0,10) }) }); } catch(_){}
      setTimeout(() => { log.innerHTML += '<div style="margin-top:6px;color:#4ade80">✅ تم تسجيل رسالتك برقم تذكرة #VIP-' + Math.floor(100+Math.random()*899) + ' وجارٍ الرد عليك.</div>'; log.scrollTop = log.scrollHeight; }, 400);
    };
  }, true);

  const mo = new MutationObserver(() => {
    const box = Array.from(document.querySelectorAll('div')).find(d => d.textContent && d.textContent.includes('البث الحي التفاعلي نشط') && !d.querySelector('#cam-start-btn'));
    if(!box) return;
    box.innerHTML = `<video id="vip-live-vid" autoplay playsinline muted style="width:100%;max-height:240px;border-radius:10px;background:#000;display:none;margin-bottom:8px"></video>
      <div id="cam-ph" style="font-size:28px">📡🔴</div>
      <div style="font-size:12px;color:#ffd700;margin-top:4px">🛡️ البث محمي بنظام حفظ حقوق السعي ومنع التجاوز</div>
      <button id="cam-start-btn" type="button" style="margin-top:8px;background:#dc2626;color:#fff;border:none;border-radius:8px;padding:9px 16px;font-weight:bold;cursor:pointer">📹 تشغيل الكاميرا والميكروفون للبث</button>`;
    let stream = null;
    box.querySelector('#cam-start-btn').onclick = async function(){
      const v = box.querySelector('#vip-live-vid');
      if(stream){ stream.getTracks().forEach(t=>t.stop()); stream=null; v.style.display='none'; this.textContent='📹 تشغيل الكاميرا والميكروفون للبث'; return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video:true, audio:true });
        v.srcObject = stream; v.style.display = 'block'; box.querySelector('#cam-ph').style.display = 'none';
        this.textContent = '⏹ إيقاف الكاميرا والبث';
      } catch(_) { alert('يرجى السماح للمتصفح بالوصول للكاميرا والميكروفون لبدء البث الحي.'); }
    };
  });
  mo.observe(document.body, { childList:true, subtree:true });
})();

;(function(){
  if (window.__ALALAMI_IP_TOUR__) return;
  window.__ALALAMI_IP_TOUR__ = true;
  const IP_MSG = '⚖️ تنبيه الملكية الفكرية والمساءلة القانونية (السعودية والدولية): جميع حقوق الفكرة الابتكارية، والبرمجة، والتصاميم، وقواعد البيانات، وآليات التداول وحماية السعي مملوكة حصرياً لمنصة وتطبيق (العالمي للأصول والعقارات VIP). يُحظر تماماً نسخ أو تقليد التطبيق أو استنساخ فكرته أو واجهاته أو سحب بياناته كلياً أو جزئياً، ويعرّض المخالف للملاحقة القضائية والمساءلة القانونية والتعويض وفق نظام حماية حقوق المؤلف ونظام العلامات التجارية ونظام مكافحة جرائم المعلوماتية في المملكة العربية السعودية، والاتفاقيات الدولية لحماية الملكية الفكرية (اتفاقية برن واتفاقية TRIPS).';

  const ftr = document.createElement('div');
  ftr.style.cssText = 'background:#090d16;color:#fde68a;border-top:2px solid #d4af37;padding:14px 18px;text-align:center;font-size:12px;line-height:1.7;direction:rtl;margin-top:20px';
  ftr.textContent = IP_MSG;
  document.body.appendChild(ftr);

  function openMagicTour() {
    const pages = [
      { n:'1 / 6', ic:'🏛️', t:'الرئيسية والسوق الموحد', d:'تصفح العقارات، الأراضي الخام، سبائك الذهب، الأسهم، والسكراب في بورصة تقنية موحدة.' },
      { n:'2 / 6', ic:'⚡', t:'الإضافة الذكية (واتساب + صور)', d:'اسحب وأفلت أي صورة عرض أو رسالة واتساب لتُحلَّل وتُعبّأ حقولها وتُنشر تلقائياً.' },
      { n:'3 / 6', ic:'📒', t:'المكتب والدفتر وحفظ السعي', d:'إدارة العقود والصفقات بنظام سعي آلي مرن يحفظ عمولات السعاة وحقوق الملاك قبل كشف البيانات.' },
      { n:'4 / 6', ic:'🎥', t:'البث الحي وغرف التفاوض', d:'بث مباشر بالكاميرا للمطورين والمستثمرين مع تشفير ومنع تبادل الأرقام خارج المنصة.' },
      { n:'5 / 6', ic:'🌟', t:'قصص VIP والمتجر الاستثماري', d:'عرض حصري للمشاريع الكبرى والمنتجات الاستثمارية الموثقة للمشتركين.' },
      { n:'6 / 6', ic:'⚖️', t:'الدعم، اللغات الـ 7، والملكية الفكرية', d:'دعم فوري، ترجمة وقراءة صوتية بـ 7 لغات، وحماية قانونية سعودية ودولية ضد التقليد.' }
    ];
    let i = 0, timer = null;
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.92);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl';
    ov.innerHTML = `<div style="background:linear-gradient(145deg,#0b1324,#13223f);border:2px solid #d4af37;border-radius:22px;padding:22px;width:100%;max-width:500px;text-align:center;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.7)">
      <div id="mt-n" style="color:#d4af37;font-size:12px;font-weight:bold;margin-bottom:6px"></div>
      <div style="height:5px;background:#1e293b;border-radius:99px;overflow:hidden;margin-bottom:14px"><div id="mt-b" style="height:100%;width:16.6%;background:#d4af37;transition:width .35s"></div></div>
      <div id="mt-i" style="font-size:48px;margin-bottom:8px"></div>
      <h3 id="mt-t" style="color:#ffd700;margin:0 0 8px;font-size:20px"></h3>
      <p id="mt-d" style="color:#e2e8f0;font-size:14px;line-height:1.7;min-height:54px"></p>
      <div style="background:rgba(212,175,55,.08);border:1px solid rgba(212,175,55,.35);border-radius:10px;padding:8px;font-size:10.5px;color:#fde68a;margin-top:8px">${IP_MSG}</div>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:14px">
        <button id="mt-v" type="button" style="background:#146c43;color:#fff;border:none;border-radius:10px;padding:8px 14px;font-weight:bold;cursor:pointer">🔊 صوت</button>
        <button id="mt-x" type="button" style="background:#d4af37;color:#000;border:none;border-radius:10px;padding:8px 18px;font-weight:bold;cursor:pointer">التالي ◀</button>
        <button id="mt-c" type="button" style="background:#334155;color:#fff;border:none;border-radius:10px;padding:8px 14px;cursor:pointer">إغلاق</button>
      </div>
    </div>`;
    document.body.appendChild(ov);
    const ss = window.speechSynthesis;
    function show() {
      const p = pages[i];
      ov.querySelector('#mt-n').textContent = 'صفحة ' + p.n;
      ov.querySelector('#mt-i').textContent = p.ic;
      ov.querySelector('#mt-t').textContent = p.t;
      ov.querySelector('#mt-d').textContent = p.d;
      ov.querySelector('#mt-b').style.width = (((i + 1) / pages.length) * 100) + '%';
      ov.querySelector('#mt-x').textContent = i === pages.length - 1 ? 'ابدأ الآن 🚀' : 'التالي ◀';
    }
    function end() { clearInterval(timer); if (ss) ss.cancel(); ov.remove(); }
    ov.querySelector('#mt-c').onclick = end;
    ov.querySelector('#mt-x').onclick = () => { if (i < pages.length - 1) { i++; show(); } else end(); };
    ov.querySelector('#mt-v').onclick = () => { if (!ss) return; ss.cancel(); const u = new SpeechSynthesisUtterance(pages[i].t + '. ' + pages[i].d); u.lang = 'ar-SA'; ss.speak(u); };
    show();
    timer = setInterval(() => { if (i < pages.length - 1) { i++; show(); } else end(); }, 4000);
  }

  function addBtn() {
    const tray = document.getElementById('alalami-magic-tray');
    if (!tray || document.getElementById('alalami-6p-tour')) return;
    const b = document.createElement('button');
    b.id = 'alalami-6p-tour'; b.type = 'button'; b.className = 'alalami-pulse-btn';
    b.style.cssText = 'width:230px;padding:11px 16px;border-radius:50px;border:2px solid #d4af37;color:#fff;font-weight:800;font-size:13px;cursor:pointer';
    b.textContent = '🎬 جولة سحرية (6 صفحات)';
    b.onclick = (e) => { e.stopPropagation(); openMagicTour(); };
    tray.prepend(b);
  }
  setTimeout(addBtn, 600);
  setTimeout(addBtn, 2000);
})();

;(function(){
  if (window.__ALALAMI_IP_TOUR__) return;
  window.__ALALAMI_IP_TOUR__ = true;
  const IP_MSG = '⚖️ تنبيه الملكية الفكرية والمساءلة القانونية (السعودية والدولية): جميع حقوق الفكرة الابتكارية، والبرمجة، والتصاميم، وقواعد البيانات، وآليات التداول وحماية السعي مملوكة حصرياً لمنصة وتطبيق (العالمي للأصول والعقارات VIP). يُحظر تماماً نسخ أو تقليد التطبيق أو استنساخ فكرته أو واجهاته أو سحب بياناته كلياً أو جزئياً، ويعرّض المخالف للملاحقة القضائية والمساءلة القانونية والتعويض وفق نظام حماية حقوق المؤلف ونظام العلامات التجارية ونظام مكافحة جرائم المعلوماتية في المملكة العربية السعودية، والاتفاقيات الدولية لحماية الملكية الفكرية (اتفاقية برن واتفاقية TRIPS).';

  const ftr = document.createElement('div');
  ftr.style.cssText = 'background:#090d16;color:#fde68a;border-top:2px solid #d4af37;padding:14px 18px;text-align:center;font-size:12px;line-height:1.7;direction:rtl;margin-top:20px';
  ftr.textContent = IP_MSG;
  document.body.appendChild(ftr);

  function openMagicTour() {
    const pages = [
      { n:'1 / 6', ic:'🏛️', t:'الرئيسية والسوق الموحد', d:'تصفح العقارات، الأراضي الخام، سبائك الذهب، الأسهم، والسكراب في بورصة تقنية موحدة.' },
      { n:'2 / 6', ic:'⚡', t:'الإضافة الذكية (واتساب + صور)', d:'اسحب وأفلت أي صورة عرض أو رسالة واتساب لتُحلَّل وتُعبّأ حقولها وتُنشر تلقائياً.' },
      { n:'3 / 6', ic:'📒', t:'المكتب والدفتر وحفظ السعي', d:'إدارة العقود والصفقات بنظام سعي آلي مرن يحفظ عمولات السعاة وحقوق الملاك قبل كشف البيانات.' },
      { n:'4 / 6', ic:'🎥', t:'البث الحي وغرف التفاوض', d:'بث مباشر بالكاميرا للمطورين والمستثمرين مع تشفير ومنع تبادل الأرقام خارج المنصة.' },
      { n:'5 / 6', ic:'🌟', t:'قصص VIP والمتجر الاستثماري', d:'عرض حصري للمشاريع الكبرى والمنتجات الاستثمارية الموثقة للمشتركين.' },
      { n:'6 / 6', ic:'⚖️', t:'الدعم، اللغات الـ 7، والملكية الفكرية', d:'دعم فوري، ترجمة وقراءة صوتية بـ 7 لغات، وحماية قانونية سعودية ودولية ضد التقليد.' }
    ];
    let i = 0, timer = null;
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.92);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl';
    ov.innerHTML = `<div style="background:linear-gradient(145deg,#0b1324,#13223f);border:2px solid #d4af37;border-radius:22px;padding:22px;width:100%;max-width:500px;text-align:center;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.7)">
      <div id="mt-n" style="color:#d4af37;font-size:12px;font-weight:bold;margin-bottom:6px"></div>
      <div style="height:5px;background:#1e293b;border-radius:99px;overflow:hidden;margin-bottom:14px"><div id="mt-b" style="height:100%;width:16.6%;background:#d4af37;transition:width .35s"></div></div>
      <div id="mt-i" style="font-size:48px;margin-bottom:8px"></div>
      <h3 id="mt-t" style="color:#ffd700;margin:0 0 8px;font-size:20px"></h3>
      <p id="mt-d" style="color:#e2e8f0;font-size:14px;line-height:1.7;min-height:54px"></p>
      <div style="background:rgba(212,175,55,.08);border:1px solid rgba(212,175,55,.35);border-radius:10px;padding:8px;font-size:10.5px;color:#fde68a;margin-top:8px">${IP_MSG}</div>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:14px">
        <button id="mt-v" type="button" style="background:#146c43;color:#fff;border:none;border-radius:10px;padding:8px 14px;font-weight:bold;cursor:pointer">🔊 صوت</button>
        <button id="mt-x" type="button" style="background:#d4af37;color:#000;border:none;border-radius:10px;padding:8px 18px;font-weight:bold;cursor:pointer">التالي ◀</button>
        <button id="mt-c" type="button" style="background:#334155;color:#fff;border:none;border-radius:10px;padding:8px 14px;cursor:pointer">إغلاق</button>
      </div>
    </div>`;
    document.body.appendChild(ov);
    const ss = window.speechSynthesis;
    function show() {
      const p = pages[i];
      ov.querySelector('#mt-n').textContent = 'صفحة ' + p.n;
      ov.querySelector('#mt-i').textContent = p.ic;
      ov.querySelector('#mt-t').textContent = p.t;
      ov.querySelector('#mt-d').textContent = p.d;
      ov.querySelector('#mt-b').style.width = (((i + 1) / pages.length) * 100) + '%';
      ov.querySelector('#mt-x').textContent = i === pages.length - 1 ? 'ابدأ الآن 🚀' : 'التالي ◀';
    }
    function end() { clearInterval(timer); if (ss) ss.cancel(); ov.remove(); }
    ov.querySelector('#mt-c').onclick = end;
    ov.querySelector('#mt-x').onclick = () => { if (i < pages.length - 1) { i++; show(); } else end(); };
    ov.querySelector('#mt-v').onclick = () => { if (!ss) return; ss.cancel(); const u = new SpeechSynthesisUtterance(pages[i].t + '. ' + pages[i].d); u.lang = 'ar-SA'; ss.speak(u); };
    show();
    timer = setInterval(() => { if (i < slides.length - 1) { i++; show(); } else end(); }, 4000);
  }

  function addBtn() {
    const tray = document.getElementById('alalami-magic-tray');
    if (!tray || document.getElementById('alalami-6p-tour')) return;
    const b = document.createElement('button');
    b.id = 'alalami-6p-tour'; b.type = 'button'; b.className = 'alalami-pulse-btn';
    b.style.cssText = 'width:230px;padding:11px 16px;border-radius:50px;border:2px solid #d4af37;color:#fff;font-weight:800;font-size:13px;cursor:pointer';
    b.textContent = '🎬 جولة سحرية (6 صفحات)';
    b.onclick = (e) => { e.stopPropagation(); openMagicTour(); };
    tray.prepend(b);
  }
  setTimeout(addBtn, 600);
  setTimeout(addBtn, 2000);
})();

;(function(){
  if (window.__ALALAMI_WEBRTC_SYNC__) return;
  window.__ALALAMI_WEBRTC_SYNC__ = true;

  function launchSyncedLiveRoom(code, isHost) {
    const existing = document.getElementById('alalami-live-overlay');
    if (existing) existing.remove();

    const link = location.origin + '/?liveRoom=' + encodeURIComponent(code);
    const ov = document.createElement('div');
    ov.id = 'alalami-live-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = `<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:18px;width:100%;max-width:680px;max-height:92vh;overflow-y:auto;color:#fff">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <h3 style="margin:0;color:#d4af37">🎥 غرفة البث والتفاوض المباشر — ${code}</h3>
        <button id="rtc-cls" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:6px 12px;cursor:pointer">✕ إغلاق</button>
      </div>
      <div style="display:flex;gap:8px;margin:10px 0">
        <input readonly value="${link}" style="flex:1;padding:8px;border-radius:8px;border:1px solid #d4af37;background:#162038;color:#fff;direction:ltr;font-size:12px">
        <button id="rtc-cp" type="button" style="background:#15803d;color:#fff;border:none;border-radius:8px;padding:8px 12px;font-weight:bold;cursor:pointer">📋 نسخ الرابط</button>
        <a target="_blank" href="https://wa.me{encodeURIComponent('🎥 رابط الدخول المباشر لغرفة البث والتفاوض على منصة العالمي VIP: ' + link)}" style="background:#25d366;color:#000;text-decoration:none;border-radius:8px;padding:8px 12px;font-weight:bold;font-size:13px">واتساب</a>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;background:#050811;border:1px solid #334155;border-radius:12px;padding:12px;margin-bottom:10px">
        <div style="text-align:center">
          <div style="font-size:11px;color:#d4af37;margin-bottom:4px">📹 بث المضيف / الكاميرا المحلية</div>
          <video id="rtc-local" autoplay playsinline muted style="width:100%;height:190px;border-radius:10px;background:#000;object-fit:cover"></video>
        </div>
        <div style="text-align:center">
          <div style="font-size:11px;color:#4ade80;margin-bottom:4px">📺 بث الطرف الثاني (المستثمر / الضيف)</div>
          <video id="rtc-remote" autoplay playsinline style="width:100%;height:190px;border-radius:10px;background:#000;object-fit:cover"></video>
        </div>
      </div>
      <div style="text-align:center;margin-bottom:10px">
        <div id="rtc-status" style="font-size:12px;color:#ffd700;margin-bottom:6px">🛡️ الغرفة مؤمّنة بنظام حفظ حقوق السعي والملكية الفكرية لمنصة العالمي</div>
        <button id="rtc-cam" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:9px 18px;font-weight:bold;cursor:pointer">📹 تشغيل الكاميرا والميكروفون الآن</button>
      </div>
      <div style="display:flex;gap:8px">
        <input id="rtc-msg" placeholder="اكتب رسالتك في غرفة التفاوض المحمية..." style="flex:1;padding:9px;border-radius:8px;border:1px solid #475569;background:#162038;color:#fff">
        <button id="rtc-snd" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:9px 16px;font-weight:bold;cursor:pointer">إرسال</button>
      </div>
      <div id="rtc-log" style="max-height:95px;overflow-y:auto;margin-top:8px;font-size:12px;color:#e2e8f0"></div>
    </div>`;
    document.body.appendChild(ov);

    let localStream = null;
    let pc = null;
    const sock = (typeof window.io === 'function') ? window.io() : null;
    const statusEl = ov.querySelector('#rtc-status');
    const logEl = ov.querySelector('#rtc-log');

    function addLog(txt) {
      const d = document.createElement('div');
      d.textContent = txt;
      logEl.prepend(d);
    }

    function createPeer() {
      pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:https://google.com' }] });
      if (localStream) localStream.getTracks().forEach(tr => pc.addTrack(tr, localStream));
      pc.ontrack = (ev) => {
        const rem = ov.querySelector('#rtc-remote');
        if (rem && ev.streams && ev.streams[0]) {
          rem.srcObject = ev.streams[0];
          statusEl.textContent = '🟢 متصل بالصوت والصورة مع الطرف الآخر!';
        }
      };
      pc.onicecandidate = (ev) => {
        if (ev.candidate && sock) sock.emit('vip_rtc_signal', { room: code, candidate: ev.candidate });
      };
      return pc;
    }

    if (sock) {
      sock.emit('join_room', code);
      sock.emit('vip_rtc_join', { room: code });
      sock.on('vip_rtc_peer_joined', async () => {
        addLog('🔔 انضم الطرف الثاني إلى الغرفة!');
        if (localStream) {
          const peer = createPeer();
          const offer = await peer.createOffer();
          await peer.setLocalDescription(offer);
          sock.emit('vip_rtc_signal', { room: code, offer });
        }
      });
      sock.on('vip_rtc_signal', async (data) => {
        if (!data || data.room !== code) return;
        if (data.offer) {
          const peer = createPeer();
          await peer.setRemoteDescription(new RTCSessionDescription(data.offer));
          const ans = await peer.createAnswer();
          await peer.setLocalDescription(ans);
          sock.emit('vip_rtc_signal', { room: code, answer: ans });
        } else if (data.answer && pc) {
          await pc.setRemoteDescription(new RTCSessionDescription(data.answer));
        } else if (data.candidate && pc) {
          try { await pc.addIceCandidate(new RTCIceCandidate(data.candidate)); } catch (_) {}
        }
      });
      sock.on('vip_rtc_chat', (data) => {
        if (data && data.room === code) addLog('💬 ' + data.msg);
      });
    }

    async function startCamera() {
      const locVid = ov.querySelector('#rtc-local');
      if (localStream) {
        localStream.getTracks().forEach(t => t.stop());
        localStream = null;
        locVid.srcObject = null;
        ov.querySelector('#rtc-cam').textContent = '📹 تشغيل الكاميرا والميكروفون الآن';
        return;
      }
      try {
        localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        locVid.srcObject = localStream;
        ov.querySelector('#rtc-cam').textContent = '⏹ إيقاف الكاميرا والميكروفون';
        statusEl.textContent = '🔴 الكاميرا نشطة — جاهز لاستقبال الطرف الثاني عبر الرابط';
        if (sock) {
          const peer = createPeer();
          const offer = await peer.createOffer();
          await peer.setLocalDescription(offer);
          sock.emit('vip_rtc_signal', { room: code, offer });
        }
      } catch (_) {
        alert('يرجى السماح للمتصفح بالوصول للكاميرا والميكروفون.');
      }
    }

    ov.querySelector('#rtc-cam').onclick = startCamera;
    ov.querySelector('#rtc-cp').onclick = () => {
      navigator.clipboard.writeText(link);
      alert('✅ تم نسخ الرابط! عند لصقه في متصفح أو جوال الطرف الثاني ستفتح له الغرفة مباشرة.');
    };
    ov.querySelector('#rtc-cls').onclick = () => {
      if (localStream) localStream.getTracks().forEach(t => t.stop());
      if (pc) pc.close();
      ov.remove();
    };
    ov.querySelector('#rtc-snd').onclick = () => {
      const inp = ov.querySelector('#rtc-msg');
      const clean = inp.value.replace(/(?:\+?966|0)?5\d{8}/g, '[🔒 محجب لحماية السعي]').trim();
      if (!clean) return;
      addLog('👤 أنت: ' + clean);
      if (sock) sock.emit('vip_rtc_chat', { room: code, msg: clean });
      inp.value = '';
    };

    if (isHost) startCamera();
  }

  // فتح الغرفة تلقائياً عند لصق الرابط في متصفح الطرف الثاني (?liveRoom=...)
  const urlRoom = new URL(location.href).searchParams.get('liveRoom');
  if (urlRoom) {
    setTimeout(() => launchSyncedLiveRoom(urlRoom, false), 800);
  }

  // ربط زر البث المباشر داخل التاج الذهبي بالنظام المزدوج
  document.addEventListener('click', function (e) {
    const b = e.target.closest('#alalami-direct-live-btn');
    if (!b) return;
    e.stopImmediatePropagation();
    launchSyncedLiveRoom('VIP-' + Math.floor(1000 + Math.random() * 9000), true);
  }, true);
})();

;(function(){
  if (window.__ALALAMI_FINAL_LIVE_V10__) return;
  window.__ALALAMI_FINAL_LIVE_V10__ = true;

  function openLiveModal(code, autoCam) {
    const old = document.getElementById('alalami-live-overlay');
    if (old) old.remove();
    const link = location.origin + '/?liveRoom=' + encodeURIComponent(code);
    const waLink = 'https://wa.me' + encodeURIComponent('🎥 تفضّل بالدخول إلى غرفة البث والتفاوض المباشر على منصة العالمي VIP: ' + link);

    const ov = document.createElement('div');
    ov.id = 'alalami-live-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.95);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = `<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:16px;width:100%;max-width:650px;max-height:92vh;overflow-y:auto;color:#fff">
      <div style="background:linear-gradient(135deg,#13223f,#0b3b2c);border:1.5px solid #d4af37;border-radius:14px;padding:10px 14px;margin-bottom:10px;display:flex;align-items:center;gap:12px">
        <span style="font-size:36px">🤵‍♂️</span>
        <div style="flex:1"><strong style="color:#ffd700;font-size:13px">أهلاً بك على الهواء في منصة العالمي VIP!</strong><div style="font-size:12px;color:#e2e8f0">تفضّل.. المايك 🎙️ والكاميرا 📹 والسماعة 🎧 جاهزة لك الآن.</div></div>
        <span style="font-size:22px">🎙️📹🎧</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <strong style="color:#d4af37">🎥 غرفة البث والتفاوض — ${code}</strong>
        <button id="v10-cls" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:5px 12px;cursor:pointer">✕ إغلاق</button>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <input readonly value="${link}" style="flex:1;padding:8px;border-radius:8px;border:1px solid #d4af37;background:#162038;color:#fff;direction:ltr;font-size:12px">
        <button id="v10-cp" type="button" style="background:#15803d;color:#fff;border:none;border-radius:8px;padding:8px 12px;font-weight:bold;cursor:pointer">📋 نسخ</button>
        <a target="_blank" href="${waLink}" style="background:#25d366;color:#000;text-decoration:none;border-radius:8px;padding:8px 12px;font-weight:bold;font-size:13px">واتساب</a>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;background:#050811;border:1px solid #334155;border-radius:12px;padding:10px;margin-bottom:10px">
        <div style="text-align:center"><div style="font-size:11px;color:#d4af37">📹 كاميرتك ومايكروفونك</div><video id="v10-loc" autoplay playsinline muted style="width:100%;height:175px;border-radius:10px;background:#000;object-fit:cover"></video></div>
        <div style="text-align:center"><div style="font-size:11px;color:#4ade80">📺 بث الطرف الثاني (الضيف)</div><video id="v10-rem" autoplay playsinline style="width:100%;height:175px;border-radius:10px;background:#000;object-fit:cover"></video></div>
      </div>
      <div style="text-align:center;margin-bottom:8px">
        <div id="v10-st" style="font-size:12px;color:#ffd700;margin-bottom:6px">🛡️ محمي بنظام حفظ حقوق السعي والملكية الفكرية</div>
        <button id="v10-cam" type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:8px 16px;font-weight:bold;cursor:pointer">📹 تشغيل الكاميرا والمايك</button>
      </div>
      <div style="display:flex;gap:8px">
        <input id="v10-msg" placeholder="اكتب رسالتك في الغرفة..." style="flex:1;padding:8px;border-radius:8px;border:1px solid #475569;background:#162038;color:#fff">
        <button id="v10-snd" type="button" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:8px 14px;font-weight:bold;cursor:pointer">إرسال</button>
      </div>
      <div id="v10-log" style="max-height:80px;overflow-y:auto;margin-top:6px;font-size:12px;color:#e2e8f0"></div>
    </div>`;
    document.body.appendChild(ov);

    let stream = null, pc = null;
    const sock = (typeof window.io === 'function') ? window.io() : null;
    const log = (t) => { const d = document.createElement('div'); d.textContent = t; ov.querySelector('#v10-log').prepend(d); };

    function peer() {
      pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:https://google.com' }] });
      if (stream) stream.getTracks().forEach(tr => pc.addTrack(tr, stream));
      pc.ontrack = (ev) => { const r = ov.querySelector('#v10-rem'); if (r && ev.streams[0]) { r.srcObject = ev.streams[0]; ov.querySelector('#v10-st').textContent = '🟢 متصل بالصوت والصورة مع الطرف الآخر!'; } };
      pc.onicecandidate = (ev) => { if (ev.candidate && sock) sock.emit('vip_rtc_signal', { room: code, candidate: ev.candidate }); };
      return pc;
    }

    if (sock) {
      sock.emit('vip_rtc_join', { room: code });
      sock.on('vip_rtc_peer_joined', async () => { log('🔔 انضم الطرف الثاني!'); if (stream) { const p = peer(); const o = await p.createOffer(); await p.setLocalDescription(o); sock.emit('vip_rtc_signal', { room: code, offer: o }); } });
      sock.on('vip_rtc_signal', async (d) => {
        if (!d || d.room !== code) return;
        if (d.offer) { const p = peer(); await p.setRemoteDescription(new RTCSessionDescription(d.offer)); const a = await p.createAnswer(); await p.setLocalDescription(a); sock.emit('vip_rtc_signal', { room: code, answer: a }); }
        else if (d.answer && pc) await pc.setRemoteDescription(new RTCSessionDescription(d.answer));
        else if (d.candidate && pc) try { await pc.addIceCandidate(new RTCIceCandidate(d.candidate)); } catch (_) {}
      });
      sock.on('vip_rtc_chat', (d) => { if (d && d.room === code) log('💬 ' + d.msg); });
    }

    async function toggleCam() {
      const v = ov.querySelector('#v10-loc');
      if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; v.srcObject = null; ov.querySelector('#v10-cam').textContent = '📹 تشغيل الكاميرا والمايك'; return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        v.srcObject = stream; ov.querySelector('#v10-cam').textContent = '⏹ إيقاف الكاميرا والمايك';
        if (sock) { const p = peer(); const o = await p.createOffer(); await p.setLocalDescription(o); sock.emit('vip_rtc_signal', { room: code, offer: o }); }
      } catch (_) { alert('يرجى السماح بالوصول للكاميرا والمايك.'); }
    }

    ov.querySelector('#v10-cam').onclick = toggleCam;
    ov.querySelector('#v10-cp').onclick = () => { navigator.clipboard.writeText(link); alert('✅ تم نسخ الرابط! عند لصقه في متصفح الطرف الثاني ستفتح الغرفة مباشرة.'); };
    ov.querySelector('#v10-cls').onclick = () => { if (stream) stream.getTracks().forEach(t => t.stop()); if (pc) pc.close(); ov.remove(); };
    ov.querySelector('#v10-snd').onclick = () => {
      const inp = ov.querySelector('#v10-msg');
      const m = inp.value.replace(/(?:\+?966|0)?5\d{8}/g, '[🔒 محجب لحماية السعي]').trim();
      if (!m) return; log('👤 أنت: ' + m); if (sock) sock.emit('vip_rtc_chat', { room: code, msg: m }); inp.value = '';
    };
    if (autoCam) toggleCam();
  }

  function addLiveBtnToOrb() {
    const tray = document.getElementById('alalami-magic-tray');
    if (!tray || document.getElementById('alalami-v10-live')) return;
    const b = document.createElement('button');
    b.id = 'alalami-v10-live'; b.type = 'button'; b.className = 'alalami-pulse-btn';
    b.style.cssText = 'width:235px;padding:11px 16px;border-radius:50px;border:2px solid #d4af37;color:#fff;font-weight:800;font-size:13px;cursor:pointer';
    b.textContent = '🎥 بث حي وتفاوض مباشر';
    b.onclick = (e) => { e.stopPropagation(); openLiveModal('VIP-' + Math.floor(1000 + Math.random() * 9000), true); };
    tray.prepend(b);
  }

  const rp = new URL(location.href).searchParams.get('liveRoom');
  if (rp) setTimeout(() => openLiveModal(rp, false), 900);

  setTimeout(addLiveBtnToOrb, 600);
  setTimeout(addLiveBtnToOrb, 2000);
})();

;(function(){
  if (window.__ALALAMI_ANDROID_BRIDGE__) return;
  window.__ALALAMI_ANDROID_BRIDGE__ = true;

  // 1. جسر الصوت الأصلي لتطبيق الأندرويد (flutter_tts)
  const ss = window.speechSynthesis;
  const origSpeak = ss ? ss.speak.bind(ss) : null;
  const origCancel = ss ? ss.cancel.bind(ss) : null;

  if (ss && origSpeak) {
    ss.speak = function(u) {
      if (window.AlalamiVoice && typeof window.AlalamiVoice.postMessage === 'function') {
        window.AlalamiVoice.postMessage((u.lang || 'ar-SA') + '|||' + (u.text || ''));
        return;
      }
      origSpeak(u);
    };
    ss.cancel = function() {
      if (window.AlalamiVoice && typeof window.AlalamiVoice.postMessage === 'function') {
        window.AlalamiVoice.postMessage('STOP|||');
      }
      if (origCancel) origCancel();
    };
  }

  // 2. مترجم فوري مدمج يعمل داخل تطبيق الجوال والويب معاً (Google Translate + قاموس الواجهة)
  const DICT = {
    en: { 'السوق':'Market', 'إضافة إعلان':'Add Listing', 'المكتب والدفتر':'Office & Ledger', 'قصص VIP':'VIP Stories', 'المتجر':'Store', 'الرئيسية':'Home', 'بحث':'Search', 'بيع':'Sell', 'شراء':'Buy', 'إيجار':'Rent', 'استثمار':'Invest', 'الرياض':'Riyadh', 'جدة':'Jeddah', 'مكة':'Makkah', 'الدمام':'Dammam' },
    fr: { 'السوق':'Marché', 'إضافة إعلان':'Publier', 'المكتب والدفتر':'Bureau', 'قصص VIP':'Histoires VIP', 'المتجر':'Boutique', 'الرئيسية':'Accueil', 'بحث':'Recherche', 'بيع':'Vendre', 'شراء':'Acheter', 'إيجار':'Louer', 'الرياض':'Riyad', 'جدة':'Djeddah' },
    es: { 'السوق':'Mercado', 'إضافة إعلان':'Publicar', 'المكتب والدفتر':'Oficina', 'قصص VIP':'Historias VIP', 'المتجر':'Tienda', 'الرئيسية':'Inicio', 'بحث':'Buscar', 'بيع':'Vender', 'شراء':'Comprar', 'إيجار':'Alquilar' },
    tr: { 'السوق':'Pazar', 'إضافة إعلان':'İlan Ekle', 'المكتب والدفتر':'Ofis', 'قصص VIP':'VIP Hikayeler', 'المتجر':'Mağaza', 'الرئيسية':'Ana Sayfa', 'بحث':'Ara', 'بيع':'Satılık', 'شراء':'Satın Al', 'إيجار':'Kiralık' },
    ur: { 'السوق':'مارکیٹ', 'إضافة إعلان':'اشتہار شامل کریں', 'المكتب والدفتر':'دفتر', 'قصص VIP':'وی آئی پی کہانیاں', 'المتجر':'اسٹور', 'الرئيسية':'ہوم', 'بحث':'تلاش', 'بيع':'فروخت', 'شراء':'خریداری', 'إيجار':'کرایہ' },
    zh: { 'السوق':'市场', 'إضافة إعلان':'发布信息', 'المكتب والدفتر':'办公室', 'قصص VIP':'VIP动态', 'المتجر':'商店', 'الرئيسية':'首页', 'بحث':'搜索', 'بيع':'出售', 'شراء':'购买', 'إيجار':'租赁' }
  };

  function translateDOMNodes(lang) {
    const map = DICT[lang];
    if (!map) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const t = node.nodeValue.trim();
      if (map[t]) node.nodeValue = node.nodeValue.replace(t, map[t]);
    }
  }

  const LMAP = { 'العربية':'ar', 'English':'en', 'Français':'fr', 'Español':'es', 'Türkçe':'tr', 'اردو':'ur', '中文':'zh' };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button,a,[role=button],option');
    if (!el) return;
    const code = LMAP[(el.textContent || '').trim()];
    if (code) {
      localStorage.setItem('alalami_lang', code);
      if (code === 'ar') { location.reload(); return; }
      translateDOMNodes(code);
    }
  }, true);
})();

;(function(){
  if (window.__ALALAMI_LANG_VOICE_FIX_V11__) return;
  window.__ALALAMI_LANG_VOICE_FIX_V11__ = true;

  const AR_BTN_TO_CODE = {
    'العربية': 'ar',
    'إنجليزي': 'en', 'English': 'en',
    'فرنسي': 'fr', 'Français': 'fr',
    'الأسبانية': 'es', 'الإسبانية': 'es', 'Español': 'es',
    'تركي': 'tr', 'Türkçe': 'tr',
    'الأردية': 'ur', 'اردو': 'ur',
    'الصينية': 'zh', '中文': 'zh'
  };

  const BCP_MAP = {
    ar: 'ar-SA', en: 'en-US', fr: 'fr-FR', es: 'es-ES', tr: 'tr-TR', ur: 'ur-PK', zh: 'zh-CN'
  };

  const FULL_DICT = {
    en: {
      'بورصة العالمي الدولية للأصول والعقارات': 'Alalami Global Exchange for Assets & Real Estate',
      'منصة الأصول والعقارات': 'Assets & Real Estate Platform',
      'متصل بالخادم السحابي': 'Connected to Cloud Server',
      'الدفتر التفاعلي': 'Interactive Ledger',
      'دعوة عميل / تاجر للمنصة': 'Invite Client / Merchant',
      'قراءة الصفحة لذوي الهمم': 'Read Page Aloud',
      'الرئيسية والترابط الحي': 'Home & Live Connect',
      'السوق': 'Marketplace', 'إضافة إعلان': 'Add Listing', 'المكتب والدفتر': 'Office & Ledger',
      'قصص VIP': 'VIP Stories', 'المتجر': 'Store', 'بيع': 'Sell', 'شراء': 'Buy', 'إيجار': 'Rent', 'استثمار': 'Invest'
    },
    fr: {
      'بورصة العالمي الدولية للأصول والعقارات': 'Bourse Internationale Alalami des Actifs et de l’Immobilier',
      'منصة الأصول والعقارات': 'Plateforme d’Actifs et d’Immobilier',
      'متصل بالخادم السحابي': 'Connecté au serveur cloud',
      'الدفتر التفاعلي': 'Registre Interactif',
      'دعوة عميل / تاجر للمنصة': 'Inviter un client / marchand',
      'قراءة الصفحة لذوي الهمم': 'Lire la page à haute voix',
      'الرئيسية والترابط الحي': 'Accueil et Connexion en Direct',
      'السوق': 'Marché', 'إضافة إعلان': 'Ajouter une annonce'
    },
    es: {
      'بورصة العالمي الدولية للأصول والعقارات': 'Bolsa Internacional Alalami de Activos y Bienes Raíces',
      'منصة الأصول والعقارات': 'Plataforma de Activos y Bienes Raíces',
      'متصل بالخادم السحابي': 'Conectado al servidor en la nube',
      'الدفتر التفاعلي': 'Libro Interactivo',
      'دعوة عميل / تاجر للمنصة': 'Invitar cliente / comerciante',
      'قراءة الصفحة لذوي الهمم': 'Leer página en voz alta',
      'الرئيسية والترابط الحي': 'Inicio y Conexión en Vivo',
      'السوق': 'Mercado', 'إضافة إعلان': 'Publicar anuncio'
    },
    tr: {
      'بورصة العالمي الدولية للأصول والعقارات': 'Alalami Uluslararası Varlık ve Gayrimenkul Borsası',
      'منصة الأصول والعقارات': 'Varlık ve Gayrimenkul Platformu',
      'متصل بالخادم السحابي': 'Bulut Sunucusuna Bağlı',
      'الدفتر التفاعلي': 'Etkileşimli Defter',
      'دعوة عميل / تاجر للمنصة': 'Müşteri / Tüccar Davet Et',
      'قراءة الصفحة لذوي الهمم': 'Sayfayı Sesli Oku',
      'الرئيسية والترابط الحي': 'Ana Sayfa ve Canlı Bağlantı',
      'السوق': 'Pazar', 'إضافة إعلان': 'İlan Ekle'
    },
    ur: {
      'بورصة العالمي الدولية للأصول والعقارات': 'العالمی انٹرنیشنل ایکسچینج برائے اثاثہ جات و رئیل اسٹیٹ',
      'منصة الأصول والعقارات': 'اثاثہ جات اور رئیل اسٹیٹ پلیٹ فارم',
      'متصل بالخادم السحابي': 'کلاؤڈ سرور سے منسلک',
      'الدفتر التفاعلي': 'انٹرایکٹو لیجر',
      'دعوة عميل / تاجر للمنصة': 'کلائنٹ / تاجر کو مدعو کریں',
      'قراءة الصفحة لذوي الهمم': 'صفحہ بلند آواز میں پڑھیں',
      'الرئيسية والترابط الحي': 'ہوم اور براہ راست رابطہ'
    },
    zh: {
      'بورصة العالمي الدولية للأصول والعقارات': '全球资产与房地产国际交易所',
      'منصة الأصول والعقارات': '资产与房地产平台',
      'متصل بالخادم السحابي': '已连接云服务器',
      'الدفتر التفاعلي': '互动账本',
      'دعوة عميل / تاجر للمنصة': '邀请客户/商家',
      'قراءة الصفحة لذوي الهمم': '朗读页面',
      'الرئيسية والترابط الحي': '首页与实时连接'
    }
  };

  function applyInstantTranslation(code) {
    localStorage.setItem('alalami_lang', code);
    document.documentElement.lang = code;
    if (code === 'ar') { location.reload(); return; }
    const dict = FULL_DICT[code] || {};
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let n;
    while ((n = walker.nextNode())) {
      const raw = (n.nodeValue || '').trim();
      if (dict[raw]) {
        n.nodeValue = n.nodeValue.replace(raw, dict[raw]);
      }
    }
  }

  function speakTextInSelectedLang(text) {
    const clean = (text || '').replace(/\s+/g, ' ').trim().slice(0, 2500);
    if (!clean) return;
    const code = localStorage.getItem('alalami_lang') || 'ar';
    const bcp = BCP_MAP[code] || 'ar-SA';

    // إرسال مباشر لمحرك النطق الأصلي في تطبيق الأندرويد
    if (window.AlalamiVoice && typeof window.AlalamiVoice.postMessage === 'function') {
      window.AlalamiVoice.postMessage(bcp + '|||' + clean);
      return;
    }
    // أو تشغيل النطق في متصفح الويب
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = bcp;
      window.speechSynthesis.speak(u);
    }
  }

  // اعتراض النقر على أزرار اللغات العربية + زر "قراءة الصفحة لذوي الهمم"
  document.addEventListener('click', function (e) {
    const el = e.target.closest('button, a, [role=button], span, div');
    if (!el) return;
    const label = (el.innerText || el.textContent || '').trim();

    if (AR_BTN_TO_CODE[label]) {
      const code = AR_BTN_TO_CODE[label];
      applyInstantTranslation(code);
      setTimeout(() => {
        const sample = (document.querySelector('main') || document.body).innerText;
        speakTextInSelectedLang(sample);
      }, 250);
      return;
    }

    if (/قراءة الصفحة لذوي الهمم|Read Page Aloud|Lire la page|Leer página|Sayfayı Sesli|صفحہ بلند|朗读页面/i.test(label)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const mainTxt = (document.querySelector('main') || document.body).innerText;
      speakTextInSelectedLang(mainTxt);
    }
  }, true);
})();

;(function(){
  if (window.__ALALAMI_ORB_DISCOVERY_V12__) return;
  window.__ALALAMI_ORB_DISCOVERY_V12__ = true;

  function setupOrbDiscovery() {
    const orb = document.getElementById('alalami-magic-orb');
    const tray = document.getElementById('alalami-magic-tray');
    if (!orb || !tray || document.getElementById('alalami-orb-hint')) return;

    // إضافة بطاقة تلميح ذهبية واضحة بجانب التاج
    const hint = document.createElement('div');
    hint.id = 'alalami-orb-hint';
    hint.style.cssText = 'position:fixed;bottom:32px;left:82px;z-index:2147483646;background:linear-gradient(135deg,#0b3b2c,#146c43);color:#ffd700;border:1.5px solid #d4af37;border-radius:999px;padding:7px 14px;font-size:12px;font-weight:800;box-shadow:0 6px 20px rgba(0,0,0,.45);cursor:pointer;white-space:nowrap;animation:alalamiBounce .5s ease';
    hint.textContent = '◀ ✨ اضغط التاج للأدوات الذكية والبث';
    hint.onclick = () => orb.click();
    document.body.appendChild(hint);

    // إخفاء التلميح عند أول نقرة على التاج
    orb.addEventListener('click', () => {
      if (hint) hint.style.display = 'none';
      localStorage.setItem('alalami_orb_discovered', '1');
    }, { once: true });

    // فتح القائمة تلقائياً لمدة 3.5 ثوانٍ في الزيارة الأولى ليتعرف عليها المستخدم ثم طيّها بلطف
    if (!localStorage.getItem('alalami_orb_peeked')) {
      localStorage.setItem('alalami_orb_peeked', '1');
      setTimeout(() => {
        if (!tray.classList.contains('is-open')) {
          orb.click();
          setTimeout(() => {
            if (tray.classList.contains('is-open')) orb.click();
          }, 3500);
        }
      }, 1200);
    }
  }

  setTimeout(setupOrbDiscovery, 1000);
  setTimeout(setupOrbDiscovery, 2600);
})();

;(function(){
  if (window.__ALALAMI_3D_ORB_V15__) return;
  window.__ALALAMI_3D_ORB_V15__ = true;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes alalamiGoldSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes alalamiGlassFloat {
      0%, 100% { transform: translateY(0px) scale(1); box-shadow: 0 10px 28px rgba(0,0,0,.55), 0 0 18px rgba(212,175,55,.45); }
      50% { transform: translateY(-4px) scale(1.04); box-shadow: 0 16px 34px rgba(0,0,0,.65), 0 0 28px rgba(255,215,0,.75); }
    }
    #alalami-magic-orb {
      width: 62px !important;
      height: 62px !important;
      padding: 0 !important;
      border-radius: 50% !important;
      background: radial-gradient(circle at 30% 25%, #1e6b4b 0%, #09261b 65%, #04120d 100%) !important;
      border: 2px solid #ffd700 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      overflow: visible !important;
      animation: alalamiGlassFloat 3.8s ease-in-out infinite !important;
    }
    #alalami-magic-orb::before {
      content: '';
      position: absolute;
      inset: -5px;
      border-radius: 50%;
      border: 1.5px dashed rgba(255, 215, 0, 0.75);
      animation: alalamiGoldSpin 14s linear infinite;
      pointer-events: none;
    }
    #alalami-magic-orb::after {
      content: '';
      position: absolute;
      top: 4px;
      left: 10px;
      width: 24px;
      height: 11px;
      border-radius: 50%;
      background: linear-gradient(180deg, rgba(255,255,255,.55), rgba(255,255,255,0));
      transform: rotate(-22deg);
      pointer-events: none;
    }
    .alalami-svg-stage {
      width: 32px;
      height: 32px;
      transition: opacity 0.45s ease, transform 0.45s ease;
    }
  `;
  document.head.appendChild(style);

  const SVGS = [
    // 1. المستشار الذكي ثلاثي الأبعاد
    `<svg class="alalami-svg-stage" viewBox="0 0 64 64" fill="none">
      <defs><linearGradient id="g1" x1="0" y1="0" x2="64" y2="64"><stop offset="0%" stop-color="#FFF3A8"/><stop offset="50%" stop-color="#D4AF37"/><stop offset="100%" stop-color="#8A6214"/></linearGradient></defs>
      <circle cx="32" cy="21" r="11" fill="url(#g1)"/>
      <path d="M14 52C14 41.5 22 35 32 35C42 35 50 41.5 50 52" fill="url(#g1)"/>
      <path d="M28 35L32 45L36 35" fill="#09261b"/>
      <circle cx="48" cy="20" r="6" fill="#38BDF8" stroke="#fff" stroke-width="1.5"/>
    </svg>`,
    // 2. الماسة الملكية للأصول والعقارات
    `<svg class="alalami-svg-stage" viewBox="0 0 64 64" fill="none">
      <defs><linearGradient id="g2" x1="8" y1="8" x2="56" y2="56"><stop offset="0%" stop-color="#FFF7C2"/><stop offset="45%" stop-color="#FFD700"/><stop offset="100%" stop-color="#9A6B11"/></linearGradient></defs>
      <polygon points="18,12 46,12 58,26 32,54 6,26" fill="url(#g2)" stroke="#FFF9DB" stroke-width="1.5"/>
      <polyline points="6,26 58,26" stroke="#09261b" stroke-width="1.5" opacity=".45"/>
      <polyline points="18,12 24,26 32,54 40,26 46,12" stroke="#09261b" stroke-width="1.5" opacity=".45"/>
    </svg>`,
    // 3. التاج الملكي للعالمي VIP
    `<svg class="alalami-svg-stage" viewBox="0 0 64 64" fill="none">
      <defs><linearGradient id="g3" x1="6" y1="12" x2="58" y2="52"><stop offset="0%" stop-color="#FFF5B8"/><stop offset="50%" stop-color="#D4AF37"/><stop offset="100%" stop-color="#8C6212"/></linearGradient></defs>
      <path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="url(#g3)" stroke="#FFF8D6" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="10" y="48" width="44" height="5" rx="2.5" fill="url(#g3)"/>
      <circle cx="32" cy="11" r="3" fill="#FFF3A8"/>
    </svg>`
  ];

  function upgradeOrbTo3D() {
    const orb = document.getElementById('alalami-magic-orb');
    if (!orb || orb.dataset.v15 === '1') return;
    orb.dataset.v15 = '1';
    let idx = 0;
    orb.innerHTML = SVGS[0];
    setInterval(() => {
      const svg = orb.querySelector('.alalami-svg-stage');
      if (svg) { svg.style.opacity = '0'; svg.style.transform = 'scale(0.75)'; }
      setTimeout(() => {
        idx = (idx + 1) % SVGS.length;
        orb.innerHTML = SVGS[idx];
      }, 320);
    }, 3800);
  }

  setTimeout(upgradeOrbTo3D, 900);
  setTimeout(upgradeOrbTo3D, 2500);
})();

;(function(){
  if(window.__V18_MINI__)return; window.__V18_MINI__=true;
  const bar=document.createElement('div');
  bar.style.cssText='background:linear-gradient(90deg,#08101e,#0b3b2c,#08101e);border-bottom:1.5px solid #d4af37;color:#fff;padding:6px;text-align:center;font-size:12px;direction:rtl';
  document.body.prepend(bar);
  setInterval(()=>{
    const d=new Date();
    const h=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d);
    const g=d.toLocaleDateString('ar-SA',{day:'numeric',month:'short',year:'numeric'});
    bar.innerHTML='🕰️ <b style="color:#ffd700">'+d.toLocaleTimeString('ar-SA')+'</b> | 📅 <b style="color:#ffd700">'+h+'</b> | 🗓️ <b style="color:#4ade80">'+g+'</b>';
  },1000);

  function tafqeet(n){
    n=Math.floor(Number(n)||0); if(!n)return 'صفر ريال';
    const o=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
    const t=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
    const h=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
    const s=x=>{let r=[];if(x>=100){r.push(h[Math.floor(x/100)]);x%=100}if(x>=20){const u=x%10,d=Math.floor(x/10);r.push(u?o[u]+' و'+t[d]:t[d])}else if(x>0)r.push(o[x]);return r.join(' و')};
    let p=[],m=Math.floor(n/1e6);n%=1e6;let k=Math.floor(n/1e3);n%=1e3;
    if(m)p.push(m===1?'مليون':m===2?'مليونان':s(m)+' مليون');
    if(k)p.push(k===1?'ألف':k===2?'ألفان':k<=10?s(k)+' آلاف':s(k)+' ألف');
    if(n)p.push(s(n));
    return p.join(' و')+' ريال سعودي فقط لا غير';
  }

  function openCalc(){
    const ov=document.createElement('div');
    ov.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.93);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML='<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:16px;width:100%;max-width:460px;color:#fff"><div style="display:flex;justify-content:space-between"><b style="color:#d4af37">🧮 حاسبة السعي والتفقيط VIP</b><button id="c-x" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0"><input id="c-p" type="number" value="2000000" placeholder="سعر الصفقة" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37"><input id="c-a" type="number" value="0" placeholder="أو المساحة م²" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"><input id="c-m" type="number" value="0" placeholder="سعر المتر" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"><input id="c-b" type="number" value="2" placeholder="عدد السعاة" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"></div><div id="c-r" style="background:#050811;border:1px solid #d4af37;border-radius:10px;padding:10px;font-size:13px;line-height:1.7"></div></div>';
    document.body.appendChild(ov);
    const go=()=>{
      const ar=Number(ov.querySelector('#c-a').value), pm=Number(ov.querySelector('#c-m').value);
      const tot=(ar>0&&pm>0)?ar*pm:Number(ov.querySelector('#c-p').value||0);
      const br=Math.max(1,Number(ov.querySelector('#c-b').value||1));
      const saei=Math.round(tot*0.025), plat=Math.round(saei*0.2), each=Math.round((saei-plat)/br);
      ov.querySelector('#c-r').innerHTML='💰 الصفقة: <b>'+tot.toLocaleString('ar-SA')+'</b> | 💎 السعي (2.5%): <b style="color:#ffd700">'+saei.toLocaleString('ar-SA')+' ريال</b><br>✍️ <span style="color:#fde68a">'+tafqeet(saei)+'</span><br>🏛️ المنصة (20%): <b>'+plat.toLocaleString('ar-SA')+'</b> | 🤝 لكل ساعٍ ('+br+'): <b style="color:#38bdf8">'+each.toLocaleString('ar-SA')+' ريال</b>';
    };
    ov.querySelector('#c-x').onclick=()=>ov.remove();
    ov.querySelectorAll('input').forEach(i=>i.oninput=go); go();
  }

  function openShare(){
    const clk=Number(localStorage.getItem('alalami_ref_clicks')||0);
    const ov=document.createElement('div');
    ov.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.93);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML='<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:16px;width:100%;max-width:460px;color:#fff"><div style="display:flex;justify-content:space-between"><b style="color:#d4af37">🚀 النشر الموحد وتحديث الحالة ('+clk+' زيارة)</b><button id="s-x" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div><select id="s-st" style="width:100%;padding:8px;margin:8px 0;border-radius:8px;background:#162038;color:#ffd700;border:1px solid #d4af37"><option>🟢 متاح الآن</option><option>🟡 محجوز مبدئياً</option><option>🔴 تم البيع / الإغلاق</option></select><textarea id="s-tx" rows="3" placeholder="اكتب العرض أو الطلب هنا..." style="width:100%;padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"></textarea><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px"><button data-n="wa" style="background:#25d366;color:#000;border:none;border-radius:8px;padding:9px;font-weight:bold">واتساب</button><button data-n="x" style="background:#000;color:#fff;border:1px solid #fff;border-radius:8px;padding:9px;font-weight:bold">𝕏 منصة X</button><button data-n="tg" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:9px;font-weight:bold">تليجرام</button><button data-n="cp" style="background:#d4af37;color:#000;border:none;border-radius:8px;padding:9px;font-weight:bold">📋 نسخ لإنستقرام وسناب</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('#s-x').onclick=()=>ov.remove();
    ov.querySelectorAll('button[data-n]').forEach(b=>b.onclick=()=>{
      const link=location.origin+'/?ref=vip_'+Date.now().toString(36);
      const body=(ov.querySelector('#s-tx').value||'فرصة حصرية على منصة العالمي VIP').replace(/(?:+?966|0)?5d{8}/g,'[🔒 محجب]');
      const post=ov.querySelector('#s-st').value+'
'+body+'
🔒 التفاصيل والتفاوض عبر منصة العالمي:
'+link;
      if(b.dataset.n==='cp'){navigator.clipboard.writeText(post);alert('✅ تم النسخ مع رابط التتبع!');return;}
      const u={wa:'https://wa.me'}[b.dataset.n];
      window.open(b.dataset.n==='tg'?u+encodeURIComponent(body):u+encodeURIComponent(post),'_blank');
    });
  }

  if(new URL(location.href).searchParams.get('ref'))localStorage.setItem('alalami_ref_clicks',String(Number(localStorage.getItem('alalami_ref_clicks')||0)+1));

  setTimeout(()=>{
    document.querySelectorAll('header *,nav *,h1,h2').forEach(el=>{
      if(el.childNodes.length===1&&el.firstChild.nodeType===3&&el.firstChild.nodeValue.includes('🏠'))el.firstChild.nodeValue=el.firstChild.nodeValue.replace(/🏠/g,'👑 ');
    });
    const tray=document.getElementById('alalami-magic-tray');
    if(!tray||document.getElementById('v18-c'))return;
    const b1=document.createElement('button');b1.id='v18-c';b1.type='button';b1.className='alalami-pulse-btn';b1.style.cssText='width:235px;padding:11px;border-radius:50px;border:2px solid #d4af37;color:#fff;font-weight:800;font-size:13px';b1.textContent='🧮 حاسبة السعي والتفقيط';b1.onclick=e=>{e.stopPropagation();openCalc()};
    const b2=document.createElement('button');b2.id='v18-s';b2.type='button';b2.className='alalami-pulse-btn';b2.style.cssText='width:235px;padding:11px;border-radius:50px;border:2px solid #d4af37;color:#fff;font-weight:800;font-size:13px';b2.textContent='🚀 نشر وتحديث الحالة';b2.onclick=e=>{e.stopPropagation();openShare()};
    tray.prepend(b1);tray.prepend(b2);
  },1200);
})();
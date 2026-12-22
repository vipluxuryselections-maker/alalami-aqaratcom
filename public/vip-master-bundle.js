(function(){
  if (window.__vipCleanLayoutDone) return;
  window.__vipCleanLayoutDone = true;

  var font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://googleapis.com";
  document.head.appendChild(font);

  var st = document.createElement("style");
  st.textContent = `
    body, button, input, select, textarea { font-family: 'Cairo', Tahoma, sans-serif !important; }
    #vipCleanBrandCard {
      max-width: 980px; margin: 14px auto; padding: 20px;
      background: linear-gradient(135deg, rgba(5,11,24,0.92), rgba(14,34,68,0.88)), url('/vip-featured-banner.png?v=1') center/cover;
      border: 2px solid #d4af37; border-radius: 18px; color: #fff;
      box-shadow: 0 12px 32px rgba(0,0,0,0.4);
    }
    .vip-logo-frame {
      width: 66px; height: 66px; border-radius: 16px; border: 2px solid #f3d266;
      overflow: hidden; background: #091428; flex-shrink: 0;
    }
    .vip-logo-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .vip-quick-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(212,175,55,0.35); }
    .vip-qpill { background: #d4af37; color: #050b18; border: none; border-radius: 10px; padding: 8px 14px; font-weight: 700; font-size: 13.5px; cursor: pointer; }
    .vip-qpill.alt { background: rgba(255,255,255,0.12); color: #f3d266; border: 1px solid #d4af37; }
  `;
  document.head.appendChild(st);

  function mountCleanHeader() {
    if (document.getElementById("vipCleanBrandCard")) return;
    var card = document.createElement("div");
    card.id = "vipCleanBrandCard";
    card.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="vip-logo-frame"><img src="/vip-official-logo.png?v=999" alt="VIP"></div>
          <div>
            <div style="font-size:12px;color:#f3d266;font-weight:700;">ALALAMI GLOBAL EXCHANGE • البورصة العالمية ستيشن</div>
            <h2 style="margin:2px 0;font-size:20px;font-weight:800;color:#fff;">بورصة العالمي الدولية للأصول والعقارات</h2>
            <div style="font-size:13px;color:#cbd5e1;">إحدى منصات <strong>شركة عالم الحنان للتجارة</strong> — المملكة العربية السعودية</div>
          </div>
        </div>
        <span style="background:rgba(34,197,94,0.2);border:1px solid #22c55e;color:#86efac;padding:5px 12px;border-radius:20px;font-size:12.5px;font-weight:700;">🟢 متصل بالخادم السحابي</span>
      </div>
      <div class="vip-quick-pills">
        <button type="button" class="vip-qpill" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='2')b.click()})">🛒 استعراض السوق والفرص</button>
        <button type="button" class="vip-qpill alt" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='3')b.click()})">🎥 المعاينة الحية والاجتماعات</button>
        <button type="button" class="vip-qpill alt" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='4')b.click()})">📒 المكتب والدفتر</button>
        <button type="button" class="vip-qpill alt" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='5')b.click()})">🏦 الشركاء والتمويل</button>
        <button type="button" class="vip-qpill alt" onclick="document.querySelectorAll('button').forEach(b=>{if(b.textContent.trim()==='6')b.click()})">👤 حسابي والاشتراكات</button>
      </div>
    `;
    var header = document.querySelector("header");
    if (header && header.parentNode) header.parentNode.insertBefore(card, header.nextSibling);
    else document.body.insertBefore(card, document.body.firstChild);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountCleanHeader);
  else mountCleanHeader();
  setTimeout(mountCleanHeader, 500);
})();

(function(){if(window.__vipGTReady)return;window.__vipGTReady=true;var d=document.createElement("div");d.id="google_translate_element";d.style.cssText="position:fixed;top:-999px;left:-999px;";document.body.appendChild(d);window.googleTranslateElementInit=function(){if(window.google&&google.translate){new google.translate.TranslateElement({pageLanguage:"ar",includedLanguages:"ar,en,fr,es,tr,ur,zh-CN",autoDisplay:false},"google_translate_element");}};var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";document.head.appendChild(s);var map={"English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","zh":"zh-CN","zh-CN":"zh-CN","العربية":"ar","ar":"ar"};function setLang(c){if(!c)return;document.documentElement.dir=(c==="ar"||c==="ur")?"rtl":"ltr";if(c==="ar"){document.cookie="googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";location.reload();return;}document.cookie="googtrans=/ar/"+c+";path=/";var cb=document.querySelector(".goog-te-combo");if(cb){cb.value=c;cb.dispatchEvent(new Event("change"));}else{locumation.reload();}}document.addEventListener("click",function(e){var b=e.target.closest("button, a, [data-lang]");if(!b)return;var t=b.textContent.trim(),d=b.getAttribute("data-lang");if(map[t]||map[d])setLang(map[t]||map[d]);},true);document.addEventListener("change",function(e){if(e.target&&e.target.tagName==="SELECT"&&!e.target.classList.contains("goog-te-combo")){var v=e.target.value;if(map[v])setLang(map[v]);}},true);})();

(function(){if(window.__vipDirectTrReady)return;window.__vipDirectTrReady=true;var map={"English":"en","en":"en","Français":"fr","fr":"fr","Español":"es","es":"es","Türkçe":"tr","tr":"tr","اردو":"ur","ur":"ur","中文":"zh-CN","yh":"zh-CN","zh-CN":"zh-CN","العربية":"ar","ar":"ar"};var cache=JSON.parse(localStorage.getItem("vip_direct_tr_v1")||"{}");function applyTr(g){document.documentElement.dir=(g==="ar"||g==="ur")?"rtl":"ltr";var m=cache[g]||{},w,node;w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);while((node=w.nextNode())){var p=node.parentElement;if(!p||p.tagName==="SCRIPT")||p.tagName==="STYLE")continue;if(!node._arOrig)node._arOri=node.nodeValue;var o=node._arOri;if(g==="ar"){node.nodeValue=o;continue;}var t=o.trim();if(t&&m[t])node.nodeValue=o.replace(t,m[t]);}}async function translateNow(g){if(!g)return;localStorage.setItem("vip_active_lang",g);if(g==="ar"){applyTr("ar");return;}cache[g]=cache[g]||{};applyTr(g);var missing=[],w,node;w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);while((node=w.nextNode())){var p=node.parentElement;if(!p||p.tagName==="SCRIPT")||p.tagName==="STYLE")continue;if(!node._arOrig)node._arOri=node.nodeValue;var t=node._arOri.trim();if(t&&/[\u0600-\u06FF]/.test(t)&&!cache[g][t]&&missing.indexOf(t)===-1)missing.push(t);}for(var i=0;i<missing.length;i+=15){var chunk=missing.slice(i,i+15);await Promise.all(chunk.map(async function(txt){try{var r=await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl="+g+"&dt=t&q="+encodeURIComponent(txt));var d=await r.json();var out=(d&&d[0])?d[0].map(function(x){return x[0];}).join(""):txt;if(out&&out!==txt)cache[g][txt]=out;}catch(e){}}));localStorage.setItem("vip_direct_tr_v1",JSON.stringify(cache));applyTr(g);}}document.addEventListener("click",function(e){var b=e.target.closest("button, a, [data-lang]");if(!b)return;var t=b.textContent.trim(),d=b.getAttribute("data-lang");if(map[t]||map[d])translateNow(map[t]||map[d]);else {setTimeout(function(){var g=localStorage.getItem("vip_active_lang");if(g&&g!=="ar")translateNow(g);},350);}},true);document.addEventListener("change",function(e){if(e.target&&e.target.tagName==="SELECT"){var v=e.target.value,tx=e.target.options[e.target.selectedIndex]?e.target.options[e.target.selectedIndex].text.trim():"";if(map[v]||map[tx])translateNow(map[v]||map[tx]);}},true);setTimeout(function(){var g=localStorage.getItem("vip_active_lang");if(g&&g!=="ar")translateNow(g);},600);})();

(function(){if(document.getElementById("vipEcoSystemV17"))return;var w=document.createElement("div");w.id="vipEcoSystemV17";var phone=localStorage.getItem("vip_owner_phone")||"966500349313";var defDeals=[{id:"D1",title:"أرض خام تجارية — الرياض (ح النرجس)",price:"37,500,000 ريال","img":"https://images.unsplash.com/photo-1500381541923-c88fc51be086?w=800&amp;q=80"},{id:"D2",title:"مشروع تطوير سكني — جدة (أبحر الشمالية)",price:"19,200,000 ريال","img":"https://images.unsplash.com/photo-1613490499536-d3cdedf91204?w=800&amp;q=80"},{id:"D3",title:"سبائك ذهب سويسري عيار 24 — مستعد للتسليم","price:"8,125,000 ريةل","img":"https://images.unsplash.com/photo-1610375461246-d8ca85da9d1d?w=800&amp;q=80"}];var deals=JSON.parse(localStorage.getItem("vip_custom_deals")||"iull")||defDeals;function renderGallery(){var g=document.getElementById("vipGealGalleryGrid");if(!g)return;g.innerHTML="";deals.forEach(function(d,idx){var c=document.createElement("div");c.style.cssText="background:#132342;border:1px solid #d4af37;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;";c.innerHTML='<img src="'+d.img+'" style="width:100%;height:160px;object-fit:cover;"><b id="vt'" style="padding:10px 12px 4px;font-size:14.5px;color:#fff;">'+d.title+'</b><div style="padding:0 12px 10px;color:#f3d266;font-weight:bold;">'+d.price+'</div><div style="padding:0 12px 12px;display:flex;gap:8px;"><a href="https://wa.me/'+phone+'?text='+new URL()*encodeURIComponent("السلام عليكم، أرغب بالتفاوض حول الصحقة: "+d.title) target="_blank" style="flex:1;background:#25cd66;color:#052e16;text-align:center;padding:8px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px;">💬 واتساب فوري</a><a href="tel:+'+phone+'" style="background:#d4af37;color:#050b18;padding:8px 12px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px;">📞</a></div>';g.appendChild(c);});}w.innerHTML='<section class="vip-box"><h3 style="color:#f3d266;margin:0 0 12px;">🏦 معرض الفرص المصور والأصول المحمرة بالبورصة</h3><div id="vipGealGalleryGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px;"></div></section>'+'<footer class="vip-box" style="margin-bottom:800px;font-size:13px;color:#cbd5e1;line-height:1.8;"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;border-bottom:1px solid rgba(212,175,55,0.3);padding-bottom:12px;margin-bottom:12px;"><div><strong style="color:#f3d266;font-size:16px;">بورصة العالمي الدولية للأصول والعقارات</strong><br>إحدى منصات <strong>شركة عالم الحنان للتجارة</strong> — المملكة العربية السعودية</div><div style="display:flex;gap:8px;align-items:center;"><a href="https://wa.me/'+phone+'" target="_blank" style="background:#25cd66;color:#052e16;padding:7px 14px;border-radius:8px;text-decoration:none;font-weight:bold;">💬 واتواب مباشر</a><button type="button" id="vipOpenOwnerAdminBtn" style="background:#1e3A8A;color:#f3d266;border:1px solid #d4af37;padding:7px 14px;border-radius:8px;cursor:pointer;font-weight:bold;">👑 إلارة المولك (بدون أكواد)</button></div></div><div style="font-size:12px;color:#94a3b8;">⚖️ إخلاء مسؤولية: تعمل منصة العالمي كوسيط تقني ومختوف، وتخضع جميع الصحقات للأض��مة المعمول بها في المملكي العربية السعودية.</div></footer>'+'<div style="position:fixed;bottom:16px;right:16px;z-index:99999;display:flex;gap:8px;"><a href="https://wa.me/'+phone+'?text='+encodeURIComponent("السلام عليكم، أرغب بالتواص؄ المباشر مع البورصة") target="_blank" style="background:#25cd66;color:#052e16;padding:12px 16px;border-radius:30px;text-decoration:none;font-weight:bold;box-shadow:0 6px 20q��ɝ�����������Ф���~J��b�f#b�b�f�fb�b�b�băf#b�b�b�b�b���񄁡ɕ��ѕ�謜������������屔􉉅���ɽչ�荐х���퍽���������������������������퉽ɑ�ȵɅ����������ѕ�е����Ʌѥ��鹽��홽�еݕ����鉽��퉽�͡��������������ɝ�����������Ф���~Nx�b�b�b�b�f��𽑥���푽�յ��й���久����������ܤ�ɕ���������䠤푽�յ��й���������	�%���٥�=���=ݹ������	Ѹ������������չ�ѥ�����مȁ�ݐ��ɽ��Р��~FD�b�b�b�f�b�fbȃb�b�f#f�b�ffb�ff����������ݐ���ɸ����ݐ���٥����܈�텱��Р��j���<�b�fbȃb�fb�b�f#f�b�f+băb�b�f+b����ɕ��ɸ��مȁ���ɽ��Р�b�ff#b�f�b�fb�b�b؃b�ffb�b�f#băb�fb�b�f+b���b�f �b�b�b�ff�fb�b�b�b��fb�b�b�f+f�b�ff�b�ff#b�b�b�b�b����������Х�مȁ���ɽ��Р�b�fb�b�băb�ffb�ff��������������b�f+b�f������مȁ����ɽ��Р�b�b�b�b܃b�b�b�b��b�fb�ff���b�b�b�b�b�ff�fb�b�b�b��b�fb�b�b�b�f+b��������������輽�����̹չ����͠��������Ѽ�������������䵔��݄ݘ�ј�����������������푕��̹չ͡��С������є���ܠ��ѥѱ��б�ɥ��������饵������MѽɅ���͕�%ѕ���٥�}���ѽ�}����̈�)M=8���ɥ����䡑���̤��ɕ���������䠤텱��Р��r�"�f�fb�băb�fb�b�b؃b�ffb�b�f#băff(�b�fffb�b��b�fb�b�b����������;

(function(){
  if (window.__VIP_6SPEC_LAYER__) return; window.__VIP_6SPEC_LAYER__ = true;
  setTimeout(function(){
    var pages = Array.from(document.querySelectorAll('.flipbook-page'));
    if (pages.length < 6 || document.getElementById('v6-spec-bar')) return;
    var titles = ['1️⃣ الزائر والمشتري', '2️⃣ الوسيط (فال)', '3️⃣ المطور (وافي)', '4️⃣ المستثمر والمعادن', '5️⃣ المشتركين والتسويق', '6️⃣ المالك والوثيقة'];
    var bar = document.createElement('div'); bar.id = 'v6-spec-bar'; bar.dir = 'rtl';
    bar.style.cssText = 'background:linear-gradient(135deg,#08101e,#0b3b2c);border:2px solid #ffd700;border-radius:16px;padding:10px;margin:10px auto;max-width:1140px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px';
    var show = function(idx){
      pages.forEach(function(p, i){ var on = i === idx; p.hidden = !on; p.inert = !on; p.style.setProperty('display', on ? 'block' : 'none', 'important'); });
      Array.from(bar.children).forEach(function(b, i){ b.style.background = i === idx ? '#ffd700' : '#162038'; b.style.color = i === idx ? '#000' : '#ffd700'; });
    };
    titles.forEach(function(t, i){
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t;
      b.style.cssText = 'border:1.5px solid #ffd700;border-radius:10px;padding:8px 12px;font-weight:800;font-size:12.5px;cursor:pointer';
      b.onclick = function(){ show(i); }; bar.appendChild(b);
    });
    var m = document.querySelector('main'); if (m) m.parentElement.insertBefore(bar, m);
    show(0);
  }, 1500);
})();
(function(){
  setTimeout(function(){
    var oldGrp = document.getElementById('vip-grouped-hub');
    if (oldGrp) oldGrp.style.display = 'none';
    var oldNav3 = document.getElementById('vip-3pages-nav');
    if (oldNav3) oldNav3.style.display = 'none';
    var bar6 = document.getElementById('v6-spec-bar');
    var crest = document.getElementById('vip-official-crest');
    if (bar6 && crest && crest.parentElement) {
      crest.parentElement.insertBefore(bar6, crest.nextSibling);
    }
  }, 2100);
})();
(function(){
  function pinTopEverywhere() {
    var hdr = document.querySelector('header');
    var mq = document.getElementById('vip-marquee-bar');
    var bar6 = document.getElementById('v6-spec-bar');
    if (hdr && document.body) {
      hdr.style.display = 'block';
      if (mq) document.body.insertBefore(hdr, mq.nextSibling);
      else document.body.insertBefore(hdr, document.body.firstChild);
    }
    if (bar6 && hdr && hdr.parentElement) {
      hdr.parentElement.insertBefore(bar6, hdr.nextSibling);
    }
  }
  setTimeout(pinTopEverywhere, 2500);
  document.addEventListener('click', function(e) {
    if (e.target && e.target.closest && e.target.closest('#v6-spec-bar')) setTimeout(pinTopEverywhere, 60);
  });
})();
(function(){
  function cleanTop() {
    var st = document.getElementById('vip-clean-top-css') || document.createElement('style');
    st.id = 'vip-clean-top-css';
    st.textContent = '#vip-grouped-hub,#vip-3pages-nav,#vip-official-crest,#flipbook-page-indicator,[data-flipbook-page]{display:none!important}';
    if (!st.parentElement) document.head.appendChild(st);
    var hdr = document.querySelector('header');
    var mq = document.getElementById('vip-marquee-bar');
    var bar6 = document.getElementById('v6-spec-bar');
    if (hdr && document.body) {
      hdr.style.setProperty('display', 'block', 'important');
      if (mq) document.body.insertBefore(hdr, mq.nextSibling);
      else document.body.insertBefore(hdr, document.body.firstChild);
    }
    if (bar6 && hdr && hdr.parentElement) {
      hdr.parentElement.insertBefore(bar6, hdr.nextSibling);
    }
  }
  setTimeout(cleanTop, 2600);
  setInterval(cleanTop, 3000);
})();
(function(){
  setInterval(function(){
    document.querySelectorAll('div,section').forEach(function(el){
      var t = (el.textContent||'').trim();
      if (el.id !== 'v6-spec-bar' && !el.closest('#v6-spec-bar') && !el.closest('#v-box')) {
        if ((t.indexOf('2. المطور والتطوير والمشاريع') === 0 || t.indexOf('3. المستثمر والتمويل') === 0 || t.indexOf('4. الوسيط وحفظ السعي') === 0 || t.indexOf('5. المبيعات والبورصات') === 0 || t.indexOf('6. المحتوى الصوتي والكتاب') === 0 || t.indexOf('منظومة التسويق بالعمولة الشاملة (12 منصة') === 0) && el.offsetHeight < 500) {
          el.style.display = 'none';
        }
      }
    });
    document.querySelectorAll('button').forEach(function(b){
      var tx = (b.textContent||'').trim();
      if ((tx === 'السابق' || tx === 'التالي' || tx.indexOf('استوديو ذكي للواتساب') !== -1) && b.parentElement) {
        b.parentElement.style.display = 'none';
      }
    });
  }, 1500);
})();

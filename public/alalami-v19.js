(function(){
  const bar = document.createElement('div');
  bar.style.cssText = 'background:#08101e;border-bottom:1.5px solid #d4af37;color:#fff;padding:7px;text-align:center;font-size:12px;direction:rtl';
  document.body.prepend(bar);
  setInterval(() => {
    const d = new Date();
    const h = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d);
    const g = d.toLocaleDateString('ar-SA',{day:'numeric',month:'long',year:'numeric'});
    bar.innerHTML = '🕰️ <b style="color:#ffd700">' + d.toLocaleTimeString('ar-SA') + '</b> | 📅 هجري: <b style="color:#ffd700">' + h + '</b> | 🗓️ ميلادي: <b style="color:#4ade80">' + g + '</b>';
  }, 1000);

  function tafqeet(n) {
    n = Math.floor(Number(n) || 0);
    if (!n) return 'صفر ريال سعودي';
    const o=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
    const t=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
    const h=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
    const sub = x => {
      let r = [];
      if (x >= 100) { r.push(h[Math.floor(x/100)]); x %= 100; }
      if (x >= 20) { const u=x%10, d=Math.floor(x/10); r.push(u ? o[u]+' و'+t[d] : t[d]); }
      else if (x > 0) r.push(o[x]);
      return r.join(' و');
    };
    let p=[], m=Math.floor(n/1e6); n%=1e6; let k=Math.floor(n/1e3); n%=1e3;
    if (m) p.push(m===1?'مليون':m===2?'مليونان':sub(m)+' مليون');
    if (k) p.push(k===1?'ألف':k===2?'ألفان':k<=10?sub(k)+' آلاف':sub(k)+' ألف');
    if (n) p.push(sub(n));
    return p.join(' و') + ' ريال سعودي فقط لا غير';
  }

  function openCalc() {
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.93);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:16px;width:100%;max-width:450px;color:#fff"><div style="display:flex;justify-content:space-between"><b style="color:#d4af37">🧮 حاسبة السعي والتفقيط VIP</b><button id="cx" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0"><input id="cp" type="number" value="2000000" placeholder="سعر الصفقة" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #d4af37"><input id="ca" type="number" value="0" placeholder="أو المساحة م²" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"><input id="cm" type="number" value="0" placeholder="سعر المتر" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"><input id="cb" type="number" value="2" placeholder="عدد السعاة" style="padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"></div><div id="cr" style="background:#050811;border:1px solid #d4af37;border-radius:10px;padding:10px;font-size:13px;line-height:1.7"></div></div>';
    document.body.appendChild(ov);
    const go = () => {
      const ar=Number(ov.querySelector('#ca').value), pm=Number(ov.querySelector('#cm').value);
      const tot=(ar>0&&pm>0)?ar*pm:Number(ov.querySelector('#cp').value||0);
      const br=Math.max(1,Number(ov.querySelector('#cb').value||1));
      const saei=Math.round(tot*0.025), plat=Math.round(saei*0.2), each=Math.round((saei-plat)/br);
      ov.querySelector('#cr').innerHTML = '💰 الصفقة: <b>'+tot.toLocaleString('ar-SA')+'</b> | 💎 السعي (2.5%): <b style="color:#ffd700">'+saei.toLocaleString('ar-SA')+' ريال</b><br>✍️ <span style="color:#fde68a">'+tafqeet(saei)+'</span><br>🏛️ المنصة: <b>'+plat.toLocaleString('ar-SA')+'</b> | 🤝 لكل ساعٍ ('+br+'): <b style="color:#38bdf8">'+each.toLocaleString('ar-SA')+' ريال</b>';
    };
    ov.querySelector('#cx').onclick = () => ov.remove();
    ov.querySelectorAll('input').forEach(i => i.oninput = go); go();
  }

  function openShare() {
    const clk = Number(localStorage.getItem('alalami_ref_clicks') || 0);
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(5,10,20,.93);display:flex;align-items:center;justify-content:center;padding:14px;direction:rtl';
    ov.innerHTML = '<div style="background:#0e1525;border:2px solid #d4af37;border-radius:18px;padding:16px;width:100%;max-width:450px;color:#fff"><div style="display:flex;justify-content:space-between"><b style="color:#d4af37">🚀 النشر الموحد وتحديث الحالة ('+clk+' زيارة)</b><button id="sx" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 10px">✕</button></div><select id="sst" style="width:100%;padding:8px;margin:8px 0;border-radius:8px;background:#162038;color:#ffd700;border:1px solid #d4af37"><option>🟢 متاح الآن</option><option>🟡 محجوز مبدئياً</option><option>🔴 تم البيع / الإغلاق</option></select><textarea id="stx" rows="3" placeholder="اكتب العرض أو الطلب هنا..." style="width:100%;padding:8px;border-radius:8px;background:#162038;color:#fff;border:1px solid #475569"></textarea><button id="scp" style="width:100%;margin-top:8px;background:#d4af37;color:#000;border:none;border-radius:8px;padding:10px;font-weight:bold;cursor:pointer">📋 نسخ المنشور المحمي + رابط التتبع لكل الشبكات</button></div>';
    document.body.appendChild(ov);
    ov.querySelector('#sx').onclick = () => ov.remove();
    ov.querySelector('#scp').onclick = () => {
      const link = location.origin + '/?ref=vip_' + Date.now().toString(36);
      const body = (ov.querySelector('#stx').value || 'فرصة حصرية على منصة العالمي VIP').replace(/(?:\+?966|0)?5\d{8}/g, '[🔒 محجب]');
      navigator.clipboard.writeText(ov.querySelector('#sst').value + '\n' + body + '\n🔒 للتفاصيل والتفاوض عبر منصة العالمي:\n' + link);
      alert('✅ تم النسخ مع رابط التتبع لحماية السعي! الصقه الآن في واتساب أو X أو تليجرام أو سناب.');
    };
  }

  if (new URL(location.href).searchParams.get('ref')) localStorage.setItem('alalami_ref_clicks', String(Number(localStorage.getItem('alalami_ref_clicks') || 0) + 1));

  setTimeout(() => {
    document.querySelectorAll('header div, header span, header img, header svg, [class*=brand]').forEach(el => {
      if (el.closest('#alalami-magic-orb, #alalami-magic-tray')) return;
      const r = el.getBoundingClientRect();
      if (r.top < 160 && r.width >= 24 && r.width <= 75 && r.height >= 24 && r.height <= 75 && el.children.length <= 1) {
        const bg = getComputedStyle(el).backgroundColor;
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
          el.style.background = 'radial-gradient(circle,#1e6b4b,#09261b)';
          el.style.border = '2px solid #ffd700';
          el.innerHTML = '<svg width="22" height="22" viewBox="0 0 64 64" fill="none"><path d="M10 46L6 20L21 31L32 14L43 31L58 20L54 46H10Z" fill="#FFD700"/><rect x="10" y="48" width="44" height="5" rx="2.5" fill="#FFD700"/></svg>';
        }
      }
    });
    const tray = document.getElementById('alalami-magic-tray');
    if (!tray || document.getElementById('v19-calc')) return;
    const b1 = document.createElement('button'); b1.id='v19-calc'; b1.type='button'; b1.className='alalami-pulse-btn'; b1.style.cssText='width:235px;padding:11px;border-radius:50px;border:2px solid #d4af37;color:#fff;font-weight:800;font-size:13px;cursor:pointer'; b1.textContent='🧮 حاسبة السعي والتفقيط'; b1.onclick=e=>{e.stopPropagation();openCalc()};
    const b2 = document.createElement('button'); b2.id='v19-pub'; b2.type='button'; b2.className='alalami-pulse-btn'; b2.style.cssText='width:235px;padding:11px;border-radius:50px;border:2px solid #d4af37;color:#fff;font-weight:800;font-size:13px;cursor:pointer'; b2.textContent='🚀 نشر وتحديث الحالة'; b2.onclick=e=>{e.stopPropagation();openShare()};
    tray.prepend(b1); tray.prepend(b2);
  }, 1000);
})();

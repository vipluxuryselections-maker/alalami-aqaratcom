(function () {
  if (window.__ALALAMI_V6__) return;
  window.__ALALAMI_V6__ = true;

  let speaking = false;
  const ss = window.speechSynthesis;
  const origSpeak = ss ? ss.speak.bind(ss) : null;
  const origCancel = ss ? ss.cancel.bind(ss) : null;

  const LANG_MAP = {
    "العربية": "ar",
    "English": "en",
    "Français": "fr",
    "Español": "es",
    "Türkçe": "tr",
    "اردو": "ur",
    "中文": "zh"
  };

  if (ss) {
    ss.getVoices();
    ss.onvoiceschanged = () => ss.getVoices();
  }

  function getLang() {
    const combo = document.querySelector("select.goog-te-combo");
    if (combo && combo.value) {
      const v = combo.value.toLowerCase();
      return v.startsWith("zh") ? "zh" : v.split("-")[0];
    }
    const m = document.cookie.match(/googtrans=\/[^\/]+\/([a-zA-Z-]+)/);
    if (m && m[1]) {
      const c = m[1].toLowerCase();
      return c.startsWith("zh") ? "zh" : c.split("-")[0];
    }
    const saved = localStorage.getItem("alalami_lang");
    if (saved) return saved;
    const hl = (document.documentElement.lang || "ar").toLowerCase();
    return hl.startsWith("zh") ? "zh" : hl.split("-")[0] || "ar";
  }

  function showStop(v) {
    let b = document.getElementById("alalami-kill-speech");
    if (!b) {
      b = document.createElement("button");
      b.id = "alalami-kill-speech";
      b.type = "button";
      b.style.cssText = "display:none;position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#dc2626;color:#fff;border:2px solid #fff;border-radius:999px;padding:12px 24px;font-weight:800;font-size:15px;box-shadow:0 8px 25px rgba(0,0,0,.5);cursor:pointer";
      b.textContent = "⏹ إيقاف الصوت فوراً | Stop Voice";
      b.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        killSpeech();
      }, true);
      document.body.appendChild(b);
    }
    b.style.display = v ? "block" : "none";
  }

  function killSpeech() {
    speaking = false;
    if (origCancel) {
      origCancel();
      setTimeout(origCancel, 60);
    }
    showStop(false);
    document.querySelectorAll("button,a,[role=button]").forEach((el) => {
      if (/⏹|إيقاف القراءة|Stop Reading/i.test(el.textContent || "")) {
        el.textContent = getLang() === "ar" ? "🔊 قراءة الصفحة" : "🔊 Read Page";
      }
    });
  }

  function extractActiveVisibleText() {
    const candidates = Array.from(
      document.querySelectorAll("section,article,[role='tabpanel'],.tab-pane,.page,.view,main>div,div[id]")
    ).filter((el) => {
      if (!el || el.id === "alalami-smart-modal" || el.id === "alalami-kill-speech") return false;
      if (el.closest("nav,aside,header,footer")) return false;
      const st = window.getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden" || st.opacity === "0") return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 200 && rect.height > 120 && rect.bottom > 0 && rect.top < window.innerHeight;
    });

    let bestEl = null;
    let bestScore = 0;
    candidates.forEach((el) => {
      const txt = (el.innerText || "").trim();
      if (txt.length < 30 || txt.length > 15000) return;
      const rect = el.getBoundingClientRect();
      const visibleH = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      const score = visibleH * rect.width;
      if (score > bestScore) {
        bestScore = score;
        bestEl = el;
      }
    });

    const target = bestEl || document.querySelector("main") || document.body;
    const clone = target.cloneNode(true);
    clone.querySelectorAll("nav,aside,header,footer,script,style,select,[hidden],[aria-hidden='true']").forEach((n) => n.remove());

    return (clone.innerText || "")
      .replace(/⏹ إيقاف الصوت فوراً \| Stop Voice/g, "")
      .replace(/📋 استيراد ذكي \(واتساب \/ صورة\)/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 3500);
  }

  document.addEventListener("click", function (e) {
    const el = e.target.closest("button,a,[role=button],option,[data-tab],[data-view],[data-page]");
    if (!el) return;
    const label = (el.textContent || "").trim();
    const code = LANG_MAP[label];
    if (code) {
      killSpeech();
      localStorage.setItem("alalami_lang", code);
      return;
    }
    if (!/قراءة الصفحة|إيقاف القراءة|Read Page|Stop Reading|إيقاف الصوت/i.test(label) && speaking) {
      killSpeech();
    }
  }, true);

  if (ss && origSpeak) {
    ss.speak = function (u) {
      if (speaking) {
        killSpeech();
        return;
      }
      const l = getLang();
      const bcpMap = { ar: "ar-SA", en: "en-US", fr: "fr-FR", es: "es-ES", tr: "tr-TR", ur: "ur-PK", zh: "zh-CN" };
      const bcp = bcpMap[l] || "ar-SA";
      u.lang = bcp;
      const prefix = bcp.split("-")[0].toLowerCase();
      const v = (ss.getVoices() || []).find((x) => x.lang && x.lang.toLowerCase().startsWith(prefix));
      u.voice = v || null;

      const activeTxt = extractActiveVisibleText();
      if (activeTxt) u.text = activeTxt;

      u.onstart = () => { speaking = true; showStop(true); };
      u.onend = () => killSpeech();
      u.onerror = () => killSpeech();

      speaking = true;
      showStop(true);
      origCancel();
      origSpeak(u);
    };
  }

  window.addEventListener("pointerdown", function (e) {
    const el = e.target.closest("button,a,[role=button]");
    if (!el) return;
    if (/قراءة الصفحة|إيقاف القراءة|Read Page|Stop Reading/i.test(el.textContent || "")) {
      if (speaking || (ss && ss.speaking)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        killSpeech();
      } else {
        setTimeout(() => {
          if (speaking) el.textContent = getLang() === "ar" ? "⏹ إيقاف القراءة" : "⏹ Stop Reading";
        }, 100);
      }
    }
  }, true);

  ["dragenter", "dragover", "drop", "paste", "copy"].forEach((ev) => {
    window.addEventListener(ev, function (e) {
      const m = document.getElementById("alalami-smart-modal");
      if (m && m.classList.contains("open") && m.contains(e.target)) {
        e.stopImmediatePropagation();
      }
    }, true);
  });

  function ui() {
    if (document.getElementById("alalami-smart-btn")) return;

    const btn = document.createElement("button");
    btn.id = "alalami-smart-btn";
    btn.type = "button";
    btn.style.cssText = "position:fixed;bottom:84px;left:16px;z-index:2147483646;background:linear-gradient(135deg,#0b3b2c,#146c43);color:#fff;border:2px solid #d4af37;border-radius:50px;padding:13px 20px;font-weight:800;font-size:14px;box-shadow:0 8px 25px rgba(0,0,0,.45);cursor:pointer";
    btn.textContent = "📋 استيراد ذكي (واتساب / صورة)";
    document.body.appendChild(btn);

    const modal = document.createElement("div");
    modal.id = "alalami-smart-modal";
    modal.style.cssText = "display:none;position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.75);align-items:center;justify-content:center;padding:14px;direction:rtl";

    const box = document.createElement("div");
    box.style.cssText = "background:#fff;color:#111;width:100%;max-width:660px;max-height:90vh;overflow-y:auto;border-radius:18px;border:2px solid #d4af37;padding:18px";

    const top = document.createElement("div");
    top.style.cssText = "display:flex;justify-content:space-between;align-items:center";
    const h = document.createElement("h3");
    h.style.cssText = "margin:0;color:#0b3b2c";
    h.textContent = "⚡ السحب والإفلات الذكي (واتساب + صور)";
    const cls = document.createElement("button");
    cls.type = "button";
    cls.textContent = "✕";
    cls.style.cssText = "border:none;background:#eee;border-radius:8px;padding:6px 12px;cursor:pointer;font-weight:bold";
    cls.onclick = () => { modal.style.display = "none"; modal.classList.remove("open"); };
    top.append(h, cls);

    const dz = document.createElement("div");
    dz.style.cssText = "border:2.5px dashed #146c43;background:#f4fbf7;border-radius:14px;padding:18px;text-align:center;cursor:pointer;margin:10px 0;font-weight:bold;color:#0b3b2c";
    dz.textContent = "🖼️ اسحب وأفلت صورة العرض أو النص هنا مباشرةً (أو اضغط لاختيار صورة)";

    const fi = document.createElement("input");
    fi.type = "file";
    fi.accept = "image/*";
    fi.style.display = "none";

    const st = document.createElement("div");
    st.style.cssText = "font-size:13px;color:#0b3b2c;font-weight:bold;margin:6px 0";

    const ta = document.createElement("textarea");
    ta.style.cssText = "width:100%;min-height:130px;border:1.5px solid #bbb;border-radius:12px;padding:12px;font-size:14px;box-sizing:border-box;user-select:text";
    ta.placeholder = "أو الصق هنا عروض وطلبات واتساب (Ctrl+V)...";

    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;margin-top:8px";
    const b1 = document.createElement("button");
    b1.type = "button";
    b1.textContent = "📋 لصق من الحافظة";
    b1.style.cssText = "background:#0b3b2c;color:#fff;border:none;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer";
    const b2 = document.createElement("button");
    b2.type = "button";
    b2.textContent = "🔍 تحليل وتعبئة الحقول";
    b2.style.cssText = "background:#b8860b;color:#fff;border:none;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer";

    const resDiv = document.createElement("div");
    row.append(b1, b2);
    box.append(top, dz, fi, st, ta, row, resDiv);
    modal.appendChild(box);
    document.body.appendChild(modal);

    btn.onclick = () => { modal.style.display = "flex"; modal.classList.add("open"); };
    dz.onclick = () => fi.click();

    async function scanImg(f) {
      if (!f) return;
      st.textContent = "⏳ جارٍ استخراج النص من الصورة...";
      try {
        const fd = new FormData();
        fd.append("file", f);

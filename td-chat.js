/* توب ديزاين — مساعد الموقع الذكي (سكربت مشترك لكل الصفحات)
   ملف واحد بيعمل الزرار العائم ولوحة الشات، ومحتاجش أي تعديل في صفحات الموقع غير سطر <script>.
   مفتاح الإيقاف السريع: خلي TD_CHAT_ENABLED = false تحت، أو افتح أي صفحة بـ ?chat=off. */
(function () {
  'use strict';

  /* ====== إعدادات ====== */
  var TD_CHAT_ENABLED = true;                                  /* مفتاح الإيقاف السريع */
  var API = 'https://td-assistant.muhammadalsadiqibrahim.workers.dev';
  var WA = '201017265996';
  var WA_SHOW = '01017265996';
  var BRAND = 'مساعد توب ديزاين';

  if (window.__tdChatLoaded) return;
  window.__tdChatLoaded = 1;

  /* إيقاف سريع: فلاج أو باراميتر أو تخزين محلي */
  var off = !TD_CHAT_ENABLED;
  try {
    if (/[?&]chat=off/.test(location.search)) { sessionStorage.setItem('td_chat_off', '1'); off = true; }
    if (/[?&]chat=on/.test(location.search)) { sessionStorage.removeItem('td_chat_off'); off = false; }
    if (sessionStorage.getItem('td_chat_off') === '1') off = true;
  } catch (e) {}
  if (off) return;

  var STORE = 'td_chat_v1';
  var state = { open: false, busy: false, msgs: [], greeted: false, leadShown: false, codes: [] };

  /* ====== ستايل ====== */
  var CSS = [
    '.tdc-fab{position:fixed;z-index:2147482600;right:16px;bottom:18px;display:flex;align-items:center;gap:9px;border:0;cursor:pointer;font:inherit;font-weight:800;font-size:14.5px;color:#fff;background:linear-gradient(180deg,#E9A31A,#C97C05);padding:12px 18px 12px 15px;border-radius:99px;box-shadow:0 10px 26px rgba(150,96,0,.34);transition:transform .16s ease,box-shadow .16s ease}',
    '.tdc-fab:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(150,96,0,.4)}',
    '.tdc-fab svg{width:22px;height:22px;flex:none}',
    '.tdc-fab .tdc-dot{position:absolute;top:-2px;right:-2px;width:11px;height:11px;border-radius:50%;background:#1faa59;border:2px solid #fff}',
    '@media(max-width:760px){.tdc-fab{right:12px;bottom:82px;padding:0;width:48px;height:48px;border-radius:50%;justify-content:center;box-shadow:0 8px 20px rgba(150,96,0,.28)}.tdc-fab .tdc-lbl{display:none}.tdc-fab svg{width:22px;height:22px}}',
    '.tdc-fab.tdc-hide{transform:translateY(150%) scale(.9);opacity:0;pointer-events:none}',
    '.tdc-panel{position:fixed;z-index:2147482601;right:16px;bottom:16px;width:378px;max-width:calc(100vw - 24px);height:min(620px,calc(100vh - 32px));background:#fffdf8;border:1px solid #eadfca;border-radius:18px;box-shadow:0 24px 60px rgba(40,28,8,.28);display:none;flex-direction:column;overflow:hidden;direction:rtl;font-family:inherit}',
    '.tdc-panel.tdc-on{display:flex}',
    '@media(max-width:760px){.tdc-panel{right:0;left:0;bottom:0;width:100%;max-width:100%;height:min(86vh,720px);border-radius:18px 18px 0 0;padding-bottom:env(safe-area-inset-bottom)}}',
    '.tdc-head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(180deg,#241d15,#1a1511);color:#fff}',
    '.tdc-head b{font-size:15px;display:block;line-height:1.3}',
    '.tdc-head small{font-size:11.5px;color:#d8cdb9;display:block}',
    '.tdc-ava{width:34px;height:34px;border-radius:50%;background:#E9A31A;color:#241d15;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:15px;flex:none}',
    '.tdc-x{margin-inline-start:auto;background:rgba(255,255,255,.12);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:17px;cursor:pointer;line-height:1}',
    '.tdc-body{flex:1;overflow-y:auto;padding:14px 12px 8px;display:flex;flex-direction:column;gap:9px;background:#fffdf8}',
    '.tdc-m{max-width:86%;padding:10px 13px;border-radius:15px;font-size:14px;line-height:1.75;white-space:pre-wrap;word-break:break-word}',
    '.tdc-m.bot{background:#f5efe1;color:#241d15;border-end-start-radius:5px;align-self:flex-start}',
    '.tdc-m.me{background:#241d15;color:#fff;border-end-end-radius:5px;align-self:flex-end}',
    '.tdc-m a{color:#a26200;font-weight:700}',
    '.tdc-chips{display:flex;flex-wrap:wrap;gap:6px;padding:2px 12px 8px}',
    '.tdc-chip{background:#fff;border:1px solid #e3d3ae;color:#6b4c07;font:inherit;font-size:12.5px;font-weight:700;padding:7px 12px;border-radius:99px;cursor:pointer}',
    '.tdc-chip:hover{background:#fdf3dd}',
    '.tdc-card{display:flex;gap:9px;align-items:center;background:#fff;border:1px solid #eadfca;border-radius:13px;padding:7px;margin:0 12px 7px;text-decoration:none;color:#241d15}',
    '.tdc-card img{width:56px;height:56px;border-radius:9px;object-fit:cover;background:#eee;flex:none}',
    '.tdc-card b{display:block;font-size:12.8px;line-height:1.45;font-weight:700}',
    '.tdc-card span{display:block;font-size:11px;color:#8a7b5f;direction:ltr;text-align:start}',
    '.tdc-card em{display:block;font-size:11.5px;color:#a26200;font-style:normal;font-weight:700;margin-top:2px}',
    '.tdc-lead{margin:2px 12px 8px;background:#fff;border:1.5px solid #e9d9b4;border-radius:14px;padding:12px}',
    '.tdc-lead p{margin:0 0 9px;font-size:13px;font-weight:700;color:#241d15}',
    '.tdc-lead input,.tdc-lead select{width:100%;box-sizing:border-box;border:1px solid #e0d3b6;border-radius:9px;padding:9px 11px;font:inherit;font-size:13.5px;margin-bottom:7px;background:#fffdf8;color:#241d15}',
    '.tdc-lead input:focus,.tdc-lead select:focus{outline:2px solid #E9A31A;border-color:#E9A31A}',
    '.tdc-lead .tdc-row{display:flex;gap:7px}.tdc-lead .tdc-row>*{flex:1}',
    '.tdc-btn{display:block;width:100%;border:0;border-radius:10px;padding:11px;font:inherit;font-weight:800;font-size:14px;cursor:pointer;background:#E9A31A;color:#241d15}',
    '.tdc-btn.wa{background:#1faa59;color:#fff;text-decoration:none;text-align:center;box-sizing:border-box}',
    '.tdc-err{color:#b3261e;font-size:12px;margin:4px 0 0}',
    '.tdc-foot{border-top:1px solid #efe4cd;padding:9px 10px;background:#fffdf8;display:flex;gap:7px;align-items:flex-end}',
    '.tdc-in{flex:1;border:1px solid #e0d3b6;border-radius:12px;padding:10px 12px;font:inherit;font-size:14px;resize:none;max-height:96px;background:#fff;color:#241d15;line-height:1.5}',
    '.tdc-in:focus{outline:2px solid #E9A31A;border-color:#E9A31A}',
    '.tdc-send{width:42px;height:42px;border-radius:50%;border:0;background:#241d15;color:#fff;cursor:pointer;font-size:17px;flex:none}',
    '.tdc-send:disabled{opacity:.45;cursor:default}',
    '.tdc-typing{display:flex;gap:4px;padding:11px 14px;background:#f5efe1;border-radius:15px;align-self:flex-start;width:auto}',
    '.tdc-typing i{width:7px;height:7px;border-radius:50%;background:#b9a67f;animation:tdcb 1s infinite}',
    '.tdc-typing i:nth-child(2){animation-delay:.15s}.tdc-typing i:nth-child(3){animation-delay:.3s}',
    '@keyframes tdcb{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}',
    '.tdc-wa-line{text-align:center;font-size:12px;color:#8a7b5f;padding:0 12px 10px}',
    '.tdc-wa-line a{color:#168a47;font-weight:800;text-decoration:none}',
    '@media(prefers-reduced-motion:reduce){.tdc-typing i{animation:none}.tdc-fab{transition:none}}'
  ].join('');

  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.9 9.9 0 0 1-3.2-.5L3 21l1.7-4.5A8.3 8.3 0 0 1 3.6 11.5a8.4 8.4 0 0 1 9-8.4 8.4 8.4 0 0 1 8.4 8.4z"/></svg>';

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function linkify(s) {
    return esc(s).replace(/(https?:\/\/[^\s]+)/g, function (u) {
      return '<a href="' + u + '" target="_blank" rel="noopener">' + u.replace(/^https?:\/\//, '') + '</a>';
    });
  }

  /* ====== بناء الواجهة ====== */
  var style = el('style'); style.textContent = CSS; document.head.appendChild(style);

  var fab = el('button', 'tdc-fab', ICON + '<span class="tdc-lbl">اسأل المساعد</span><i class="tdc-dot"></i>');
  fab.type = 'button';
  fab.setAttribute('aria-label', 'افتح مساعد توب ديزاين');
  document.body.appendChild(fab);

  var panel = el('div', 'tdc-panel');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.setAttribute('aria-label', BRAND);
  panel.innerHTML =
    '<div class="tdc-head"><div class="tdc-ava">ت</div><div><b>' + BRAND + '</b><small>رد فوري على أسئلتك</small></div>' +
    '<button class="tdc-x" type="button" aria-label="إغلاق">×</button></div>' +
    '<div class="tdc-body" id="tdcBody" aria-live="polite"></div>' +
    '<div class="tdc-chips" id="tdcChips"></div>' +
    '<div class="tdc-wa-line">محتاج تكلم حد؟ <a href="https://wa.me/' + WA + '?text=' + encodeURIComponent('أهلاً توب ديزاين، جاي من الموقع') + '" target="_blank" rel="noopener">واتساب ' + WA_SHOW + '</a></div>' +
    '<div class="tdc-foot"><textarea class="tdc-in" id="tdcIn" rows="1" placeholder="اكتب سؤالك هنا…" aria-label="رسالتك"></textarea>' +
    '<button class="tdc-send" id="tdcSend" type="button" aria-label="إرسال">➤</button></div>';
  document.body.appendChild(panel);

  var body = panel.querySelector('#tdcBody');
  var chipsBox = panel.querySelector('#tdcChips');
  var input = panel.querySelector('#tdcIn');
  var sendBtn = panel.querySelector('#tdcSend');

  var WELCOME = 'أهلاً بيك في توب ديزاين 👋\nأنا مساعد الورشة على الموقع. أقدر أفيدك في أسعار المطابخ والدريسنج، الخامات، مدة التنفيذ، الضمان، والتصميمات. تحب تسأل عن إيه؟';
  var START_CHIPS = ['سعر متر المطبخ كام؟', 'الدريسنج بكام؟', 'مدة التنفيذ قد إيه؟', 'بتشتغلوا فين؟'];

  function addMsg(role, text) {
    var m = el('div', 'tdc-m ' + (role === 'user' ? 'me' : 'bot'), linkify(text));
    body.appendChild(m);
    body.scrollTop = body.scrollHeight;
    state.msgs.push({ role: role === 'user' ? 'user' : 'assistant', text: text });
    save();
    return m;
  }
  function setChips(list) {
    chipsBox.innerHTML = '';
    (list || []).forEach(function (t) {
      var b = el('button', 'tdc-chip', esc(t));
      b.type = 'button';
      b.onclick = function () { send(t); };
      chipsBox.appendChild(b);
    });
  }
  function typing(on) {
    var t = body.querySelector('.tdc-typing');
    if (on && !t) {
      var d = el('div', 'tdc-typing', '<i></i><i></i><i></i>');
      body.appendChild(d); body.scrollTop = body.scrollHeight;
    } else if (!on && t) t.remove();
  }
  function addCards(cards) {
    (cards || []).forEach(function (c) {
      state.codes.push(c.code);
      var a = el('a', 'tdc-card');
      a.href = c.link; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = '<img src="' + esc(c.img) + '" alt="" loading="lazy" width="56" height="56">' +
        '<div><b>' + esc(c.title) + '</b><span>' + esc(c.code) + ' · ' + esc(c.section) + '</span><em>شوف التصميم ←</em></div>';
      body.appendChild(a);
    });
    body.scrollTop = body.scrollHeight;
  }

  function leadForm() {
    if (state.leadShown) return;
    state.leadShown = true;
    var f = el('div', 'tdc-lead');
    f.innerHTML =
      '<p>سيب بياناتك وحد يكلمك (مجانًا، من غير أي التزام):</p>' +
      '<input id="tdcName" type="text" placeholder="الاسم" autocomplete="name">' +
      '<input id="tdcPhone" type="tel" inputmode="numeric" placeholder="رقم الموبايل (01xxxxxxxxx)" autocomplete="tel">' +
      '<div class="tdc-row"><input id="tdcArea" type="text" placeholder="المنطقة / المحافظة">' +
      '<select id="tdcUnit"><option value="">نوع الوحدة</option><option>مطبخ</option><option>دريسنج روم</option><option>دولاب</option><option>غرفة نوم</option><option>ريسبشن</option><option>أثاث تاني</option></select></div>' +
      '<input id="tdcSize" type="text" placeholder="المقاس التقريبي (مثال: 3 متر)" inputmode="text">' +
      '<button class="tdc-btn" id="tdcLeadGo" type="button">ابعت البيانات</button>' +
      '<p class="tdc-err" id="tdcLeadErr" style="display:none"></p>';
    body.appendChild(f);
    body.scrollTop = body.scrollHeight;

    f.querySelector('#tdcLeadGo').onclick = function () {
      var name = f.querySelector('#tdcName').value.trim();
      var phone = f.querySelector('#tdcPhone').value.trim();
      var err = f.querySelector('#tdcLeadErr');
      err.style.display = 'none';
      if (name.length < 2) { err.textContent = 'اكتب اسمك الأول.'; err.style.display = 'block'; return; }
      if (!/^0?1[0125]\d{8}$/.test(phone.replace(/[^\d]/g, ''))) { err.textContent = 'الرقم مش مظبوط — اكتبه زي 01012345678.'; err.style.display = 'block'; return; }
      var btn = this; btn.disabled = true; btn.textContent = 'بيتبعت…';
      var payload = {
        name: name, phone: phone,
        area: f.querySelector('#tdcArea').value.trim(),
        unit: f.querySelector('#tdcUnit').value,
        size: f.querySelector('#tdcSize').value.trim(),
        codes: state.codes.slice(-5),
        page: location.pathname,
        chat: state.msgs.slice(-8).map(function (m) { return m.role + ': ' + m.text; }).join('\n')
      };
      fetch(API + '/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j.ok) throw new Error(j.error || 'fail');
          var waText = 'أهلاً توب ديزاين، جاي من الموقع.\nالاسم: ' + name + '\nالموبايل: ' + phone +
            (payload.area ? '\nالمنطقة: ' + payload.area : '') +
            (payload.unit ? '\nنوع الوحدة: ' + payload.unit : '') +
            (payload.size ? '\nالمقاس: ' + payload.size : '') +
            (payload.codes.length ? '\nتصميمات: ' + payload.codes.join('، ') : '');
          f.innerHTML = '<p>تم ✅ وصلنا بياناتك، وهنكلمك في أقرب وقت.</p>' +
            '<a class="tdc-btn wa" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(waText) + '" target="_blank" rel="noopener">كمل على واتساب دلوقتي</a>';
          body.scrollTop = body.scrollHeight;
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = 'ابعت البيانات';
          err.textContent = 'معلش، حصلت مشكلة في الإرسال. جرب تاني أو كلمنا على واتساب ' + WA_SHOW + '.';
          err.style.display = 'block';
        });
    };
  }

  function send(text) {
    text = (text || '').trim();
    if (!text || state.busy) return;
    state.busy = true; sendBtn.disabled = true;
    input.value = ''; input.style.height = 'auto';
    setChips([]);
    addMsg('user', text);
    typing(true);
    fetch(API + '/api/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ messages: state.msgs.slice(-8), page: location.pathname })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        typing(false);
        var j = res.j || {};
        var reply = j.reply || 'معلش، مقدرتش أرد دلوقتي. كلمنا على واتساب ' + WA_SHOW + '.';
        addMsg('assistant', reply);
        if (j.designs && j.designs.length) addCards(j.designs);
        if (j.chips && j.chips.length) setChips(j.chips);
        if (j.lead) leadForm();
        if (j.wa) {
          var a = el('a', 'tdc-btn wa', 'كمل على واتساب ' + WA_SHOW);
          a.href = j.waLink || ('https://wa.me/' + WA); a.target = '_blank'; a.rel = 'noopener';
          a.style.margin = '0 12px 8px';
          body.appendChild(a); body.scrollTop = body.scrollHeight;
        }
      })
      .catch(function () {
        typing(false);
        addMsg('assistant', 'معلش، النت قطع عندي. جرب تاني أو كلمنا على واتساب ' + WA_SHOW + '.');
      })
      .then(function () { state.busy = false; sendBtn.disabled = false; });
  }

  function save() {
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ msgs: state.msgs.slice(-20), codes: state.codes.slice(-8), leadShown: state.leadShown }));
    } catch (e) {}
  }
  function restore() {
    try {
      var s = JSON.parse(sessionStorage.getItem(STORE) || 'null');
      if (!s || !s.msgs || !s.msgs.length) return false;
      state.codes = s.codes || []; state.leadShown = !!s.leadShown;
      s.msgs.forEach(function (m) {
        var d = el('div', 'tdc-m ' + (m.role === 'user' ? 'me' : 'bot'), linkify(m.text));
        body.appendChild(d);
      });
      state.msgs = s.msgs.slice();
      body.scrollTop = body.scrollHeight;
      return true;
    } catch (e) { return false; }
  }

  function open() {
    if (state.open) return;
    state.open = true;
    panel.classList.add('tdc-on');
    fab.style.display = 'none';
    if (!state.msgs.length) {
      if (!restore()) { addMsg('assistant', WELCOME); setChips(START_CHIPS); }
    }
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 120);
  }
  function close() {
    state.open = false;
    panel.classList.remove('tdc-on');
    fab.style.display = '';
  }

  /* يختفي الزرار وقت النزول في الصفحة ويرجع لما تقف أو تطلع */
  (function () {
    var lastY = 0, idle = null;
    window.addEventListener('scroll', function () {
      if (state.open) return;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (y > lastY + 6 && y > 120) fab.classList.add('tdc-hide');
      else if (y < lastY - 6 || y <= 60) fab.classList.remove('tdc-hide');
      lastY = y;
      if (idle) clearTimeout(idle);
      idle = setTimeout(function () { if (!state.open) fab.classList.remove('tdc-hide'); }, 900);
    }, { passive: true });
  })();

  fab.onclick = open;
  panel.querySelector('.tdc-x').onclick = close;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && state.open) close(); });

  sendBtn.onclick = function () { send(input.value); };
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input.value); }
  });
  input.addEventListener('input', function () {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 96) + 'px';
  });

  window.TDChat = { open: open, close: close, off: function () { close(); fab.style.display = 'none'; } };

  /* فحص مفتاح الإيقاف من الوسيط (لو اتقفل، الزرار يختفي) */
  try {
    var cached = sessionStorage.getItem('td_chat_health');
    var when = parseInt(sessionStorage.getItem('td_chat_health_at') || '0', 10);
    if (cached && Date.now() - when < 5 * 60 * 1000) {
      if (cached === 'off') { fab.style.display = 'none'; window.__tdChatOff = 1; }
    } else {
      fetch(API + '/api/health').then(function (r) { return r.json(); }).then(function (j) {
        var v = j && j.chat ? 'on' : 'off';
        try { sessionStorage.setItem('td_chat_health', v); sessionStorage.setItem('td_chat_health_at', String(Date.now())); } catch (e) {}
        if (v === 'off') { fab.style.display = 'none'; window.__tdChatOff = 1; }
      }).catch(function () {});
    }
  } catch (e) {}
})();

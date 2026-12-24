/* MODULE core: namespace, language, formatting, icons. No screen code here. */
var EM = {};
(function (E) {
  E.S = { lang: 'hi', theme: 'khet', scale: 1, role: 'arhat', hints: true, chat: [], det: { k: 'today' }, sheet: null, kit: false, tour: -1, me: { f: 'f1', t: 't1' }, pending: null };
  E.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  E.L = function (hi, en) { return E.S.lang === 'hi' ? hi : en; };
  E.nm = function (o) { return o ? E.esc(E.L(o.hi, o.en)) : ''; };
  E.inr = function (x, d) { d = d || 0; var n = Number(x || 0); return (n < 0 ? '−' : '') + '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }); };
  E.num = function (x, d) { d = d == null ? 2 : d; return Number(x || 0).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }); };
  E.r2 = function (x) { return Math.round((Number(x) + 1e-9) * 100) / 100; };
  E.r5 = function (x) { return Math.round((Number(x) + 1e-12) * 1e5) / 1e5; };
  E.iso = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  E.today = function () { return E.iso(new Date()); };
  E.addDays = function (iso, n) { var p = iso.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return E.iso(d); };
  E.daysAgo = function (iso) { var p = iso.split('-'); var a = new Date(+p[0], +p[1] - 1, +p[2]); var t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((t - a) / 864e5); };
  var MH = ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'], ME = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  E.dstr = function (iso, yr) { var p = iso.split('-'); return +p[2] + ' ' + E.L(MH, ME)[+p[1] - 1] + (yr ? ' ' + p[0] : ''); };
  E.when = function (iso) { var n = E.daysAgo(iso); return n === 0 ? E.L('आज', 'Today') : n === 1 ? E.L('कल', 'Yesterday') : E.dstr(iso); };
  E.words = function (n) {
    n = Math.round(n); if (!n) return 'Zero';
    var a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'], b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    function two(x) { return x < 20 ? a[x] : b[Math.floor(x / 10)] + (x % 10 ? ' ' + a[x % 10] : ''); }
    function three(x) { return (x >= 100 ? a[Math.floor(x / 100)] + ' Hundred' + (x % 100 ? ' ' : '') : '') + (x % 100 ? two(x % 100) : ''); }
    var out = [], cr = Math.floor(n / 1e7), lk = Math.floor(n % 1e7 / 1e5), th = Math.floor(n % 1e5 / 1e3), r = n % 1e3;
    if (cr) out.push(three(cr) + ' Crore'); if (lk) out.push(two(lk) + ' Lakh'); if (th) out.push(two(th) + ' Thousand'); if (r) out.push(three(r));
    return out.join(' ');
  };
  E.ICONS = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    slip: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    bill: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    rupee: '<path d="M7 5h10M7 9h10M7 5c6 0 6 8 0 8l7 7"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    send: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    print: '<path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="9" rx="2"/><path d="M7 14h10v7H7z"/>',
    wa: '<path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 19z"/><path d="M9.5 9c0 3 2.5 5.5 5.5 5.5"/>',
    book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 8h6M9 12h6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>',
    cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    scale: '<path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0zM19 8l-2.5 6a3 3 0 0 0 5 0z"/>',
    sprout: '<path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 15c0-3 2.5-5 7-5 0 3-2.5 5-7 5z"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
    sound: '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
    cal: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    store: '<path d="M4 9l1.5-5h13L20 9M5 9v11h14V9M4 9h16M10 20v-6h4v6"/>',
    alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>'
  };
  E.ic = function (n) { return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (E.ICONS[n] || '') + '</svg>'; };
})(EM);

/* MODULE kit: the parts every trade is built from, and the shell that puts them on a screen.
   A trade pack (trades.js) supplies data and words; it never writes its own layout or colours. */
Object.assign(EM.ICONS, {
  cloth: '<path d="M4 5c3-2 5 2 8 0s5 2 8 0v13c-3 2-5-2-8 0s-5-2-8 0z"/><path d="M4 11c3-2 5 2 8 0s5 2 8 0"/>',
  tooth: '<path d="M8 3c-3 0-4 2.500-4 5 0 3 1.500 4 2 7 .400 3 .800 6 2.300 6 1.700 0 1.200-6 3.700-6s2 6 3.700 6c1.500 0 1.900-3 2.300-6 .500-3 2-4 2-7 0-2.500-1-5-4-5-2 0-2.500 1-4 1s-2-1-4-1z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'
});
(function (E) {
  var ic = E.ic, esc = E.esc, L = E.L, K = E.K = {};
  function at(o) { return Object.keys(o || {}).map(function (k) { return ' data-' + k + '="' + esc(o[k]) + '"'; }).join(''); }
  K.kpi = function (o) { return '<button class="kpi ' + (o.c || '') + '"' + at(o.d) + '><span>' + ic(o.i) + o.l + '</span><b>' + o.v + '</b><small>' + (o.s || '') + '</small></button>'; };
  K.job = function (o) { return '<button class="job ' + (o.pri ? 'pri' : '') + '"' + at(o.d) + '><i>' + ic(o.i) + '</i>' + o.l + '</button>'; };
  K.row = function (o) { return '<button class="row"' + at(o.d) + '><span class="n">' + o.n + '<small>' + (o.s || '') + '</small></span><span class="a ' + (o.c || '') + '">' + (o.a || '') + (o.as ? '<small>' + o.as + '</small>' : '') + '</span>' + (o.p != null ? '<span class="bar"><u class="' + (o.c || '') + '" style="width:' + o.p + '%"></u></span>' : '') + '</button>'; };
  K.tag = function (c, t, i) { return '<span class="tag ' + c + '">' + (i ? ic(i) : '') + t + '</span>'; };
  K.btn = function (t, d, c, i) { return '<button class="btn ' + (c || '') + '"' + at(d) + '>' + (i ? ic(i) : '') + t + '</button>'; };
  K.kv = function (l, v, c) { return '<div class="kv ' + (c || '') + '"><span>' + l + '</span><b>' + v + '</b></div>'; };
  K.chip = function (t, d, on) { return '<button class="chip ' + (on ? 'on' : '') + '" aria-pressed="' + !!on + '"' + at(d) + '>' + t + '</button>'; };
  K.note = function (t, info) { return '<div class="note ' + (info ? 'info' : '') + '">' + ic(info ? 'help' : 'alert') + '<span>' + t + '</span></div>'; };
  /* form lines: the label and its answer share one ruled line */
  K.ln = function (l, inner) { return '<div class="ln"><span>' + l + '</span>' + inner + '</div>'; };
  K.fld = function (l, f, v, num, ph) { return '<div class="ln"><label for="f-' + f + '">' + l + '</label><input class="inp ' + (num ? 'num' : '') + '" id="f-' + f + '" data-f="' + f + '"' + (num ? ' inputmode="decimal"' : '') + ' placeholder="' + esc(ph || '') + '" value="' + esc(v == null ? '' : v) + '"></div>'; };
  K.sel = function (l, f, v, opts) { return '<div class="ln"><label for="f-' + f + '">' + l + '</label><select class="inp" id="f-' + f + '" data-f="' + f + '">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>'; };
  /* what is already decided, in one line; opens only when it must change */
  K.more = function (open, said, inner) { return '<button type="button" class="more" data-a="more" aria-expanded="' + !!open + '"><b>' + said + '</b><u>' + (open ? L('बंद करें', 'Close') : L('बदलें', 'Change')) + '</u></button>' + (open ? inner : ''); };
  /* ledger table. cells: date, particulars, two number columns, state */
  K.lh = function (c) { return '<div class="lh"><span>' + c[0] + '</span><span>' + c[1] + '</span><span class="num w">' + c[2] + '</span><span class="num w">' + c[3] + '</span><span class="num">' + c[4] + '</span></div>'; };
  K.lr = function (o) { return '<button class="lr ' + (o.on ? 'on' : '') + '"' + at(o.d) + '><span class="dt">' + o.dt + '</span><span><b>' + o.n + '</b><small>' + (o.s || '') + '</small>' + (o.nw ? '<small class="nw">' + o.nw + '</small>' : '') + '</span><span class="num w">' + (o.a || '') + '</span><span class="num w">' + (o.b || '') + '</span><span class="num ' + (o.c || '') + '">' + (o.st || '') + '</span></button>'; };
  /* khata: two facing sides. side: {t, c, rows: [{n, s, a, d}], f} */
  K.khata = function (l, r) { return '<div class="khata">' + [l, r].map(function (x) { return '<div><h5>' + x.t + '</h5>' + x.rows.map(function (q) { var g = q.d ? 'button' : 'div'; return '<' + g + ' class="kl"' + at(q.d) + '><span>' + q.n + (q.s ? '<small>' + q.s + '</small>' : '') + '</span><b>' + q.a + '</b></' + g + '>'; }).join('') + '<div class="kf ' + (x.c || '') + '"><span>' + L('जोड़', 'Total') + '</span><span>' + x.f + '</span></div></div>'; }).join('') + '</div>'; };
  K.dh = function (i, t, s, x) { return '<div class="dh"><i>' + ic(i) + '</i><div><h4>' + t + '</h4><small>' + (s || '') + '</small></div>' + (x ? '<button class="x" data-a="home" aria-label="close">' + ic('x') + '</button>' : '') + '</div>'; };
  K.sec = function (t, r) { return '<div class="sec"><span>' + t + '</span>' + (r || '') + '</div>'; };
  K.sheet = function (o) { return '<div class="scrim" data-a="scrim"><div class="sheet" role="dialog" aria-modal="true" aria-label="' + o.t + '"><div class="sh"><i>' + ic(o.i) + '</i><h3>' + o.t + '<small>' + (o.s || '') + '</small></h3><button class="x" data-a="close" aria-label="close">' + ic('x') + '</button></div><div class="sb">' + o.b + '</div>' + (o.f ? '<div class="sf">' + o.f + '</div>' : '') + '</div></div>'; };
  K.steps = function (n, of) { var s = ''; for (var i = 0; i < of; i++) s += '<u class="' + (i <= n ? 'on' : '') + '"></u>'; return '<div class="stat">' + s + '</div>'; };

  /* The shell. pack: see trades.js. host: element. opt: {firm, lang, theme, wire} */
  E.mount = function (pack, host, opt) {
    var key = 'easyly-demo-' + pack.id + '-2', st = { role: pack.roles[0][0], det: null, sheet: null, say: '', draft: null }, db = null;
    try { db = JSON.parse(localStorage.getItem(key)); } catch (e) { }
    if (!db || db.day !== E.today()) db = pack.data();
    var x = { db: db, st: st, go: draw, toast: toast, reset: function () { x.db = pack.data(); st.det = st.sheet = st.draft = null; draw(); } };
    E.S.lang = opt.lang || 'hi';
    host.innerHTML = '<div class="em"></div>'; var r = host.firstChild, last;
    function draw() {
      var keep = {}; ['.msgs', '.det', '.sb', '.solo'].forEach(function (q) { var e = r.querySelector(q); if (e) keep[q] = e.scrollTop; });
      var foc = document.activeElement && r.contains(document.activeElement) ? document.activeElement.id : '';
      r.className = 'em' + (opt.wire ? ' wire' : ''); r.dataset.theme = opt.theme || 'light'; r.lang = E.S.lang;
      var f = opt.firm ? esc(opt.firm) : L(pack.firm.hi, pack.firm.en), solo = pack.solo[st.role];
      var h = '<div class="top"><span class="logo">' + ic(pack.icon) + '</span><div class="firm"><b>' + f + '</b><small>' + L(pack.firm.phi, pack.firm.pen) + '</small></div><div class="seg">' + pack.roles.map(function (q) { return '<button class="' + (st.role === q[0] ? 'on' : '') + '" data-a="role" data-r="' + q[0] + '">' + ic(q[1]) + L(q[2], q[3]) + '</button>'; }).join('') + '</div><div class="seg"><button class="' + (E.S.lang === 'hi' ? 'on' : '') + '" data-a="lang" data-l="hi">हिं</button><button class="' + (E.S.lang === 'en' ? 'on' : '') + '" data-a="lang" data-l="en">EN</button></div></div>';
      if (solo) h += '<div class="solo"><div>' + solo(x) + '</div></div>';
      else {
        h += '<div class="kpis">' + pack.kpis(x).map(K.kpi).join('') + '</div><div class="split"><div class="pane chat"><div class="msgs">' + pack.main(x) + '</div><div class="dock">' + pack.jobs(x).map(K.job).join('') + '</div>'
          + (pack.say ? '<form class="comp"><input id="say" data-say aria-label="' + L('बोलें या लिखें', 'Say or type') + '" placeholder="' + esc(L(pack.say.hi, pack.say.en)) + '" value="' + esc(st.say) + '"><button class="rbtn go" aria-label="' + L('भेजें', 'Send') + '">' + ic('send') + '</button></form>' : '')
          + '<div class="fine">' + L('नमूना: सब नाम और आंकड़े बनावटी हैं। कोई संदेश नहीं जाता।', 'Sample: every name and number is made up. No message is sent.') + '</div></div><div class="pane det">' + pack.det(x) + '</div></div>';
      }
      h += '<div id="sh">' + (st.sheet ? K.sheet(pack.sheets[st.sheet.k](x, st.sheet)) : '') + '</div><div id="toast" role="status"></div>';
      r.innerHTML = h;
      Object.keys(keep).forEach(function (q) { var e = r.querySelector(q); if (e && !(q === '.sb' && last !== (st.sheet && st.sheet.k))) e.scrollTop = keep[q]; });
      last = st.sheet && st.sheet.k;
      if (foc) { var e = document.getElementById(foc); if (e) e.focus({ preventScroll: true }); }
      try { localStorage.setItem(key, JSON.stringify(x.db)); } catch (e) { }
    }
    function toast(t) { var o = r.querySelector('#toast'); o.innerHTML = '<div class="toast">' + ic('check') + t + '</div>'; clearTimeout(toast.t); toast.t = setTimeout(function () { o.innerHTML = ''; }, 2400); }
    r.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a, d = b.dataset;
      if (a === 'scrim') { if (ev.target === b) { st.sheet = null; draw(); } return; }
      if (a === 'role') { st.role = d.r; st.sheet = null; st.det = null; }
      else if (a === 'lang') { E.S.lang = d.l; if (opt.onlang) opt.onlang(d.l); }
      else if (a === 'more') { var w = st.sheet || st.p; w.mo = !w.mo; }
      else if (a === 'home') st.det = null;
      else if (a === 'close') st.sheet = null;
      else if (a === 'det') { st.det = d.id; st.sheet = null; }
      else if (a === 'open') st.sheet = Object.assign({ k: d.s, id: d.id }, pack.init && pack.init[d.s] ? pack.init[d.s](x, d) : {});
      else if (a === 'set') { st.sheet[d.k] = d.v; }
      else { var m = pack.act[a](x, d); draw(); if (m) toast(m); return; }
      draw(); if (a === 'det' && innerWidth <= 700) { var p = r.querySelector('.det'); if (p) p.scrollIntoView({ block: 'start' }); }
    });
    r.addEventListener('input', function (ev) { var t = ev.target; var g = st.sheet || st.p; if (t.dataset.f && g) { g[t.dataset.f] = t.value; if (st.sheet && pack.live && !/SELECT/.test(t.tagName)) { var o = r.querySelector('[data-live]'); if (o) o.innerHTML = pack.live(x, st.sheet); } } if ('say' in t.dataset) st.say = t.value; });
    r.addEventListener('change', function (ev) { if (ev.target.tagName === 'SELECT') draw(); });
    r.addEventListener('submit', function (ev) { ev.preventDefault(); if (!st.say.trim()) return; pack.act.say(x, st.say); st.say = ''; draw(); var m = r.querySelector('.msgs'); m.scrollTop = 0; });
    r.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && st.sheet) { st.sheet = null; draw(); } });
    x.opt = function (o) { Object.assign(opt, o); if (o.lang) E.S.lang = o.lang; draw(); };
    draw(); return x;
  };
})(EM);

/* What the design system exports. Each part returns an HTML string; values you did not write yourself must go through Easyly.esc. */
(function (E) {
  var K = E.K;
  window.Easyly = { Khata: K.khata, Numbers: function (a) { return '<div class="kpis">' + a.map(K.kpi).join('') + '</div>'; }, LedgerHead: K.lh, LedgerLine: K.lr, FormLine: K.fld, FormSelect: K.sel, FormRow: K.ln, FoldedLine: K.more, Choice: K.chip, JobButton: K.job, Button: K.btn, Pair: K.kv, Popup: K.sheet, Status: K.tag, Note: K.note, esc: E.esc, setLanguage: function (l) { E.S.lang = l; } };
})(EM);

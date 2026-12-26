/* MonthlyETFs.com sticky header on every page: logo + search + Go PRO (same layout as TopDividendETFs.com).
   Each page loads it right after its own <header> with <script src="/site-search.js"></script>,
   and it swaps that header for this bar. Pages that only get it late (pro-ads.js) still work.
   Search: monthly ETFs (live sheet), guides (read from /blog) and site pages. */
(function () {
  if (window.__wxSearch) return; window.__wxSearch = true;
  var CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSscSF78pEGxi9Lcx2YHZjHHAkyy75b5Icb6A8nK2aehtmEq-xgpFPA7sQdkmZYKjkUdrtPL1SdMm62/pub?output=csv';
  var PAGES = [
    ["Monthly ETF Rankings", "/", "The full list of monthly dividend ETFs", "📊", "home homepage list rankings"],
    ["All Monthly Dividend ETFs", "/all-monthly-dividend-etfs", "Every fund, ranked by yield", "💰", "full list all directory"],
    ["Monthly Dividend Calendar", "/monthly-dividend-etf-calendar-2026", "When each ETF pays in 2026", "🗓️", "dates payout schedule ex-dividend"],
    ["Top 10 Highest Yield Monthly ETFs", "/top-10-highest-yield-monthly-etfs-2026", "The biggest monthly payers", "🏅", "best high yield top"],
    ["Best ETFs for Monthly Income", "/best-etfs-for-monthly-income-2026", "Build reliable monthly dividends", "🌱", "income portfolio beginner"],
    ["Blog and Guides", "/blog", "Fund deep dives and income guides", "📰", "articles posts news"],
    ["How This List Is Built", "/methodology", "Our data and method", "🎓", "methodology how data sources"],
    ["FAQ", "/faq", "Common questions about monthly dividend ETFs", "❓", "help questions answers"],
    ["Advertise With Us", "/advertise", "Sponsor MonthlyETFs.com", "📣", "advertising ads sponsor sponsorship contact media kit partner"],
    ["TopDividendETFsPRO", "https://topdividendetfspro.com/", "Premium ETF terminal", "🏆", "pro premium terminal screener login log in sign in subscribe membership upgrade"]
  ];
  var QUICK = [
    ["All Monthly Dividend ETFs", "/all-monthly-dividend-etfs", "Every fund, ranked by yield", "💰", "full list all directory"],
    ["Monthly Dividend Calendar", "/monthly-dividend-etf-calendar-2026", "When each ETF pays in 2026", "🗓️", "dates payout schedule ex-dividend"],
    ["Top 10 Highest Yield Monthly ETFs", "/top-10-highest-yield-monthly-etfs-2026", "The biggest monthly payers", "🏅", "best high yield top"],
    ["Blog and Guides", "/blog", "Fund deep dives and income guides", "📰", "articles posts news"],
    ["TopDividendETFsPRO", "https://topdividendetfspro.com/", "Premium ETF terminal", "🏆", "pro premium terminal screener login log in sign in subscribe membership upgrade"]
  ];
  var PRO = 'https://topdividendetfspro.com/';

  var css = [
    'html,body{overflow-x:clip!important}',
    'header.nxh,header.nxh *{box-sizing:border-box}',
    'header.nxh{position:sticky;top:0;z-index:100000;display:block;width:100%;height:auto;min-height:0;margin:0;padding:0;border:0;cursor:auto;text-align:left;line-height:1.2;color:#fff;background:#30776C;background-image:none;box-shadow:0 2px 10px rgba(0,0,0,.18);font-family:Lato,"Segoe UI",Roboto,Arial,sans-serif}',
    '.nxh .nxh-in{max-width:1240px;margin:0 auto;padding:6px 20px;display:flex;align-items:center;gap:17px}',
    '.nxh .nxh-logo{flex:none;display:flex;align-items:center;margin:0;padding:0;border:0;text-decoration:none}',
    '.nxh .nxh-logo img{display:block;height:44px;width:auto;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none}',
    '.nxh .nxh-search{position:relative;flex:1;min-width:0;max-width:500px;margin:0 auto}',
    '.nxh .nxh-box{display:flex;align-items:center;gap:10px;background:#fff;border-radius:10px;padding:0 11px;height:37px;margin:0;border:2px solid transparent;transition:border-color .15s,box-shadow .15s;cursor:text}',
    '.nxh .nxh-box:focus-within{border-color:#FFD700;box-shadow:0 0 0 4px rgba(255,215,0,.25)}',
    '.nxh .nxh-box svg{flex-shrink:0;width:20px;height:20px;color:#30776C}',
    '.nxh .nxh-box input{flex:1;min-width:0;width:auto;height:auto;margin:0;padding:0;border:0;outline:0;border-radius:0;box-shadow:none;background:transparent;font:inherit;font-size:14px;color:#16463f;-webkit-appearance:none;appearance:none}',
    '.nxh .nxh-box input::placeholder{color:#7b8a86}',
    '.nxh .nxh-box input::-webkit-search-cancel-button{-webkit-appearance:none}',
    '.nxh .nxh-box kbd{font:700 12px/1 inherit;color:#5b6b67;border:1px solid #cfd8d5;border-radius:6px;padding:4px 7px;background:#f4f7f6}',
    '.nxh .nxh-pro{flex:none;margin:0;padding:8px 15px;background:linear-gradient(135deg,#FFD700,#FFA500);color:#16463f;font-weight:900;font-size:13.3px;letter-spacing:normal;text-transform:none;border:2px solid #FF8C00;border-radius:10px;text-decoration:none;white-space:nowrap;box-shadow:none;transition:transform .15s}',
    '.nxh .nxh-pro:hover{transform:translateY(-1px)}',
    '.nxh .nxh-dd{position:absolute;left:0;right:0;top:calc(100% + 8px);background:#fff;border-radius:14px;box-shadow:0 18px 50px rgba(0,20,45,.3);border:1px solid #dfe5ea;padding:6px;max-height:min(70vh,560px);overflow-y:auto;display:none;text-align:left}',
    '.nxh .nxh-dd.on{display:block}',
    '.nxh .nxh-h{font-size:11px;font-weight:900;letter-spacing:1px;text-transform:uppercase;color:#6b7c8a;padding:8px 10px 4px}',
    '.nxh .nxh-o{display:flex;align-items:center;gap:10px;margin:0;padding:8px 10px;border:0;border-radius:8px;text-decoration:none;color:#16463f;cursor:pointer}',
    '.nxh .nxh-o.act,.nxh .nxh-o:hover{background:#EEF6F4}',
    '.nxh .nxh-t{flex:none;min-width:58px;text-align:center;background:#30776C;color:#fff;font-weight:900;font-size:12.5px;border-radius:6px;padding:4px 6px}',
    '.nxh .nxh-ic{flex:none;width:34px;height:34px;border-radius:9px;display:grid;place-items:center;font-size:16px;background:#EEF6F4}',
    '.nxh .nxh-m{flex:1;min-width:0;line-height:1.25}',
    '.nxh .nxh-m b{display:block;font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.nxh .nxh-m small{display:block;font-size:12px;color:#66788a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.nxh .nxh-m mark{background:#ffe9a8;color:inherit;padding:0;border-radius:2px}',
    '.nxh .nxh-y{flex:none;font-size:12px;font-weight:900;color:#1e8449;background:#e8f6ee;border-radius:6px;padding:3px 8px;white-space:nowrap}',
    '.nxh .nxh-n{padding:12px 10px;font-size:13.5px;color:#66788a}',
    '@media(max-width:760px){',
    ' .nxh .nxh-in{flex-wrap:wrap;gap:8px 10px;padding:8px 14px 10px}',
    ' .nxh .nxh-logo{flex:1;min-width:0}',
    ' .nxh .nxh-logo img{height:38px}',
    ' .nxh .nxh-pro{padding:7px 12px;font-size:12.5px}',
    ' .nxh .nxh-search{order:3;flex-basis:100%;max-width:none}',
    ' .nxh .nxh-box{height:38px}.nxh .nxh-box input{font-size:16px}.nxh .nxh-box kbd{display:none}',
    '}',
    '@media print{header.nxh{display:none!important}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'nxh-css'; st.textContent = css; document.head.appendChild(st);

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  function build() {
    if (document.getElementById('nxHead')) return;
    var hd = el('header', 'nxh'); hd.id = 'nxHead';
    hd.innerHTML = '<div class="nxh-in"><a class="nxh-logo" href="/" aria-label="MonthlyETFs.com home"><img src="/monthlyetfs-logo.png" alt="MonthlyETFs.com" width="680" height="163" decoding="async"></a>' +
      '<div class="nxh-search" role="search"><label class="nxh-box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>' +
      '<input id="nxQ" type="search" placeholder="Search monthly ETFs, tickers or guides. Try JEPI or Blog" autocomplete="off" spellcheck="false" aria-label="Search MonthlyETFs.com" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="nxR"><kbd>/</kbd></label>' +
      '<div class="nxh-dd" id="nxR" role="listbox" aria-label="Search results"></div></div>' +
      '<a class="nxh-pro" href="' + PRO + '" title="Top Dividend ETFs PRO">Go PRO! \uD83C\uDFC6</a></div>';
    /* swap the page's own top header for this bar; a header that carries its own controls stays, just below */
    var old = document.querySelector('body header');
    if (old && !old.closest('article,main,section')) {
      if (old.querySelector('button,nav,input,select')) old.style.position = 'static';
      else old.parentNode.removeChild(old);
    }
    document.body.insertBefore(hd, document.body.firstChild);   // full width, above any page wrapper
    var q = document.getElementById('nxQ');
    if (matchMedia('(max-width:760px)').matches) q.placeholder = 'Search monthly ETFs or guides';

    /* keep other sticky bars (table heads, filters) from hiding under the header */
    function offsetSticky() {
      var h = hd.offsetHeight;
      [].forEach.call(document.querySelectorAll('body *'), function (e) {
        if (hd.contains(e)) return;
        var cs = getComputedStyle(e);
        if (cs.position === 'sticky' && (cs.top === '0px' || e.dataset.nxTop)) {
          for (var p = e.parentElement; p && p !== document.body; p = p.parentElement) { var o = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(o.overflowX + o.overflowY)) return; }
          e.dataset.nxTop = 1; e.style.top = h + 'px';
        }
      });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', offsetSticky); else offsetSticky();
    window.addEventListener('load', offsetSticky);
    window.addEventListener('resize', offsetSticky);
    wire(q, document.getElementById('nxR'));
  }

  /* ---------- data ---------- */
  var funds = null, guides = null, loading = false, waiters = [];
  function parseCSV(t) {
    var rows = [], row = [], f = '', q = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f.trim()); f = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f.trim()); f = ''; if (row.length > 1) rows.push(row); row = []; }
      else f += c;
    }
    row.push(f.trim()); if (row.length > 1) rows.push(row);
    return rows;
  }
  function cacheGet(k) { try { var v = JSON.parse(sessionStorage.getItem(k) || 'null'); return v && Date.now() - v.t < 36e5 ? v.d : null; } catch (e) { return null; } }
  function cacheSet(k, d) { try { sessionStorage.setItem(k, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} }
  function fromTable() {
    var out = [];
    [].forEach.call(document.querySelectorAll('#etfBody tr'), function (tr) {
      var td = tr.children; if (td.length >= 3 && /^[A-Z0-9.\-]{1,8}$/i.test(td[0].textContent.trim())) out.push([td[0].textContent.trim(), td[1].textContent.trim(), td[2].textContent.trim()]);
    });
    return out;
  }
  function load(cb) {
    if (funds && guides) return cb();
    waiters.push(cb); if (loading) return; loading = true;
    funds = cacheGet('nxFunds'); guides = cacheGet('nxGuides');
    var left = 2, done = function () { if (--left) return; loading = false; var w = waiters; waiters = []; w.forEach(function (x) { x(); }); };
    if (funds) done(); else {
      var here = fromTable();
      if (here.length > 20) { funds = here; cacheSet('nxFunds', funds); done(); }
      else fetch(CSV + (CSV.indexOf('?') > -1 ? '&' : '?') + 't=' + Date.now()).then(function (r) { return r.text(); }).then(function (t) {
        funds = parseCSV(t).slice(1).filter(function (c) { return /^[A-Z0-9.\-]{1,8}$/i.test(c[0] || ''); }).map(function (c) { return [c[0], c[1] || '', c[2] || '']; });
        cacheSet('nxFunds', funds);
      }).catch(function () { funds = []; }).then(done);
    }
    if (guides) done(); else fetch('/blog').then(function (r) { return r.text(); }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), seen = {};
      guides = [].map.call(doc.querySelectorAll('a.post-card'), function (a) { var h = a.querySelector('h2'); return [h ? h.textContent.trim() : '', a.getAttribute('href')]; }).filter(function (g) { if (!g[0] || !g[1] || seen[g[1]]) return false; seen[g[1]] = 1; return true; });
      cacheSet('nxGuides', guides);
    }).catch(function () { guides = []; }).then(done);
  }

  /* ---------- suggestions ---------- */
  function wire(q, box) {
    var opts = [], act = -1;
    function close() { box.classList.remove('on'); q.setAttribute('aria-expanded', 'false'); act = -1; }
    function hl(node, text, s) {
      var i = text.toLowerCase().indexOf(s);
      if (i < 0 || !s) { node.textContent = text; return; }
      node.appendChild(document.createTextNode(text.slice(0, i))); node.appendChild(el('mark', null, text.slice(i, i + s.length))); node.appendChild(document.createTextNode(text.slice(i + s.length)));
    }
    function opt(href, i) { var a = el('a', 'nxh-o'); a.href = href; a.id = 'nxh-o' + i; a.setAttribute('role', 'option'); a.addEventListener('mousedown', function (e) { e.preventDefault(); }); return a; }
    function pageRow(p, i, s) { var a = opt(p[1], i); if (p[3]) a.appendChild(el('span', 'nxh-ic', p[3])); var m = el('span', 'nxh-m'), b = el('b'); hl(b, p[0], s || ''); m.appendChild(b); if (p[2]) m.appendChild(el('small', null, p[2])); a.appendChild(m); return a; }
    function render() {
      var raw = q.value.trim(), s = raw.toLowerCase().replace(/^\$/, '');
      box.innerHTML = ''; opts = []; act = -1;
      var n = 0;
      if (!s) {   // empty box: quick links
        if (document.activeElement !== q) return close();
        box.appendChild(el('div', 'nxh-h', 'Quick links'));
        QUICK.forEach(function (p) { var a = pageRow(p, n++); box.appendChild(a); opts.push(a); });
        box.classList.add('on'); q.setAttribute('aria-expanded', 'true'); return;
      }
      var words = s.split(/\s+/);
      var F = (funds || []).map(function (f) {
        var t = f[0].toLowerCase(), nm = f[1].toLowerCase();
        var sc = t === s ? 100 : t.indexOf(s) === 0 ? 90 : nm.split(/[^a-z0-9]+/).some(function (w) { return w.indexOf(s) === 0; }) ? 70 : t.indexOf(s) >= 0 ? 60 : words.every(function (w) { return nm.indexOf(w) >= 0; }) ? 50 : 0;
        return [f, sc];
      }).filter(function (x) { return x[1]; }).sort(function (a, b) { return b[1] - a[1] || (parseFloat(b[0][2]) || 0) - (parseFloat(a[0][2]) || 0); }).slice(0, 6);
      var G = (guides || []).filter(function (g) { var t = g[0].toLowerCase(); return words.every(function (w) { return t.indexOf(w) >= 0; }); }).slice(0, 5);
      var P = PAGES.filter(function (p) { var t = (p[0] + ' ' + p[2] + ' ' + (p[4] || '')).toLowerCase(); return words.every(function (w) { return t.indexOf(w) >= 0; }); }).slice(0, 3);
      if (F.length) { box.appendChild(el('div', 'nxh-h', 'Monthly ETFs')); F.forEach(function (x) { var f = x[0], a = opt('/etf.html?symbol=' + encodeURIComponent(f[0]), n++);
        a.appendChild(el('span', 'nxh-t', '$' + f[0])); var m = el('span', 'nxh-m'), b = el('b'); hl(b, f[1] || f[0], s); m.appendChild(b); a.appendChild(m);
        if (f[2] && f[2] !== '-') a.appendChild(el('span', 'nxh-y', f[2] + ' yield')); box.appendChild(a); opts.push(a); }); }
      if (G.length) { box.appendChild(el('div', 'nxh-h', 'Guides')); G.forEach(function (g) { var a = opt(g[1], n++), m = el('span', 'nxh-m'), b = el('b'); hl(b, g[0], words[0]); m.appendChild(b); a.appendChild(m); box.appendChild(a); opts.push(a); }); }
      if (P.length) { box.appendChild(el('div', 'nxh-h', 'Pages')); P.forEach(function (p) { var a = pageRow(p, n++, words[0]); box.appendChild(a); opts.push(a); }); }
      if (!opts.length) box.appendChild(el('div', 'nxh-n', funds && guides ? 'No matches for "' + raw + '". Try a ticker like JEPI.' : 'Searching...'));
      box.classList.add('on'); q.setAttribute('aria-expanded', 'true');
    }
    function setAct(i) { if (opts[act]) opts[act].classList.remove('act'); act = i; if (opts[act]) { opts[act].classList.add('act'); q.setAttribute('aria-activedescendant', opts[act].id); opts[act].scrollIntoView({ block: 'nearest' }); } }
    q.addEventListener('focus', function () { render(); load(function () { if (q.value.trim()) render(); }); });
    q.addEventListener('input', function () { render(); load(function () { if (q.value.trim()) render(); }); });
    q.addEventListener('blur', function () { setTimeout(close, 130); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (opts.length) setAct(act + 1 >= opts.length ? 0 : act + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (opts.length) setAct(act <= 0 ? opts.length - 1 : act - 1); }
      else if (e.key === 'Enter') { var go = opts[act] || (q.value.trim() ? opts[0] : null); if (go) { e.preventDefault(); try { if (typeof gtag === 'function') gtag('event', 'site_search', { search_term: q.value.trim() }); } catch (x) {} location.href = go.href; } }
      else if (e.key === 'Escape') { close(); q.blur(); }
    });
    box.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.nxh-o'); if (a) { try { if (typeof gtag === 'function') gtag('event', 'site_search_click', { search_term: q.value.trim(), result: a.getAttribute('href') }); } catch (x) {} } });
    document.addEventListener('keydown', function (e) { if (e.key === '/' && !/input|textarea|select/i.test((document.activeElement || {}).tagName || '') && !(document.activeElement || {}).isContentEditable) { e.preventDefault(); q.focus(); } });
  }

  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
})();


// Skills Scanner landing page: language switch, screen tour, demo video, releases (version, what's new, downloads), reveal on scroll. Text only (textContent), never markup.
(function () {
  'use strict';
  var root = document.documentElement;
  var REPO = 'matan230595/skills-scanner';

  /* ---------- language ---------- */
  var texts = Array.prototype.slice.call(document.querySelectorAll('[data-he]'));
  texts.forEach(function (el) { el.setAttribute('data-en', el.textContent); });
  var labels = Array.prototype.slice.call(document.querySelectorAll('[data-he-aria-label]'));
  labels.forEach(function (el) { el.setAttribute('data-en-aria-label', el.getAttribute('aria-label') || ''); });

  var TOUR = {
    dashboard: ['The dashboard: counts in six categories and what changed since the previous scan', 'Counts in six categories, and what was added, removed or changed since the previous scan.',
                'לוח הבקרה: ספירות בשש קטגוריות ומה השתנה מאז הסריקה הקודמת', 'ספירות בשש קטגוריות, ומה נוסף, נעלם או השתנה מאז הסריקה הקודמת.'],
    explorer:  ['The explorer: search and filters over every item', 'Search every item by name, path or type. Typos are forgiven. Filter by category or favorites.',
                'הסייר: חיפוש וסינון על כל הפריטים', 'חיפוש בכל הפריטים לפי שם, נתיב או סוג, גם עם שגיאות כתיב. סינון לפי קטגוריה או מועדפים.'],
    drawer:    ['Item details: what it is, who it belongs to, where it is connected', 'What it is, which tool it belongs to, how it is used and which agents can see it.',
                'פרטי פריט: מה זה, למי זה שייך ולאן זה מחובר', 'מה זה, לאיזה כלי זה שייך, איך משתמשים בזה ואילו סוכנים רואים את זה.'],
    hub:       ['The Hub: a plan waiting for approval, with zero deletions', 'A plan waiting for approval: exactly what will change, 0 files deleted, and undo restores the exact state.',
                'ה-Hub: תוכנית שמחכה לאישור, בלי מחיקות', 'תוכנית שמחכה לאישור: בדיוק מה ישתנה, 0 קבצים יימחקו, והביטול מחזיר את המצב המדויק.'],
    health:    ['Health: twelve real checks', 'Real checks: the database, folders, WebView2, start with Windows, recent errors and exposed secrets.',
                'בריאות: שתים-עשרה בדיקות אמיתיות', 'בדיקות אמיתיות: המסד, התיקיות, WebView2, הפעלה עם Windows, תקלות אחרונות וסודות חשופים.'],
    export:    ['Export: one HTML report, user name removed from paths', 'One self-contained HTML report. Your user name is removed from paths by default; secrets are never included.',
                'ייצוא: דוח HTML אחד, בלי שם המשתמש בנתיבים', 'דוח HTML אחד שעומד בפני עצמו. שם המשתמש מוסר מהנתיבים כברירת מחדל, וסודות לא נכללים אף פעם.'],
    palette:   ['The command palette', 'Ctrl+K opens a palette for every action and item. / searches; G then D, E, H, S or X moves between screens.',
                'פלטת הפקודות', 'Ctrl+K פותח פלטה לכל פעולה ופריט. / מחפש, ו-G ואחריו D, ‏E, ‏H, ‏S או X עובר בין מסכים.'],
  };
  var current = 'dashboard';
  var he = false;

  // Hebrew text with Latin runs (product names, versions, sizes): each run is isolated (LRI ... PDI), so a number never lands on the
  // wrong side of its neighbor ("124 MB" next to "Windows 10 / 11"). A Hebrew prefix ("ש-", "ל-") is glued to its run with a word
  // joiner, so a line never breaks between them. A run never ends with a dot: the sentence's period stays outside, on the RTL side.
  var LATIN = /([\u05D0-\u05EA]-)?(\.?[A-Za-z0-9](?:[A-Za-z0-9 .\/+:_~\\%#-]*[A-Za-z0-9])?)/g;
  function bidi(text) {
    return String(text).replace(/[\u2060\u2066-\u2069]/g, '').replace(LATIN, function (m, prefix, run) {
      return (prefix ? prefix + '\u2060' : '') + '\u2066' + run + '\u2069';
    });
  }
  function heText(text) { return he ? bidi(text) : text; }

  function applyLang(toHe) {
    he = toHe;
    root.lang = he ? 'he' : 'en';
    root.dir = he ? 'rtl' : 'ltr';
    texts.forEach(function (el) { el.textContent = heText(el.getAttribute(he ? 'data-he' : 'data-en')); });
    labels.forEach(function (el) { el.setAttribute('aria-label', el.getAttribute(he ? 'data-he-aria-label' : 'data-en-aria-label')); });
    var btn = document.getElementById('lang');
    btn.textContent = he ? 'English' : 'עברית';
    btn.setAttribute('lang', he ? 'en' : 'he');
    btn.setAttribute('aria-label', he ? 'English' : 'עברית');
    document.title = he ? 'Skills Scanner: כל הסקילים ושרתי ה-MCP במחשב Windows' : 'Skills Scanner: every AI skill and MCP server on Windows';
    showShot(current, true);
    demoImg.src = demoSrc();
    renderNews();
    renderDownloads();
    try { localStorage.setItem('ss-lang', he ? 'he' : 'en'); } catch (e) { /* private mode */ }
  }
  document.getElementById('lang').addEventListener('click', function () { applyLang(!he); });

  /* ---------- tour (WAI-ARIA tabs: arrows move, Home/End jump) ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role=tab]'));
  var img = document.getElementById('tourImg');
  var cap = document.getElementById('tourCap');
  var panel = document.getElementById('tourPanel');

  function showShot(name, instant) {
    current = name;
    var t = TOUR[name];
    var src = 'img/' + (he ? 'he/' : '') + name + '.webp';   // every screen in the page's language
    var swap = function () { img.src = src; img.alt = he ? t[2] : t[0]; cap.textContent = heText(he ? t[3] : t[1]); img.classList.remove('fade'); };
    if (instant || img.getAttribute('src') === src) { swap(); return; }
    img.classList.add('fade');
    setTimeout(swap, 180);
  }
  function select(tab, focus) {
    tabs.forEach(function (t) { var on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', tab.id);
    if (focus) tab.focus();
    showShot(tab.getAttribute('data-shot'));
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      var next = { ArrowRight: he ? i - 1 : i + 1, ArrowLeft: he ? i + 1 : i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(tabs[(next + tabs.length) % tabs.length], true);
    });
  });
  // the shots preload, so switching tabs never waits on the network
  Object.keys(TOUR).forEach(function (n) { ['', 'he/'].forEach(function (d) { var p = new Image(); p.src = 'img/' + d + n + '.webp'; }); });

  /* ---------- releases: one request feeds the version line, the download link, "What's new" and the download count ----------
     Only plain values are used: a version number, dates, numbers, a download link on our own release path, and text set with textContent. */
  var DOWNLOADS_MIN = 50;     // the count is shown only once it says something
  var releases = [];
  var downloads = 0;
  var SEMVER = /^v?\d+(\.\d+){1,3}$/;

  function installer(rel) {
    return (rel.assets || []).filter(function (a) {
      return a && typeof a.browser_download_url === 'string' && /\/SkillsScanner-Setup-[\d.]+-x64\.exe$/.test(a.browser_download_url)
        && a.browser_download_url.indexOf('https://github.com/' + REPO + '/releases/download/') === 0;
    })[0];
  }

  // a release's summary: <!-- summary-he: ... --> / <!-- summary-en: ... --> in its notes (GitHub does not show comments),
  // else the bold titles of its first list ("- **Check for updates.** ...")
  function summary(rel, lang) {
    var body = typeof rel.body === 'string' ? rel.body : '';
    var m = new RegExp('<!--\\s*summary-' + lang + ':\\s*([\\s\\S]*?)-->').exec(body);
    if (m) return m[1].replace(/\s+/g, ' ').trim().slice(0, 400);
    var titles = [];
    body.split('\n').forEach(function (l) { var t = /^\s*-\s+\*\*(.+?)\*\*/.exec(l); if (t && titles.length < 4) titles.push(t[1].replace(/[.:]$/, '')); });
    return titles.join(' · ').slice(0, 400);
  }

  function renderNews() {
    var list = document.getElementById('newsList');
    var section = document.getElementById('news');
    if (!releases.length) return;
    list.textContent = '';
    releases.slice(0, 3).forEach(function (rel) {
      var li = document.createElement('li');
      var head = document.createElement('div'); head.className = 'rel-head';
      var v = document.createElement('b'); v.textContent = heText((he ? 'גרסה ' : 'Version ') + rel.tag_name.replace(/^v/, ''));
      var d = document.createElement('time');
      var when = new Date(rel.published_at);
      if (!isNaN(when)) { d.dateTime = rel.published_at; d.textContent = when.toLocaleDateString(he ? 'he-IL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
      head.appendChild(v); head.appendChild(d);
      var p = document.createElement('p');
      p.textContent = heText(summary(rel, he ? 'he' : 'en') || summary(rel, 'en'));
      li.appendChild(head); li.appendChild(p);
      list.appendChild(li);
    });
    section.hidden = false;
  }

  function renderDownloads() {
    var el = document.getElementById('dls');
    if (downloads < DOWNLOADS_MIN) { el.hidden = true; return; }
    el.textContent = he ? downloads.toLocaleString('he-IL') + ' הורדות' : downloads.toLocaleString('en-US') + ' downloads';
    el.hidden = false;
  }

  function loadReleases() {
    if (!window.fetch) return;
    fetch('https://api.github.com/repos/' + REPO + '/releases?per_page=20', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (all) {
        if (!Array.isArray(all)) return;
        releases = all.filter(function (r) { return r && !r.draft && !r.prerelease && typeof r.tag_name === 'string' && SEMVER.test(r.tag_name); });
        if (!releases.length) return;
        downloads = releases.reduce(function (n, r) { var a = installer(r); return n + (a && typeof a.download_count === 'number' ? a.download_count : 0); }, 0);
        var rel = releases[0];
        var v = rel.tag_name.replace(/^v/, '');
        var asset = installer(rel);
        if (asset) ['dlMain', 'dlEnd'].forEach(function (id) { document.getElementById(id).href = asset.browser_download_url; });
        var ver = document.getElementById('ver');
        var mb = asset && asset.size ? ' · ' + Math.round(asset.size / 1048576) + ' MB' : '';
        ver.setAttribute('data-en', 'Version ' + v + mb + ' · Windows 10 / 11 · 64-bit');
        ver.setAttribute('data-he', 'גרסה ' + v + mb + ' · Windows 10 / 11 · ‏64 ביט');
        ver.textContent = heText(ver.getAttribute(he ? 'data-he' : 'data-en'));
        renderNews();
        renderDownloads();
      })
      .catch(function () { /* offline or rate-limited: the links already point at the latest release page */ });
  }

  /* ---------- demo video: an animated WebP, loaded when it comes near; with reduced motion it waits for a click ---------- */
  var demoImg = document.getElementById('demoImg');
  var demoPlay = document.getElementById('demoPlay');
  var demoPause = document.getElementById('demoPause');
  var demoOn = false;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function demoSrc() { return demoOn ? 'img/demo-' + (he ? 'he' : 'en') + '.webp' : 'img/' + (he ? 'he/' : '') + 'dashboard.webp'; }
  function startDemo() { demoOn = true; demoPlay.hidden = true; demoPause.hidden = false; demoImg.src = demoSrc(); }
  // stopping goes back to the still shot (an animated WebP cannot pause), and the play button takes the focus
  function stopDemo() { demoOn = false; demoPause.hidden = true; demoPlay.hidden = false; demoImg.src = demoSrc(); demoPlay.focus(); }
  demoPlay.addEventListener('click', function () { startDemo(); demoPause.focus(); });
  demoPause.addEventListener('click', stopDemo);
  function demo() {
    if (reduced) { demoPlay.hidden = false; return; }
    whenNear(demoImg, 300, startDemo);
    checkPending();
  }


  /* ---------- "when it comes near": an IntersectionObserver, plus a plain position check on scroll in case its callbacks never come
     (some embedded and background browsers draw no frames), so nothing can stay hidden ---------- */
  var pending = [];
  function checkPending() {
    var limit = window.innerHeight * 0.92;
    pending = pending.filter(function (p) {
      var r = p.el.getBoundingClientRect();
      if (r.top < limit + p.ahead && r.bottom > -p.ahead) { p.cb(); return false; }
      return true;
    });
  }
  window.addEventListener('scroll', checkPending, { passive: true });
  window.addEventListener('resize', checkPending);
  function whenNear(el, ahead, cb) {
    var done = false;
    var once = function () { if (!done) { done = true; cb(); } };
    pending.push({ el: el, ahead: ahead, cb: once });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); once(); } }, { rootMargin: ahead + 'px 0px ' + (ahead || -40) + 'px 0px' });
      io.observe(el);
    }
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    var items = document.querySelectorAll('.section h2, .cat, .steps li, .window, .privacy, .problem-text, .faq details, .final');
    Array.prototype.forEach.call(items, function (el) {
      el.classList.add('reveal');
      // cards and steps come in one after another, in their own order
      if (el.classList.contains('cat') || el.parentNode.classList.contains('steps')) {
        el.style.transitionDelay = Array.prototype.indexOf.call(el.parentNode.children, el) * 90 + 'ms';
      }
      whenNear(el, 0, function () { el.classList.add('in'); });
    });
    checkPending();
  }

  var saved = null;
  try { saved = localStorage.getItem('ss-lang'); } catch (e) { /* private mode */ }
  // a link with ?lang=he or ?lang=en wins over the saved choice, so a shared link opens in the language it was shared in
  var asked = /[?&]lang=(he|en)\b/.exec(location.search);
  var wantHe = asked ? asked[1] === 'he' : saved ? saved === 'he' : /^he\b/i.test(navigator.language || '');
  if (wantHe) applyLang(true);
  reveal();
  demo();
  loadReleases();
}());

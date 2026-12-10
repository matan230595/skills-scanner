// Skills Scanner landing page: language switch, screen tour, latest-version link, reveal on scroll. Text only (textContent), never markup.
(function () {
  'use strict';
  var root = document.documentElement;
  var REPO = 'matan230595/skills-scanner';
  var RELEASES = 'https://github.com/' + REPO + '/releases/latest';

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

  function applyLang(toHe) {
    he = toHe;
    root.lang = he ? 'he' : 'en';
    root.dir = he ? 'rtl' : 'ltr';
    texts.forEach(function (el) { el.textContent = el.getAttribute(he ? 'data-he' : 'data-en'); });
    labels.forEach(function (el) { el.setAttribute('aria-label', el.getAttribute(he ? 'data-he-aria-label' : 'data-en-aria-label')); });
    var btn = document.getElementById('lang');
    btn.textContent = he ? 'English' : 'עברית';
    btn.setAttribute('lang', he ? 'en' : 'he');
    btn.setAttribute('aria-label', he ? 'English' : 'עברית');
    document.title = he ? 'Skills Scanner - כל הסקילים, שרתי ה-MCP והסוכנים במחשב, במקום אחד' : 'Skills Scanner - every AI skill, MCP server and agent on your PC, in one place';
    showShot(current, true);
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
    var swap = function () { img.src = src; img.alt = he ? t[2] : t[0]; cap.textContent = he ? t[3] : t[1]; img.classList.remove('fade'); };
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

  /* ---------- latest version: only a plain version number and a download link on our own release path are used ---------- */
  function latest() {
    if (!window.fetch) return;
    fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rel) {
        if (!rel || typeof rel.tag_name !== 'string' || !/^v?\d+(\.\d+){1,3}$/.test(rel.tag_name)) return;
        var v = rel.tag_name.replace(/^v/, '');
        var asset = (rel.assets || []).filter(function (a) {
          return a && typeof a.browser_download_url === 'string' && /\/SkillsScanner-Setup-[\d.]+-x64\.exe$/.test(a.browser_download_url)
            && a.browser_download_url.indexOf('https://github.com/' + REPO + '/releases/download/') === 0;
        })[0];
        if (asset) ['dlMain', 'dlEnd'].forEach(function (id) { document.getElementById(id).href = asset.browser_download_url; });
        var ver = document.getElementById('ver');
        var mb = asset && asset.size ? ' · ' + Math.round(asset.size / 1048576) + ' MB' : '';
        ver.setAttribute('data-en', 'Version ' + v + mb + ' · Windows 10 / 11 · 64-bit');
        ver.setAttribute('data-he', 'גרסה ' + v + mb + ' · Windows 10 / 11 · ‏64 ביט');
        ver.textContent = ver.getAttribute(he ? 'data-he' : 'data-en');
      })
      .catch(function () { /* offline or rate-limited: the links already point at the latest release page */ });
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    var items = document.querySelectorAll('.section h2, .cat, .steps li, .window, .privacy, .problem-text, .faq details, .final');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(items, function (el) {
      el.classList.add('reveal');
      // cards and steps come in one after another, in their own order
      if (el.classList.contains('cat') || el.parentNode.classList.contains('steps')) {
        el.style.transitionDelay = Array.prototype.indexOf.call(el.parentNode.children, el) * 90 + 'ms';
      }
      io.observe(el);
    });
  }

  var saved = null;
  try { saved = localStorage.getItem('ss-lang'); } catch (e) { /* private mode */ }
  var wantHe = saved ? saved === 'he' : /^he\b/i.test(navigator.language || '') || /[?&]lang=he\b/.test(location.search);
  if (/[?&]lang=en\b/.test(location.search)) wantHe = false;
  if (wantHe) applyLang(true);
  reveal();
  latest();
}());

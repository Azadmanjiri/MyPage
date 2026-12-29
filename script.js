/* MyPage — interactions (no dependencies) */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Language (fa default, RTL; en = LTR) ---------- */
  var STORAGE_KEY = 'mypage-lang';
  var currentLang = 'fa';

  var UI = {
    fa: { openMenu: 'باز کردن منو', closeMenu: 'بستن منو' },
    en: { openMenu: 'Open menu', closeMenu: 'Close menu' }
  };

  /* English copy. Persian copy lives in index.html and is captured on load. */
  var EN = {
    'skip': 'Skip to content',
    'brandAria': 'Mohammadreza Azadmanjiri — back to top',
    'brandName': 'Mohammadreza Azadmanjiri',
    'num.1': '01',
    'num.2': '02',
    'num.3': '03',
    'num.4': '04',
    'num.5': '05',
    'num.6': '06',
    'navAria': 'Primary',
    'langAria': 'Language',
    'nav.about': 'About',
    'nav.work': 'Work',
    'nav.teaching': 'Teaching',
    'nav.contact': 'Contact',
    'mobNavAria': 'Mobile',
    'mob.about': '<span>01</span> About',
    'mob.work': '<span>02</span> Work',
    'mob.teaching': '<span>03</span> Teaching',
    'mob.contact': '<span>04</span> Contact',

    'hero.chip': 'Mashhad, Iran <span class="dot-sep" aria-hidden="true">·</span> Data Science in Finance <span class="dot-sep" aria-hidden="true">·</span> Founder @ Hooshdan',
    'hero.title': 'Mohammadreza<br><em>Azadmanjiri</em>',
    'hero.role': 'Data Scientist <span class="paren">(Finance)</span> <span class="dot-sep" aria-hidden="true">·</span> Python &amp; Math Instructor <span class="dot-sep" aria-hidden="true">·</span> Founder of Hooshdan <span class="dot-sep" aria-hidden="true">·</span> Websites &amp; Telegram Bots',
    'hero.lead': 'I turn financial data into decisions, build offline desktop tools with Rust and Tauri, websites and Telegram bots, and teach programming, mathematics and data science in plain Persian.',
    'hero.btnLinkedin': 'Connect on LinkedIn',
    'hero.btnEmail': 'Email me',
    'hero.alt': 'Portrait of Mohammadreza Azadmanjiri, wearing glasses and a black shirt',
    'cap.name': 'Mohammadreza Azadmanjiri',
    'cap.meta': 'Mashhad, Iran',
    'foot.roleLabel': 'Role',
    'foot.roleValue': 'Data Scientist in Finance',
    'foot.founderLabel': 'Founder',
    'foot.founderValue': 'Hooshdan',
    'foot.uniLabel': 'University',
    'foot.uniValue': 'University of Neyshabur',
    'foot.focusLabel': 'Focus',
    'foot.focusValue': 'Data, ML &amp; Teaching',

    'about.index': '01 <span aria-hidden="true">—</span> About',
    'about.title': 'Data, teaching, and the <em>space between</em>.',
    'about.lead': 'I am Mohammadreza Azadmanjiri, a data scientist working in finance and the founder of <a class="inline-link" href="#teaching">Hooshdan</a>, a Persian-language channel that teaches programming, mathematics, machine learning and data science in simple words.',
    'about.p2': 'My work sits in a few connected places. In finance, I work on turning raw financial data into clear decisions. In machine learning, I study and apply models for real problems, not only notebooks. On the engineering side, I build practical tools — offline desktop apps with Tauri and Rust, and automated workflows with Docker, n8n and AI agents. I also build websites and Telegram bots on Cloudflare Workers. For content, I produce images, videos and podcasts.',
    'about.p3': 'Teaching has been part of the work from the beginning. Through Hooshdan, I explain Python, math and data science to Persian speakers who want to learn without unnecessary complexity. I studied at the University of Neyshabur and live in Mashhad, Iran.',
    'about.fact1Label': 'Based in',
    'about.fact1Value': 'Mashhad, Iran',
    'about.fact2Label': 'University',
    'about.fact2Value': 'University of Neyshabur',
    'about.fact3Label': 'Founder',
    'about.fact3Value': 'Hooshdan',
    'about.fact4Label': 'Teaching',
    'about.fact4Value': 'Python · Math · Data Science',

    'exp.index': '02 <span aria-hidden="true">—</span> Expertise',
    'exp.title': 'What I <em>work on</em>.',
    'exp1.title': 'Data Science in Finance',
    'exp1.desc': 'Working with financial data to turn raw prices, signals and numbers into decisions that can be tested and explained.',
    'exp2.title': 'Machine Learning &amp; Deep Learning',
    'exp2.desc': 'Building and evaluating ML and deep learning models, from data preparation and features to training and honest testing.',
    'exp3.title': 'Smart Workflows &amp; Automation',
    'exp3.desc': 'Designing practical automations with Docker, n8n and AI agents that remove repeated manual work and keep processes clear.',
    'exp4.title': 'Teaching &amp; Mentoring',
    'exp4.desc': 'Teaching Python, mathematics and data science to Persian speakers, with a focus on clear ideas and real practice.',
    'exp5.title': 'Web Development',
    'exp5.desc': 'Building personal and showcase websites, from page design to implementation and publishing.',
    'exp6.title': 'Content Creation',
    'exp6.desc': 'Producing visual and audio content — images, videos, podcasts and similar formats for channels and social media.',

    'work.index': '03 <span aria-hidden="true">—</span> Selected Work',
    'work.title': 'Things I have <em>built</em>.',
    'work.sub': 'Real projects, mostly offline desktop tools built with Tauri and Rust, plus a Python utility and two Telegram bots.',
    'tagsAria': 'Technologies',
    'tag.desktop': 'Desktop',
    'tag.offline': 'Offline',
    'tag.trading': 'Trading',
    'tag.tool': 'Tool',
    'work.viewGithub': 'View on GitHub',
    'work.viewTelegram': 'View on Telegram',
    'tag.bot': 'Telegram bot',
    'work1.aria': 'Code Extractor Pro on GitHub',
    'work1.desc': 'An offline desktop app built with Tauri 2 and Rust. It turns a whole project or a single file into one clean text, JSON or Markdown output, ready to paste into an AI assistant.',
    'work1.p1': 'Extension filters and skip folders',
    'work1.p2': 'Live progress with pause and resume',
    'work1.p3': 'Text, JSON and Markdown output',
    'work1.p4': 'No network, no telemetry — Windows, macOS, Linux',
    'work2.aria': 'Prompt Template Builder on GitHub',
    'work2.desc': 'An offline Tauri 2 and Rust desktop app for building reusable prompt templates from fixed and variable text blocks, with a library and a rich text editor.',
    'work2.p1': 'Fixed and variable blocks',
    'work2.p2': 'Template library and rich editor',
    'work2.p3': 'One-click generate and copy',
    'work2.p4': 'About 10 MB, with no network access',
    'work3.badge': 'Private / Personal project',
    'work3.desc': 'A personal desktop app built with Tauri 2, Rust and React for analysing and backtesting trading strategies, connected to MetaTrader 5 and KuCoin Futures data.',
    'work3.p1': 'MT5 and KuCoin Futures data connections',
    'work3.p2': 'Signal engine and backtesting',
    'work3.p3': 'Broad automated test coverage',
    'work3.note': 'No public repository',
    'work4.aria': 'QRCodeGenerator on GitHub',
    'work4.desc': 'A small Python tool for generating QR codes — simple, scriptable and easy to reuse in other projects.',
    'work4.p1': 'Written in Python',
    'work4.p2': 'Quick QR code generation',
    'work5.aria': 'ZamanbandiPostBot on Telegram',
    'work5.desc': 'A Telegram bot for scheduling and automatically publishing posts in Telegram channels. Free.',
    'work6.aria': 'Image Agnes on Telegram',
    'work6.desc': 'A Telegram image bot built on Agnes AI: text-to-image and image editing.',

    'teach.index': '04 <span aria-hidden="true">—</span> Teaching',
    'teach.title': 'Hooshdan — learning in <em>plain Persian</em>.',
    'teach.lead': 'Hooshdan is my Persian-language educational channel. Its goal is simple: teach programming, mathematics, machine learning and data science in a clear, simple language, without unnecessary jargon.',
    'teach.p2': 'The content is made for Persian speakers who want to start or grow in these fields — from first steps in Python and math to machine learning and data science for finance. Lessons are practical, and each idea is explained in the simplest way that still makes sense.',
    'teach.ytName': 'YouTube',
    'teach.tgName': 'Telegram',
    'teach.igName': 'Instagram',

    'honor.index': '05 <span aria-hidden="true">—</span> Honors',
    'honor.title': 'A certificate of <em>appreciation</em>.',
    'honor.lead': 'Member of the Executive Committee of The First Neyshabur Annual Event on Applied Artificial Intelligence, University of Neyshabur.',
    'honor.alt': 'Certificate of Appreciation for Mohammadreza Azadmanjiri — member of the Executive Committee, The First Neyshabur Annual Event on Applied Artificial Intelligence, University of Neyshabur, December 8, 2024',
    'honor.captionTitle': 'Certificate of Appreciation — Executive Committee member',
    'honor.event': 'The First Neyshabur Annual Event on Applied Artificial Intelligence',
    'honor.place': 'University of Neyshabur',
    'honor.date': 'December 8, 2024',
    'honor.certNo': 'Certificate no.',
    'honor.issued': 'Issued',
    'honor.issuedDate': 'May 16, 2025',
    'honor.teaching.alt': 'Certificate of Teaching for Mohammadreza Azadmanjiri — instructor of the Python programming course (16 sessions), The First Neyshabur Annual Event on Applied Artificial Intelligence, University of Neyshabur, Fall 2024',
    'honor.teaching.captionTitle': 'Certificate of Teaching — Python programming course',
    'honor.teaching.event': 'The First Neyshabur Annual Event on Applied Artificial Intelligence',
    'honor.teaching.date': 'Fall 2024',
    'honor.close': 'Close',

    'tool.index': '06 <span aria-hidden="true">—</span> Toolbox',
    'tool.title': 'Tools I <em>use</em>.',
    'tool.g1': 'Data &amp; Machine Learning',
    'tool.g1b': 'Machine Learning',
    'tool.g1c': 'Deep Learning',
    'tool.g2': 'Engineering',
    'tool.g2b': 'Web Development',
    'tool.g3': 'Automation &amp; AI',
    'tool.g3b': 'AI agents',
    'tool.g3c': 'Telegram bots',

    'contact.index': '07 <span aria-hidden="true">—</span> Contact',
    'contact.title': 'Let’s start with a <em>conversation</em>.',
    'contact.lead': 'I am open to conversations about data science in finance, machine learning, automation, website design, bot development, academic projects, teaching and workshops. If you have an idea, or just want to talk through a direction, write to me. Email is the best way to reach me.',
    'contact.lTelegram': 'Telegram',
    'contact.lInstagram': 'Instagram',
    'contact.lYoutube': 'YouTube',

    'footer.servicesTitle': 'Services',
    'footer.svc1': 'Website design',
    'footer.svc2': 'Bot development (all platforms)',
    'footer.svc3': 'Academic projects',
    'footer.copy': '© 2026 Mohammadreza Azadmanjiri',
    'footer.meta': 'Mashhad, Iran',
    'footer.top': 'Back to top'
  };

  var META = {
    fa: {
      title: 'محمدرضا آزادمنجیری — دانشمند داده در مالی و بنیان‌گذار هوشدان',
      desc: 'محمدرضا آزادمنجیری — دانشمند داده در حوزه‌ی مالی، مدرس پایتون و ریاضی، و بنیان‌گذار هوشدان؛ کانال فارسی‌زبان آموزش برنامه‌نویسی، ریاضی، یادگیری ماشین و علم داده.',
      ogTitle: 'محمدرضا آزادمنجیری — دانشمند داده در مالی',
      ogDesc: 'دانشمند داده در مالی، مدرس پایتون و ریاضی و بنیان‌گذار هوشدان. تبدیل داده‌های مالی به تصمیم، ساخت ابزارهای آفلاین با Rust و Tauri، و آموزش به زبان فارسی.',
      ogAlt: 'تصویر محمدرضا آزادمنجیری',
      ogLocale: 'fa_IR',
      twTitle: 'محمدرضا آزادمنجیری — دانشمند داده در مالی',
      twDesc: 'دانشمند داده در مالی، مدرس پایتون و ریاضی و بنیان‌گذار هوشدان.'
    },
    en: {
      title: 'Mohammadreza Azadmanjiri — Data Scientist in Finance & Founder of Hooshdan',
      desc: 'Mohammadreza Azadmanjiri — Data Scientist in Finance, Python and Math instructor, and founder of Hooshdan, a Persian-language channel teaching programming, math, machine learning and data science.',
      ogTitle: 'Mohammadreza Azadmanjiri — Data Scientist in Finance',
      ogDesc: 'Data Scientist in Finance, Python & Math instructor, and founder of Hooshdan. Turning financial data into decisions, building offline tools with Rust and Tauri, and teaching in Persian.',
      ogAlt: 'Portrait of Mohammadreza Azadmanjiri',
      ogLocale: 'en_US',
      twTitle: 'Mohammadreza Azadmanjiri — Data Scientist in Finance',
      twDesc: 'Data Scientist in Finance, Python & Math instructor, and founder of Hooshdan.'
    }
  };

  // Capture the Persian copy from the markup once, so switching back always restores it.
  var i18nNodes = Array.prototype.map.call(doc.querySelectorAll('[data-i18n]'), function (el) {
    return { el: el, key: el.getAttribute('data-i18n'), fa: el.innerHTML };
  });

  var i18nAttrs = [];
  Array.prototype.forEach.call(doc.querySelectorAll('[data-i18n-aria]'), function (el) {
    i18nAttrs.push({ el: el, attr: 'aria-label', key: el.getAttribute('data-i18n-aria'), fa: el.getAttribute('aria-label') });
  });
  Array.prototype.forEach.call(doc.querySelectorAll('[data-i18n-alt]'), function (el) {
    i18nAttrs.push({ el: el, attr: 'alt', key: el.getAttribute('data-i18n-alt'), fa: el.getAttribute('alt') });
  });

  function setMeta(selector, value) {
    var node = doc.querySelector(selector);
    if (node && value) node.setAttribute('content', value);
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'fa';
    root.lang = currentLang;
    root.dir = currentLang === 'fa' ? 'rtl' : 'ltr';

    i18nNodes.forEach(function (node) {
      var next = currentLang === 'fa' ? node.fa : EN[node.key];
      if (next != null) node.el.innerHTML = next;
    });

    i18nAttrs.forEach(function (node) {
      var next = currentLang === 'fa' ? node.fa : EN[node.key];
      if (next != null) node.el.setAttribute(node.attr, next);
    });

    var m = META[currentLang];
    doc.title = m.title;
    setMeta('meta[name="description"]', m.desc);
    setMeta('meta[property="og:title"]', m.ogTitle);
    setMeta('meta[property="og:description"]', m.ogDesc);
    setMeta('meta[property="og:image:alt"]', m.ogAlt);
    setMeta('meta[property="og:locale"]', m.ogLocale);
    setMeta('meta[name="twitter:title"]', m.twTitle);
    setMeta('meta[name="twitter:description"]', m.twDesc);

    Array.prototype.forEach.call(doc.querySelectorAll('.lang-btn'), function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    });

    // Refresh the menu button label in the new language
    var menuBtn = doc.getElementById('menu-toggle');
    if (menuBtn) {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', open ? UI[currentLang].closeMenu : UI[currentLang].openMenu);
    }
  }

  var langBtns = doc.querySelectorAll('.lang-btn');
  Array.prototype.forEach.call(langBtns, function (btn) {
    btn.addEventListener('click', function () {
      var next = btn.getAttribute('data-lang') === 'en' ? 'en' : 'fa';
      if (next === currentLang) return;
      applyLang(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    });
  });

  var savedLang = null;
  try { savedLang = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  applyLang(savedLang === 'en' ? 'en' : 'fa');

  /* ---------- Header scroll state ---------- */
  var header = doc.getElementById('site-header');
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = doc.getElementById('menu-toggle');
  var mobileMenu = doc.getElementById('mobile-menu');
  var mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  function setMenu(open) {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? UI[currentLang].closeMenu : UI[currentLang].openMenu);
    mobileMenu.hidden = !open;
    doc.body.classList.toggle('menu-open', open);
  }

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) setMenu(false);
    });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  var headerOffset = 72;

  function scrollToTarget(target) {
    var top = target.getBoundingClientRect().top + window.scrollY - headerOffset - 12;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  doc.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute('href');
    if (!id || id === '#') return;
    var target = doc.querySelector(id);
    if (!target) return;
    event.preventDefault();
    if (link.closest('.mobile-menu')) setMenu(false);
    scrollToTarget(target);
    if (history.pushState) history.pushState(null, '', id);
    // Keep keyboard focus in sync with the destination
    var hadTabindex = target.hasAttribute('tabindex');
    if (!hadTabindex) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    // Small stagger for grouped elements
    var groups = ['.expertise-grid', '.work-grid', '.hero-actions', '.social-grid', '.tool-group'];
    groups.forEach(function (selector) {
      doc.querySelectorAll(selector).forEach(function (group) {
        Array.prototype.forEach.call(group.children, function (child, i) {
          if (child.classList.contains('reveal')) {
            child.style.setProperty('--reveal-delay', Math.min(i * 70, 280) + 'ms');
          }
        });
      });
    });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    // Show what is already on screen right away, so content never waits on the observer
    function revealInView() {
      var vh = window.innerHeight || root.clientHeight;
      revealEls.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94 && rect.bottom > 0) {
          el.classList.add('is-visible');
          revealObserver.unobserve(el);
        } else {
          revealObserver.observe(el);
        }
      });
    }

    revealInView();
    window.addEventListener('load', revealInView);
    window.addEventListener('pageshow', revealInView);
  }

  /* ---------- Active nav link ---------- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav-link, .mobile-link'));
  var sections = ['about', 'work', 'teaching', 'contact']
    .map(function (id) { return doc.getElementById(id); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', match);
      if (match) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  if (sections.length && 'IntersectionObserver' in window) {
    var visible = {};

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });

      // Pick the last section (in page order) that is currently on screen
      var current = null;
      sections.forEach(function (section) {
        if (visible[section.id]) current = section;
      });

      // Clear highlight when the hero is in view and no section is active
      if (current) setActive(current.id);
      else if (window.scrollY < 200) setActive('');
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- Certificate lightbox ---------- */
  var certTriggers = doc.querySelectorAll('[data-cert-open]');
  var certDialog = doc.getElementById('cert-lightbox');
  if (certTriggers.length && certDialog && typeof certDialog.showModal === 'function') {
    var certDialogImg = certDialog.querySelector('img');
    Array.prototype.forEach.call(certTriggers, function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        var triggerImg = trigger.querySelector('img');
        if (certDialogImg && triggerImg) {
          var href = trigger.getAttribute('href');
          if (href) certDialogImg.src = href;
          certDialogImg.width = triggerImg.getAttribute('width') || certDialogImg.width;
          certDialogImg.height = triggerImg.getAttribute('height') || certDialogImg.height;
          certDialogImg.alt = triggerImg.alt;
          certDialog.setAttribute('aria-label', triggerImg.alt);
        }
        certDialog.showModal();
      });
    });
    certDialog.addEventListener('click', function (event) {
      if (event.target === certDialog || event.target.closest('[data-cert-close]')) {
        certDialog.close();
      }
    });
  }

  /* ---------- Subtle pointer glow on cards ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    doc.querySelectorAll('[data-glow]').forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
      });
    });
  }
})();

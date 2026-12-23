/* ==========================================================================
   Jeui Chyun Co., Limited — 全站唯一脚本
   [复用-B] 页头/页脚注入 · SEO · JSON-LD · 动画观察器 · Sprite 加载
             导航开关 · 表单校验 · 新闻筛选 · 返回顶部
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     站点常量（替换表最终值）
     ------------------------------------------------------------------ */
  var SITE = {
    company: 'Jeui Chyun Co., Limited',
    shortName: 'Jeui Chyun',
    address: 'Rm 1038 10/F LIVEN HSE 61-63 KING YIP ST, Kwun Tong, HK',
    website: 'yuchuanyxgs.com',
    origin: 'https://yuchuanyxgs.com',
    emailSupport: 'support@yuchuanyxgs.com',
    emailAccount: 'cuixuze@yuchuanyxgs.com',
    scope: 'Procurement, sales and import & export of daily necessities, craft gifts, ornaments, hardware products, plastic products and household goods; commodity planning; market consultation; import and export of goods and technology.'
  };

  var NAV = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'services.html', label: 'Services', key: 'services' },
    { href: 'culture.html', label: 'Culture', key: 'culture' },
    { href: 'news.html', label: 'News', key: 'news' },
    { href: 'contact.html', label: 'Contact', key: 'contact' }
  ];

  var SOCIAL = [];

  /* ------------------------------------------------------------------
     SEO 配置 [复用-F]
     ------------------------------------------------------------------ */
  var SEO = {
    '/': {
      title: 'Jeui Chyun Co., Limited | Global Trade, Procurement & Supply Chain',
      description: 'Jeui Chyun Co., Limited is a Hong Kong trading company delivering procurement, sales, import & export of daily necessities, craft gifts, ornaments, hardware, plastic and household goods, backed by a mobile management app for every order, inventory and supply chain workflow.',
      canonical: SITE.origin + '/',
      ogType: 'website',
      image: SITE.origin + '/images/hero.png'
    },
    '/index.html': {
      title: 'Jeui Chyun Co., Limited | Global Trade, Procurement & Supply Chain',
      description: 'Jeui Chyun Co., Limited is a Hong Kong trading company delivering procurement, sales, import & export of daily necessities, craft gifts, ornaments, hardware, plastic and household goods, backed by a mobile management app for every order, inventory and supply chain workflow.',
      canonical: SITE.origin + '/',
      ogType: 'website',
      image: SITE.origin + '/images/hero.png'
    },
    '/services.html': {
      title: 'Services | Procurement, Trading & Mobile Management App',
      description: 'Eight integrated business lines — procurement, sales, daily necessities, craft gifts and hardware, plastic and household goods, commodity planning, market consultation, and import & export of goods and technology — managed through the Jeui Chyun mobile management app.',
      canonical: SITE.origin + '/services.html',
      ogType: 'website',
      image: SITE.origin + '/images/app-1.png'
    },
    '/culture.html': {
      title: 'Culture | Our Mission, Vision & Milestones',
      description: 'Meet the people and principles behind Jeui Chyun Co., Limited: our mission, vision, values, milestones and the global compliance and CSR standards we hold ourselves to in Hong Kong and beyond.',
      canonical: SITE.origin + '/culture.html',
      ogType: 'website',
      image: SITE.origin + '/images/news-2.png'
    },
    '/news.html': {
      title: 'News | Market Insights & Company Updates',
      description: 'Trade briefings, product market notes, logistics updates and company announcements from Jeui Chyun Co., Limited.',
      canonical: SITE.origin + '/news.html',
      ogType: 'website',
      image: SITE.origin + '/images/news-1.png'
    },
    '/contact.html': {
      title: 'Contact | Jeui Chyun Co., Limited',
      description: 'Talk to Jeui Chyun Co., Limited about procurement, import & export, commodity planning or market consultation. Office: Rm 1038 10/F LIVEN HSE 61-63 KING YIP ST, Kwun Tong, HK.',
      canonical: SITE.origin + '/contact.html',
      ogType: 'website',
      image: SITE.origin + '/images/map.png'
    },
    '/privacy.html': {
      title: 'Privacy Policy | Jeui Chyun Co., Limited',
      description: 'How Jeui Chyun Co., Limited collects, uses, shares and protects personal data across this website and the Jeui Chuny mobile management app on Google Play and the Apple App Store.',
      canonical: SITE.origin + '/privacy.html',
      ogType: 'article',
      image: SITE.origin + '/images/hero.png'
    },
    '/terms.html': {
      title: 'Terms of Service | Jeui Chyun Co., Limited',
      description: 'The terms governing use of the Jeui Chyun Co., Limited website and mobile management app, including licensing, acceptable use, purchases, advertising, liability and Hong Kong governing law.',
      canonical: SITE.origin + '/terms.html',
      ogType: 'article',
      image: SITE.origin + '/images/hero.png'
    }
  };

  /* ------------------------------------------------------------------
     工具函数
     ------------------------------------------------------------------ */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function icon(id, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true" focusable="false"><use href="#' + id + '"></use></svg>';
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ------------------------------------------------------------------
     A) [复用-C] 注入共享页头
     ------------------------------------------------------------------ */
  function buildHeader(activeKey) {
    var links = NAV.map(function (item) {
      var active = item.key === activeKey ? ' class="nav__link is-active" aria-current="page"' : ' class="nav__link"';
      return '<li><a href="' + item.href + '"' + active + '>' + item.label + '</a></li>';
    }).join('');

    var mobileLinks = NAV.map(function (item) {
      var active = item.key === activeKey ? ' class="is-active"' : '';
      return '<li><a href="' + item.href + '"' + active + '>' + item.label +
        icon('arrow-right') + '</a></li>';
    }).join('');

    return '' +
      '<div class="site-header__inner">' +
        '<a class="brand" href="index.html" aria-label="' + escapeHtml(SITE.company) + ' home">' +
          '<span class="brand__mark">' + icon('logo') + '</span>' +
          '<span class="brand__text">' +
            '<span class="brand__name">' + escapeHtml(SITE.shortName) + '</span>' +
            '<span class="brand__tag">Trade &amp; Supply Chain</span>' +
          '</span>' +
        '</a>' +
        '<nav class="nav" aria-label="Primary">' +
          '<ul class="nav__links">' + links + '</ul>' +
          '<a class="btn btn--sm nav__cta" href="contact.html">Get in touch' + icon('arrow-right') + '</a>' +
          '<button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Toggle navigation">' +
            icon('menu', 'ic--menu') + icon('close', 'ic--close') +
          '</button>' +
        '</nav>' +
      '</div>' +
      '<div class="mobile-nav" id="mobile-nav">' +
        '<ul>' + mobileLinks + '</ul>' +
        '<a class="btn btn--block" href="contact.html">Talk to our team' + icon('arrow-right') + '</a>' +
      '</div>';
  }

  /* ------------------------------------------------------------------
     B) [复用-D] 注入共享页脚
     ------------------------------------------------------------------ */
  function buildFooter() {
    var year = new Date().getFullYear();

    var social = SOCIAL.length
      ? '<div class="footer-social">' + SOCIAL.map(function (s) {
          return '<a href="' + s.href + '" aria-label="' + escapeHtml(s.label) + '" rel="noopener">' + icon(s.icon) + '</a>';
        }).join('') + '</div>'
      : '';

    return '' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-col footer-brand">' +
            '<a class="brand" href="index.html">' +
              '<span class="brand__mark">' + icon('logo') + '</span>' +
              '<span class="brand__text">' +
                '<span class="brand__name">' + escapeHtml(SITE.shortName) + '</span>' +
                '<span class="brand__tag">Trade &amp; Supply Chain</span>' +
              '</span>' +
            '</a>' +
            '<p>' + escapeHtml(SITE.scope) + '</p>' +
            social +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Explore</h4>' +
            '<ul>' +
              NAV.map(function (i) { return '<li><a href="' + i.href + '">' + i.label + '</a></li>'; }).join('') +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Business Lines</h4>' +
            '<ul>' +
              '<li><a href="services.html#procurement">Procurement</a></li>' +
              '<li><a href="services.html#sales">Sales</a></li>' +
              '<li><a href="services.html#daily-necessities">Daily Necessities</a></li>' +
              '<li><a href="services.html#gifts-hardware">Gifts, Ornaments &amp; Hardware</a></li>' +
              '<li><a href="services.html#plastic-household">Plastic &amp; Household Goods</a></li>' +
              '<li><a href="services.html#commodity-planning">Commodity Planning</a></li>' +
              '<li><a href="services.html#market-consultation">Market Consultation</a></li>' +
              '<li><a href="services.html#technology-trade">Goods &amp; Technology Trade</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col footer-contact">' +
            '<h4>Get in touch</h4>' +
            '<ul>' +
              '<li>' + icon('map-pin') + '<span>' + escapeHtml(SITE.address) + '</span></li>' +
              '<li>' + icon('mail') + '<a href="mailto:' + SITE.emailSupport + '">' + SITE.emailSupport + '</a></li>' +
              '<li>' + icon('users') + '<a href="mailto:' + SITE.emailAccount + '">' + SITE.emailAccount + '</a></li>' +
              '<li>' + icon('globe') + '<a href="https://' + SITE.website + '" rel="noopener">' + SITE.website + '</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-legal">' +
          '<span>&copy; ' + year + ' ' + escapeHtml(SITE.company) + '. All rights reserved.</span>' +
          '<div class="footer-legal__links">' +
            '<a href="privacy.html">Privacy Policy</a>' +
            '<a href="terms.html">Terms of Service</a>' +
            '<a href="contact.html">Contact</a>' +
          '</div>' +
          '<svg class="mascot mascot--hover" aria-hidden="true"><use href="#fox"></use></svg>' +
        '</div>' +
      '</div>';
  }

  function injectChrome() {
    var path = window.location.pathname;
    var key = path.replace(/\/index\.html$/, '/').replace(/\/$/, '/');
    if (key === '' || key === '/') key = '/';
    var pageKey = document.body.getAttribute('data-page') || '';
    var activeKey = '';
    if (pageKey === 'home') activeKey = 'home';
    else if (pageKey === 'legal') activeKey = '';
    else activeKey = pageKey;

    /* 路径优先：'/' 与 '/index.html' 都视为 Home */
    if (path === '/' || path === '/index.html' || path === '') activeKey = 'home';
    if (/\/(services|culture|news|contact)\.html$/.test(path)) {
      activeKey = path.split('/').pop().replace('.html', '');
    }

    var header = document.getElementById('site-header');
    if (header) header.innerHTML = buildHeader(activeKey);

    var footer = document.getElementById('site-footer');
    if (footer) footer.innerHTML = buildFooter();

    var top = document.createElement('button');
    top.className = 'to-top';
    top.type = 'button';
    top.setAttribute('aria-label', 'Back to top');
    top.innerHTML = icon('arrow-up');
    document.body.appendChild(top);

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  /* ------------------------------------------------------------------
     C) [复用-F] SEO 应用 + JSON-LD
     ------------------------------------------------------------------ */
  function setMeta(selector, attr, value) {
    var el = $(selector);
    if (!el) {
      el = document.createElement('meta');
      var m = selector.match(/\[([a-zA-Z-]+)\s*=/);
      el.setAttribute(m ? m[1] : 'name', attr);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  }

  function applySEO() {
    var path = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '/');
    if (path === '' || path === '/') path = '/';
    var cfg = SEO[path];
    if (!cfg) {
      /* 未登记的路径（如 404）保留页面自身的静态 meta 与 noindex */
      return;
    }

    document.title = cfg.title;

    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', cfg.description); else setMeta('meta[name="description"]', 'name', cfg.description);

    var canonical = $('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', cfg.canonical);
    else {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', cfg.canonical);
      document.head.appendChild(canonical);
    }

    setMeta('meta[property="og:type"]', 'property', cfg.ogType);
    setMeta('meta[property="og:site_name"]', 'property', SITE.company);
    setMeta('meta[property="og:title"]', 'property', cfg.title);
    setMeta('meta[property="og:description"]', 'property', cfg.description);
    setMeta('meta[property="og:url"]', 'property', cfg.canonical);
    setMeta('meta[property="og:image"]', 'property', cfg.image);
    setMeta('meta[name="twitter:card"]', 'name', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', cfg.title);
    setMeta('meta[name="twitter:description"]', 'name', cfg.description);
    setMeta('meta[name="twitter:image"]', 'name', cfg.image);

    var existing = $('script[type="application/ld+json"]');
    if (existing) existing.parentNode.removeChild(existing);

    var ld = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': SITE.origin + '/#organization',
      name: SITE.company,
      legalName: SITE.company,
      url: SITE.origin + '/',
      description: SITE.scope,
      logo: SITE.origin + '/images/favicon.svg',
      email: SITE.emailSupport,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rm 1038 10/F LIVEN HSE 61-63 KING YIP ST',
        addressLocality: 'Kwun Tong',
        addressRegion: 'Hong Kong',
        addressCountry: 'HK'
      },
      contactPoint: [{
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SITE.emailSupport,
        availableLanguage: ['en'],
        areaServed: 'Worldwide'
      }],
      sameAs: ['https://' + SITE.website, 'mailto:' + SITE.emailSupport]
    };

    var siteLd = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': SITE.origin + '/#website',
      url: SITE.origin + '/',
      name: SITE.company,
      publisher: { '@id': SITE.origin + '/#organization' },
      inLanguage: 'en'
    };

    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(ld, null, 2) + '\n' + JSON.stringify(siteLd, null, 2);
    document.head.appendChild(script);
  }

  /* ------------------------------------------------------------------
     E) [复用-E] Sprite 加载 + 吉祥物替换
     ------------------------------------------------------------------ */
  function loadSprite() {
    return fetch('images/sprite.svg', { cache: 'force-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (text) {
        var host = document.createElement('div');
        host.id = 'sprite-host';
        host.style.display = 'none';
        host.innerHTML = text;
        document.body.appendChild(host);
        document.body.setAttribute('data-sprite', 'on');
        hydrateMascots();
      })
      .catch(function () {
        document.body.setAttribute('data-sprite', 'off');
        $$('[data-mascot]').forEach(function (el) { el.setAttribute('hidden', 'hidden'); });
      });
  }

  function hydrateMascots() {
    $$('[data-mascot]').forEach(function (el) {
      if (el.querySelector('svg')) return;
      var id = el.getAttribute('data-mascot');
      var cls = el.getAttribute('data-mascot-class') || 'mascot';
      el.innerHTML = '<svg class="' + cls + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#' + id + '"></use></svg>';
    });
  }

  /* ------------------------------------------------------------------
     D) [复用-G] 动画观察器 + 数字滚动
     ------------------------------------------------------------------ */
  function initReveal() {
    var items = $$('.reveal, .stagger');
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || reducedMotion()) {
      items.forEach(function (el) { el.classList.add('in'); });
      $$('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || ''); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
        $$('[data-count]', entry.target).forEach(countUp);
        if (entry.target.hasAttribute('data-count')) countUp(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (el) { io.observe(el); });
  }

  function countUp(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    if (reducedMotion()) { el.textContent = target + suffix; return; }
    var duration = 1100;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------
     F) 交互：导航开关 / 平滑滚动 / 返回顶部 / 筛选 / 表单校验
     ------------------------------------------------------------------ */
  function initNav() {
    var toggle = $('.nav__toggle');
    var mobile = $('.mobile-nav');
    if (!toggle || !mobile) return;

    function close() {
      toggle.classList.remove('is-open');
      mobile.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-locked');
    }

    toggle.addEventListener('click', function () {
      var open = !mobile.classList.contains('is-open');
      toggle.classList.toggle('is-open', open);
      mobile.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('is-locked', open);
    });

    mobile.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', id);
    });
  }

  function initHeaderState() {
    var header = $('.site-header');
    var top = $('.to-top');
    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-stuck', y > 12);
      if (top) top.classList.toggle('is-visible', y > 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (top) {
      top.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
      });
    }
  }

  function initFilter() {
    var buttons = $$('[data-filter]');
    if (!buttons.length) return;

    function apply(value) {
      var shown = 0;
      $$('[data-cat]').forEach(function (item) {
        var match = value === 'all' || item.getAttribute('data-cat') === value;
        item.classList.toggle('is-hidden', !match);
        if (match) shown++;
      });
      var counter = $('[data-filter-count]');
      if (counter) counter.textContent = String(shown);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        apply(btn.getAttribute('data-filter'));
      });
    });

    apply('all');
  }

  function showToast(message) {
    var toast = $('.toast');
    if (!toast) return;
    toast.innerHTML = icon('check') + '<span>' + escapeHtml(message) + '</span>';
    toast.classList.add('is-visible');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () { toast.classList.remove('is-visible'); }, 4200);
  }

  function initForm() {
    var form = $('[data-form="contact"]');
    if (!form) return;

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function fieldError(field, message) {
      var wrap = field.closest('.field') || field.closest('.checkbox');
      var box = wrap ? wrap.querySelector('.form__error') : null;
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        if (box) { box.innerHTML = icon('close') + '<span>' + escapeHtml(message) + '</span>'; box.classList.add('is-visible'); }
      } else {
        field.removeAttribute('aria-invalid');
        if (box) box.classList.remove('is-visible');
      }
    }

    function validate() {
      var ok = true;
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var message = form.querySelector('[name="message"]');
      var consent = form.querySelector('[name="consent"]');

      if (name && !name.value.trim()) { fieldError(name, 'Please tell us your name.'); ok = false; } else if (name) fieldError(name, '');
      if (email && !EMAIL_RE.test(email.value.trim())) { fieldError(email, 'Please enter a valid business email address.'); ok = false; } else if (email) fieldError(email, '');
      if (message && message.value.trim().length < 10) { fieldError(message, 'Please add a little more detail (at least 10 characters).'); ok = false; } else if (message) fieldError(message, '');
      if (consent && !consent.checked) { fieldError(consent, 'Please accept the privacy policy and terms of service.'); ok = false; } else if (consent) fieldError(consent, '');
      return ok;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var success = $('.form__ok', form);
      if (!validate()) {
        if (success) success.classList.remove('is-visible');
        return;
      }
      if (success) success.classList.add('is-visible');
      form.reset();
      showToast('Thanks! We will reply to ' + SITE.emailSupport + ' shortly.');
    });

    $$('input, textarea', form).forEach(function (el) {
      el.addEventListener('blur', validate);
      el.addEventListener('input', function () {
        var wrap = el.closest('.field') || el.closest('.checkbox');
        var box = wrap ? wrap.querySelector('.form__error') : null;
        if (box && el.getAttribute('aria-invalid') === 'true') validate();
      });
    });
  }

  function initPagination() {
    var pager = $('[data-pagination]');
    if (!pager) return;
    $$('button', pager).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.disabled) return;
        $$('button', pager).forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        showToast('Page ' + btn.textContent.trim() + ' selected — more stories are loading.');
      });
    });
  }

  /* ------------------------------------------------------------------
     启动
     ------------------------------------------------------------------ */
  function boot() {
    /* 各模块互相隔离：单个模块出错不影响其余功能 */
    var steps = [
      injectChrome, applySEO, initReveal, initNav, initSmoothScroll,
      initHeaderState, initFilter, initForm, initPagination, loadSprite
    ];
    steps.forEach(function (step) {
      try {
        step();
      } catch (err) {
        if (window.console && console.warn) console.warn('[mavis] init failed:', err);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

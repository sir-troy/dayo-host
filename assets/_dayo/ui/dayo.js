/*
 * Dayo capstone, restored and enhanced by useful-indeed.
 * Adds the capstone notice, the credit line, a phone menu, a demo payment
 * and small comfort fixes on top of the original pages. Nothing is removed.
 */
(function () {
  'use strict';
  var body = document.body;
  if (!body || window.__dayoLoaded) return;
  window.__dayoLoaded = true;

  var page = body.getAttribute('data-dayo-page') || '';
  var section = body.getAttribute('data-dayo-section') || '';
  var isStaff = /^(Admin|Admin0|TravelAgent|LocationHost)$/.test(section);
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------------- capstone notice ---------------- */
  var UI_ROOT = window.DAYO_ROOT || '/';
  var CREDIT = 'Restored and enhanced by <a class="dayo-ui-link" href="https://useful-indeed.com" target="_blank" rel="noopener"><img src="' + UI_ROOT + '_dayo/ui/useful-indeed.svg" alt="" width="20" height="20">useful-indeed</a>';
  var STATIC = !!window.DAYO_STATIC;
  var ROOT = window.DAYO_ROOT || '/';
  var VIEWS = [
    ['Public website', 'What travelers saw: browse, book, track', 'landingPage/index.html'],
    ['Administrator', 'Bookings, accounts, gift cards, content', 'admin/index.html'],
    ['Travel Agent', 'Trips to process, cancellations, guides', 'agent/index.html'],
    ['Location Host', 'Arrivals and no-shows for one place', 'host/index.html'],
    ['Tour Guide', 'Assigned trips and trip reports', 'guide/index.html'],
    ['Track a booking', 'What a customer saw after booking', 'track/index.html']
  ];
  var ACCOUNTS = [
    ['Administrator', 'Email <b>admin@dayo.ph</b>, username <b>admin</b>', '/LogIn/loginAdmin.php'],
    ['Travel Agent', 'ID <b>202201324</b>, username <b>agent</b>', '/LogIn/loginTravelAgent.php'],
    ['Location Host', 'ID <b>SA_0001</b>, username <b>host</b>', '/LogIn/loginLocationHost.php'],
    ['Tour Guide', 'ID <b>202201875</b>, username <b>guide</b>', '/LogIn/loginTourGuide.php'],
    ['Track a booking', 'Email <b>guest@dayo.ph</b>, code <b>DAYO-DEMO-0001</b>', '/Track/track-login.php']
  ];

  /* pick which side of the system to open */
  function roleBox(inMenu) {
    var app = body.getAttribute('data-dayo-app') || 'customer';
    var live = location.protocol === 'https:' && /useful-indeed\.com$/.test(location.hostname);
    var R = [
      ['customer', 'Customer', 'Book trips, resorts and staycations', live ? 'https://dayo-travel-and-tours.useful-indeed.com/' : '../dayo-redesign/index.html', '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>', ''],
      ['tour-guide', 'Tour Guide', 'Today\'s tours and trip reports', live ? 'https://tour-guide.dayo-travel-and-tours.useful-indeed.com/' : '../dayo-tour-guide/index.html', '<path d="M4 20l5-14 3 8 2-4 6 10z"/><circle cx="16" cy="5" r="1.6"/>', 'ID 202201875, user guide, password dayo2022'],
      ['travel-agent', 'Travel Agent', 'Process bookings and assign guides', live ? 'https://travel-agent.dayo-travel-and-tours.useful-indeed.com/' : '../dayo-travel-agent/index.html', '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>', 'ID 202201324, user agent, password dayo2022'],
      ['host', 'Dayo Host', 'Listings, reservations and payouts', live ? 'https://host.dayo-travel-and-tours.useful-indeed.com/' : '../dayo-host/index.html', '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>', 'Code PS_001, user host, password dayo2022'],
      ['admin', 'Administrator', 'Records, places, accounts and content', live ? 'https://admin.dayo-travel-and-tours.useful-indeed.com/' : '../dayo-admin/index.html', '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>', 'admin@dayo.ph, user admin, password dayo2022']
    ];
    return '<div class="dayo-roles"><p class="dayo-roles-h">' + (inMenu ? 'Switch view' : 'Choose a view to explore') + '</p><div class="dayo-roles-g">' + R.map(function (r) {
      var here = r[0] === app, soon = !r[3];
      var inner = '<span class="dayo-role-ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + r[4] + '</svg></span><span class="dayo-role-tx"><b>' + r[1] + (here ? '<em>You are here</em>' : soon ? '<em class="soon">Coming soon</em>' : '') + '</b><small>' + r[2] + '</small>' + (r[5] && !here ? '<small class="dayo-role-cred">' + r[5] + '</small>' : '') + '</span>';
      if (here) return '<button type="button" class="dayo-role is-here" ' + (inMenu ? 'data-rclose' : 'data-close') + '>' + inner + '</button>';
      if (soon) return '<div class="dayo-role is-soon" aria-disabled="true">' + inner + '</div>';
      return '<a class="dayo-role" href="' + r[3] + '">' + inner + '</a>';
    }).join('') + '</div></div>';
  }

  function buildNotice() {
    var rows = STATIC
      ? VIEWS.map(function (a) { return '<li><span class="dayo-acc-role">' + a[0] + '</span><span class="dayo-acc-cred">' + a[1] + '</span><a class="dayo-acc-go" href="' + ROOT + a[2] + '">Open</a></li>'; }).join('')
      : ACCOUNTS.map(function (a) {
      return '<li><span class="dayo-acc-role">' + a[0] + '</span><span class="dayo-acc-cred">' + a[1] + '</span><a class="dayo-acc-go" href="' + a[2] + '">Open</a></li>';
    }).join('');
    var third = STATIC
      ? '<div><b>Database integration is disabled.</b> Every page is a static snapshot of how it looked. Forms lead to example pages, so anything you type is not saved. The people and bookings shown are sample data.</div>'
      : '<div><b>Your data stays with you.</b> Bookings, accounts and uploads you make are saved only in this browser. The people and bookings already inside are sample data.</div>';
    var accountsBox = STATIC
      ? '' && '<details class="dayo-notice-accounts" open><summary>Jump to a view</summary><ul>' + rows + '</ul>' +
        '<p class="dayo-notice-small">Logins accept anything here. Payments use a demo button, so no money ever moves.</p></details>'
      : '<details class="dayo-notice-accounts"><summary>Demo accounts (password for all: <b>dayo2022</b>)</summary><ul>' + rows + '</ul>' +
        '<p class="dayo-notice-small">Payments use a demo button, so no money ever moves. Gift card serials can be created in the Administrator panel.</p></details>';
    var second = STATIC
      ? ''
      : '<a class="dayo-btn dayo-btn-ghost" href="/_dayo/reset" data-reset>Reset demo data</a>';
    var wrap = el('div', { 'class': 'dayo-notice', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dayo-notice-title' });
    wrap.innerHTML =
      '<div class="dayo-notice-backdrop" data-close></div>' +
      '<div class="dayo-notice-card" tabindex="-1">' +
        '<button class="dayo-notice-x" type="button" aria-label="Close" data-close>' +
          '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
        '<div class="dayo-notice-head">' +
          '<img src="' + ROOT + 'brand/dayo-mark.svg" onerror="this.onerror=null;this.src=\'' + ROOT + 'landingPage/assets/logoDayo.jpg\'" alt="" class="dayo-notice-logo dayo-notice-mark">' +
          '<div><p class="dayo-notice-kicker">Capstone project</p>' +
          '<h2 id="dayo-notice-title">Dayo Travel and Tours</h2></div>' +
        '</div>' +
        '<p class="dayo-notice-lead">This is our team\'s college capstone project. It is back online only so we can look back on it.</p>' +
        '<div class="dayo-notice-flags">' +
          '<div><b>For viewing only.</b> This is not a real travel agency. Nothing here can be booked, paid for or delivered.</div>' +
          '<div><b>Never for commercial use.</b> Please do not reuse, sell or present this website as a business.</div>' +
          third +
        '</div>' + roleBox() + accountsBox +
        '<div class="dayo-notice-actions">' +
          '<button type="button" class="dayo-btn dayo-btn-primary" data-close>Start exploring</button>' + second +
        '</div>' +
        '<p class="dayo-notice-credit">' + CREDIT + '</p>' +
      '</div>';
    wrap.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-close],[data-reset]') : null;
      if (!t) return;
      if (t.hasAttribute('data-reset') && !confirm('Reset every booking, account and upload you made in this demo?')) { e.preventDefault(); return; }
      if (t.hasAttribute('data-close')) closeNotice();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('is-open')) closeNotice(); });
    body.appendChild(wrap);
    return wrap;
  }

  var notice = null, lastFocus = null;
  function openNotice() {
    notice = notice || buildNotice();
    lastFocus = document.activeElement;
    notice.classList.add('is-open');
    body.classList.add('dayo-lock');
    setTimeout(function () { var c = notice.querySelector('.dayo-btn-primary'); if (c) c.focus(); }, 30);
  }
  function closeNotice() {
    if (!notice) return;
    notice.classList.remove('is-open');
    body.classList.remove('dayo-lock');
    store.set('dayo-notice-seen', '1'); try { localStorage.setItem('dayo-notice-once', '1'); } catch (e) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  var chip = el('button', { type: 'button', 'class': 'dayo-chip', 'aria-label': 'About this capstone demo' },
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3l10 5-10 5L2 8l10-5z" fill="currentColor"/><path d="M6 10.5V15c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span>Capstone demo</span>');
  chip.addEventListener('click', openNotice);
  body.appendChild(chip);

  var rbtn = el('button', { type: 'button', 'class': 'dayo-chip dayo-chip-role', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-label': 'Switch view: customer, tour guide, travel agent or location host' },
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg><span>Switch view</span>');
  var rpop = el('div', { 'class': 'dayo-rolepop', role: 'dialog', 'aria-label': 'Switch view' });
  rpop.hidden = true;
  body.appendChild(rbtn); body.appendChild(rpop);
  function placeRole() {
    var staffSide = body.classList.contains('dayo-staff');
    var cs = getComputedStyle(chip);
    rbtn.style.bottom = cs.bottom; rpop.style.bottom = (parseFloat(cs.bottom) + chip.offsetHeight + 10) + 'px';
    if (staffSide) { rbtn.style.left = 'auto'; rbtn.style.right = (parseFloat(cs.right) + chip.offsetWidth + 8) + 'px'; rpop.style.left = 'auto'; rpop.style.right = cs.right; }
    else { rbtn.style.right = 'auto'; rbtn.style.left = (chip.offsetLeft + chip.offsetWidth + 8) + 'px'; rpop.style.right = 'auto'; rpop.style.left = chip.offsetLeft + 'px'; }
  }
  function closeRole() { rpop.hidden = true; rbtn.setAttribute('aria-expanded', 'false'); }
  rbtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (!rpop.hidden) return closeRole();
    rpop.innerHTML = roleBox(true); placeRole(); rpop.hidden = false; rbtn.setAttribute('aria-expanded', 'true');
    var f = rpop.querySelector('a,button'); if (f) f.focus();
  });
  rpop.addEventListener('click', function (e) { if (e.target.closest('[data-rclose]')) closeRole(); });
  document.addEventListener('click', function (e) { if (!rpop.hidden && !rpop.contains(e.target) && e.target !== rbtn) closeRole(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !rpop.hidden) { closeRole(); rbtn.focus(); } });
  addEventListener('resize', function () { placeRole(); });
  setTimeout(placeRole, 0); setTimeout(placeRole, 600);

  var params = new URLSearchParams(location.search);
  window.dayoNotice = openNotice;
  var isProto = /^(landingPage\/home|SidePagesInFooter\/about)$/.test(page);
  var seenOnce = false; try { seenOnce = localStorage.getItem('dayo-notice-once') === '1'; } catch (e) {}
  if (params.has('fresh')) openNotice();
  else if (!seenOnce && page === 'landingPage/home') setTimeout(openNotice, document.getElementById('intro') ? 2900 : 300);
  else if (!seenOnce && !store.get('dayo-notice-seen')) openNotice();

  /* ---------------- credit line in the footer ---------------- */
  var credit = el('div', { 'class': 'dayo-credit' },
    '<span>Dayo Travel and Tours is a college capstone project, shown for viewing only and never for commercial use.</span> <span class="dayo-credit-by">' + CREDIT + '</span>');
  var footers = document.querySelectorAll('footer');
  var footer = footers.length ? footers[footers.length - 1] : null;
  if (footer) { credit.classList.add('in-footer'); footer.appendChild(credit); }
  else { body.appendChild(credit); }

  /* ---------------- phone menu for pages without one ---------------- */
  var menuBtn = document.getElementById('menu');
  var navList = document.querySelector('.nav-container .ul');
  if (menuBtn && navList && page !== 'landingPage/index') {
    var overlay = document.querySelector('.overlay-sidebar');
    if (!overlay) {
      overlay = el('div', { 'class': 'overlay-sidebar dayo-overlay' });
      var links = Array.prototype.map.call(navList.querySelectorAll('a'), function (a) {
        return '<li><a href="' + a.getAttribute('href') + '">' + a.textContent.trim() + '</a></li>';
      }).join('');
      overlay.innerHTML = '<i class="fas fa-times-circle" role="button" aria-label="Close menu" tabindex="0"></i>' +
        '<div class="overlay-sidebar-content"><ul class="ul-overlay">' + links + '</ul>' +
        '<div class="call-to-action-overlay"><a class="book-btn-overlay" href="' + (STATIC ? ROOT + 'book/book.html' : '/book/book.php') + '">Book a Travel</a></div></div>';
      body.appendChild(overlay);
    }
    var openMenu = function () { overlay.style.top = '0'; overlay.style.opacity = '1'; body.classList.add('dayo-lock'); };
    var shutMenu = function () { overlay.style.top = '-100vh'; overlay.style.opacity = '0'; body.classList.remove('dayo-lock'); };
    menuBtn.setAttribute('role', 'button'); menuBtn.setAttribute('tabindex', '0'); menuBtn.setAttribute('aria-label', 'Open menu');
    menuBtn.addEventListener('click', openMenu);
    menuBtn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMenu(); } });
    var x = overlay.querySelector('.fa-times-circle');
    if (x) { x.addEventListener('click', shutMenu); x.addEventListener('keydown', function (e) { if (e.key === 'Enter') shutMenu(); }); }
    overlay.addEventListener('click', function (e) { if (e.target.tagName === 'A') shutMenu(); });
  }

  /* ---------------- demo payment next to PayPal ---------------- */
  var pp = document.getElementById('paypal-button-container');
  if (pp && /(book-outdoor-4|leisure-and-resorts-4|staycation-4|tour-package-4)$/.test(page)) {
    var demo = el('div', { 'class': 'dayo-demo-pay' },
      '<button type="button" class="dayo-btn dayo-btn-primary dayo-pay-btn">Pay with demo PayPal</button>' +
      '<p>No real money. This does exactly what PayPal did after a payment in the original system.</p>');
    pp.parentNode.insertBefore(demo, pp);
    demo.querySelector('button').addEventListener('click', function () {
      var b = this; b.disabled = true; b.textContent = 'Processing payment...';
      setTimeout(function () { if (window.dayoGo) window.dayoGo('save-data.php'); else window.location.href = 'save-data.php'; }, 900);
    });
  }

  /* ---------------- icons that were only in Font Awesome Pro ---------------- */
  var PRO = { 'fa-dog-leashed': 'fa-dog', 'fa-gifts': 'fa-gift', 'fa-wind': 'fa-fan', 'fa-sun-cloud': 'fa-cloud-sun', 'fa-campfire': 'fa-fire',
    'fa-utensils-alt': 'fa-utensils', 'fa-badge-check': 'fa-check-circle', 'fa-mountains': 'fa-mountain', 'fa-backpack': 'fa-suitcase',
    'fa-camera-alt': 'fa-camera', 'fa-car-bus': 'fa-bus', 'fa-vial': 'fa-vial', 'fa-house-day': 'fa-home', 'fa-house-night': 'fa-moon',
    'fa-sun': 'fa-sun', 'fa-moon-stars': 'fa-moon', 'fa-hat-cowboy-side': 'fa-hat-cowboy', 'fa-tshirt': 'fa-tshirt', 'fa-sunglasses': 'fa-glasses',
    'fa-id-card-alt': 'fa-id-card', 'fa-hand-holding-water': 'fa-tint', 'fa-head-side-mask': 'fa-head-side-mask', 'fa-pump-soap': 'fa-pump-soap' };
  function hasGlyph(ic) { var c = getComputedStyle(ic, '::before').content; return c && c !== 'none' && c !== 'normal' && c !== '""'; }
  function fixIcons() {
    var icons = document.querySelectorAll('i.far, i.fal, i.fad, i.fas, i.fa, span.fas, span.far, span.fa');
    for (var i = 0; i < icons.length; i++) {
      var ic = icons[i];
      if (hasGlyph(ic)) continue;
      if (/\b(fal|fad|far)\b/.test(ic.className)) { ic.classList.remove('fal', 'fad', 'far'); ic.classList.add('fas'); if (hasGlyph(ic)) continue; }
      for (var k in PRO) if (ic.classList.contains(k)) { ic.classList.remove(k); ic.classList.add(PRO[k], 'fas'); break; }
      if (!hasGlyph(ic)) { ic.classList.add('fas', 'fa-circle', 'dayo-icon-dot'); }
    }
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(fixIcons, 50); }); else setTimeout(fixIcons, 800);

  /* ---------------- small screens: let wide tables scroll ---------------- */
  var tables = document.querySelectorAll('table');
  for (var t = 0; t < tables.length; t++) {
    var tb = tables[t], par = tb.parentElement;
    if (!par || par.classList.contains('table-responsive') || par.classList.contains('dayo-scroll')) continue;
    var w = el('div', { 'class': 'dayo-scroll' });
    par.insertBefore(w, tb); w.appendChild(tb);
  }

  /* ---------------- broken images: soft placeholder instead of a torn icon ---------------- */
  var PLACEHOLDER = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260"><rect width="400" height="260" fill="#e6f6f5"/><path d="M0 200 L110 120 L190 180 L270 100 L400 200 V260 H0Z" fill="#bfe8e4"/><circle cx="300" cy="60" r="26" fill="#fff"/></svg>');
  function softImg(img) {
    if (img.getAttribute('data-dayo-soft')) return;
    img.setAttribute('data-dayo-soft', '1');
    img.classList.add('dayo-img-missing');
    img.src = PLACEHOLDER;
  }
  var imgs = document.images;
  for (var m = 0; m < imgs.length; m++) {
    (function (img) {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) softImg(img);
      img.addEventListener('error', function () { softImg(img); });
    })(imgs[m]);
  }

  body.classList.add('dayo-ready');
  if (isStaff) body.classList.add('dayo-staff');
})();

/* =====================================================================
 * Customer-facing enhancements (2026 refresh). Staff pages are untouched.
 * ===================================================================== */
(function () {
  'use strict';
  var body = document.body;
  if (!body || body.classList.contains('dayo-staff') || window.__dayoPlus) return;
  window.__dayoPlus = true;
  var page = body.getAttribute('data-dayo-page') || '';
  var ROOT = window.DAYO_ROOT || '/';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NEW_PLACES = ['Tuntong Falls', 'Kaypian Eco Park', 'Tanawin Road Ridge Ride', 'River Park Esplanade', 'New SJDM City Tour 2026', 'Falls and Eco Park Day'];
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function link(php) { return (window.dayoResolve && window.dayoResolve(php)) || php; }

  /* scroll progress, shrinking navbar, back to top */
  var bar = el('div', 'dayo-progress'); body.appendChild(bar);
  var top = el('button', 'dayo-top', '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 14l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  top.type = 'button'; top.setAttribute('aria-label', 'Back to top'); body.appendChild(top);
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  var nav = document.querySelector('.nav-container');
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight, y = scrollY;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
    top.classList.toggle('is-on', y > 600);
    if (nav) nav.classList.toggle('dayo-scrolled', y > 30);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* gentle reveal as things scroll into view */
  if (!reduce && 'IntersectionObserver' in window) {
    var sel = '.main-box, .box, .card, .blog, .featured-post, .popular-post, .most-popular-card, .success-book-details2, .about-company-container > *, .footer-wrapper > div, section h2, .main-content > h2, .main-content > p, .dayo-new-card, .left-container > *, .travel-form-wrapper';
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('dayo-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll(sel).forEach(function (n, i) {
      if (n.closest('.dayo-notice')) return;
      var r = n.getBoundingClientRect(); if (r.top < innerHeight * 0.9) return;
      n.classList.add('dayo-reveal'); n.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(n);
    });
  }

  /* listing pages: search, sort, new-only, wishlist */
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.box-container'));
  if (boxes.length > 1) {
    var wish = ls('dayo-wish') || [];
    var parent = boxes[0].parentNode;
    var data = boxes.map(function (b, i) {
      var name = (b.querySelector('#tour-name') || {}).value || (b.querySelector('h1,h2,h3') || {}).textContent || '';
      var txt = b.textContent;
      var rm = txt.match(/Rating:\s*([\d.]+)/); var pm = txt.match(/(?:₱|PHP)\s*([\d,]+)/);
      var isNew = NEW_PLACES.indexOf(name.trim()) >= 0;
      if (isNew) { var pb = b.querySelector('.picture-box'); if (pb) { pb.style.position = 'relative'; pb.appendChild(el('span', 'dayo-ribbon', 'New')); } }
      var heart = el('button', 'dayo-heart', '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z" fill="currentColor"/></svg>');
      heart.type = 'button'; heart.setAttribute('aria-label', 'Save ' + name);
      if (wish.indexOf(name) >= 0) heart.classList.add('is-on');
      heart.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var w = ls('dayo-wish') || [], k = w.indexOf(name);
        if (k >= 0) w.splice(k, 1); else w.push(name);
        ls('dayo-wish', w); heart.classList.toggle('is-on', k < 0); count();
        heart.classList.remove('pop'); void heart.offsetWidth; heart.classList.add('pop');
      });
      var host = b.querySelector('.picture-box') || b; host.style.position = 'relative'; host.appendChild(heart);
      return { b: b, name: name.trim(), rating: rm ? +rm[1] : 0, price: pm ? +pm[1].replace(/,/g, '') : 0, isNew: isNew, i: i };
    });
    var bar2 = el('div', 'dayo-toolbar',
      '<div class="dayo-search"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<input type="search" placeholder="Search places" aria-label="Search places"></div>' +
      '<div class="dayo-chips"><button type="button" data-f="all" class="is-on">All</button><button type="button" data-f="new">New since 2022</button><button type="button" data-f="wish">Saved <span class="dayo-wc">0</span></button></div>' +
      '<label class="dayo-sort">Sort <select aria-label="Sort"><option value="i">Featured</option><option value="rating">Top rated</option><option value="az">A to Z</option></select></label>' +
      '<p class="dayo-count" aria-live="polite"></p>');
    parent.insertBefore(bar2, boxes[0]);
    var q = bar2.querySelector('input'), sortSel = bar2.querySelector('select'), filter = 'all';
    function count() { var w = ls('dayo-wish') || []; bar2.querySelector('.dayo-wc').textContent = data.filter(function (d) { return w.indexOf(d.name) >= 0; }).length; }
    function apply() {
      var w = ls('dayo-wish') || [], term = q.value.trim().toLowerCase(), shown = 0;
      var list = data.slice().sort(function (a, c) {
        if (sortSel.value === 'rating') return c.rating - a.rating;
        if (sortSel.value === 'az') return a.name.localeCompare(c.name);
        return (c.isNew - a.isNew) || (a.i - c.i);
      });
      list.forEach(function (d) {
        var ok = (!term || d.b.textContent.toLowerCase().indexOf(term) >= 0) && (filter !== 'new' || d.isNew) && (filter !== 'wish' || w.indexOf(d.name) >= 0);
        d.b.style.display = ok ? '' : 'none'; if (ok) shown++;
        parent.appendChild(d.b);
      });
      var tail = parent.querySelector('.dayo-empty'); if (tail) tail.remove();
      if (!shown) parent.appendChild(el('p', 'dayo-empty', filter === 'wish' ? 'Tap the heart on any place to save it here.' : 'No places match your search.'));
      bar2.querySelector('.dayo-count').textContent = shown + (shown === 1 ? ' place' : ' places');
      // keep everything after the cards (footer etc.) below them
    }
    var after = boxes[boxes.length - 1].nextSibling;
    var anchor = el('div', 'dayo-anchor'); parent.insertBefore(anchor, after);
    var _apply = apply; apply = function () { _apply(); parent.insertBefore(anchor, null); var n = anchor; while (n.nextSibling) parent.insertBefore(n.nextSibling, n); };
    q.addEventListener('input', apply); sortSel.addEventListener('change', apply);
    bar2.querySelectorAll('[data-f]').forEach(function (btn) {
      btn.addEventListener('click', function () { filter = btn.getAttribute('data-f'); bar2.querySelectorAll('[data-f]').forEach(function (x) { x.classList.toggle('is-on', x === btn); }); apply(); });
    });
    count(); apply();
  }

  /* detail pages: badge for new places */
  var title = document.querySelector('.main-container2 h1, .main-container2 h2');
  if (title && NEW_PLACES.indexOf(title.textContent.trim()) >= 0) title.appendChild(el('span', 'dayo-ribbon dayo-ribbon-inline', 'New'));

  /* landing page: what is new in San Jose del Monte */
  if (page === 'landingPage/index') {
    var NEW = [
      ['River Park Esplanade', 'City park and amphitheater by the river, opened in 2023.', 'Outdoor-adventure', 'OA_0008', '../Outdoor-adventure/book-outdoor-2.php?sel=River Park Esplanade'],
      ['Tuntong Falls', 'A kid-friendly 15-minute trek to a quiet basin.', 'Outdoor-adventure', 'OA_0005', '../Outdoor-adventure/book-outdoor-2.php?sel=Tuntong Falls'],
      ['Kaypian Eco Park', 'Fresh air, picnic lawns and shaded walks near the city.', 'Outdoor-adventure', 'OA_0006', '../Outdoor-adventure/book-outdoor-2.php?sel=Kaypian Eco Park'],
      ['Tanawin Road Ridge Ride', 'Sunrise views for hikers and cyclists.', 'Outdoor-adventure', 'OA_0007', '../Outdoor-adventure/book-outdoor-2.php?sel=Tanawin Road Ridge Ride'],
      ['New SJDM City Tour 2026', 'Esplanade, view deck, shrines and the Grotto in one day.', 'TourPackage', 'PCT_00008', '../TourPackage/tour-package-2.php?sel=New SJDM City Tour 2026']
    ];
    var imgDir = { 'Outdoor-adventure': 'Outdoor-adventure/assets/img-outdoor-adv/', 'TourPackage': 'TourPackage/assets/img-package/' };
    var sec = el('section', 'dayo-new',
      '<div class="dayo-new-head"><p class="dayo-kicker">2026 update</p><h2>New in San Jose del Monte</h2>' +
      '<p>The city kept growing after our capstone. These places were added in this restored edition.</p></div>' +
      '<div class="dayo-new-track">' + NEW.map(function (n) {
        return '<a class="dayo-new-card" href="' + link(n[4]) + '"><span class="dayo-new-img" style="background-image:url(' + ROOT + imgDir[n[2]] + n[3] + '/a.jpg)"><span class="dayo-ribbon">New</span></span>' +
          '<span class="dayo-new-body"><b>' + n[0] + '</b><span>' + n[1] + '</span><em>View trip</em></span></a>';
      }).join('') + '</div>' +
      '<p class="dayo-new-note">Getting there soon: the MRT-7 line under construction will connect San Jose del Monte to North Avenue, Quezon City.</p>');
    var st = document.querySelector('.staycation-title');
    var before = st ? (st.closest('section') || st.parentNode) : document.querySelector('footer');
    if (before && before.parentNode) before.parentNode.insertBefore(sec, before); else body.appendChild(sec);
  }

  /* booking summary and success pages: tidy label/value rows */
  document.querySelectorAll('.lcode-wrapper, .book4-detail').forEach(function (r) { (r.classList.contains('book4-detail') ? r.parentNode : r).classList.add('dayo-row'); });
})();

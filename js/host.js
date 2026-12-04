/* Dayo Host portal (prototype). Sample data, saved only in this browser. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function get(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
  function addDays(n) { var d = new Date(TODAY); d.setDate(d.getDate() + n); return d; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function nice(s) { var d = parse(s); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function short(s) { var d = parse(s); return DOW[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function peso(n) { return '₱' + Math.round(n).toLocaleString('en-PH'); }
  function stamp() { var n = new Date(); return MON[n.getMonth()] + ' ' + n.getDate() + ', ' + ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2); }
  var LIVE = location.protocol === 'https:' && /useful-indeed\.com$/.test(location.hostname);
  var SITE = LIVE ? 'https://dayo-travel-and-tours.useful-indeed.com/' : '../dayo-redesign/index.html';
  $$('[data-site]').forEach(function (a) { a.href = SITE; });

  var HIST = { reviews: 38, avg: 4.92, stays: 37 };
  var HOST = { code: 'PS_001', user: 'host', serial: 'DAYO-PS001', name: 'Ana Reyes', phone: '0917 640 2251', email: 'ana.reyes@example.com', since: 'June 2023', lang: 'Filipino, English' };
  var STAY = { day: ['Day stay', '8:00 AM to 6:00 PM'], night: ['Night stay', '8:00 PM to 6:00 AM'], full: ['22 hours', '2:00 PM to 12:00 NN'] };
  var AMEN = [['pool', 'Private pool'], ['videoke', 'Videoke'], ['kitchen', 'Full kitchen'], ['wifi', 'Fast Wi-Fi'], ['tv', 'Smart TV'], ['grill', 'Grill area'], ['parking', 'Free parking'], ['aircon', 'Air-conditioned rooms'], ['garden', 'Garden and lawn'], ['hottub', 'Hot tub'], ['pet', 'Pet friendly'], ['firepit', 'Fire pit'], ['billiards', 'Billiards'], ['event', 'Function hall']];
  var BRGY = ['Bagong Buhay', 'Ciudad Real', 'Citrus', 'Dulong Bayan', 'Fatima', 'Francisco Homes', 'Gaya-Gaya', 'Graceville', 'Kaypian', 'Minuyan', 'Muzon', 'Paradise III', 'Poblacion', 'San Isidro', 'San Manuel', 'Santo Cristo', 'Sapang Palay', 'Tungkong Mangga'];
  var FIRST = ['Ana', 'Ben', 'Carlo', 'Dina', 'Eli', 'Faye', 'Gino', 'Hana', 'Ivy', 'Jomar'];
  function seed() {
    var L = [
      { id: 'PS_001', name: 'Casa Lumina Private Pool', status: 'live', brgy: 'Muzon', cap: 20, br: 3, ba: 2, day: 8500, night: 9500, full: 14000, instant: true, amen: ['pool', 'videoke', 'kitchen', 'wifi', 'tv', 'grill', 'parking', 'aircon'], desc: 'A modern two-storey house with a private pool, a covered lanai and a kitchen ready for big group meals. Built for birthdays, reunions and barkada nights.', rules: 'No smoking inside the house.\nVideoke until 10:00 PM.\nGuest count must match the booking.', photos: ['assets/venues/PS_001/a.svg', 'assets/venues/PS_001/b.svg', 'assets/venues/PS_001/c.svg'], spaces: [['Main house', 14], ['Pool cabana', 6]] },
      { id: 'PS_001-B', name: 'Lumina Treehouse', status: 'review', brgy: 'Muzon', cap: 4, br: 1, ba: 1, day: 3800, night: 4200, full: 6500, instant: false, amen: ['wifi', 'firepit', 'garden', 'parking'], desc: 'A small wooden cabin under the mango trees behind Casa Lumina. Quiet, with a fire pit for cool nights.', rules: 'Quiet hours from 10:00 PM.', photos: ['assets/venues/PS_006/a.svg', 'assets/venues/PS_006/b.svg', 'assets/venues/PS_006/c.svg'], spaces: [['Cabin', 4]] },
      { id: 'PS_001-C', name: 'Lumina Garden Studio', status: 'draft', brgy: 'Muzon', cap: 2, br: 1, ba: 1, day: 2500, night: 2800, full: 4200, instant: false, amen: ['aircon', 'wifi', 'tv'], desc: 'Still being finished. A studio with a garden view for couples.', rules: '', photos: ['assets/venues/PS_002/c.svg'], spaces: [] }
    ];
    var S = [[0, 'day', 'Kristine Bautista', 16, 'upcoming'], [0, 'night', 'Paolo Mendoza', 10, 'request'], [1, 'full', 'Gelo Santiago', 18, 'request'], [2, 'day', 'Teresa Lim', 12, 'upcoming'], [5, 'full', 'Ramon Aquino', 20, 'upcoming'], [7, 'night', 'Hannah Uy', 8, 'request'], [9, 'day', 'Liza Fernandez', 15, 'upcoming'], [13, 'full', 'Northpoint BPO Inc.', 20, 'upcoming'],
      [-2, 'full', 'Jun Castillo', 14, 'completed'], [-5, 'day', 'Mylene Torres', 9, 'completed'], [-8, 'night', 'Arvin Dizon', 12, 'completed'], [-12, 'day', 'Bea Navarro', 6, 'noshow'], [-15, 'full', 'Carlo Pascual', 20, 'completed'], [-20, 'day', 'Diane Ocampo', 11, 'completed'], [-26, 'night', 'Edwin Ramos', 7, 'cancelled']];
    var R = S.map(function (s, i) {
      var l = L[0], last = s[2].split(' ').slice(-1)[0], g = [s[2]]; for (var k = 1; k < Math.min(s[3], 5); k++) g.push(FIRST[(i + k) % FIRST.length] + ' ' + last); if (s[3] > 5) g.push('and ' + (s[3] - 5) + ' more');
      return { code: 'DYO-' + ['7KQ2', 'M8PA', 'R4TX', 'Z2WB', 'H6NC', 'Q9LD', 'B3VE', 'T5JF', 'W8GH', 'C1KM', 'P7SN', 'L4QR', 'D9XT', 'F2YU', 'N6ZV'][i] + '-' + ['SJDM', 'HOST', 'LUMA', 'CASA', 'POOL'][i % 5], guest: s[2], phone: '0917 ' + (300 + i * 17) + ' ' + (2000 + i * 313), email: s[2].split(' ')[0].toLowerCase().replace(/\W/g, '') + '@example.com', listing: l.id, date: iso(addDays(s[0])), stay: s[1], guests: s[3], list: g, total: l[s[1]], status: s[4], booked: nice(iso(addDays(Math.min(s[0], 0) - 6 - (i % 4)))), log: [] };
    });
    var M = [
      { code: R[0].code, unread: true, msgs: [['them', 'Hi Ana! We are excited for later. Can we bring our own speaker?', '07:10'], ['me', 'Hi Kristine! Yes you can, just keep it down after 10 PM. See you at 8!', '07:22'], ['them', 'Noted, salamat! What is the gate code?', '07:31']] },
      { code: R[1].code, unread: true, msgs: [['them', 'Good morning po. Is the pool heated at night?', '06:45']] },
      { code: R[3].code, unread: false, msgs: [['them', 'Can we arrive at 7:30 AM instead of 8?', 'Yesterday'], ['me', 'Sure, the caretaker will be there by 7:15.', 'Yesterday']] }
    ];
    var V = [[R[8], 5, 'Super linis ng pool and the house was complete. Ana was very responsive!', 'Thank you Jun! Balik kayo ulit.'], [R[9], 5, 'Perfect for our small reunion. Kids loved the pool.', ''], [R[10], 4, 'Great place, but the videoke mic needed new batteries.', 'Sorry about that, we bought new ones. Thanks for telling us!'], [R[12], 5, 'Best barkada staycation we had this year.', ''], [R[13], 5, 'Very private and relaxing. Will book again.', '']]
      .map(function (v) { return { code: v[0].code, guest: v[0].guest, date: v[0].date, stars: v[1], text: v[2], reply: v[3] }; });
    var P = [[iso(addDays(-1)), 'Jun Castillo', 6300], [iso(addDays(-4)), 'Mylene Torres', 3825], [iso(addDays(-7)), 'Arvin Dizon', 4275], [iso(addDays(-14)), 'Carlo Pascual', 6300], [iso(addDays(-19)), 'Diane Ocampo', 3825]];
    return { v: 2, day: iso(TODAY), listings: L, res: R, threads: M, reviews: V, payouts: P, blocked: [iso(addDays(15)), iso(addDays(16))], payout: 'GCash 0917 640 2251' };
  }
  var DB = get('dh-data', null);
  if (!DB || DB.v !== 2 || DB.day !== iso(TODAY)) { DB = seed(); save(); }
  function save() { if (!set('dh-data', DB)) toast('Storage is full. Try smaller photos.'); }
  function res(c) { return DB.res.filter(function (r) { return r.code === c; })[0]; }
  function lst(id) { return DB.listings.filter(function (l) { return l.id === id; })[0]; }
  function rating() { var v = DB.reviews; return (HIST.avg * HIST.reviews + v.reduce(function (a, x) { return a + x.stars; }, 0)) / (HIST.reviews + v.length); }
  function nReviews() { return HIST.reviews + DB.reviews.length; }
  function crit() {
    var done = HIST.stays + DB.res.filter(function (r) { return r.status === 'completed'; }).length, canc = DB.res.filter(function (r) { return r.status === 'declined-host' || r.hostCancel; }).length;
    return [['Rating', rating(), 4.9, rating().toFixed(2) + ' of 5', rating() >= 4.9], ['Response rate', 96, 90, '96%', true], ['Completed stays', done, 10, done + ' stays', done >= 10], ['Host cancellations', canc, 0, canc ? canc + ' this year' : 'None', canc === 0]];
  }
  function isBida() { return crit().every(function (c) { return c[4]; }); }
  var BIDA = '<span class="bida"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>Bida Host</span>';
  var IC = { back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>', check: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' };

  /* ---------- helpers ---------- */
  var T, tt;
  function toast(m) { T = T || $('#toast'); T.textContent = m; T.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { T.classList.remove('on'); }, 2800); }
  function modal(html) { $('#mBody').innerHTML = html; $('#modal').hidden = false; var f = $('#mBody input,#mBody textarea,#mBody select,#mBody button'); if (f) setTimeout(function () { f.focus(); }, 30); }
  function closeModal() { $('#modal').hidden = true; }
  $('#modal').addEventListener('click', function (e) { if (e.target === this || e.target.closest('[data-mclose]')) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!$('#modal').hidden) closeModal(); closeSide(); } });
  function st(s) { var m = { request: ['request', 'Request'], upcoming: ['booked', 'Confirmed'], 'in': ['in', 'Checked in'], completed: ['done', 'Completed'], noshow: ['noshow', 'No show'], cancelled: ['cancelled', 'Cancelled'], declined: ['cancelled', 'Declined'] }[s] || ['booked', s]; return '<span class="st ' + m[0] + '">' + m[1] + '</span>'; }
  function lst2(s) { return { live: '<span class="st live">Published</span>', review: '<span class="st review">In review</span>', draft: '<span class="st draft">Draft</span>' }[s]; }
  function fee(r) { return Math.round(r.total / 2); }
  function shrink(file, cb) { var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () { var s = Math.min(1, 900 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', .7)); }; im.src = fr.result; }; fr.readAsDataURL(file); }

  /* ---------- session, shell ---------- */
  function session() { return get('dh-session', null); }
  function showLogin() { $('#applyWrap').hidden = true; $('#login').hidden = false; $('#app').hidden = true; document.title = 'Dayo Host sign in | DAYO Travel and Tours'; }
  function showApp() { $('#applyWrap').hidden = true; $('#login').hidden = true; $('#app').hidden = false; $('#meAv').textContent = HOST.name.charAt(0); $('#meNm').textContent = HOST.name; $('#meTier').innerHTML = isBida() ? 'Bida Host' : 'Dayo Host'; }
  $('.pw-eye').addEventListener('click', function () { var i = $('#loginForm [name=pass]'), on = i.type === 'password'; i.type = on ? 'text' : 'password'; this.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  $('#demoFill').addEventListener('click', function () { var f = $('#loginForm'); f.code.value = HOST.code; f.user.value = HOST.user; f.serial.value = HOST.serial; f.pass.value = 'dayo2022'; f.querySelector('[type=submit]').focus(); });
  $('#loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); var f = this, err = $('#loginErr');
    if (f.code.value.trim().toUpperCase() === HOST.code && f.user.value.trim().toLowerCase() === HOST.user && f.serial.value.trim().toUpperCase() === HOST.serial && f.pass.value === 'dayo2022') { set('dh-session', { code: HOST.code }); f.reset(); err.hidden = true; location.hash = '#/today'; route(); toast('Welcome back, ' + HOST.name.split(' ')[0] + '!'); }
    else { err.textContent = 'Those details do not match a Dayo Host account. Tap "Use the demo account" to fill them in.'; err.hidden = false; }
  });
  $('#logout').addEventListener('click', function () { try { localStorage.removeItem('dh-session'); } catch (e) {} showLogin(); toast('You are signed out.'); });
  function closeSide() { $('#side').classList.remove('open'); $('#scrim').hidden = true; $('#burger').setAttribute('aria-expanded', 'false'); }
  $('#burger').addEventListener('click', function () { $('#side').classList.add('open'); $('#scrim').hidden = false; this.setAttribute('aria-expanded', 'true'); });
  $('#scrim').addEventListener('click', closeSide);
  function tick() { var n = new Date(); $('#clock').textContent = DOW[n.getDay()] + ', ' + MON[n.getMonth()] + ' ' + n.getDate() + ' · ' + n.toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' }); }
  tick(); setInterval(tick, 15000);
  var root = document.documentElement, tb = $('#themeBtn');
  function themeLabel() { tb.setAttribute('aria-checked', root.getAttribute('data-theme') === 'dark' ? 'true' : 'false'); }
  tb.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    function apply() { root.setAttribute('data-theme', next); try { localStorage.setItem('dayo-theme', next); } catch (e) {} themeLabel(); }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    var r = tb.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(function () { root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] }, { duration: 650, easing: 'cubic-bezier(.6,0,.3,1)', pseudoElement: '::view-transition-new(root)' }); }).catch(function () {});
  });
  themeLabel();
  function badges() {
    var rq = DB.res.filter(function (r) { return r.status === 'request'; }).length, mg = DB.threads.filter(function (t) { return t.unread; }).length;
    $('[data-badge=req]').textContent = rq || ''; $('[data-badge=msg]').textContent = mg || ''; return { rq: rq, mg: mg };
  }

  /* ---------- views ---------- */
  var main = $('#main'), period = 'today';
  function inPeriod(r, p) { var d = parse(r.date), diff = Math.round((d - TODAY) / 864e5); if (p === 'today') return diff === 0; if (p === 'tomorrow') return diff === 1; if (p === 'week') return diff >= 0 && diff <= 6 - TODAY.getDay(); return diff >= 0 && d.getMonth() === TODAY.getMonth() && d.getFullYear() === TODAY.getFullYear(); }
  function rowRes(r) { var l = lst(r.listing); return '<div class="arr"><img src="' + l.photos[0] + '" alt=""><div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:2px"><span class="acn" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.8rem;color:var(--teal2);font-weight:700">' + r.code + '</span>' + st(r.status) + '</div><b>' + esc(r.guest) + '</b><div class="sub"><span>' + short(r.date) + ' · ' + STAY[r.stay][0] + '</span><span>' + r.guests + ' guests</span><span>' + esc(l.name) + '</span></div></div><div class="go"><a class="btn ' + (r.status === 'request' ? 'primary' : 'ghost') + ' sm" href="#/res/' + r.code + '">' + (r.status === 'request' ? 'Respond' : 'Open') + '</a></div></div>'; }
  function earnedMonth() { return DB.res.filter(function (r) { var d = parse(r.date); return (r.status === 'completed' || r.status === 'in' || r.status === 'upcoming') && d.getMonth() === TODAY.getMonth() && d.getFullYear() === TODAY.getFullYear(); }).reduce(function (a, r) { return a + r.total * 0.9; }, 0); }
  function viewToday() {
    var c = badges(), P = [['today', 'Today'], ['tomorrow', 'Tomorrow'], ['week', 'This week'], ['month', 'This month']], act = function (r) { return r.status === 'upcoming' || r.status === 'request' || r.status === 'in'; };
    var counts = {}; P.forEach(function (p) { counts[p[0]] = DB.res.filter(function (r) { return act(r) && inPeriod(r, p[0]); }).length; });
    var list = DB.res.filter(function (r) { return act(r) && inPeriod(r, period); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var cr = crit(), bida = isBida();
    var h = '<div class="hello"><div><h1>Hello, ' + HOST.name.split(' ')[0] + '! ' + (bida ? BIDA : '') + '</h1><p>' + (counts.today ? 'You have ' + counts.today + ' guest' + (counts.today > 1 ? 's' : '') + ' booked for today.' : 'No guests today.') + '</p></div><button class="btn ghost sm" type="button" data-refresh>Refresh</button></div>';
    if (c.rq) h += '<div class="alerts"><div class="alert y"><i>' + c.rq + '</i><span><b>Booking request' + (c.rq > 1 ? 's' : '') + ' waiting</b><small>Answer within 24 hours to keep your response rate.</small></span><a class="btn ghost sm" href="#/reservations">Respond</a></div>' + (c.mg ? '<div class="alert r"><i>' + c.mg + '</i><span><b>Unread message' + (c.mg > 1 ? 's' : '') + '</b><small>Guests are asking about their stay.</small></span><a class="btn ghost sm" href="#/messages">Reply</a></div>' : '') + '</div>';
    h += '<div class="kpis" role="group" aria-label="Bookings">' + P.map(function (p) { return '<button type="button" class="kpi" data-p="' + p[0] + '" aria-pressed="' + (period === p[0]) + '"><b>' + counts[p[0]] + '</b><span>' + p[1] + '</span></button>'; }).join('') + '</div>';
    h += '<div class="dgrid"><section class="panel"><header><div><h2>' + P.filter(function (p) { return p[0] === period; })[0][1] + '</h2><p>Number of bookings: ' + list.length + '</p></div><a class="btn ghost sm" href="#/calendar">Calendar</a></header>' + (list.length ? list.map(rowRes).join('') : '<div class="pad"><div class="empty"><b>No job</b>Nothing is booked for this period.</div></div>') + '</section>' +
      '<aside class="stack"><div class="bidacard">' + (bida ? BIDA : '<span class="bida" style="filter:grayscale(1)">Bida Host</span>') + '<h2>' + (bida ? 'You are a Bida Host' : 'On your way to Bida Host') + '</h2><p>' + (bida ? 'Guests see your star badge on every listing. Keep it by meeting these every quarter.' : 'Meet all four to earn the badge at the next quarterly check.') + '</p><div class="crit">' + cr.map(function (x) { var pct = x[0] === 'Host cancellations' ? (x[1] ? 0 : 100) : Math.min(100, Math.round(x[1] / x[2] * 100)); return '<div><span>' + x[0] + '</span><b>' + x[3] + '</b><i><em style="width:' + pct + '%"></em></i></div>'; }).join('') + '</div></div>' +
      '<section class="panel"><header><h2>This month</h2></header><div class="pad"><dl class="kv"><dt>Expected earnings</dt><dd>' + peso(earnedMonth()) + '</dd><dt>Rating</dt><dd>' + rating().toFixed(2) + ' from ' + DB.reviews.length + ' reviews</dd><dt>Response rate</dt><dd>96%</dd></dl><a class="btn ghost wide" style="margin-top:12px" href="#/earnings">See earnings</a></div></section></aside></div>';
    main.innerHTML = h;
    $$('[data-p]', main).forEach(function (b) { b.addEventListener('click', function () { period = b.dataset.p; viewToday(); }); });
    $('[data-refresh]', main).addEventListener('click', function () { viewToday(); toast('Up to date.'); });
  }
  var rtab = 'request';
  function viewReservations() {
    badges();
    var TABS = [['request', 'Requests', function (r) { return r.status === 'request'; }], ['upcoming', 'Upcoming', function (r) { return r.status === 'upcoming' || r.status === 'in'; }], ['past', 'Past', function (r) { return r.status === 'completed' || r.status === 'noshow'; }], ['cancelled', 'Cancelled', function (r) { return r.status === 'cancelled' || r.status === 'declined'; }]];
    var t = TABS.filter(function (x) { return x[0] === rtab; })[0], list = DB.res.filter(t[2]).sort(function (a, b) { return rtab === 'past' || rtab === 'cancelled' ? (a.date < b.date ? 1 : -1) : (a.date < b.date ? -1 : 1); });
    main.innerHTML = '<div class="hello"><div><h1>Reservations</h1><p>Accept requests, check guests in and keep track of every stay.</p></div></div><section class="panel"><header><div class="filters"><div class="seg" role="group" aria-label="Reservations">' + TABS.map(function (x) { var n = DB.res.filter(x[2]).length; return '<button type="button" data-t="' + x[0] + '" aria-pressed="' + (rtab === x[0]) + '">' + x[1] + ' (' + n + ')</button>'; }).join('') + '</div></div></header>' +
      (list.length ? list.map(rowRes).join('') : '<div class="pad"><div class="empty"><b>Nothing here</b>No reservations in this list.</div></div>') + '</section>';
    $$('[data-t]', main).forEach(function (b) { b.addEventListener('click', function () { rtab = b.dataset.t; viewReservations(); }); });
  }
  function viewRes(code) {
    var r = res(code); if (!r) return notFound(); var l = lst(r.listing), diff = Math.round((parse(r.date) - TODAY) / 864e5);
    var acts = '';
    if (r.status === 'request') acts = '<div class="acts" style="flex-direction:column"><button class="btn primary wide" data-a="accept">Accept request</button><button class="btn warn wide" data-a="decline">Decline</button></div><p class="tiny" style="text-align:left">Requests expire after 24 hours. Declining does not count as a host cancellation.</p>';
    else if (r.status === 'upcoming' && diff <= 0) acts = '<div class="acts" style="flex-direction:column"><button class="btn primary wide" data-a="arrived">Guest arrived</button><a class="btn warn wide" href="#/noshow/' + r.code + '">Guest/s didn\'t arrive</a></div>';
    else if (r.status === 'upcoming') acts = '<p class="muted" style="margin:0 0 10px">Check-in opens on ' + nice(r.date) + '.</p><button class="btn ghost wide" data-a="hostcancel">Cancel this reservation</button><p class="tiny" style="text-align:left">Host cancellations remove the Bida Host badge for a quarter.</p>';
    else if (r.status === 'in') acts = '<button class="btn primary wide" data-a="checkout">Mark as checked out</button>';
    else acts = '<p class="muted" style="margin:0">' + ({ completed: 'This stay is complete.', noshow: 'Reported as a no show.', cancelled: 'This reservation was cancelled.', declined: 'You declined this request.' }[r.status] || '') + '</p>';
    var th = DB.threads.filter(function (t) { return t.code === r.code; })[0];
    main.innerHTML = '<a class="back" href="#/reservations">' + IC.back + 'Reservations</a><section class="hero2"><img src="' + l.photos[0] + '" alt=""><div class="in"><span class="kick">' + r.code + '</span><h1>' + esc(r.guest) + '</h1><div style="display:flex;gap:8px;flex-wrap:wrap">' + st(r.status) + '</div></div></section>' +
      '<div class="bgrid"><div class="stack"><section class="panel"><header><h2>Part 1: Before experience</h2></header><div class="pad"><dl class="kv"><dt>Book status</dt><dd>' + st(r.status) + '</dd><dt>Book date</dt><dd>' + nice(r.date) + '</dd><dt>Stay</dt><dd>' + STAY[r.stay][0] + ', ' + STAY[r.stay][1] + '</dd><dt>Account number</dt><dd>' + r.code + '</dd><dt>Account name</dt><dd>' + esc(r.guest) + '</dd><dt>Contact number</dt><dd><a href="tel:' + r.phone.replace(/\s/g, '') + '" style="color:var(--teal2)">' + r.phone + '</a></dd><dt>Contact email</dt><dd>' + esc(r.email) + '</dd><dt>Place</dt><dd>' + esc(l.name) + '</dd><dt>Guests</dt><dd>' + r.guests + ' of ' + l.cap + '</dd></dl></div></section>' +
      '<section class="panel"><header><h2>Guest list</h2></header><div class="pad"><ul class="guests">' + r.list.map(function (g) { return '<li><span class="ga">' + esc(g.charAt(0)) + '</span>' + esc(g) + '</li>'; }).join('') + '</ul></div></section></div>' +
      '<div class="stack"><section class="panel"><header><h2>Guest check-in</h2></header><div class="pad">' + acts + '</div></section>' +
      '<section class="panel"><header><h2>Payment</h2></header><div class="pad"><dl class="kv"><dt>Total</dt><dd>' + peso(r.total) + '</dd><dt>Paid to Dayo (50%)</dt><dd>' + peso(fee(r)) + '</dd><dt>Dayo service fee (10%)</dt><dd>&minus;' + peso(r.total * 0.1) + '</dd><dt>Balance on arrival</dt><dd>' + peso(r.total - fee(r)) + '</dd><dt>You receive</dt><dd><b style="color:var(--teal2)">' + peso(r.total * 0.9) + '</b></dd></dl></div></section>' +
      '<a class="btn ghost wide" href="#/messages/' + r.code + '">' + (th ? 'Open conversation' : 'Message guest') + '</a></div></div>';
    $$('[data-a]', main).forEach(function (b) { b.addEventListener('click', function () {
      var a = b.dataset.a;
      if (a === 'accept') { r.status = 'upcoming'; save(); toast('Request accepted. The guest was notified.'); return viewRes(code); }
      if (a === 'decline') { modal('<h2 id="mTitle">Decline this request?</h2><p class="muted">Tell the guest why. They can book another date or place.</p><form id="dcF"><label class="fld"><span>Reason</span><select name="why"><option>Those dates are no longer available</option><option>The group is bigger than the place allows</option><option>The stay does not fit my house rules</option><option>Other</option></select></label><div class="acts"><button class="btn ghost" type="button" data-mclose>Back</button><button class="btn warn" type="submit">Decline request</button></div></form>'); $('#dcF').addEventListener('submit', function (e) { e.preventDefault(); r.status = 'declined'; r.why = this.why.value; save(); closeModal(); toast('Request declined. The guest got a full refund.'); viewRes(code); }); return; }
      if (a === 'arrived') { if (!confirm('Confirm that ' + r.guest + ' and the group have arrived?')) return; r.status = 'in'; save(); toast('Report sent. Enjoy hosting!'); return viewRes(code); }
      if (a === 'checkout') { r.status = 'completed'; save(); toast('Checked out. The guest will be asked for a review.'); return viewRes(code); }
      if (a === 'hostcancel') { if (!confirm('Cancel this confirmed reservation? The guest gets a full refund and you lose Bida Host status for this quarter.')) return; r.status = 'cancelled'; r.hostCancel = true; save(); toast('Reservation cancelled.'); return viewRes(code); }
    }); });
  }
  function viewNoShow(code) {
    var r = res(code); if (!r || r.status !== 'upcoming') return notFound();
    main.innerHTML = '<a class="back" href="#/res/' + code + '">' + IC.back + 'Reservation</a><div class="hello"><div><h1>No Show Panel</h1><p>This is where you report guests who did not arrive for their booking.</p></div></div><div class="bgrid"><div class="stack"><section class="panel"><header><h2>Account details</h2></header><div class="pad"><dl class="kv"><dt>Account number</dt><dd>' + r.code + '</dd><dt>Account name</dt><dd>' + esc(r.guest) + '</dd><dt>Stay</dt><dd>' + nice(r.date) + ', ' + STAY[r.stay][0] + '</dd></dl></div></section>' +
      '<ol class="rules"><li><b>Wait at least 2 hours</b> after the check-in time.</li><li><b>Contact the guest twice</b> by call or text.</li><li>The guest keeps <b>travel credits</b> for the unused value of the booking, valid for 1 year. You still receive the reservation fee.</li></ol></div>' +
      '<form class="panel" id="nsF"><header><h2>Report the no show</h2></header><div class="pad"><label class="fld"><span>Waited until</span><input type="time" name="until" required></label><label class="fld"><span>Notes</span><textarea name="notes" placeholder="Calls made, messages sent"></textarea></label><label class="fld"><span>Confirm with your password</span><input type="password" name="pw" placeholder="dayo2022 on this demo" required></label><p class="err" id="nsErr" hidden></p><button class="btn warn wide" type="submit">Send no show report</button></div></form></div>';
    $('#nsF').addEventListener('submit', function (e) { e.preventDefault(); if (this.pw.value !== 'dayo2022') { $('#nsErr').textContent = 'Invalid password.'; $('#nsErr').hidden = false; return; } r.status = 'noshow'; save(); toast('Report sent. Transaction authenticated.'); location.hash = '#/res/' + code; });
  }
  var calM = null, calL = 'PS_001';
  function viewCalendar() {
    if (!calM) calM = new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
    var l = lst(calL), y = calM.getFullYear(), m = calM.getMonth(), first = new Date(y, m, 1), start = new Date(first); start.setDate(1 - first.getDay()); var cells = '';
    for (var i = 0; i < 42; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i); var s = iso(d), past = d < TODAY, R = DB.res.filter(function (r) { return r.listing === calL && r.date === s && /upcoming|in|request|completed/.test(r.status); })[0], blk = DB.blocked.indexOf(s) > -1;
      cells += '<button type="button" data-d="' + s + '" class="' + (d.getMonth() !== m ? 'out ' : '') + (s === iso(TODAY) ? 'today ' : '') + (R ? 'bkd ' : '') + (blk ? 'blk' : '') + '"' + (past || R ? ' disabled' : '') + ' aria-label="' + nice(s) + (R ? ', booked by ' + esc(R.guest) : blk ? ', blocked' : ', open') + '"><b>' + d.getDate() + '</b>' + (R ? '<span class="gname">' + esc(R.guest.split(' ')[0]) + (R.status === 'request' ? ' (request)' : '') + '</span>' : blk ? '<span class="lk">Blocked</span>' : '') + (!R && !blk && !past ? '<span class="pr">' + peso(l.day) + '</span>' : '') + '</button>';
    }
    main.innerHTML = '<div class="hello"><div><h1>Calendar</h1><p>Tap an open day to block it, or a blocked day to open it again.</p></div><div class="acts"><select id="calL" class="btn ghost sm" aria-label="Listing">' + DB.listings.map(function (x) { return '<option value="' + x.id + '"' + (x.id === calL ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select><button class="btn ghost sm" data-m="-1">&lsaquo;</button><button class="btn ghost sm" data-m="0">Today</button><button class="btn ghost sm" data-m="1">&rsaquo;</button></div></div>' +
      '<section class="panel"><header><h2>' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m] + ' ' + y + '</h2><div class="legend"><span><i style="background:#9cd8d2"></i>Booked</span><span><i style="background:repeating-linear-gradient(45deg,#ccc,#ccc 2px,#fff 2px,#fff 4px)"></i>Blocked</span><span><i style="background:transparent;border:1px solid var(--line)"></i>Open, day rate shown</span></div></header><div class="pad"><div class="cal">' + DOW.map(function (d) { return '<span class="dw">' + d + '</span>'; }).join('') + cells + '</div></div></section>';
    $('#calL').addEventListener('change', function () { calL = this.value; viewCalendar(); });
    $$('[data-m]', main).forEach(function (b) { b.addEventListener('click', function () { var k = +b.dataset.m; calM = k ? new Date(y, m + k, 1) : new Date(TODAY.getFullYear(), TODAY.getMonth(), 1); viewCalendar(); }); });
    $$('.cal [data-d]', main).forEach(function (b) { b.addEventListener('click', function () { var s = b.dataset.d, i = DB.blocked.indexOf(s); if (i > -1) DB.blocked.splice(i, 1); else DB.blocked.push(s); save(); toast(i > -1 ? nice(s) + ' is open again.' : nice(s) + ' is blocked.'); viewCalendar(); }); });
  }
  function viewListings() {
    main.innerHTML = '<div class="hello"><div><h1>Listings</h1><p>Your places on Dayo. Published listings show on the Staycations page.</p></div><a class="btn primary sm" href="#/listing/new">+ New listing</a></div><div class="lcards">' + DB.listings.map(function (l) {
      return '<article class="lcard"><div class="ph"><img src="' + (l.photos[0] || 'assets/venues/PS_002/a.svg') + '" alt="">' + lst2(l.status) + '</div><div class="bd"><h3>' + esc(l.name) + '</h3><span class="sub">Brgy. ' + esc(l.brgy) + ' · up to ' + l.cap + ' guests · ' + l.br + ' bedroom' + (l.br > 1 ? 's' : '') + '</span><span class="sub">Day ' + peso(l.day) + ' · Night ' + peso(l.night) + ' · 22h ' + peso(l.full) + '</span>' + (l.status === 'review' ? '<p class="muted" style="margin:0;font-size:.85rem">Our team will visit to verify the place before it goes live.</p>' : '') + '<div class="acts"><a class="btn ghost sm" href="#/listing/' + l.id + '">Edit</a>' + (l.status === 'live' ? '<a class="btn ghost sm" href="' + SITE + '#/staycations/ps-001" target="_blank" rel="noopener">View on Dayo</a>' : '') + '</div></div></article>';
    }).join('') + '</div>';
  }
  function viewListing(id) {
    var isNew = id === 'new', l = isNew ? { id: 'PS_001-' + 'DEFGH'[DB.listings.length % 5], name: '', status: 'draft', brgy: 'Muzon', cap: 6, br: 1, ba: 1, day: 3000, night: 3500, full: 5000, instant: false, amen: [], desc: '', rules: '', photos: [], spaces: [] } : lst(id);
    if (!l) return notFound(); var w = JSON.parse(JSON.stringify(l));
    function draw() {
      main.innerHTML = '<a class="back" href="#/listings">' + IC.back + 'Listings</a><div class="hello"><div><h1>' + (isNew ? 'New listing' : esc(l.name)) + '</h1><p>' + (isNew ? 'Saved as a draft until you send it for review.' : lst2(l.status)) + '</p></div></div><form id="lsF" class="stack">' +
        '<section class="panel"><header><h2>Basics</h2></header><div class="pad wform" style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px"><label class="fld" style="grid-column:1/-1"><span>Listing name</span><input name="name" value="' + esc(w.name) + '" required placeholder="Casa Lumina Private Pool"></label><label class="fld" style="grid-column:1/-1"><span>Description</span><textarea name="desc" rows="3">' + esc(w.desc) + '</textarea></label><label class="fld"><span>Barangay</span><select name="brgy">' + BRGY.map(function (b) { return '<option' + (b === w.brgy ? ' selected' : '') + '>' + b + '</option>'; }).join('') + '</select></label><label class="fld"><span>Max guests</span><input type="number" name="cap" min="1" max="100" value="' + w.cap + '"></label><label class="fld"><span>Bedrooms</span><input type="number" name="br" min="0" max="20" value="' + w.br + '"></label><label class="fld"><span>Bathrooms</span><input type="number" name="ba" min="1" max="20" value="' + w.ba + '"></label></div></section>' +
        '<section class="panel"><header><div><h2>Rates</h2><p>Price for the whole place, per stay.</p></div></header><div class="pad rates">' + ['day', 'night', 'full'].map(function (k) { return '<label class="fld"><span>' + STAY[k][0] + '</span><input type="number" name="' + k + '" min="500" step="100" value="' + w[k] + '"><small>' + STAY[k][1] + '</small></label>'; }).join('') + '</div></section>' +
        '<section class="panel"><header><h2>Photos</h2><span class="muted">' + w.photos.length + ' of 10</span></header><div class="pad"><div class="photos">' + w.photos.map(function (p, i) { return '<div class="p"><img src="' + p + '" alt="Photo ' + (i + 1) + '"><button type="button" data-rm="' + i + '" aria-label="Remove photo ' + (i + 1) + '">&times;</button></div>'; }).join('') + (w.photos.length < 10 ? '<label class="add">+ Add photo<input type="file" accept="image/*" hidden data-add multiple></label>' : '') + '</div><p class="tiny" style="text-align:left">Clear daytime photos of the pool, rooms and bathrooms get the most bookings.</p></div></section>' +
        '<section class="panel"><header><h2>What this place offers</h2></header><div class="pad"><div class="amen">' + AMEN.map(function (a) { var on = w.amen.indexOf(a[0]) > -1; return '<label class="chk' + (on ? ' on' : '') + '"><input type="checkbox" data-am="' + a[0] + '"' + (on ? ' checked' : '') + '>' + a[1] + '</label>'; }).join('') + '</div></div></section>' +
        '<section class="panel"><header><div><h2>Rooms and spaces offered</h2><p>From the original host profile: list each room, cottage or hut.</p></div><button type="button" class="btn ghost sm" data-sp>+ Add space</button></header><div class="pad"><ul class="guests">' + (w.spaces.length ? w.spaces.map(function (s, i) { return '<li><span class="ga">' + (i + 1) + '</span><span style="flex:1">' + esc(s[0]) + ' <small class="muted">up to ' + s[1] + ' guests</small></span><button type="button" class="btn ghost sm" data-sprm="' + i + '">Remove</button></li>'; }).join('') : '<li class="muted">No spaces added yet.</li>') + '</ul></div></section>' +
        '<section class="panel"><header><h2>House rules and booking</h2></header><div class="pad"><label class="fld"><span>House rules</span><textarea name="rules" rows="4" placeholder="One rule per line">' + esc(w.rules) + '</textarea></label>' +
        '<div class="toggle"><span><b>Instant book</b><small>Guests can book without waiting for your approval.</small></span><span class="sw"><input type="checkbox" name="instant"' + (w.instant ? ' checked' : '') + ' aria-label="Instant book"><span></span></span></div>' +
        (l.status === 'live' ? '<div class="toggle"><span><b>Show on Dayo</b><small>Turn off to hide the listing without deleting it.</small></span><span class="sw"><input type="checkbox" name="pub" checked aria-label="Show on Dayo"><span></span></span></div>' : '') + '</div></section>' +
        '<div class="navrow" style="bottom:0"><a class="btn ghost" href="#/listings">Cancel</a><span class="acts">' + (l.status === 'draft' ? '<button class="btn ghost" type="submit" data-mode="draft">Save draft</button><button class="btn primary" type="submit" data-mode="review">Send for review</button>' : '<button class="btn primary" type="submit" data-mode="save">Save changes</button>') + '</span></div></form>';
      wire();
    }
    function sync() { var f = $('#lsF'); ['name', 'desc', 'brgy', 'rules'].forEach(function (k) { w[k] = f[k].value; }); ['cap', 'br', 'ba', 'day', 'night', 'full'].forEach(function (k) { w[k] = +f[k].value || 0; }); w.instant = f.instant.checked; }
    function wire() {
      var f = $('#lsF');
      $$('[data-am]', f).forEach(function (c) { c.addEventListener('change', function () { var i = w.amen.indexOf(c.dataset.am); if (c.checked && i < 0) w.amen.push(c.dataset.am); if (!c.checked && i > -1) w.amen.splice(i, 1); c.parentNode.classList.toggle('on', c.checked); }); });
      $$('[data-rm]', f).forEach(function (b) { b.addEventListener('click', function () { sync(); w.photos.splice(+b.dataset.rm, 1); draw(); }); });
      var ad = $('[data-add]', f); if (ad) ad.addEventListener('change', function () { sync(); var files = [].slice.call(ad.files).slice(0, 10 - w.photos.length), n = files.length; if (!n) return; files.forEach(function (fl) { shrink(fl, function (u) { w.photos.push(u); if (!--n) draw(); }); }); });
      $('[data-sp]', f).addEventListener('click', function () { sync(); modal('<h2 id="mTitle">Add a room or space</h2><form id="spF"><label class="fld"><span>Name</span><input name="n" required placeholder="Pool cabana, Kubo cottage, Master bedroom"></label><label class="fld"><span>Up to how many guests</span><input type="number" name="c" min="1" max="100" value="4" required></label><div class="acts"><button class="btn ghost" type="button" data-mclose>Cancel</button><button class="btn primary" type="submit">Add</button></div></form>'); $('#spF').addEventListener('submit', function (e) { e.preventDefault(); w.spaces.push([this.n.value.trim(), +this.c.value]); closeModal(); draw(); }); });
      $$('[data-sprm]', f).forEach(function (b) { b.addEventListener('click', function () { sync(); w.spaces.splice(+b.dataset.sprm, 1); draw(); }); });
      var mode = 'save'; $$('[data-mode]', f).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.mode; }); });
      f.addEventListener('submit', function (e) {
        e.preventDefault(); sync(); if (!w.name.trim()) { toast('Please give the listing a name.'); f.name.focus(); return; }
        if (mode === 'review' && w.photos.length < 3) { toast('Add at least 3 photos before sending for review.'); return; }
        if (mode === 'review') w.status = 'review'; if (f.pub && !f.pub.checked) toast('Hidden from Dayo. Turn it on again any time.');
        if (isNew) DB.listings.push(w); else DB.listings[DB.listings.indexOf(l)] = w; save();
        toast(mode === 'review' ? 'Sent for review. Our team will schedule a visit.' : 'Changes have been saved.'); location.hash = '#/listings';
      });
    }
    draw();
  }
  var curT = null;
  function viewMessages(code) {
    badges(); if (code) curT = code; if (!curT && DB.threads.length) curT = DB.threads[0].code;
    if (code && !DB.threads.filter(function (t) { return t.code === code; }).length && res(code)) DB.threads.unshift({ code: code, unread: false, msgs: [] });
    var t = DB.threads.filter(function (x) { return x.code === curT; })[0]; if (t && t.unread) { t.unread = false; save(); badges(); }
    var r = t ? res(t.code) : null;
    var QUICK = ['Check-in is at ' + (r ? STAY[r.stay][1].split(' to ')[0] : '2:00 PM') + '. The caretaker will meet you at the gate.', 'The gate code is 4821. Wi-Fi is "Lumina" with password "dayo2022".', 'Yes, that is fine. See you!', 'Sorry, that is not allowed under our house rules.'];
    main.innerHTML = '<div class="hello"><div><h1>Messages</h1><p>Answer guests quickly to keep your response rate above 90%.</p></div></div><section class="panel threads"><div class="list">' + DB.threads.map(function (x) { var rr = res(x.code), last = x.msgs[x.msgs.length - 1]; return '<button type="button" data-th="' + x.code + '" class="' + (x.code === curT ? 'on' : '') + '"><span class="ga" style="width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--teal2);font-weight:800">' + esc(rr.guest.charAt(0)) + '</span><span><b>' + esc(rr.guest) + (x.unread ? '<span class="dot" aria-label="Unread"></span>' : '') + '</b><small>' + (last ? esc(last[1]) : 'No messages yet') + '</small></span></button>'; }).join('') + '</div>' +
      (t ? '<div class="convo"><div class="h"><b>' + esc(r.guest) + '</b><small>' + short(r.date) + ' · ' + STAY[r.stay][0] + ' · ' + r.guests + ' guests · <a href="#/res/' + r.code + '" style="color:var(--teal2);font-weight:700">' + r.code + '</a></small></div><div class="bubbles" id="bub">' + (t.msgs.length ? t.msgs.map(function (m) { return '<div class="bub ' + m[0] + '">' + esc(m[1]) + '<small>' + esc(m[2]) + '</small></div>'; }).join('') : '<p class="muted">Say hi to your guest.</p>') + '</div><div class="quick">' + QUICK.map(function (q, i) { return '<button type="button" data-q="' + i + '">' + esc(q.length > 38 ? q.slice(0, 36) + '...' : q) + '</button>'; }).join('') + '</div><form class="reply" id="rpF"><input name="m" placeholder="Write a message" aria-label="Message" autocomplete="off"><button class="btn primary sm" type="submit">Send</button></form></div>' : '<div class="pad"><div class="empty"><b>No conversations</b></div></div>') + '</section>';
    $$('[data-th]', main).forEach(function (b) { b.addEventListener('click', function () { location.hash = '#/messages/' + b.dataset.th; }); });
    if (t) {
      var bb = $('#bub'); bb.scrollTop = bb.scrollHeight;
      $$('[data-q]', main).forEach(function (b) { b.addEventListener('click', function () { $('#rpF').m.value = QUICK[+b.dataset.q]; $('#rpF').m.focus(); }); });
      $('#rpF').addEventListener('submit', function (e) { e.preventDefault(); var v = this.m.value.trim(); if (!v) return; var n = new Date(); t.msgs.push(['me', v, ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2)]); save(); viewMessages(); });
    }
  }
  function viewEarnings() {
    var up = DB.res.filter(function (r) { return r.status === 'upcoming' || r.status === 'in'; }), paid = DB.payouts.reduce(function (a, p) { return a + p[2]; }, 0);
    main.innerHTML = '<div class="hello"><div><h1>Earnings</h1><p>Guests pay 50% to Dayo when they book and the rest to you on arrival. Dayo keeps a 10% service fee.</p></div></div>' +
      '<div class="kpis"><div class="kpi static"><b>' + peso(earnedMonth()) + '</b><span>Expected this month</span></div><div class="kpi static"><b>' + peso(up.reduce(function (a, r) { return a + fee(r) - r.total * 0.1; }, 0)) + '</b><span>Upcoming payouts</span><small>' + up.length + ' confirmed stays</small></div><div class="kpi static"><b>' + peso(paid) + '</b><span>Paid out, last 30 days</span></div><div class="kpi static"><b>' + rating().toFixed(2) + '</b><span>Average rating</span></div></div>' +
      '<div class="dgrid"><section class="panel"><header><h2>Payout history</h2></header><div class="tscroll"><table class="tbl"><thead><tr><th>Date</th><th>Guest</th><th>Method</th><th class="r">Amount</th></tr></thead><tbody>' + DB.payouts.map(function (p) { return '<tr><td>' + nice(p[0]) + '</td><td>' + esc(p[1]) + '</td><td>' + esc(DB.payout.split(' ')[0]) + '</td><td class="r"><b>' + peso(p[2]) + '</b></td></tr>'; }).join('') + '</tbody></table></div></section>' +
      '<aside class="panel"><header><h2>Payout method</h2></header><div class="pad"><p style="margin:0 0 12px"><b>' + esc(DB.payout) + '</b><br><small class="muted">Payouts arrive the day after each check-in.</small></p><button class="btn ghost wide" data-pm>Change payout method</button></div></aside></div>';
    $('[data-pm]', main).addEventListener('click', function () {
      modal('<h2 id="mTitle">Payout method</h2><form id="pmF"><label class="fld"><span>Send payouts to</span><select name="m"><option>GCash</option><option>Maya</option><option>BDO</option><option>BPI</option><option>UnionBank</option></select></label><label class="fld"><span>Account number</span><input name="n" required inputmode="numeric" placeholder="0917 640 2251"></label><div class="acts"><button class="btn ghost" type="button" data-mclose>Cancel</button><button class="btn primary" type="submit">Save</button></div></form>');
      $('#pmF').addEventListener('submit', function (e) { e.preventDefault(); DB.payout = this.m.value + ' ' + this.n.value; save(); closeModal(); toast('Payout method saved.'); viewEarnings(); });
    });
  }
  function viewReviews() {
    main.innerHTML = '<div class="hello"><div><h1>Reviews</h1><p>' + rating().toFixed(2) + ' average from ' + DB.reviews.length + ' guests. Replies show under each review on Dayo.</p></div></div><section class="panel">' + DB.reviews.map(function (v, i) {
      return '<div class="rv"><div class="hd"><b>' + esc(v.guest) + ' <small class="muted" style="font-weight:500">' + nice(v.date) + '</small></b><span class="stars">' + '&#9733;'.repeat(v.stars) + '<span style="color:#d5dedd">' + '&#9733;'.repeat(5 - v.stars) + '</span></span></div><p>' + esc(v.text) + '</p>' + (v.reply ? '<div class="rep"><b>Your reply:</b> ' + esc(v.reply) + '</div>' : '<button class="btn ghost sm" data-rp="' + i + '">Reply</button>') + '</div>';
    }).join('') + '</section>';
    $$('[data-rp]', main).forEach(function (b) { b.addEventListener('click', function () { var v = DB.reviews[+b.dataset.rp]; modal('<h2 id="mTitle">Reply to ' + esc(v.guest) + '</h2><form id="rvF"><label class="fld"><span>Your reply</span><textarea name="t" rows="4" required placeholder="Thank them, or explain what you fixed"></textarea></label><div class="acts"><button class="btn ghost" type="button" data-mclose>Cancel</button><button class="btn primary" type="submit">Post reply</button></div></form>'); $('#rvF').addEventListener('submit', function (e) { e.preventDefault(); v.reply = this.t.value.trim(); save(); closeModal(); toast('Reply posted.'); viewReviews(); }); }); });
  }
  function viewProfile() {
    var l = DB.listings[0], bida = isBida();
    main.innerHTML = '<div class="hello"><div><h1>Profile and ID</h1><p>Your location identification card and host account.</p></div></div><div class="idwrap"><div><div class="idloc"><div class="top2"><img src="' + l.photos[0] + '" alt=""><span class="b"><img src="assets/brand/dayo-mark.svg" alt=""><b style="letter-spacing:.12em">DAYO</b></span><span class="tg">' + (bida ? 'BIDA HOST' : 'DAYO HOST') + '</span></div><div class="bd"><h3>' + esc(l.name) + '</h3><div style="color:#0c7a76;font-weight:700;font-size:.85rem">Location Identification Card</div><dl><dt>Location code</dt><dd>' + l.id + '</dd><dt>Host</dt><dd>' + HOST.name + '</dd><dt>Address</dt><dd>Brgy. ' + esc(l.brgy) + ', San Jose del Monte, Bulacan</dd><dt>Capacity</dt><dd>' + l.cap + ' guests</dd><dt>Customer rating</dt><dd>&#9733; ' + rating().toFixed(2) + '</dd><dt>Contact</dt><dd>' + HOST.phone + '</dd></dl><div class="code"><span>' + HOST.serial + '</span><span>Verified ' + HOST.since + '</span></div></div></div>' +
      '<div class="acts" style="margin-top:14px"><button class="btn primary" data-print>Print ID</button><a class="btn ghost" href="#/listing/' + l.id + '">Edit listing</a></div></div>' +
      '<div class="stack"><section class="panel"><header><h2>Host account</h2>' + (bida ? BIDA : '') + '</header><div class="pad"><dl class="kv"><dt>Name</dt><dd>' + HOST.name + '</dd><dt>Location code</dt><dd>' + HOST.code + '</dd><dt>Username</dt><dd>' + HOST.user + '</dd><dt>Email</dt><dd>' + HOST.email + '</dd><dt>Phone</dt><dd>' + HOST.phone + '</dd><dt>Dayo Host since</dt><dd>' + HOST.since + '</dd><dt>Languages</dt><dd>' + HOST.lang + '</dd></dl></div></section>' +
      '<section class="panel"><header><h2>About the Bida Host badge</h2></header><div class="pad"><p class="muted" style="margin:0 0 10px">"Bida" is the star of the show. Hosts earn the badge every quarter by keeping a 4.9 rating or higher, a response rate of 90% or more, at least 10 completed stays, and no host cancellations.</p></div></section>' +
      '<section class="panel"><header><h2>Reset demo data</h2></header><div class="pad"><button class="btn ghost" data-reset>Reset demo data</button></div></section></div></div>';
    $('[data-print]', main).addEventListener('click', function () { window.print(); });
    $('[data-reset]', main).addEventListener('click', function () { if (!confirm('Bring back the sample reservations, listings and messages?')) return; DB = seed(); save(); toast('Demo data is back to the start.'); viewProfile(); });
  }
  function notFound() { main.innerHTML = '<div class="empty"><b>Not found</b>That page does not exist on this demo.<p><a class="btn ghost" href="#/today">Back to today</a></p></div>'; }

  /* ---------- become a Dayo Host (public) ---------- */
  var AP = get('dh-apply', null) || { step: 0, name: '', phone: '', email: '', type: '', brgy: 'Muzon', street: '', cap: 10, br: 2, ba: 1, amen: [], photos: [], day: 5000, night: 6000, full: 9000, agree: false };
  function viewApply() {
    $('#login').hidden = true; $('#app').hidden = true; var W = $('#applyWrap'); W.hidden = false; document.title = 'Become a Dayo Host | DAYO Travel and Tours';
    var STEPS = ['About you', 'Your place', 'Details', 'Photos and rates', 'Review'], s = AP.step;
    var TYPES = [['Private pool house', 'A whole house with its own pool'], ['Villa or resort', 'Bigger groups, events, gardens'], ['Cabin or treehouse', 'Small, quiet, close to nature'], ['Studio or condo', 'For couples and small families'], ['Events place', 'Function hall plus pool'], ['Farm stay', 'Orchards, animals, open space']];
    var body;
    if (s === 0) body = '<h2>About you</h2><p class="muted">We use this to set up your Dayo Host account.</p><label class="fld"><span>Full name</span><input data-f="name" value="' + esc(AP.name) + '" placeholder="Juan Dela Cruz" required></label><label class="fld"><span>Mobile number</span><input data-f="phone" value="' + esc(AP.phone) + '" placeholder="0917 123 4567" required></label><label class="fld"><span>Email</span><input data-f="email" type="email" value="' + esc(AP.email) + '" placeholder="you@example.com" required></label>';
    else if (s === 1) body = '<h2>Your place</h2><p class="muted">What kind of place will guests book?</p><div class="ptype">' + TYPES.map(function (t) { return '<button type="button" data-ty="' + t[0] + '" aria-pressed="' + (AP.type === t[0]) + '">' + t[0] + '<small>' + t[1] + '</small></button>'; }).join('') + '</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;margin-top:16px"><label class="fld"><span>Barangay</span><select data-f="brgy">' + BRGY.map(function (b) { return '<option' + (b === AP.brgy ? ' selected' : '') + '>' + b + '</option>'; }).join('') + '</select></label><label class="fld"><span>Street or landmark</span><input data-f="street" value="' + esc(AP.street) + '" placeholder="Only shared with guests after booking"></label></div>';
    else if (s === 2) body = '<h2>Details</h2><p class="muted">How many guests can stay, and what do you offer?</p><div class="rates"><label class="fld"><span>Max guests</span><input type="number" min="1" data-f="cap" value="' + AP.cap + '"></label><label class="fld"><span>Bedrooms</span><input type="number" min="0" data-f="br" value="' + AP.br + '"></label><label class="fld"><span>Bathrooms</span><input type="number" min="1" data-f="ba" value="' + AP.ba + '"></label></div><div class="amen">' + AMEN.map(function (a) { var on = AP.amen.indexOf(a[0]) > -1; return '<label class="chk' + (on ? ' on' : '') + '"><input type="checkbox" data-am="' + a[0] + '"' + (on ? ' checked' : '') + '>' + a[1] + '</label>'; }).join('') + '</div>';
    else if (s === 3) body = '<h2>Photos and rates</h2><p class="muted">Add at least 3 photos. You can change everything later.</p><div class="photos">' + AP.photos.map(function (p, i) { return '<div class="p"><img src="' + p + '" alt=""><button type="button" data-rm="' + i + '" aria-label="Remove photo">&times;</button></div>'; }).join('') + (AP.photos.length < 6 ? '<label class="add">+ Add photo<input type="file" accept="image/*" multiple hidden data-add></label>' : '') + '</div><div class="rates" style="margin-top:16px">' + ['day', 'night', 'full'].map(function (k) { return '<label class="fld"><span>' + STAY[k][0] + '</span><input type="number" min="500" step="100" data-f="' + k + '" value="' + AP[k] + '"><small>' + STAY[k][1] + '</small></label>'; }).join('') + '</div>';
    else body = '<h2>Review and send</h2><p class="muted">Check everything before you send your application.</p><div class="summary card">' + [['Name', AP.name], ['Mobile', AP.phone], ['Email', AP.email], ['Type of place', AP.type], ['Location', 'Brgy. ' + AP.brgy + (AP.street ? ', ' + AP.street : '')], ['Guests', AP.cap + ' max, ' + AP.br + ' bedrooms, ' + AP.ba + ' baths'], ['Amenities', AP.amen.length + ' selected'], ['Photos', AP.photos.length], ['Rates', 'Day ' + peso(AP.day) + ', Night ' + peso(AP.night) + ', 22h ' + peso(AP.full)]].map(function (r) { return '<div class="row"><span>' + r[0] + '</span><b>' + esc(r[1] || 'Not set') + '</b></div>'; }).join('') + '</div><label class="chk' + (AP.agree ? ' on' : '') + '" style="margin-top:14px"><input type="checkbox" data-agree' + (AP.agree ? ' checked' : '') + '>I agree to the Dayo Terms and Conditions and the Dayo Host rules.</label>';
    W.innerHTML = '<header class="aphero"><div class="apw"><div class="aptop"><a class="brand" href="#/apply"><img src="assets/brand/dayo-mark.svg" alt="" style="width:42px;height:42px;border-radius:12px"><span><b>DAYO</b><small>Dayo Host</small></span></a><a class="btn sm" href="#/login">Host sign in</a></div><span class="kick">Become a Dayo Host</span><h1>Share your place, <span class="script">earn from every weekend</span></h1><p>Private pool houses, villas and cabins are the fastest-growing trips in San Jose del Monte. List yours in about 10 minutes.</p><div class="apperks"><div><b>50%</b><span>paid upfront by guests through Dayo</span></div><div><b>10%</b><span>service fee, nothing else</span></div><div><b>1 day</b><span>after check-in, payout to GCash or bank</span></div><div><b>&#9733;</b><span>earn the Bida Host badge</span></div></div></div></header>' +
      '<div class="apbody"><div class="apw apgrid"><form class="card" id="apF" novalidate>' + body + '<p class="err" id="apErr" hidden></p><div class="navrow" style="position:static;background:none"><button class="btn ghost" type="button" data-back' + (s ? '' : ' disabled') + '>Back</button><button class="btn primary" type="submit">' + (s < 4 ? 'Next: ' + STEPS[s + 1] : 'Send application') + '</button></div></form>' +
      '<aside class="apside"><ol>' + STEPS.map(function (x, i) { return '<li class="' + (i === s ? 'on ' : '') + (i < s ? 'done' : '') + '"><i>' + (i < s ? '&#10003;' : i + 1) + '</i>' + x + '</li>'; }).join('') + '</ol><p class="tiny" style="text-align:left;margin-top:14px">Your progress is saved on this browser.</p></aside></div></div>';
    function keep() { set('dh-apply', AP); }
    $$('[data-f]', W).forEach(function (i) { i.addEventListener('input', function () { var k = i.dataset.f; AP[k] = i.type === 'number' ? +i.value : i.value; keep(); }); i.addEventListener('change', function () { var k = i.dataset.f; AP[k] = i.type === 'number' ? +i.value : i.value; keep(); }); });
    $$('[data-ty]', W).forEach(function (b) { b.addEventListener('click', function () { AP.type = b.dataset.ty; keep(); $$('[data-ty]', W).forEach(function (y) { y.setAttribute('aria-pressed', y === b ? 'true' : 'false'); }); }); });
    $$('[data-am]', W).forEach(function (c) { c.addEventListener('change', function () { var i = AP.amen.indexOf(c.dataset.am); if (c.checked && i < 0) AP.amen.push(c.dataset.am); if (!c.checked && i > -1) AP.amen.splice(i, 1); c.parentNode.classList.toggle('on', c.checked); keep(); }); });
    $$('[data-rm]', W).forEach(function (b) { b.addEventListener('click', function () { AP.photos.splice(+b.dataset.rm, 1); keep(); viewApply(); }); });
    var ad = $('[data-add]', W); if (ad) ad.addEventListener('change', function () { var fs = [].slice.call(ad.files).slice(0, 6 - AP.photos.length), n = fs.length; fs.forEach(function (fl) { shrink(fl, function (u) { AP.photos.push(u); if (!--n) { if (!set('dh-apply', AP)) { AP.photos.pop(); toast('That photo is too big for this demo.'); } viewApply(); } }); }); });
    var ag = $('[data-agree]', W); if (ag) ag.addEventListener('change', function () { AP.agree = ag.checked; ag.parentNode.classList.toggle('on', ag.checked); keep(); });
    $('[data-back]', W).addEventListener('click', function () { AP.step--; keep(); viewApply(); scrollTo(0, 0); });
    $('#apF').addEventListener('submit', function (e) {
      e.preventDefault(); var er = $('#apErr');
      function bad(m) { er.textContent = m; er.hidden = false; }
      if (s === 0 && (!AP.name.trim() || !/^(09|\+639)\d{9}$/.test(AP.phone.replace(/[\s-]/g, '')) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(AP.email))) return bad('Please enter your name, a mobile number like 0917 123 4567, and a valid email.');
      if (s === 1 && !AP.type) return bad('Please choose the kind of place.');
      if (s === 3 && AP.photos.length < 3) return bad('Please add at least 3 photos.');
      if (s === 4) {
        if (!AP.agree) return bad('Please agree to the Terms and the Dayo Host rules.');
        var ref = 'DH-' + Math.random().toString(36).slice(2, 7).toUpperCase(); try { localStorage.removeItem('dh-apply'); } catch (x) {}
        AP = { step: 0, name: '', phone: '', email: '', type: '', brgy: 'Muzon', street: '', cap: 10, br: 2, ba: 1, amen: [], photos: [], day: 5000, night: 6000, full: 9000, agree: false };
        $('.apgrid', W).innerHTML = '<div class="card success" style="grid-column:1/-1"><div class="ok">' + IC.check + '</div><h1>Application received!</h1><p class="muted">Reference number <b>' + ref + '</b>. Our team will call you within 3 working days to schedule a visit. Once your place is verified, you will get your location code and serial key by email.</p><div class="acts" style="justify-content:center;margin-top:18px"><a class="btn primary" href="#/login">Try the demo host account</a><a class="btn ghost" href="' + SITE + '#/staycations">See staycations on Dayo</a></div></div>';
        scrollTo(0, 0); return;
      }
      AP.step++; keep(); viewApply(); scrollTo(0, 0);
    });
  }

  /* ---------- router ---------- */
  var TITLES = { today: 'Today', reservations: 'Reservations', res: 'Reservations', noshow: 'No show', calendar: 'Calendar', listings: 'Listings', listing: 'Listings', messages: 'Messages', earnings: 'Earnings', reviews: 'Reviews', profile: 'Profile and ID' };
  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '').split('/'), v = h[0], a = h[1];
    if (v === 'apply') return viewApply();
    if (!session()) { if (v === 'login') location.replace('#/today'); return showLogin(); }
    showApp(); closeSide(); if (!TITLES[v]) v = 'today';
    ({ today: viewToday, reservations: viewReservations, res: function () { viewRes(a); }, noshow: function () { viewNoShow(a); }, calendar: viewCalendar, listings: viewListings, listing: function () { viewListing(a); }, messages: function () { viewMessages(a); }, earnings: viewEarnings, reviews: viewReviews, profile: viewProfile })[v]();
    var nav = { res: 'reservations', noshow: 'reservations', listing: 'listings' }[v] || v;
    $$('[data-nav]').forEach(function (x) { var on = x.dataset.nav === nav; x.classList.toggle('on', on); if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    $('#pageTitle').textContent = TITLES[v]; document.title = TITLES[v] + ' | Dayo Host'; badges();
  }
  addEventListener('hashchange', function () { route(); scrollTo(0, 0); });
  route();
})();

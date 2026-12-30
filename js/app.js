/* CURLEWA — site behaviour: routing, catalogue, product page, cart, forms. */
(function () {
  'use strict';
  var P = window.PRODUCTS, C = window.COLLECTIONS, S = window.SITE, IMG = 'img/';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var app = $('#app');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(p) { return p == null ? 'Price on request' : '€' + p; }
  function byId(id) { return P.filter(function (p) { return p.id === id; })[0]; }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var CHEV = '<svg class="chev" width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="#111" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="m2.5 4 3 3 3-3"/></svg>';
  var ARROW = function (d) { return '<svg width="28" height="18" viewBox="0 0 28 18" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + (d < 0 ? 'm16 3-6 6 6 6' : 'm12 3 6 6-6 6') + '"/></svg>'; };
  var MINUS = '<svg width="12" height="12" viewBox="0 0 12 12" stroke="#111" stroke-width="1.4" stroke-linecap="round"><path d="M2 6h8"/></svg>';
  var PLUS = '<svg width="16" height="16" viewBox="0 0 16 16" stroke="#111" stroke-width="1.4" stroke-linecap="round"><path d="M2 8h12M8 2v12"/></svg>';
  var CROSS = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round"><path d="m5 5 14 14M19 5 5 19"/></svg>';

  /* ---------- navigation ---------- */
  var NAV = [
    { t: 'Women’s', h: 'women', sub: C.women.cats }, { t: 'Men’s', h: 'men', sub: C.men.cats },
    { t: 'New arrivals', h: 'new-arrivals' }, { t: 'Accessories', h: 'accessories' }, { t: 'Custom made', h: 'custom-made' },
    { t: 'Contact', h: 'contact' }, { t: 'Blog', h: 'blog' }, { t: 'FAQ', h: 'faq' }, { t: 'About us', h: 'about' }
  ];
  $('#navlist').innerHTML = NAV.map(function (n, i) {
    if (!n.sub) return '<li><a href="#' + n.h + '">' + n.t + '</a></li>';
    return '<li><button type="button" aria-expanded="false" aria-controls="drop' + i + '">' + n.t + ' ' + CHEV + '</button><div class="drop" id="drop' + i + '">' +
      n.sub.map(function (c) { return '<a href="#' + n.h + (c === 'Hats' ? '' : '-' + slug(c)) + '">' + c + '</a>'; }).join('') + '</div></li>';
  }).join('');
  function closeDrops() { $$('#navlist li.open').forEach(function (li) { li.classList.remove('open'); $('button', li).setAttribute('aria-expanded', 'false'); }); }
  $('#navlist').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) { var li = b.parentNode, was = li.classList.contains('open'); closeDrops(); if (!was) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); } return; }
    if (e.target.closest('a')) closeDrops();
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('#navlist li')) closeDrops(); if (!e.target.closest('.search')) $('#sresults').classList.remove('on'); });

  var mm = $('#mmenu'), scrim = $('#scrim'), drawer = $('#drawer');
  var MCHEV = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
  var byH = {}; NAV.forEach(function (n) { byH[n.h] = n; });
  function mitem(h) {
    var n = byH[h];
    if (!n.sub) return '<a href="#' + n.h + '">' + n.t + '</a>';
    return '<button type="button" class="macc" aria-expanded="false" aria-controls="msub-' + n.h + '">' + n.t + MCHEV + '</button><div class="subs" id="msub-' + n.h + '"><div><div class="sin">' +
      n.sub.map(function (c) { return '<a href="#' + n.h + (c === 'Hats' ? '' : '-' + slug(c)) + '">' + c + '</a>'; }).join('') + '</div></div></div>';
  }
  mm.innerHTML = '<div class="top"><a class="mlogo" href="#home" aria-label="CURLEWA home"><img src="' + IMG + 'logo-dark.png" alt="" width="36" height="36"><b>CURLEWA</b></a><button id="mclose" aria-label="Close menu">' + CROSS + '</button></div><div class="mgroup">' +
    ['women', 'men', 'new-arrivals', 'accessories', 'custom-made'].map(mitem).join('') + '</div><div class="mgroup sec">' + ['blog', 'contact', 'faq', 'about'].map(mitem).join('') + '</div>' +
    '<a class="mig" href="' + S.instagram + '" target="_blank" rel="noopener" aria-label="CURLEWA on Instagram"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="#111" stroke="none"/></svg><span>@slanaline</span></a>';
  function closeAcc() { $$('.macc', mm).forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  function panel(el, on) {
    el.classList.toggle('on', on); el.setAttribute('aria-hidden', on ? 'false' : 'true');
    scrim.classList.toggle('on', mm.classList.contains('on') || drawer.classList.contains('on'));
    document.body.style.overflow = scrim.classList.contains('on') ? 'hidden' : '';
    if (el === mm) { $('#burger').setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) closeAcc(); }
    if (on) { var f = $('button,a,input', el); if (f) f.focus(); }
  }
  $('#burger').onclick = function () { panel(mm, true); };
  mm.addEventListener('click', function (e) {
    var acc = e.target.closest('.macc');
    if (acc) { var open = acc.getAttribute('aria-expanded') === 'true'; closeAcc(); acc.setAttribute('aria-expanded', open ? 'false' : 'true'); return; }
    if (e.target.closest('#mclose') || e.target.closest('a')) panel(mm, false);
  });
  scrim.onclick = function () { panel(mm, false); panel(drawer, false); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { panel(mm, false); panel(drawer, false); closeDrops(); } });

  /* ---------- search ---------- */
  var q = $('#q'), sres = $('#sresults');
  q.addEventListener('input', function () {
    var v = q.value.trim().toLowerCase();
    if (!v) { sres.classList.remove('on'); return; }
    var hits = P.filter(function (p) { return (p.name + ' ' + p.sub + ' ' + p.desc.join(' ') + ' ' + p.col).toLowerCase().indexOf(v) > -1; }).slice(0, 8);
    sres.innerHTML = hits.length ? hits.map(function (p) {
      return '<a href="#p-' + p.id + '"><img src="' + IMG + p.card + '" alt=""><span>' + esc(p.name) + '<small>' + esc(p.sub) + ' · ' + money(p.price) + '</small></span></a>';
    }).join('') : '<div class="none">Nothing found for “' + esc(q.value) + '”.</div>';
    sres.classList.add('on');
  });
  sres.addEventListener('click', function (e) { if (e.target.closest('a')) { sres.classList.remove('on'); q.value = ''; } });

  /* ---------- shared blocks ---------- */
  var cardColor = {};   // colour picked on a catalogue card, carried over to the product page
  function card(p, o) {
    o = o || {};
    var text = '<h3>' + esc(p.name) + '</h3><p class="sub' + (o.dk ? ' dk' : '') + '">' + esc(o.sub || p.sub) + '</p>' + (o.more === false ? '' : '<span class="more">View details →</span>');
    if (!p.colors || o.img) return '<a class="card" href="#p-' + p.id + '"><div class="ph"><img loading="lazy" src="' + IMG + (o.img || p.card) + '" alt="' + esc(p.name) + '"></div>' + text + '</a>';
    var ci = cardColor[p.id] || 0;
    return '<div class="card" data-pid="' + p.id + '"><div class="ph"><a href="#p-' + p.id + '" tabindex="-1" aria-hidden="true"><img loading="lazy" class="' + (ci ? 'alt' : '') + '" src="' + IMG + (ci ? p.colors[ci].imgs[0] : p.card) + '" alt=""></a>' +
      '<span class="csw" role="group" aria-label="Colour">' + p.colors.map(function (k, i) { return '<button type="button" data-ci="' + i + '" class="' + (i === ci ? 'on' : '') + '" aria-pressed="' + (i === ci) + '" aria-label="' + esc(k.name) + '" title="' + esc(k.name) + '"><img src="' + IMG + k.sw + '" alt=""></button>'; }).join('') + '</span></div>' +
      '<a class="ctext" href="#p-' + p.id + '">' + text + '</a></div>';
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest('.csw button'); if (!b) return;
    var c = b.closest('.card'), p = byId(c.dataset.pid), i = +b.dataset.ci, im = $('.ph a img', c);
    cardColor[p.id] = i;
    im.src = IMG + (i ? p.colors[i].imgs[0] : p.card); im.classList.toggle('alt', !!i);
    $$('.csw button', c).forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  });
  function bespoke(title) {
    return '<section class="bespoke"><img loading="lazy" src="' + IMG + 'tweed-banner.jpg" alt=""><div class="in"><p class="eye">Bespoke Service</p><h2>' + (title || 'CUSTOM MADE IRISH HAT') +
      '</h2>' + (title ? '' : '<p class="t">Order a custom, handmade hat</p>') + '<a class="btn light" href="#custom-made">Enquire Now</a></div></section>';
  }
  function fit() {
    return '<section class="fit"><div class="in"><h2>Find your perfect fit</h2><p>A comfortable hat starts with the right size.<br>See how to measure your head at home.</p>' +
      '<a class="btn line" href="#size-guide">View size guide</a></div><img loading="lazy" src="' + IMG + 'fit-people.jpg" alt="People wearing CURLEWA caps"></section>';
  }
  function intro(crumb, title, lead) {
    return '<div class="intro"><p class="crumb"><a href="#home">Home</a> / ' + crumb + '</p><h1>' + title + '</h1><p class="lead">' + lead + '</p></div>';
  }
  function sizeTable(chart) {
    return '<table class="stable"><thead><tr><th>Size</th><th>CM</th><th>IN</th></tr></thead><tbody>' +
      chart.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table>';
  }

  /* ---------- pages ---------- */
  var NEW_IMG = { 'animal-look-hat': 1, 'tweed-head-band': 2, 'pillow-box-hat': 3, 'ladies-pilot-hat': 4 };
  function newOnes() { return P.filter(function (p) { return p.isNew; }); }

  function home() {
    var acc = [['shopper-bag', 1], ['custom-brown-velvet-bag', 2], ['patchwork-clutch', 3], ['crafted-tweed-purse', 4]];
    return '<section class="hero"><img src="' + IMG + 'hero.jpg" alt="Tweed cap in the CURLEWA workshop"><h1>EVERY HAT TELLS STORY</h1></section><div class="wrap">' +
      '<section class="sec"><h2 class="h20" style="margin-bottom:14px">Shop the Collection</h2><div class="cats">' +
      '<a class="cat" href="#women"><img src="' + IMG + 'cat-women.jpg" alt=""><span><b>Women</b><i>Explore</i></span></a>' +
      '<a class="cat" href="#men"><img src="' + IMG + 'cat-men.jpg" alt=""><span><b>Men</b><i>Explore</i></span></a></div></section>' +
      '<section class="sec"><div class="rowhead"><h2 class="h20">New Arrivals</h2><a href="#new-arrivals">View all</a></div><div class="grid4">' +
      newOnes().map(function (p) { return card(p, { img: 'na' + NEW_IMG[p.id] + '.jpg', more: false }); }).join('') + '</div></section>' +
      '<section class="sec"><div class="rowhead"><h2 class="h20">Accessories</h2><a href="#accessories">View all</a></div><div class="grid4">' +
      acc.map(function (a) { return card(byId(a[0]), { img: 'acc-home' + a[1] + '.jpg', more: false }); }).join('') + '</div></section>' +
      '<div style="margin-top:50px">' + bespoke() + '</div>' +
      '<section class="sec craft"><h2>Crafted from Irish Tweed for your comfort and style</h2><p>Custom hats by “Curlewa” brand are made for your comfort and stylish look.<br>Each seam and details are made by hand, carefully preserving traditions in the present day.</p>' +
      '<div class="two"><img loading="lazy" src="' + IMG + 'craft1.jpg" alt="Hat making tools and fabric"><img loading="lazy" src="' + IMG + 'craft2.jpg" alt="Weaving tweed on a loom"></div></section>' +
      '<section class="sec"><div class="galhead"><p class="eye">blog, Follow @slanaline</p><h2>Hats Gallery</h2></div><div class="gal">' +
      [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<img loading="lazy" src="' + IMG + 'gal' + i + '.jpg" alt="CURLEWA hat worn by a client">'; }).join('') +
      '</div><a class="btn line galbtn" href="' + S.instagram + '" target="_blank" rel="noopener">Visit Instagram</a></section>' +
      '<section class="who"><div class="hd"><img src="' + IMG + 'logo-dark.png" alt=""><h2>Who are we</h2></div><div class="wtext">' +
      '<p><b>CURLEWA</b> is owned by Svitlana; she is an independent milliner and textile artist. The brand’s products are for people who value quality and comfort.</p>' +
      '<p>Handmade hats, bags and textile accessories are designed to help you express your individuality with confidence and value traditions.</p>' +
      '<p>By choosing CURLEWA, you enjoy more than a beautiful accessory. Each handcrafted piece is made with attention to detail and from natural materials. Artist Svitlana is committed to sustainability.</p>' +
      '<p>Designed to be comfortable, timeless and versatile, CURLEWA creations become part of your personal story, from pieces to wear.</p>' +
      '<p class="last"><b>CURLEWA is about wearing something truly special.</b></p><a class="wmore" href="#about">Read our story →</a></div></section></div>';
  }

  var cstate = {}, TICK = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m2.5 7.5 3 3 6-7"/></svg>';
  var SORTS = [['featured', 'Featured'], ['new', 'Newest'], ['az', 'Name A–Z'], ['lo', 'Price, low to high'], ['hi', 'Price, high to low']];
  function closeMenus() { $$('.menu.on').forEach(function (m) { m.classList.remove('on'); m.previousElementSibling.setAttribute('aria-expanded', 'false'); }); }
  document.addEventListener('click', function (e) { if (!e.target.closest('.mwrap')) closeMenus(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var m = $('.menu.on'); if (m) { m.previousElementSibling.focus(); closeMenus(); } } });
  function collection(key, catSlug) {
    var c = C[key], st = cstate[key] || (cstate[key] = { cat: c.cats ? c.cats[0] : null, sort: 'featured', type: '' });
    if (c.cats) { var nc = c.cats.filter(function (x) { return slug(x) === catSlug; })[0] || (catSlug === undefined ? st.cat : c.cats[0]); if (nc !== st.cat) st.type = ''; st.cat = nc; }
    function base() { return key === 'new-arrivals' ? newOnes() : P.filter(function (p) { return p.col === key && (!c.cats || p.cat === st.cat); }); }
    function noun() { return (c.cats ? st.cat : key === 'new-arrivals' ? 'pieces' : c.title).toLowerCase(); }
    function types() {
      var b = base(), have = {}; b.forEach(function (p) { have[p.type] = (have[p.type] || 0) + 1; });
      var soon = (window.TYPES.soon[key + '/' + st.cat] || []).filter(function (x) { return !have[x]; });
      var l = window.TYPES.order.filter(function (x) { return have[x] || soon.indexOf(x) > -1; }).map(function (x) { return { v: x, n: have[x] || 0 }; });
      return [{ v: '', label: 'All ' + noun(), n: b.length }].concat(l);
    }
    function list() {
      var l = base().filter(function (p) { return !st.type || p.type === st.type; });
      if (st.sort === 'new') l.sort(function (a, b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0); });
      if (st.sort === 'az') l.sort(function (a, b) { return a.name.localeCompare(b.name); });
      if (st.sort === 'lo') l.sort(function (a, b) { return (a.price == null ? 1e9 : a.price) - (b.price == null ? 1e9 : b.price); });
      if (st.sort === 'hi') l.sort(function (a, b) { return (b.price == null ? -1 : b.price) - (a.price == null ? -1 : a.price); });
      return l;
    }
    function paint() {
      var l = list(), ty = types();
      if (st.type && !ty.some(function (x) { return x.v === st.type; })) { st.type = ''; l = list(); }
      $('#fmenu').innerHTML = ty.map(function (x) {
        var on = x.v === st.type;
        return '<li role="none"><button type="button" role="option" aria-selected="' + on + '" data-v="' + esc(x.v) + '"' + (x.n ? '' : ' disabled') + '><span>' + esc(x.label || x.v) + '</span>' +
          (x.n ? (on ? TICK : '<i>' + x.n + '</i>') : '<i class="soon">soon</i>') + '</button></li>';
      }).join('');
      $('#smenu').innerHTML = SORTS.map(function (x) { var on = x[0] === st.sort; return '<li role="none"><button type="button" role="option" aria-selected="' + on + '" data-v="' + x[0] + '"><span>' + x[1] + '</span>' + (on ? TICK : '') + '</button></li>'; }).join('');
      $('#fbtn').classList.toggle('act', !!st.type); $('#flab').textContent = st.type ? 'Filter · 1' : 'Filter';
      $('#slab').textContent = 'Sort: ' + SORTS.filter(function (x) { return x[0] === st.sort; })[0][1];
      $('#cmeta').innerHTML = '<span>' + esc(st.type || 'All ' + noun()) + ' (' + (l.length ? 'In Stock' : 'coming soon') + ')</span><span>Made by hand</span>';
      $('#cgrid').innerHTML = l.length ? '<div class="grid4">' + l.map(function (p) { return card(p, { img: key === 'new-arrivals' ? 'newarr' + NEW_IMG[p.id] + '.jpg' : null, dk: p.id === 'classic-paddy-cap' }); }).join('') + '</div>' :
        '<div class="empty"><b>' + esc(c.cats ? st.cat : c.title) + ' — coming soon</b>New pieces are on the way. You can also order one made for you — <a href="#custom-made" style="text-decoration:underline">custom made</a>.</div>';
    }
    app.innerHTML = '<div class="wrap">' + intro(c.crumb, c.title, c.text) +
      '<div class="photo edphoto"><img src="' + IMG + c.photo + '" alt="">' + (c.overlay ? '<div class="ov">' + c.overlay + '</div>' : '') + '</div>' +
      (c.cats ? '<div class="chips" role="tablist" aria-label="Categories">' + c.cats.map(function (x) { return '<button class="chip' + (x === st.cat ? ' on' : '') + '" role="tab" aria-selected="' + (x === st.cat) + '" data-cat="' + x + '">' + x + '</button>'; }).join('') + '</div>' : '') + '<div class="rule"></div>' +
      '<div class="tools"><div class="mwrap f"><button class="tool f" id="fbtn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="fmenu"><svg width="21" height="21" viewBox="0 0 21 21" fill="none" stroke="#111" stroke-width="1.5" stroke-linecap="round"><path d="M3 6h7M3 10.5h5M3 15h5"/><circle cx="13.5" cy="11" r="3.3"/><path d="m16 13.5 2.5 2.5"/></svg><span id="flab">Filter</span></button><ul class="menu" id="fmenu" role="listbox" aria-label="Filter by type"></ul></div>' +
      '<div class="mwrap s"><button class="tool s" id="sbtn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="smenu"><span id="slab"></span>' + CHEV + '</button><ul class="menu r" id="smenu" role="listbox" aria-label="Sort products"></ul></div></div>' +
      '<div class="meta" id="cmeta"></div><div id="cgrid"></div><div class="banners">' + bespoke(key === 'new-arrivals' ? 'CUSTOM MADE IRISH HEADWEAR' : null) + fit() + '</div></div>';
    paint();
    [['#fbtn', '#fmenu', 'type'], ['#sbtn', '#smenu', 'sort']].forEach(function (m) {
      var btn = $(m[0]), menu = $(m[1]);
      btn.onclick = function () { var was = menu.classList.contains('on'); closeMenus(); if (!was) { menu.classList.add('on'); btn.setAttribute('aria-expanded', 'true'); } };
      menu.onclick = function (e) { var o = e.target.closest('button'); if (!o || o.disabled) return; st[m[2]] = o.dataset.v; closeMenus(); paint(); btn.focus(); };
      menu.onkeydown = btn.onkeydown = function (e) {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; e.preventDefault();
        if (!menu.classList.contains('on')) btn.click();
        var os = $$('button:not([disabled])', menu), k = os.indexOf(document.activeElement);
        os[(k + (e.key === 'ArrowDown' ? 1 : -1) + os.length) % os.length].focus();
      };
    });
    $$('.chip').forEach(function (b) { b.onclick = function () { st.cat = b.dataset.cat; st.type = ''; $$('.chip').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); paint(); }; });
  }

  function product(id) {
    var p = byId(id); if (!p) return notFound();
    var c = C[p.col], st = { color: p.colors && cardColor[p.id] < p.colors.length ? cardColor[p.id] || 0 : 0, img: 0, size: p.sizes ? (p.sizes.indexOf('M') > -1 ? 'M' : p.sizes[0]) : null, qty: 1 };
    function imgs() { return p.colors ? p.colors[st.color].imgs : p.imgs; }
    function cm(sz) { var r = (p.chart || []).filter(function (x) { return x[0] === sz; })[0]; return r && r[1] !== '—' ? ' · ' + r[1] + ' cm' : ''; }
    var isHat = p.kind === 'hat';
    var details = '<h2>Product details</h2><table class="dtable"><tbody>' + Object.keys(p.details).map(function (k) { return '<tr><th scope="row">' + k + '</th><td>' + esc(p.details[k]) + '</td></tr>'; }).join('') + '</tbody></table>';
    app.innerHTML = '<div class="wrap"><div class="intro" style="min-height:0"><p class="crumb"><a href="#home">Home</a> / <a href="#' + p.col + '">' + c.crumb + '</a> / ' + esc(p.title || p.name) + '</p></div>' +
      '<div class="pd' + (isHat ? '' : ' acc') + '"><div class="left"><div class="gwrap"><div class="gallery" id="gal" tabindex="0" aria-label="Product photos"></div>' +
      '<button class="garrow l" id="gprev" aria-label="Previous photo">' + ARROW(-1) + '</button><button class="garrow r" id="gnext" aria-label="Next photo">' + ARROW(1) + '</button><div class="dots" id="dots"></div></div>' +
      '<div class="thumbs" id="thumbs"></div>' +
      (isHat ? (p.lifestyle ? '<img class="life" loading="lazy" src="' + IMG + p.lifestyle + '" alt="CURLEWA cap worn outdoors">' : '') :
        (p.dim ? '<div class="sguide-l"><h2>Size guide</h2><table class="stable"><thead><tr><th>Size</th><th>CM</th></tr></thead><tbody><tr><td>1</td><td>' + p.dim + '</td></tr></tbody></table></div>' : '')) +
      '</div><div class="right"><div class="buy"><h1>' + esc(p.title || p.name) + '</h1><p class="price">' + money(p.price) + '</p><p class="desc">' + p.desc.map(esc).join('<br>') + '</p>' +
      (p.colors ? '<div class="opt"><div class="lab"><span id="clab">Color</span></div><div class="sws" id="sws">' + p.colors.map(function (k, i) { return '<button class="sw" data-i="' + i + '" aria-label="' + esc(k.name) + '"><img src="' + IMG + k.sw + '" alt=""></button>'; }).join('') + '</div></div>' : '') +
      (p.sizes ? '<div class="opt"><div class="lab"><span id="slab"></span><a href="#size-guide">Size guide</a></div><div class="sizes" id="sizes">' + p.sizes.map(function (s) { return '<button data-s="' + s + '">' + s + '</button>'; }).join('') + '</div></div>' : '') +
      (p.price != null ? '<div class="opt"><div class="lab"><span>Quantity</span></div><div class="qty"><button id="qm" aria-label="Decrease quantity">' + MINUS + '</button><span id="qv" aria-live="polite">1</span><button id="qp" aria-label="Increase quantity">' + PLUS + '</button></div></div>' +
        '<div class="acts"><button class="pri" id="buy">PURCHASE</button><button class="sec2" id="add">ADD TO CART</button></div>' :
        '<div class="acts"><button class="pri" id="enq">ENQUIRE ABOUT THIS PIECE</button></div>') +
      '</div>' +
      '<div class="pinfo">' + details + (isHat ? '<h2 id="sg">Size guide</h2><p class="guide">Measure around your head, just above your eyebrows and ears.</p>' + sizeTable(p.chart) +
        (p.sizes.indexOf('XXL') > -1 ? '<p class="note">XXL is available. Please contact us</p>' : '') : '') + '<p class="deliv">Delivery: ' + esc(S.delivery) + '</p></div></div></div>' +
      '<div class="banners" style="margin-top:42px">' + bespoke() + fit() + '</div></div>';

    var gal = $('#gal');
    function paintGallery() {
      var l = imgs(); st.img = 0;
      gal.innerHTML = l.map(function (f, i) { return '<div><img src="' + IMG + f + '" alt="' + esc(p.name) + ' — photo ' + (i + 1) + '"></div>'; }).join('');
      $('#thumbs').innerHTML = l.length > 1 ? l.map(function (f, i) { return '<button data-i="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + IMG + f + '" alt=""></button>'; }).join('') : '';
      $('#dots').innerHTML = l.length > 1 ? l.map(function () { return '<i></i>'; }).join('') : '';
      $('#gprev').hidden = $('#gnext').hidden = l.length < 2;
      gal.scrollLeft = 0; mark();
    }
    function mark() {
      $$('#thumbs button').forEach(function (b, i) { b.classList.toggle('on', i === st.img); });
      $$('#dots i').forEach(function (b, i) { b.classList.toggle('on', i === st.img); });
    }
    function go(i) { var n = imgs().length; st.img = (i + n) % n; gal.scrollTo({ left: gal.clientWidth * st.img, behavior: 'smooth' }); mark(); }
    gal.addEventListener('scroll', function () { var i = Math.round(gal.scrollLeft / (gal.clientWidth || 1)); if (i !== st.img) { st.img = i; mark(); } });
    gal.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(st.img + 1); if (e.key === 'ArrowLeft') go(st.img - 1); });
    $('#gprev').onclick = function () { go(st.img - 1); }; $('#gnext').onclick = function () { go(st.img + 1); };
    $('#thumbs').onclick = function (e) { var b = e.target.closest('button'); if (b) go(+b.dataset.i); };
    function paintOpts() {
      $$('#sws .sw').forEach(function (b, i) { b.classList.toggle('on', i === st.color); b.setAttribute('aria-pressed', i === st.color); });
      
      $$('#sizes button').forEach(function (b) { b.classList.toggle('on', b.dataset.s === st.size); b.setAttribute('aria-pressed', b.dataset.s === st.size); });
      if (p.sizes) $('#slab').textContent = 'Size: ' + st.size + cm(st.size);
      if ($('#qv')) $('#qv').textContent = st.qty;
    }
    if ($('#sws')) $('#sws').onclick = function (e) { var b = e.target.closest('.sw'); if (b) { st.color = +b.dataset.i; cardColor[p.id] = st.color; paintGallery(); paintOpts(); } };
    if ($('#sizes')) $('#sizes').onclick = function (e) { var b = e.target.closest('button'); if (b) { st.size = b.dataset.s; paintOpts(); } };
    if ($('#qm')) { $('#qm').onclick = function () { st.qty = Math.max(1, st.qty - 1); paintOpts(); }; $('#qp').onclick = function () { st.qty = Math.min(20, st.qty + 1); paintOpts(); }; }
    function line() { return { id: p.id, color: p.colors ? st.color : null, size: st.size, qty: st.qty }; }
    if ($('#add')) { $('#add').onclick = function () { var wasEmpty = !cart.length; addToCart(line()); if (wasEmpty && window.matchMedia('(max-width:900px)').matches) openCart(); else toast('Added to cart'); }; $('#buy').onclick = function () { addToCart(line()); openCart('checkout'); }; }
    if ($('#enq')) $('#enq').onclick = function () {
      prefill = { topic: 'Product enquiry', message: 'Hello, I am interested in “' + p.name + '”' + (st.size ? ' (size ' + st.size + ')' : '') + '. Could you tell me the price and availability?' };
      location.hash = 'contact';
    };
    paintGallery(); paintOpts();
  }

  function customMade() {
    var made = [['custom1.jpg', 'Unique headwear'], ['custom2.jpg', 'Corporative headwear'], ['custom3.jpg', 'One of a kind commissions']];
    app.innerHTML = '<div class="wrap">' + intro('Custom Made', 'Custom Made Per Order', 'Your size, your fabric, your shape. A hat made for one person only: you.') +
      '<div class="photo edphoto"><img src="' + IMG + 'ed-custom.jpg" alt="Weaving tweed on a loom"></div>' +
      '<section style="margin-top:48px"><h2 class="h20" style="margin-bottom:14px">Made per order</h2><div class="grid4">' + made.map(function (m) {
        return '<a class="card" href="#contact" data-custom="' + m[1] + '"><div class="ph"><img loading="lazy" src="' + IMG + m[0] + '" alt="' + m[1] + '"></div><h3>' + m[1] + '</h3><p class="sub">Handmade</p></a>';
      }).join('') + '</div></section>' +
      '<section class="box cream" style="margin-top:48px;display:block"><h2 class="t24">The features of our hats</h2><p class="p16" style="margin-top:14px;max-width:900px">A custom-made hat takes all your preferences into account. We will always advise you on the color and shape that truly suit you. Our items feature a natural lining that prevents a “greenhouse effect” on your scalp and hair, while the natural fibers of Irish tweed offer unique protection against cold and wind.</p>' +
      '<a class="btn dark" style="margin-top:22px;border-radius:3px" href="#contact" data-custom="Custom made order">Enquire Now</a></section>' +
      '<section style="margin-top:48px"><h2 class="h20" style="margin-bottom:14px">Custom Made Items for sale</h2><div class="grid4">' +
      newOnes().map(function (p) { return card(p, { img: 'custom' + (NEW_IMG[p.id] + 3) + '.jpg', more: false }); }).join('') + '</div></section>' +
      '<div class="banners" style="margin-top:30px">' + fit() + '</div></div>';
    $$('[data-custom]').forEach(function (a) { a.addEventListener('click', function () { prefill = { topic: 'Custom order', message: 'Hello, I would like to ask about: ' + a.dataset.custom + '.' }; }); });
  }

  function about() {
    var tiles = [['about-hats.jpg', 'Hats & headwear', 'Explore headwear →', 'women'], ['about-bags.jpg', 'Bags & accessories', 'Explore accessories →', 'accessories'], ['about-comm.jpg', 'One of a kind commissions', 'Discuss your idea →', 'custom-made']];
    var vals = [['01', 'Made by hand', 'Attention to every seam, shape and detail — the character of a handcrafted piece.'], ['02', 'Comfort comes first', 'Thoughtfully selected fabrics and natural linings, chosen with everyday wear in mind.'], ['03', 'Made to be yours', 'Timeless, versatile designs that help you express your own sense of style.']];
    app.innerHTML = '<div class="wrap">' + intro('About us', 'About us', 'Handmade pieces. Individual character. A story of craft.') +
      '<section class="split top"><div style="padding-top:41px"><h2 class="t32">Every hat tells a story.</h2><p class="p16" style="margin-top:24px;max-width:535px">CURLEWA is owned by Svitlana Savelieva, an independent milliner and textile artist creating handmade hats, bags and textile accessories.</p>' +
      '<p class="p16" style="margin-top:33px;max-width:535px">Her pieces are for people who value quality, comfort and the freedom to express their individuality — in everyday life and on special occasions.</p>' +
      '<p class="t18" style="margin-top:76px">Svitlana Savelieva</p><p style="color:#666;line-height:22px;margin-top:6px">Independent milliner &amp; textile artist</p></div>' +
      '<div class="photo" style="height:440px"><img src="' + IMG + 'about-maker.jpg" alt="Svitlana and a client wearing CURLEWA caps"></div></section>' +
      '<section class="split top" style="margin-top:50px"><div class="photo" style="height:350px"><img loading="lazy" src="' + IMG + 'about-tweed.jpg" alt="A closer look at tweed weaving"></div><div style="padding:24px 0 0 35px"><p class="eye12">Materials &amp; craft</p><h2 class="t28" style="margin-top:16px">Irish tweed.<br>Made personal.</h2>' +
      '<p class="p16" style="margin-top:22px;max-width:540px">The texture and character of Irish tweed are at the heart of CURLEWA. Each seam and detail is made by hand, carrying traditional craft into the present day.</p>' +
      '<p class="p16" style="margin-top:30px;max-width:540px">Carefully chosen fabrics and cotton or silk linings bring together a considered finish, comfort and personal style.</p></div></section>' +
      '<section class="grid3 values">' + vals.map(function (v) { return '<div><p class="eye12">' + v[0] + '</p><h3 class="t18">' + v[1] + '</h3><p class="p14">' + v[2] + '</p></div>'; }).join('') + '</section>' +
      '<section style="margin-top:64px"><h2 class="t24">Made by CURLEWA</h2><p style="color:#555;line-height:22px;margin-top:9px">Handmade hats, bags and textile accessories, each with its own character.</p><div class="grid3" style="margin-top:19px">' +
      tiles.map(function (t) { return '<a class="tile" href="#' + t[3] + '"><img loading="lazy" src="' + IMG + t[0] + '" alt=""><h3 class="t18">' + t[1] + '</h3><span class="more">' + t[2] + '</span></a>'; }).join('') + '</div></section>' +
      '<section class="box cream" style="align-items:flex-start;flex-wrap:nowrap"><h2 class="t24" style="flex:0 0 350px;max-width:100%">The story behind<br>CURLEWA</h2><p class="p16" style="line-height:27px">The name CURLEWA is inspired by the curlew, a bird associated with Ireland. For Svitlana, it represents freedom, individuality and finding your own way — ideas reflected in pieces made to feel personal.</p></section>' +
      '<section class="box out" style="margin-bottom:40px"><div><h2 class="t24">Something made just for you</h2><p style="color:#555;line-height:22px;margin-top:20px">Have an idea for a hat, bag or accessory? Start a conversation with Svitlana.</p></div>' +
      '<div class="btns"><a class="btn dark" href="#custom-made">CUSTOM MADE</a><a class="btn line" href="#contact">CONTACT US</a></div></section></div>';
    if (window.innerWidth < 900) $$('.box.cream').forEach(function (b) { b.style.flexWrap = 'wrap'; });
  }

  function blog() {
    var IGL = ' href="' + S.instagram + '" target="_blank" rel="noopener"';
    var st = [['blog1.jpg', 'Small details, made by hand', 'From shaping the fabric to the finishing touches, every seam is part of the story. A closer look at the craft behind CURLEWA.'],
      ['blog2.jpg', 'Why we love Irish tweed', 'Texture, character and tradition. Irish tweed brings a distinctive feel to hats and accessories, making each piece personal.'],
      ['blog3.jpg', 'Find your perfect hat size', 'Start with a tape measure just above your eyebrows and ears. A comfortable fit makes all the difference to an everyday hat.']];
    app.innerHTML = '<div class="wrap">' + intro('Blog', 'Blog &amp; news', 'Studio stories, useful guides and the latest from CURLEWA.') +
      '<section class="split top"><div style="padding-top:36px"><p class="eye12">Seasonal news · Coming soon</p><h2 class="t32" style="margin-top:28px">The Christmas drop<br>is coming.</h2><p class="p16" style="margin-top:24px;max-width:520px">Something new is on its way for the festive season. Follow @slanaline for collection previews and the latest Christmas drop news.</p>' +
      '<a class="btn dark" style="margin-top:38px;border-radius:3px;width:324px;max-width:100%;letter-spacing:0"' + IGL + '>FOLLOW THE DROP ON INSTAGRAM</a></div>' +
      '<div class="photo" style="height:410px"><img src="' + IMG + 'blog-feature.jpg" alt="Client in a leopard print CURLEWA hat"></div></section>' +
      '<section style="margin-top:64px"><h2 class="t24">Latest stories</h2><p style="color:#555;line-height:22px;margin-top:10px">From the workbench to your everyday wardrobe.</p><div class="grid3" style="margin-top:18px;padding-bottom:47px">' +
      st.map(function (s) { return '<article class="story"><img loading="lazy" src="' + IMG + s[0] + '" alt=""><h3 class="t18">' + s[1] + '</h3><p class="p14">' + s[2] + '</p><a' + IGL + '>More from @slanaline ↗</a></article>'; }).join('') + '</div></section>' +
      '<section style="margin-top:64px;margin-bottom:85px"><div class="ighead"><div><h2 class="t24"><a' + IGL + '>From @slanaline</a></h2><p style="color:#555;line-height:22px;margin-top:10px">More handmade pieces, personal style and moments behind the scenes.</p></div>' +
      '<a class="btn line" style="margin-top:10px;border-radius:3px;width:218px;letter-spacing:0"' + IGL + '>VISIT INSTAGRAM</a></div>' +
      '<div class="ig4">' + [1, 2, 3, 4].map(function (i) { return '<img loading="lazy" src="' + IMG + 'ig' + i + '.jpg" alt="From the CURLEWA Instagram">'; }).join('') + '</div>' +
      '<div class="igfoot"><span>Follow along for new pieces and Christmas drop updates.</span><a' + IGL + '>instagram.com/slanaline</a></div></section></div>';
  }

  var prefill = null;
  var PLACE = S.place;
  /* a new iframe is created for each view: changing src on the old one would add steps to the browser Back button */
  function showMap(view) {
    var box = $('#vframe'), fr = document.createElement('iframe');
    box.innerHTML = '<p>The map did not load here.<br><a href="' + PLACE.link + '" target="_blank" rel="noopener">Open it in Google Maps</a></p>';
    fr.title = view === 'street' ? 'Street View near ' + PLACE.name + ', Limerick' : 'Map: CURLEWA at ' + PLACE.name + ', Limerick';
    fr.loading = 'lazy'; fr.allowFullscreen = true; fr.referrerPolicy = 'strict-origin-when-cross-origin';
    fr.src = PLACE[view];
    box.appendChild(fr);
  }
  /* where a host page forbids embeds (e.g. a preview), remove the empty frame so the link under it shows */
  document.addEventListener('securitypolicyviolation', function (e) {
    var fr = $('#vframe iframe');
    if (fr && /frame|child/.test(e.effectiveDirective || e.violatedDirective)) fr.remove();
  });

  function contact() {
    var topics = ['Product enquiry', 'Sizing', 'Custom order', 'Existing order', 'Delivery', 'Something else'];
    app.innerHTML = '<div class="wrap"><div class="intro" style="padding-top:12px"><p class="crumb"><a href="#home">Home</a> / Contact us</p><h1 style="margin-top:16px">Contact us</h1><p class="lead">Questions, custom ideas or a little help finding the right piece — get in touch.</p></div>' +
      '<div class="contact"><div class="info"><h2 class="t24">Get in touch with Svitlana</h2><p class="p16">Have a question about a hat, your size or a custom order? Send a message and tell us a little about what you have in mind.</p>' +
      '<dl class="ways"><div><dt>Email</dt><dd><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a></dd></div>' +
      (S.phone ? '<div><dt>Phone</dt><dd><a href="tel:' + esc(S.phone.replace(/[^+\d]/g, '')) + '">' + esc(S.phone) + '</a></dd></div>' : '') +
      '<div><dt>Instagram</dt><dd><a href="' + S.instagram + '" target="_blank" rel="noopener">@slanaline</a></dd></div>' +
      '<div><dt>Find us</dt><dd><a href="#contact" data-tomap>' + esc(PLACE.name) + ', Limerick</a></dd></div></dl>' +
      '<div class="notes"><div><h3>Planning a custom piece?</h3><p class="p14">Tell us what you would like to make, the fabrics or colours you have in mind and when you need it. A little detail is a helpful starting point.</p></div>' +
      '<div><h3>About an existing order?</h3><p class="p14">Please include your order number in the message so we can understand your enquiry.</p></div></div></div>' +
      '<div><h2 class="t24">Send a message</h2><form class="form" id="cform" novalidate>' +
      '<label>Your name *<input name="name" required placeholder="Your name" autocomplete="name"></label><label>Email address *<input name="email" type="email" required placeholder="you@example.com" autocomplete="email"></label>' +
      '<label class="full">Topic<select name="topic" class="ph"><option value="">Select a topic</option>' + topics.map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select></label>' +
      '<label class="full">Message *<textarea name="message" required placeholder="How can we help?"></textarea><small style="display:block;margin-top:18px">Please do not include card or payment details.</small></label>' +
      '<div class="full"><button class="btn dark" type="submit">SEND MESSAGE</button><small style="display:block;margin-top:25px">* Required fields</small></div><div class="full" id="cout" role="status"></div></form></div></div>' +
      '<section class="visit" id="visit"><div class="vinfo"><h2 class="t24">Find us in Limerick</h2><p class="addr"><b>' + esc(PLACE.name) + '</b>' + PLACE.address.map(function (l) { return '<br>' + esc(l); }).join('') + '</p>' +
      '<dl class="hours">' + PLACE.hours.map(function (h) { return '<div><dt>' + esc(h[0]) + '</dt><dd>' + esc(h[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<a class="btn dark" href="' + PLACE.directions + '" target="_blank" rel="noopener">Get directions</a></div>' +
      '<div class="vmap"><div class="vtabs" role="group" aria-label="Map view"><button type="button" data-view="map" aria-pressed="true">Map</button><button type="button" data-view="street" aria-pressed="false">Street View</button></div><div class="vframe" id="vframe"></div></div></section></div>';
    var f = $('#cform');
    showMap('map');
    $$('.vtabs button').forEach(function (b) {
      b.onclick = function () {
        if (b.getAttribute('aria-pressed') === 'true') return;
        $$('.vtabs button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        showMap(b.dataset.view);
      };
    });
    $('[data-tomap]').onclick = function (e) { e.preventDefault(); $('#visit').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    if (prefill) { f.topic.value = prefill.topic; f.message.value = prefill.message; prefill = null; }
    f.topic.classList.toggle('ph', !f.topic.value); f.topic.onchange = function () { this.classList.toggle('ph', !this.value); };
    f.onsubmit = function (e) {
      e.preventDefault();
      if (!valid(f)) return;
      send('Message from the website', [['Name', f.name.value], ['Email', f.email.value], ['Topic', f.topic.value || '—'], ['Message', f.message.value]], $('#cout'));
    };
  }

  function faq() {
    var G = [['Sizing & materials', [['How do I find the right hat size?', 'Measure around your head, just above your eyebrows and ears, then compare the measurement with the size guide on the product page. If you are between sizes or unsure, contact Svitlana before ordering.'],
      ['What sizes are available?', 'Sizes vary by style. The Classic Paddy Cap is available in S–XXL. Check the size options and measurements on the individual product page before choosing your size.'],
      ['What materials are used?', 'CURLEWA uses Irish tweed and carefully selected fabrics. The outer fabric and lining can differ between pieces, so check the composition listed on the individual product page.']]],
    ['Custom orders & care', [['Can I request a custom-made piece?', 'Yes. Share the type of item, the style, colours or fabrics you have in mind, and when you would like it. Use Contact us to start a conversation with Svitlana.'],
      ['Can I coordinate a hat with a bag or accessory?', 'You can discuss a coordinating hat, bag or textile accessory with Svitlana. Send your colours or ideas to explore what is possible for your custom piece.'],
      ['How should I care for my hat?', 'Care depends on the fabric and finish. Check the care information for your particular piece. If you are unsure, contact Svitlana for guidance before washing or applying a cleaning treatment.']]],
    ['Orders & delivery', [['How long does a custom order take?', 'Timing depends on the piece and the details of the request. Discuss your preferred date with Svitlana before ordering so the timing can be confirmed.'],
      ['Where do you deliver and what does it cost?', 'For delivery availability, cost and estimated timing, please contact us with your destination and the piece you are interested in.'],
      ['Can I return or exchange an item?', 'Please contact Svitlana to confirm the applicable return or exchange terms before sending an item back. For a custom piece, discuss these conditions before placing your order.'],
      ['How can I get help with an existing order?', 'Use Contact us and include your order number and a short description of your question. This gives Svitlana the details needed to understand your enquiry.']]]];
    app.innerHTML = '<div class="wrap"><div class="intro" style="padding-top:12px"><p class="crumb"><a href="#home">Home</a> / FAQ</p><h1 style="margin-top:16px">Frequently asked questions</h1><p class="lead">A little help with sizing, materials, custom pieces and your order.</p></div>' +
      '<div class="faq"><nav aria-label="On this page"><p class="eye12" style="margin:0">On this page</p>' + G.map(function (g, i) { return '<a href="#faq" data-sec="fs' + i + '">' + esc(g[0]) + '</a>'; }).join('') + '<p>Answers to the questions<br>we can help you with.</p></nav><div>' +
      G.map(function (g, i) { return '<section id="fs' + i + '"><h2 class="t24">' + esc(g[0]) + '</h2>' + g[1].map(function (x) { return '<details open><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }).join('') + '</section>'; }).join('') + '</div></div>' +
      '<section class="box cream" style="margin-bottom:40px"><div><h2 class="t24">Still have a question about our product?</h2><p style="color:#555;line-height:22px;margin-top:23px">Send Svitlana a message about sizing, a custom idea or your order.</p></div><a class="btn dark" style="width:204px" href="#contact">CONTACT US</a></section></div>';
    $$('.faq nav a').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); document.getElementById(a.dataset.sec).scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
  }

  function sizeGuide() {
    var hat = byId('classic-paddy-cap');
    app.innerHTML = '<div class="wrap">' + intro('Size guide', 'Size guide', 'A comfortable hat starts with the right size. See how to measure your head at home.') +
      '<div class="split" style="align-items:start"><div style="max-width:420px"><p class="p16">Measure around your head, just above your eyebrows and ears. Keep the tape level and snug, not tight, then compare the measurement with the table.</p>' +
      sizeTable(hat.chart) + '<p class="note">XXL is available. Please contact us</p><p class="p14" style="margin-top:22px">Sizes vary by style — each product page shows the sizes that piece is made in. Between sizes or unsure? <a href="#contact" style="text-decoration:underline;color:#111">Ask Svitlana</a> before ordering.</p></div>' +
      '<div class="photo" style="height:350px"><img src="' + IMG + 'craft1.jpg" alt="Hat making tools and a tape measure"></div></div><div class="banners">' + bespoke() + '</div></div>';
  }
  function notFound() { app.innerHTML = '<div class="wrap"><div class="empty" style="padding:120px 0"><b>Page not found</b><a href="#home" style="text-decoration:underline">Back to the home page</a></div></div>'; }

  /* ---------- forms ---------- */
  function valid(f) {
    var bad = $$('[required]', f).filter(function (i) { return !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); });
    $$('[required]', f).forEach(function (i) { i.style.borderColor = bad.indexOf(i) > -1 ? '#b3261e' : ''; i.setAttribute('aria-invalid', bad.indexOf(i) > -1); });
    if (bad.length) { bad[0].focus(); toast('Please fill in the required fields'); }
    return !bad.length;
  }
  function send(subject, rows, out) {
    var text = rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n');
    if (S.formEndpoint) {
      out.innerHTML = '<div class="sendbox">Sending…</div>';
      fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ subject: subject, message: text }) })
        .then(function (r) { if (!r.ok) throw 0; out.innerHTML = '<div class="sendbox"><b>Thank you — your message has been sent.</b> Svitlana will reply by email.</div>'; })
        .catch(function () { manual(subject, text, out, 'We could not send it automatically.'); });
    } else manual(subject, text, out);
  }
  function manual(subject, text, out, lead) {
    var mail = 'mailto:' + S.email + '?subject=' + encodeURIComponent('CURLEWA — ' + subject) + '&body=' + encodeURIComponent(text);
    out.innerHTML = '<div class="sendbox"><b>' + (lead ? lead + ' ' : '') + 'Your message is ready — one more step to send it.</b><p class="p14" style="margin-top:6px">Copy it and send it to <b style="color:#111">' + esc(S.email) + '</b> or as a direct message on Instagram <b style="color:#111">@slanaline</b>.</p>' +
      '<pre>' + esc(text) + '</pre><div class="row"><button type="button" class="btn dark" data-copy>Copy message</button><a class="btn line" href="' + mail + '">Open email app</a><a class="btn line" href="' + S.instagram + '" target="_blank" rel="noopener">Open Instagram</a></div></div>';
    $('[data-copy]', out).onclick = function () {
      var b = this;
      try { navigator.clipboard.writeText(text).then(function () { b.textContent = 'Copied'; }, function () { toast('Select the text and copy it manually'); }); } catch (e) { toast('Select the text and copy it manually'); }
    };
    out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  $('#news').onsubmit = function (e) {
    e.preventDefault();
    var v = $('#nemail').value.trim(), m = $('#newsmsg');
    if (!/^\S+@\S+\.\S+$/.test(v)) { m.textContent = 'Please enter a valid email address.'; return; }
    if (S.formEndpoint) {
      fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ subject: 'Newsletter', email: v }) })
        .then(function (r) { m.textContent = r.ok ? 'Thank you — you are subscribed.' : 'Something went wrong. Please try again later.'; }, function () { m.textContent = 'Something went wrong. Please try again later.'; });
    } else m.innerHTML = 'The newsletter is not connected yet. For news, follow <a href="' + S.instagram + '" target="_blank" rel="noopener" style="text-decoration:underline">@slanaline</a>.';
  };

  /* ---------- cart ---------- */
  var KEY = 'curlewa-cart-v1', cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]').filter(function (l) { var p = byId(l.id); return p && p.price != null; }); } catch (e) { cart = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} badge(); }
  function badge() { var n = cart.reduce(function (a, l) { return a + l.qty; }, 0), b = $('#badge'); b.textContent = n; b.hidden = !n; $('#cartbtn').setAttribute('aria-label', 'Open cart, ' + n + ' item' + (n === 1 ? '' : 's')); }
  function addToCart(l) {
    var ex = cart.filter(function (x) { return x.id === l.id && x.color === l.color && x.size === l.size; })[0];
    if (ex) ex.qty = Math.min(20, ex.qty + l.qty); else cart.push(l);
    save();
  }
  function total() { return cart.reduce(function (a, l) { return a + byId(l.id).price * l.qty; }, 0); }
  function lineText(l) { var p = byId(l.id); return l.qty + ' × ' + p.name + (l.color != null ? ', ' + p.colors[l.color].name : '') + (l.size ? ', size ' + l.size : '') + ' — €' + p.price * l.qty; }
  function openCart(view) { renderCart(view); panel(drawer, true); }
  function renderCart(view) {
    var head = '<div class="top"><button id="dclose" aria-label="Close cart">' + CROSS + '</button><b>' + (view === 'checkout' ? 'Checkout' : 'Your cart') + '</b><span style="width:24px"></span></div>';
    if (!cart.length) {
      drawer.innerHTML = head + '<div class="body"><div class="empty"><b>Your cart is empty</b>Have a look at the <a href="#new-arrivals" style="text-decoration:underline">new arrivals</a>.</div></div>';
    } else if (view === 'checkout') {
      drawer.innerHTML = head + '<div class="body"><p class="p14" style="margin-bottom:6px">' + cart.map(lineText).map(esc).join('<br>') + '</p><p style="font-weight:600;margin-bottom:20px">Total: €' + total() + '</p>' +
        '<form class="form" id="oform" novalidate><label>Your name *<input name="name" required autocomplete="name"></label><label>Email address *<input name="email" type="email" required autocomplete="email"></label>' +
        '<label>Phone<input name="phone" type="tel" autocomplete="tel"></label><label>Delivery address *<textarea name="address" required style="height:96px" autocomplete="street-address"></textarea></label>' +
        '<label>Note<textarea name="note" style="height:72px" placeholder="Anything we should know?"></textarea></label>' +
        '<small>No payment is taken on this page. Svitlana confirms your order, delivery and payment with you directly.</small>' +
        '<button class="co" type="submit" style="max-width:none">PLACE ORDER REQUEST</button><button type="button" id="back" style="text-decoration:underline;font-size:13px">← Back to cart</button><div id="oout" role="status"></div></form></div>';
      $('#back').onclick = function () { renderCart(); };
      $('#oform').onsubmit = function (e) {
        e.preventDefault(); var f = this; if (!valid(f)) return;
        send('Order request', [['Order', '\n' + cart.map(lineText).join('\n')], ['Total', '€' + total()], ['Name', f.name.value], ['Email', f.email.value], ['Phone', f.phone.value || '—'], ['Address', f.address.value], ['Note', f.note.value || '—']], $('#oout'));
      };
    } else {
      drawer.innerHTML = head + '<div class="body">' + cart.map(function (l, i) {
        var p = byId(l.id), im = p.colors ? p.colors[l.color].imgs[0] : p.imgs[0], r = (p.chart || []).filter(function (x) { return x[0] === l.size; })[0];
        return '<div class="citem"><a class="im" href="#p-' + p.id + '"><img src="' + IMG + im + '" alt=""></a><div><h3>' + esc(p.title || p.name) + '</h3><p class="pr">€' + p.price + '</p>' +
          (l.size ? '<p class="sz">Size: ' + l.size + (r && r[1] !== '—' ? ' · ' + r[1] + ' cm' : '') + '</p>' : '') + (l.color != null ? '<p class="sz" style="font-weight:400;color:#555">' + esc(p.colors[l.color].name) + '</p>' : '') +
          '<div class="qrow"><div class="qty"><button data-q="-1" data-i="' + i + '" aria-label="Decrease quantity">' + MINUS + '</button><span>' + l.qty + '</span><button data-q="1" data-i="' + i + '" aria-label="Increase quantity">' + PLUS + '</button></div><button class="rm" data-rm="' + i + '">Remove</button></div></div></div>';
      }).join('') + '</div><div class="foot"><div class="tot"><span>Total</span><span>€' + total() + '</span></div><button class="co" id="co">CHECKOUT</button><p class="dl">Delivery time: 2-5 working days</p></div>';
      $('#co').onclick = function () { renderCart('checkout'); };
    }
    $('#dclose').onclick = function () { panel(drawer, false); };
  }
  drawer.addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
    if (b) { var l = cart[+b.dataset.i]; l.qty = Math.max(1, Math.min(20, l.qty + +b.dataset.q)); save(); renderCart(); }
    if (r) { cart.splice(+r.dataset.rm, 1); save(); renderCart(); }
    if (e.target.closest('a[href^="#"]')) panel(drawer, false);
  });
  $('#cartbtn').onclick = function () { openCart(); };
  var tt;
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2200); }

  /* ---------- router ---------- */
  var TITLES = { home: 'Custom Irish Hats', 'custom-made': 'Custom Made Per Order', about: 'About us', blog: 'Blog & news', contact: 'Contact us', faq: 'FAQ', 'size-guide': 'Size guide' };
  function route() {
    var h = (location.hash || '#home').slice(1) || 'home', first = !route.done; route.done = true;
    var key = Object.keys(C).filter(function (k) { return h === k || h.indexOf(k + '-') === 0; })[0];
    if (h === 'home') app.innerHTML = home();
    else if (h.indexOf('p-') === 0) product(h.slice(2));
    else if (key) collection(key, h === key ? undefined : h.slice(key.length + 1));
    else if (h === 'custom-made') customMade();
    else if (h === 'about') about();
    else if (h === 'blog') blog();
    else if (h === 'contact') contact();
    else if (h === 'faq') faq();
    else if (h === 'size-guide') sizeGuide();
    else notFound();
    var p = h.indexOf('p-') === 0 && byId(h.slice(2));
    document.title = (p ? p.name : key ? C[key].title : TITLES[h] || 'Page not found') + ' — CURLEWA';
    $$('.mgroup > a', mm).forEach(function (a) { a.classList.toggle('cur', a.getAttribute('href') === '#' + (key || h)); });
    $$('.macc', mm).forEach(function (b) { b.classList.toggle('cur', b.getAttribute('aria-controls') === 'msub-' + key); });
    $$('#navlist a, #navlist button').forEach(function (a) { var on = a.getAttribute('href') === '#' + (key || h); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (!first) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
  }
  /* phone header: hides while scrolling down, comes back on the first scroll up */
  var hdr = $('.hdr'), lastY = window.scrollY, ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = Math.max(0, window.scrollY), d = y - lastY;
      if (y < 80 || d < -4 || document.activeElement === q || scrim.classList.contains('on')) hdr.classList.remove('hide');
      else if (d > 6) { hdr.classList.add('hide'); sres.classList.remove('on'); }
      if (Math.abs(d) > 4) lastY = y;
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener('hashchange', function () { hdr.classList.remove('hide'); });
  window.addEventListener('hashchange', route);
  badge(); route();
})();

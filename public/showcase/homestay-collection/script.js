(function () {
  'use strict';
  var WA = '919345560306';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function waLink(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  var PHOTOS = [
    { src: 'h1-living',      home: 1, cap: 'Your Brand · Living room with sofa & TV' },
    { src: 'h1-exterior',    home: 1, cap: 'Your Brand · Front façade & red courtyard' },
    { src: 'h1-bedroom-a',   home: 1, cap: 'Your Brand · Air-conditioned bedroom' },
    { src: 'h1-kitchen',     home: 1, cap: 'Your Brand · Designer kitchen' },
    { src: 'h1-stairs',      home: 1, cap: 'Your Brand · Staircase & dining' },
    { src: 'h1-bedroom-b',   home: 1, cap: 'Your Brand · Bedroom with seating bench' },
    { src: 'h1-dining',      home: 1, cap: 'Your Brand · Dining area' },
    { src: 'h1-wardrobe',    home: 1, cap: 'Your Brand · Wardrobe & dresser' },
    { src: 'h1-kitchen-tall',home: 1, cap: 'Your Brand · Kitchen with fridge' },
    { src: 'h1-bath',        home: 1, cap: 'Your Brand · Designer vanity' },
    { src: 'h2-exterior',    home: 2, cap: 'Your Brand · Front façade & car porch' },
    { src: 'h2-living',      home: 2, cap: 'Your Brand · Sofa lounge' },
    { src: 'h2-dining',      home: 2, cap: 'Your Brand · Dining & staircase' },
    { src: 'h2-bedroom',     home: 2, cap: 'Your Brand · Bedroom' },
    { src: 'h2-kitchen',     home: 2, cap: 'Your Brand · Fully equipped kitchen' },
    { src: 'h2-bath',        home: 2, cap: 'Your Brand · Bathroom' }
  ];
  PHOTOS.forEach(function (p) { p.url = 'images/' + p.src + '.jpg'; });

  var intro = $('#intro');
  var seen = false;
  try { seen = sessionStorage.getItem('gh-intro') === '1'; } catch (e) {}
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (seen || reduce) { intro.remove(); }
  else {
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      intro.classList.add('done');
      document.body.style.overflow = '';
      try { sessionStorage.setItem('gh-intro', '1'); } catch (e) {}
      setTimeout(function () { intro.remove(); }, 1600);
    }, 2900);
  }

  var header = $('.site-header'), nav = $('#nav'), burger = $('#burger');
  function onScroll() { header.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    nav.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  $$('[data-wa]').forEach(function (a) {
    a.href = waLink(a.getAttribute('data-wa'));
    a.target = '_blank'; a.rel = 'noopener';
  });

  $$('.thumbs').forEach(function (box) {
    var set = +box.dataset.set, main = document.getElementById(box.dataset.target);
    var items = PHOTOS.filter(function (p) { return p.home === set; });
    items.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', p.cap);
      if (p.url === main.getAttribute('src')) b.className = 'on';
      var im = new Image(); im.src = p.url; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
      b.appendChild(im);
      b.addEventListener('click', function () {
        $$('button', box).forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        main.style.opacity = 0;
        setTimeout(function () { main.src = p.url; main.alt = p.cap; main.style.opacity = 1; }, 180);
      });
      box.appendChild(b);
    });

    main.parentNode.style.cursor = 'zoom-in';
    main.parentNode.addEventListener('click', function () {
      var idx = PHOTOS.findIndex(function (p) { return main.getAttribute('src') === p.url; });
      openLb(PHOTOS, Math.max(idx, 0));
    });
  });

  var grid = $('#grid'), current = PHOTOS;
  function renderGrid(f) {
    current = PHOTOS.filter(function (p) { return f === 'all' || String(p.home) === f; });
    grid.innerHTML = '';
    current.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'g-item'; b.setAttribute('data-cap', p.cap); b.setAttribute('aria-label', 'View photo: ' + p.cap);
      b.style.animationDelay = (i * 40) + 'ms';
      var im = new Image(); im.src = p.url; im.alt = p.cap; im.loading = 'lazy'; im.decoding = 'async';
      b.appendChild(im);
      b.addEventListener('click', function () { openLb(current, i); });
      grid.appendChild(b);
    });
  }
  $$('.filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.filters button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); renderGrid(b.dataset.f);
    });
  });
  renderGrid('all');

  var lb = $('#lb'), lbImg = $('#lb-img'), lbCap = $('#lb-cap'), list = PHOTOS, at = 0, lastFocus = null;
  function show() { lbImg.src = list[at].url; lbImg.alt = list[at].cap; lbCap.textContent = list[at].cap + '  (' + (at + 1) + '/' + list.length + ')'; }
  function openLb(arr, i) { list = arr; at = i; lastFocus = document.activeElement; show(); lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-x').focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  function step(d) { at = (at + d + list.length) % list.length; show(); }
  $('.lb-x').addEventListener('click', closeLb);
  $('.lb-nav.prev').addEventListener('click', function () { step(-1); });
  $('.lb-nav.next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) { if (e.key === 'Escape') setMenu(false); return; }
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    tx = null;
  });

  var VIDEOS = {
    brand: { src: 'videos/brand-tour.mp4', poster: 'images/h1-exterior.jpg', cap: 'Your Brand · photo tour' },
    eden:       { src: 'videos/eden-tour.mp4',       poster: 'images/h2-exterior.jpg', cap: 'Your Brand · photo tour' }
  };
  var vm = $('#vm'), vv = $('#vm-video'), vcap = $('#vm-cap'), vLast = null;
  function openVm(key) {
    var v = VIDEOS[key]; if (!v) return;
    vLast = document.activeElement;
    vv.poster = v.poster; vv.src = v.src; vcap.textContent = v.cap;
    vm.hidden = false; document.body.style.overflow = 'hidden';
    var pr = vv.play(); if (pr && pr.catch) pr.catch(function () {});
    $('#vm-x').focus();
  }
  function closeVm() {
    vv.pause(); vv.removeAttribute('src'); vv.load();
    vm.hidden = true; document.body.style.overflow = '';
    if (vLast) vLast.focus();
  }
  $$('.play').forEach(function (b) {
    b.addEventListener('click', function (e) { e.stopPropagation(); openVm(b.dataset.video); });
  });
  $('#vm-x').addEventListener('click', closeVm);
  vm.addEventListener('click', function (e) { if (e.target === vm) closeVm(); });
  document.addEventListener('keydown', function (e) { if (!vm.hidden && e.key === 'Escape') closeVm(); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('in'); }); }

  var form = $('#form'), err = $('#err');
  var today = new Date().toISOString().slice(0, 10);
  form.in.min = today; form.out.min = today;
  form.in.addEventListener('change', function () { if (form.in.value) form.out.min = form.in.value; });
  function fmt(d) { return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    if (!name) { err.hidden = false; form.name.focus(); return; }
    err.hidden = true;
    var lines = ['Hello! I\'m ' + name + ' and I\'d like to enquire about staying at Your Brand, Your City — ' + form.home.value + '.'];
    if (form.in.value) lines.push('Check-in: ' + fmt(form.in.value));
    if (form.out.value) lines.push('Check-out: ' + fmt(form.out.value));
    if (form.guests.value) lines.push('Guests: ' + form.guests.value);
    if (form.msg.value.trim()) lines.push('Note: ' + form.msg.value.trim());
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  });

  $('#yr').textContent = new Date().getFullYear();
})();

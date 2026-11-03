(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var intro = $('#intro');
  function hideIntro() { if (intro && !intro.classList.contains('out')) { intro.classList.add('out'); setTimeout(function () { intro.remove(); }, 1000); } }
  setTimeout(hideIntro, 3000);
  if (intro) intro.addEventListener('click', hideIntro);

  var nav = $('#nav'), burger = $('#burger'), links = $('#links');
  function onScroll() { nav.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  $$('a', links).forEach(function (a) { a.addEventListener('click', closeMenu); });

  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }

  if ('IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { v.pause(); }
      });
    }, { threshold: 0.35 });
    $$('video[data-auto]').forEach(function (v) { vo.observe(v); });
  }

  var lb = $('#lb'), lbImg = $('img', lb), gImgs = $$('#masonry .g img'), cur = 0;
  function show(i) { cur = (i + gImgs.length) % gImgs.length; lbImg.src = gImgs[cur].src; lbImg.alt = gImgs[cur].alt; }
  function openLb(i) { show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
  $$('#masonry .g').forEach(function (b, i) { b.addEventListener('click', function () { openLb(i); }); });
  $('.lb-x', lb).addEventListener('click', closeLb);
  $('.lb-p', lb).addEventListener('click', function () { show(cur - 1); });
  $('.lb-n', lb).addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  var rp = $('#rp'), rv2 = $('video', rp);
  function closeRp() { rv2.pause(); rv2.removeAttribute('src'); rv2.load(); rp.hidden = true; document.body.style.overflow = ''; }
  $$('.reel').forEach(function (r) {
    r.addEventListener('click', function () {
      rv2.src = r.dataset.src; rv2.poster = r.dataset.poster; rp.hidden = false; document.body.style.overflow = 'hidden';
      var p = rv2.play(); if (p && p.catch) p.catch(function () {});
    });
  });
  $('.lb-x', rp).addEventListener('click', closeRp);
  rp.addEventListener('click', function (e) { if (e.target === rp) closeRp(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.hidden) closeLb(); if (!rp.hidden) closeRp(); }
    if (!lb.hidden && e.key === 'ArrowRight') show(cur + 1);
    if (!lb.hidden && e.key === 'ArrowLeft') show(cur - 1);
  });

  var form = $('#form'), ferr = $('#ferr');
  var today = new Date().toISOString().slice(0, 10);
  $$('input[type=date]', form).forEach(function (d) { d.min = today; });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, name = f.name.value.trim();
    if (!name) { ferr.hidden = false; f.name.focus(); return; }
    ferr.hidden = true;
    var lines = ['Hi Your Brand, I\'d like to enquire about a stay.', 'Name: ' + name];
    if (f.in.value) lines.push('Check-in: ' + f.in.value);
    if (f.out.value) lines.push('Check-out: ' + f.out.value);
    lines.push('Guests: ' + f.guests.value, 'Stay type: ' + f.room.value);
    if (f.msg.value.trim()) lines.push('Note: ' + f.msg.value.trim());
    window.open('https://wa.me/919345560306?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });

  $('#yr').textContent = new Date().getFullYear();
})();

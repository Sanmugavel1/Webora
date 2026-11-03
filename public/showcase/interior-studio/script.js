document.addEventListener('DOMContentLoaded', () => {

  
  const preloader = document.getElementById('preloader');
  const PRELOAD_START = Date.now();
  const MIN_DISPLAY = 1700;
  const finishPreload = () => {
    const wait = Math.max(0, MIN_DISPLAY - (Date.now() - PRELOAD_START));
    setTimeout(() => preloader.classList.add('done'), wait);
  };
  if (document.readyState === 'complete') finishPreload();
  else window.addEventListener('load', finishPreload);

  setTimeout(() => preloader.classList.add('done'), 3200);

  
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  if (!isTouch) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    const animateRing = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(animateRing);
    };
    animateRing();

    document.querySelectorAll('a, button, .p-item, .filter-btn, input, select, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('grow'));
      el.addEventListener('mouseleave', () => ring.classList.remove('grow'));
    });
  }

  
  const nav = document.getElementById('siteNav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  
  gsap.registerPlugin(ScrollTrigger);
  document.body.classList.add('gsap-ready');

  gsap.timeline({ delay: 1.1 })
    .to('.hero-title .reveal-line', { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12 })
    .to('.hero-sub', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
    .to('.hero-cta', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
    .to('.eyebrow.reveal-up', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0);

  const revealTargets = [
    '.story-copy .eyebrow', '.story-copy h2', '.story-copy .lead', '.story-copy p', '.pillar',
    '.section-head .eyebrow', '.section-head h2', '.filter-bar',
    '.service-card', '.process-step', '.ig-head .eyebrow', '.ig-head h2',
    '.contact-panel .eyebrow', '.contact-panel h2', '.contact-lead', '.field', '.contact-alt-item',
  ];
  revealTargets.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 28 }, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        delay: (i % 6) * 0.06,
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
  });

  gsap.fromTo('.story-image', { opacity: 0, x: -30 }, {
    opacity: 1, x: 0, duration: 1.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.story-image', start: 'top 85%' }
  });

  gsap.fromTo('.p-item', { opacity: 0, y: 40 }, {
    opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06,
    scrollTrigger: { trigger: '.portfolio-grid', start: 'top 82%' }
  });

  gsap.fromTo('.philosophy-quote, .philosophy-attr', { opacity: 0, y: 20 }, {
    opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.15,
    scrollTrigger: { trigger: '.philosophy', start: 'top 60%' }
  });

  gsap.utils.toArray('.ig-cell').forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, scale: 0.9 }, {
      opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', delay: i * 0.05,
      scrollTrigger: { trigger: el, start: 'top 90%' }
    });
  });

  
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.p-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      items.forEach(item => {
        const show = f === 'all' || item.dataset.cat === f;
        item.classList.toggle('filtered-out', !show);
      });
      ScrollTrigger.refresh();
    });
  });

  
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.textContent = 'Thanks — this is a design preview, so nothing was actually sent. DM us on Instagram to reach the real studio.';
    note.style.color = 'var(--gold-light)';
  });

  
  const rooms = [
    { title: 'The Living Room', desc: "A layered, low-glare palette built around natural light and a single statement piece — so the room breathes even when it's full." },
    { title: 'The Kitchen', desc: 'Modular, marble-finished and built around how you actually cook — storage first, styling second, never the other way round.' },
    { title: 'The Bedroom', desc: 'A quiet palette, warm task lighting, and joinery designed to disappear — a room built purely for rest.' },
    { title: 'The Bathroom', desc: 'Marble, brushed fittings and considered lighting — spa-level calm, scaled for daily use.' },
    { title: 'The Exterior', desc: 'Where the interior meets the street — facade, landscaping and lighting designed as one continuous idea.' },
  ];

  const wtPin = document.getElementById('wtPin');
  const wtPanels = document.querySelectorAll('.wt-panel');
  const wtDots = document.querySelectorAll('.wt-dots .dot');
  const wtCurrent = document.querySelector('.wt-current');
  const wtTitle = document.querySelector('.wt-room-title');
  const wtDesc = document.querySelector('.wt-room-desc');

  let activeRoom = 0;
  const setRoom = (idx) => {
    if (idx === activeRoom) return;
    activeRoom = idx;
    wtPanels.forEach((p, i) => p.classList.toggle('active', i === idx));
    wtDots.forEach((d, i) => d.classList.toggle('active', i === idx));
    wtCurrent.textContent = String(idx + 1).padStart(2, '0');
    gsap.to([wtTitle, wtDesc], {
      opacity: 0, y: 12, duration: 0.25, ease: 'power2.in',
      onComplete: () => {
        wtTitle.textContent = rooms[idx].title;
        wtDesc.textContent = rooms[idx].desc;
        gsap.to([wtTitle, wtDesc], { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
      }
    });
  };

  ScrollTrigger.create({
    trigger: wtPin,
    start: 'top top',
    end: () => '+=' + (window.innerHeight * (rooms.length - 1) * 0.9),
    pin: true,
    scrub: 0.6,
    onUpdate: (self) => {
      const idx = Math.min(rooms.length - 1, Math.floor(self.progress * rooms.length));
      setRoom(idx);
    }
  });

});

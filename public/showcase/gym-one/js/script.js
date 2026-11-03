

document.addEventListener('DOMContentLoaded', () => {

  
  const preloader = document.getElementById('preloader');
  let launched = false;
  const launch = () => {
    if (launched) return;
    launched = true;
    if (preloader) preloader.classList.add('is-hidden');
    document.body.classList.remove('is-loading');
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('in-view'));
    setTimeout(() => preloader && preloader.remove(), 900);
  };


  window.addEventListener('load', () => setTimeout(launch, 1600));
  setTimeout(launch, 3500);

  
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  
  const burger = document.getElementById('burgerBtn');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    burger.classList.toggle('is-active', open);
    burger.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      burger.classList.remove('is-active');
      burger.setAttribute('aria-expanded', false);
    });
  });

  const revealEls = Array.from(document.querySelectorAll('.reveal, .reveal-up')).filter(el => !el.closest('.hero'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  
  fetch('data/business-info.json')
    .then(res => res.json())
    .then(data => {
      renderTrainingGrid(data.services || []);
    })
    .catch(() => {
      
    });

  function renderTrainingGrid(services) {
    const grid = document.getElementById('trainingGrid');
    if (!grid || !services.length) return;
    grid.innerHTML = services.map((s, i) => `
      <div class="service-card reveal-up">
        <img src="${s.image}" alt="${s.title} at Your Brand" loading="lazy">
        <div class="service-card__body">
          <span class="service-card__num">0${i + 1}</span>
          <h3 class="service-card__title">${s.title}</h3>
          <p class="service-card__desc">${s.description}</p>
        </div>
      </div>
    `).join('');
    grid.querySelectorAll('.reveal-up').forEach(el => io.observe(el));
  }

  
  const igImages = [
    'assets/images/instagram/ig-1.jpg',
    'assets/images/instagram/ig-2.jpg',
    'assets/images/instagram/ig-3.jpg',
    'assets/images/instagram/ig-4.jpg',
    'assets/images/instagram/ig-5.jpg',
    'assets/images/instagram/ig-6.jpg',
    'assets/images/instagram/ig-7.jpg',
    'assets/images/instagram/ig-8.jpg'
  ];
  const igGrid = document.getElementById('instagramGrid');
  if (igGrid) {
    igGrid.innerHTML = igImages.map(src => `
      <a class="ig-item" href="#" target="_blank" rel="noopener">
        <img src="${src}" alt="Your Brand training gallery" loading="lazy">
      </a>
    `).join('');
  }

  
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      note.textContent = 'Thanks! This is a demo enquiry form. Full enquiry/WhatsApp integration can be added in the final website.';
      form.reset();
    });
  }

});

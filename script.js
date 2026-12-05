(() => {
  'use strict';
  document.documentElement.classList.add('js-enabled');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const emailAddress = 'frankwinner89@gmail.com';
  const toast = document.querySelector('.toast');
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  };

  // Current year in footer.
  document.querySelectorAll('[data-current-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });

  // Mobile navigation — click outside, Escape and link selection all close it.
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const closeMenu = (returnFocus = false) => {
    if (!toggle || !nav) return;
    nav.classList.remove('open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
    if (returnFocus) toggle.focus();
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.classList.toggle('is-open', open);
      nav.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open && window.innerWidth <= 760);
      if (open) nav.querySelector('a')?.focus({ preventScroll: true });
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu()));
    document.addEventListener('click', (event) => {
      if (toggle.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); });
  }

  // Scroll progress and back-to-top.
  const progress = document.querySelector('.scroll-progress span');
  const topButton = document.querySelector('.back-to-top');
  let scrollPending = false;
  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progress) progress.style.width = `${ratio * 100}%`;
    if (topButton) topButton.classList.toggle('is-visible', window.scrollY > 540);
    scrollPending = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollPending) { scrollPending = true; window.requestAnimationFrame(updateScrollUI); }
  }, { passive: true });
  updateScrollUI();
  topButton?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  // Progressive section reveal; content stays visible if IntersectionObserver is unavailable.
  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else revealItems.forEach((item) => item.classList.add('is-visible'));

  // Projects search and category filter.
  const projectGrid = document.querySelector('#projects-grid');
  if (projectGrid) {
    const cards = [...projectGrid.querySelectorAll('.project-card')];
    const search = document.querySelector('#project-search');
    const filterButtons = [...document.querySelectorAll('[data-filter]')];
    const status = document.querySelector('.filter-status');
    const empty = document.querySelector('.no-projects');
    let selectedFilter = 'all';
    const filterProjects = () => {
      const term = (search?.value || '').trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const categoryMatch = selectedFilter === 'all' || card.dataset.category === selectedFilter;
        const searchMatch = !term || `${card.dataset.search || ''} ${card.textContent}`.toLowerCase().includes(term);
        const show = categoryMatch && searchMatch;
        card.hidden = !show;
        if (show) visible++;
      });
      if (status) status.textContent = `Showing ${visible} of ${cards.length} project ${visible === 1 ? 'study' : 'studies'}`;
      if (empty) empty.hidden = visible !== 0;
    };
    filterButtons.forEach((button) => button.addEventListener('click', () => {
      selectedFilter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      filterProjects();
    }));
    search?.addEventListener('input', filterProjects);
  }

  // Accessible photo carousels with thumbnails, keyboard arrows and touch swipe.
  let lightboxState = null;
  const lightbox = document.createElement('dialog');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('aria-label', 'Project image viewer');
  lightbox.innerHTML = '<img alt=""><div class="lightbox-bar"><p></p><div><button type="button" data-lightbox-prev aria-label="Previous image">‹</button> <button type="button" data-lightbox-next aria-label="Next image">›</button> <button type="button" data-lightbox-close aria-label="Close image viewer">×</button></div></div>';
  document.body.append(lightbox);
  const renderLightbox = () => {
    if (!lightboxState) return;
    const slide = lightboxState.slides[lightboxState.index];
    lightbox.querySelector('img').src = slide.src;
    lightbox.querySelector('img').alt = slide.alt || '';
    lightbox.querySelector('.lightbox-bar p').textContent = `${slide.caption || ''} · ${lightboxState.index + 1} / ${lightboxState.slides.length}`;
  };
  const moveLightbox = (delta) => {
    if (!lightboxState) return;
    lightboxState.index = (lightboxState.index + delta + lightboxState.slides.length) % lightboxState.slides.length;
    renderLightbox();
  };
  lightbox.querySelector('[data-lightbox-prev]').addEventListener('click', () => moveLightbox(-1));
  lightbox.querySelector('[data-lightbox-next]').addEventListener('click', () => moveLightbox(1));
  lightbox.querySelector('[data-lightbox-close]').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('close', () => { lightboxState = null; });

  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    let slides;
    try { slides = JSON.parse(carousel.dataset.slides || '[]'); } catch { slides = []; }
    if (!slides.length) return;
    const image = carousel.querySelector('[data-main-image]');
    const caption = carousel.querySelector('[data-caption]');
    const counter = carousel.querySelector('[data-counter]');
    const thumbs = carousel.querySelector('[data-thumbs]');
    let index = 0;
    const render = (nextIndex) => {
      index = (nextIndex + slides.length) % slides.length;
      const slide = slides[index];
      image.classList.add('is-changing');
      const nextImage = new Image();
      nextImage.onload = () => {
        image.src = slide.src;
        image.alt = slide.alt || '';
        image.classList.remove('is-changing');
      };
      nextImage.onerror = () => {
        image.src = slide.src;
        image.alt = slide.alt || 'Project photograph';
        image.classList.remove('is-changing');
      };
      nextImage.src = slide.src;
      if (caption) caption.textContent = slide.caption || '';
      if (counter) counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      [...thumbs.children].forEach((button, i) => {
        const active = i === index;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    };
    slides.forEach((slide, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Show image ${i + 1}: ${slide.caption || 'Project image'}`);
      button.setAttribute('aria-pressed', String(i === 0));
      button.innerHTML = `<img src="${slide.src}" alt="" loading="lazy" decoding="async">`;
      button.addEventListener('click', () => render(i));
      thumbs.append(button);
    });
    carousel.querySelector('[data-prev]')?.addEventListener('click', () => render(index - 1));
    carousel.querySelector('[data-next]')?.addEventListener('click', () => render(index + 1));
    const openLightbox = () => {
      lightboxState = { slides, index };
      renderLightbox();
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
    };
    carousel.querySelector('[data-expand-image]')?.addEventListener('click', openLightbox);
    image?.addEventListener('click', openLightbox);
    image?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox();
      }
    });
    carousel.addEventListener('keydown', (event) => {
      if (event.target.closest('button')) return;
      if (event.key === 'ArrowLeft') render(index - 1);
      if (event.key === 'ArrowRight') render(index + 1);
    });
    let touchStartX = 0;
    const stage = carousel.querySelector('.carousel-stage');
    stage?.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
    stage?.addEventListener('touchend', (event) => {
      const distance = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(distance) > 45) render(index + (distance < 0 ? 1 : -1));
    }, { passive: true });
    render(0);
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.open || !lightboxState) return;
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
  });

  // Horizontal process rail controls and progress indicator.
  document.querySelectorAll('[data-process]').forEach((section) => {
    const track = section.querySelector('.stage-carousel');
    const progressBar = section.querySelector('.stage-progress span');
    const updateStageProgress = () => {
      if (!track || !progressBar) return;
      const max = track.scrollWidth - track.clientWidth;
      progressBar.style.width = `${max > 0 ? 25 + (track.scrollLeft / max) * 75 : 100}%`;
    };
    section.querySelector('[data-stage-prev]')?.addEventListener('click', () => track?.scrollBy({ left: -track.clientWidth * .8, behavior: reduceMotion ? 'auto' : 'smooth' }));
    section.querySelector('[data-stage-next]')?.addEventListener('click', () => track?.scrollBy({ left: track.clientWidth * .8, behavior: reduceMotion ? 'auto' : 'smooth' }));
    track?.addEventListener('scroll', updateStageProgress, { passive: true });
    track?.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        track.scrollBy({ left: (event.key === 'ArrowRight' ? 1 : -1) * track.clientWidth * .65, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
    window.addEventListener('resize', updateStageProgress, { passive: true });
    updateStageProgress();
  });

  // Contact: validate fields, count message length, copy address, then hand off to email app.
  const form = document.querySelector('#contact-form');
  if (form) {
    const message = form.querySelector('#message');
    const count = form.querySelector('#message-count');
    const feedback = form.querySelector('#form-feedback');
    message?.addEventListener('input', () => { if (count) count.textContent = `${message.value.length} / 1200`; });
    form.querySelectorAll('input,textarea,select').forEach((field) => {
      field.addEventListener('input', () => field.removeAttribute('aria-invalid'));
      field.addEventListener('change', () => field.removeAttribute('aria-invalid'));
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const requiredFields = [...form.querySelectorAll('[required]')];
      let firstInvalid = null;
      requiredFields.forEach((field) => {
        const valid = field.checkValidity();
        field.setAttribute('aria-invalid', String(!valid));
        if (!valid && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        if (feedback) { feedback.textContent = firstInvalid.validationMessage || 'Please complete the required fields.'; feedback.className = 'form-feedback is-error'; }
        firstInvalid.focus();
        return;
      }
      const data = new FormData(form);
      const subject = encodeURIComponent(`${data.get('projectType')} enquiry — ${data.get('name')}`);
      const body = encodeURIComponent([
        `Name: ${data.get('name')}`,
        `Email: ${data.get('email')}`,
        `Phone: ${data.get('phone') || 'Not provided'}`,
        `Enquiry: ${data.get('projectType')}`,
        '', 'Message:', data.get('message')
      ].join('\n'));
      if (feedback) { feedback.textContent = 'Opening your email application…'; feedback.className = 'form-feedback is-success'; }
      window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    });
  }
  document.querySelector('[data-copy-email]')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      showToast('Email address copied');
    } catch {
      showToast(`Email: ${emailAddress}`);
    }
  });
})();

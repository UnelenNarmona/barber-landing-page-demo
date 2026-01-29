// script.js
// Añadimos 'js' al <html> para activar las animaciones solo si JS está disponible
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  // Año en footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------------------------
     Menú móvil y navegación
     ------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('show');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navList.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (navList.classList.contains('show')) {
          navList.classList.remove('show');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Scroll suave para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  /* -------------------------
     Reveal animations
     ------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* -------------------------
     Carrusel de reseñas
     ------------------------- */
  const slider = document.getElementById('reviewsSlider');
  if (slider) {
    const reviews = Array.from(slider.querySelectorAll('.review'));
    const prevBtn = document.getElementById('prevReview');
    const nextBtn = document.getElementById('nextReview');
    let current = 0;
    let autoplay = true;
    let intervalMs = 4800;
    let interval;

    function showReview(index) {
      reviews.forEach((r, i) => r.classList.toggle('is-active', i === index));
      current = index;
    }

    function nextReview() { showReview((current + 1) % reviews.length); }
    function prevReview() { showReview((current - 1 + reviews.length) % reviews.length); }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextReview(); restartAutoplay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevReview(); restartAutoplay(); });

    function startAutoplay() { if (autoplay && reviews.length > 1) interval = setInterval(nextReview, intervalMs); }
    function stopAutoplay() { clearInterval(interval); }
    function restartAutoplay() { stopAutoplay(); startAutoplay(); }

    showReview(0);
    startAutoplay();

    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);
  }

  /* -------------------------
     Lightbox para galería
     ------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lbClose = document.querySelector('.lightbox-close');

  function openLightbox(src, caption = '') {
    if (!lightbox) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Imagen ampliada';
    lightboxCaption.textContent = caption || '';
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    lightboxCaption.textContent = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.full;
      const caption = btn.querySelector('.caption') ? btn.querySelector('.caption').textContent : '';
      openLightbox(src, caption);
    });
  });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* -------------------------
     Before / After slider
     ------------------------- */
  const baRange = document.querySelector('.ba-range');
  const baAfter = document.querySelector('.ba-after');
  if (baRange && baAfter) {
    baRange.addEventListener('input', (e) => {
      const val = e.target.value;
      baAfter.style.width = `${val}%`;
    });
  }

  /* -------------------------
     Form: contacto (simulación)
     ------------------------- */
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!feedback) return;
      feedback.textContent = '';
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();

      if (name.length < 2) { feedback.textContent = 'Por favor ingresá un nombre válido.'; form.name.focus(); return; }
      if (!/^[\d+\s()-]{6,20}$/.test(phone)) { feedback.textContent = 'Por favor ingresá un teléfono válido.'; form.phone.focus(); return; }

      feedback.textContent = 'Enviando solicitud...';
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      setTimeout(() => {
        feedback.textContent = '¡Gracias! Tu solicitud fue enviada. Te contactaremos para confirmar el turno.';
        form.reset();
        if (submitBtn) submitBtn.disabled = false;
      }, 1400);
    });
  }

  /* -------------------------
     Newsletter (simulado)
     ------------------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterFeedback = document.getElementById('newsletterFeedback');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!newsletterFeedback) return;
      newsletterFeedback.textContent = '';
      const emailEl = document.getElementById('newsletterEmail');
      const email = emailEl ? emailEl.value.trim() : '';

      if (!/^\S+@\S+\.\S+$/.test(email)) { newsletterFeedback.textContent = 'Ingresá un email válido.'; if (emailEl) emailEl.focus(); return; }

      newsletterFeedback.textContent = 'Suscribiendo...';
      const btn = newsletterForm.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;

      setTimeout(() => {
        newsletterFeedback.textContent = '¡Listo! Ya estás suscrito.';
        newsletterForm.reset();
        if (btn) btn.disabled = false;
      }, 900);
    });
  }

  /* -------------------------
     Highlight nav link activo según scroll
     ------------------------- */
  const sections = Array.from(document.querySelectorAll('main .section[id]'));
  const navLinks = Array.from(document.querySelectorAll('#navList a'));
  if (sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        }
      });
    }, { threshold: 0.45 });
    sections.forEach(s => navObserver.observe(s));
  }
});
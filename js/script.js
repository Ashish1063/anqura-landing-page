document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.querySelector('.anqura-nav-toggle');
  const navMenu = document.querySelector('.anqura-nav');
  const navLinks = document.querySelectorAll('.anqura-nav__link');
  const lightbox = document.querySelector('.anqura-lightbox');
  const lightboxImage = document.querySelector('.anqura-lightbox__image');
  const lightboxClose = document.querySelector('.anqura-lightbox__close');
  const galleryButtons = document.querySelectorAll('.anqura-gallery__item');
  const faqButtons = document.querySelectorAll('.anqura-faq__button');
  const revealElements = document.querySelectorAll('.anqura-reveal');
  const currentYear = document.getElementById('anqura-year');

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  function closeMobileMenu() {
    if (navMenu && navToggle) {
      navMenu.classList.remove('anqura-nav--open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('anqura-nav--open');
    });
  }

  navLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));

  function openLightbox(src) {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = src;
    lightbox.classList.add('anqura-lightbox--active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImage) return;
    lightbox.classList.remove('anqura-lightbox--active');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
    document.body.style.overflow = '';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox && lightbox.classList.contains('anqura-lightbox--active')) {
      closeLightbox();
    }
  });

  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      if (!panel) return;
      if (!expanded) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
        // panel.style.padding = '1rem 1.5rem';
      } else {
        panel.style.maxHeight = '0';
        panel.style.padding = '0 1.5rem';
      }
    });
  });


});
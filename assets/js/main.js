/**
 * 恒能数智 / Hengneng Digital Intelligence
 * Main JavaScript — No build tools required
 */

(function () {
  'use strict';

  /* ---- Navbar scroll effect ---- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

  function updateActiveLink() {
    const scrollY = window.scrollY;
    sections.forEach(function (section) {
      const top = section.offsetTop - 80;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  /* ---- Mobile hamburger menu ---- */
  const hamburger = document.querySelector('.hamburger');
  const navOverlay = document.querySelector('.nav-overlay');
  const overlayClose = document.querySelector('.nav-overlay-close');

  if (hamburger && navOverlay) {
    hamburger.addEventListener('click', function () {
      navOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (overlayClose && navOverlay) {
    overlayClose.addEventListener('click', function () {
      navOverlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  if (navOverlay) {
    navOverlay.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navOverlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ---- Fade-in on scroll (IntersectionObserver) ---- */
  var fadeEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    fadeEls.forEach(function (el) { observer.observe(el); });
  } else {
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Contact form (simple front-end UX only) ---- */
  var form = document.querySelector('.contact-form form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('.form-submit');
      var origText = btn.textContent;
      btn.textContent = btn.dataset.sending || 'Sending…';
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = btn.dataset.sent || '✓ Sent';
        setTimeout(function () {
          btn.textContent = origText;
          btn.disabled = false;
          form.reset();
        }, 2500);
      }, 1200);
    });
  }

  /* ---- Current year in footer ---- */
  var yearEl = document.querySelector('.footer-year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

})();

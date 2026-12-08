// LevSage Portfolio — interactions

(function () {
  'use strict';

  // ---------- Loading overlay ----------
  var overlay = document.getElementById('loadingOverlay');
  function hideLoading() {
    if (overlay) overlay.classList.add('is-hidden');
  }
  if (document.readyState === 'complete') {
    setTimeout(hideLoading, 500);
  } else {
    window.addEventListener('load', function () { setTimeout(hideLoading, 500); });
    // Failsafe so visitors never get stuck on the loader
    setTimeout(hideLoading, 2500);
  }

  // ---------- Fullscreen menu ----------
  var menuToggle = document.getElementById('menuToggle');
  var menuOverlay = document.getElementById('menuOverlay');

  function openMenu() {
    menuOverlay.hidden = false;
    // next frame so the transition runs
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { menuOverlay.classList.add('is-visible'); });
    });
    menuToggle.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    menuOverlay.classList.remove('is-visible');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(function () { menuOverlay.hidden = true; }, 400);
  }

  if (menuToggle && menuOverlay) {
    menuToggle.addEventListener('click', function () {
      if (menuOverlay.hidden) openMenu(); else closeMenu();
    });
    menuOverlay.addEventListener('click', function (e) {
      if (e.target === menuOverlay) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menuOverlay.hidden) closeMenu();
    });
  }

  // ---------- Nav indicator pill ----------
  var navCenter = document.querySelector('.nav-center');
  var pill = document.getElementById('navPill');
  var glow = document.getElementById('navGlow');
  var links = document.querySelectorAll('.nav-link');

  function moveIndicator(el) {
    if (!pill || !glow || !navCenter || !el) return;
    var parentBox = navCenter.getBoundingClientRect();
    var box = el.getBoundingClientRect();
    var x = box.left - parentBox.left;
    pill.style.width = box.width + 'px';
    pill.style.transform = 'translateX(' + x + 'px)';
    glow.style.transform = 'translateX(' + (x + box.width / 2 - 12) + 'px)';
  }

  var activeLink = document.querySelector('.nav-link.is-active') || links[0];
  // wait for fonts so measurements are right
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { moveIndicator(activeLink); });
  }
  window.addEventListener('load', function () { moveIndicator(activeLink); });
  moveIndicator(activeLink);
  window.addEventListener('resize', function () { moveIndicator(document.querySelector('.nav-link.is-active')); });

  links.forEach(function (link) {
    link.addEventListener('mouseenter', function () { moveIndicator(link); });
  });
  if (navCenter) {
    navCenter.addEventListener('mouseleave', function () {
      moveIndicator(document.querySelector('.nav-link.is-active'));
    });
  }

  // ---------- Scroll reveal ----------
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---------- Footer year ----------
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------- "Swipe to see work" scrolls to projects ----------
  var swipe = document.querySelector('.hero-swipe');
  if (swipe) {
    swipe.style.cursor = 'pointer';
    swipe.addEventListener('click', function () {
      var target = document.getElementById('work') || document.querySelector('.footer');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
})();

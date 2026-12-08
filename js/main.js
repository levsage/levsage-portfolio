// LevSage Portfolio — interactions

(function () {
  'use strict';

  // ---------- Loading overlay ----------
  var overlay = document.getElementById('loadingOverlay');
  function hideLoading() {
    if (overlay) overlay.classList.add('is-hidden');
  }
  if (document.readyState === 'complete') {
    setTimeout(hideLoading, 450);
  } else {
    window.addEventListener('load', function () { setTimeout(hideLoading, 450); });
    setTimeout(hideLoading, 2500); // failsafe
  }

  // ---------- @ button → contact dropdown (LinkedIn / Resume) ----------
  var menuToggle = document.getElementById('menuToggle');
  var popover = document.getElementById('contactPopover');

  function openPopover() {
    popover.hidden = false;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { popover.classList.add('is-visible'); });
    });
    menuToggle.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closePopover() {
    popover.classList.remove('is-visible');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    setTimeout(function () { popover.hidden = true; }, 320);
  }

  if (menuToggle && popover) {
    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      if (popover.hidden) openPopover(); else closePopover();
    });
    document.addEventListener('click', function (e) {
      if (popover.hidden) return;
      if (!popover.contains(e.target) && e.target !== menuToggle && !menuToggle.contains(e.target)) {
        closePopover();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !popover.hidden) closePopover();
    });
  }

  // ---------- Minimize Info/Work bar on scroll down, restore on scroll up ----------
  var navBar = document.querySelector('.nav-bar');
  var lastScrollY = window.scrollY;
  window.addEventListener('scroll', function () {
    if (!navBar) return;
    var y = window.scrollY;
    if (y > 140 && y > lastScrollY) {
      navBar.classList.add('is-minimized');
    } else if (y < lastScrollY || y <= 140) {
      navBar.classList.remove('is-minimized');
    }
    lastScrollY = y;
  }, { passive: true });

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
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---------- Footer year ----------
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

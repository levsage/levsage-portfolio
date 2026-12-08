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

  // ---------- Rise-from-bottom reveal (reference: perryw-2023) ----------
  // .reveal        — single element rises when it enters viewport
  // .reveal-stagger — container whose children cascade up one-by-one
  // .hero-load      — above-the-fold content rises on page load (no scroll needed)
  var revealEls = document.querySelectorAll('.reveal, .reveal-stagger');

  // Elements already in viewport on load get a slight stagger
  function inViewport(el) {
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight * 0.92 && r.bottom > 0;
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // small per-element stagger for groups of reveals (e.g. project cards)
          var delay = entry.target.dataset.delay || 0;
          if (delay) {
            setTimeout(function () { entry.target.classList.add('is-visible'); }, parseInt(delay, 10));
          } else {
            entry.target.classList.add('is-visible');
          }
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) {
      // if already visible on load, stagger it slightly for a nicer entrance
      if (inViewport(el) && !el.classList.contains('hero-load')) {
        var idx = parseInt(el.dataset.idx || '0', 10);
        setTimeout(function () { el.classList.add('is-visible'); }, 120 + idx * 120);
      } else {
        io.observe(el);
      }
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---------- Copy the supplied username (no guessed social URLs) ----------
  var copyStatus = document.getElementById('copyStatus');
  var copyTimers = new WeakMap();

  async function writeClipboard(value, sourceButton) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        return true;
      } catch (e) {
        // Clipboard permissions can be restricted in embedded previews.
      }
    }
    var field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.setAttribute('aria-label', 'Username to copy');
    field.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(field);
    field.select();
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (e) { copied = false; }
    field.remove();
    sourceButton.focus({ preventScroll: true });
    return copied;
  }

  document.querySelectorAll('[data-copy-username]').forEach(function (button) {
    button.addEventListener('click', async function () {
      var label = button.querySelector('[data-copy-label]');
      var originalLabel = 'Copy username';
      var username = button.dataset.copyUsername;
      clearTimeout(copyTimers.get(button));
      button.setAttribute('aria-busy', 'true');
      var copied = await writeClipboard(username, button);
      button.removeAttribute('aria-busy');
      if (label) label.textContent = copied ? 'Copied!' : '@' + username;
      if (copyStatus) {
        copyStatus.textContent = copied
          ? 'Username copied to clipboard: ' + username + '.'
          : 'Your username is ' + username + '. You can select it from the profile menu to copy manually.';
      }
      copyTimers.set(button, setTimeout(function () {
        if (label) label.textContent = originalLabel;
      }, 2200));
    });
  });

  // ---------- Footer year ----------
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

/* ==========================================================================
   Kutlu Acun — Academic Website Interactions
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Color Theme Toggle (defaults to Light Archival Mode) */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        primaryNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 3. Single-Active Scroll-Spy */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sectionPairs = navLinks
    .map(function (link) {
      const id = link.getAttribute('href');
      const el = id && id.startsWith('#') ? document.querySelector(id) : null;
      return el ? { link: link, el: el } : null;
    })
    .filter(Boolean);

  let ticking = false;
  function updateActiveNav() {
    ticking = false;
    if (sectionPairs.length === 0) return;

    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    let activePair = sectionPairs[0];

    if (docHeight - scrollBottom < 40) {
      activePair = sectionPairs[sectionPairs.length - 1];
    } else {
      const marker = window.scrollY + Math.max(140, Math.round(window.innerHeight * 0.28));
      for (let i = 0; i < sectionPairs.length; i++) {
        if (sectionPairs[i].el.offsetTop <= marker) {
          activePair = sectionPairs[i];
        }
      }
    }

    sectionPairs.forEach(function (pair) {
      pair.link.classList.toggle('is-active', pair === activePair);
    });
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveNav);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateActiveNav();

  /* 4. Copy Helpers */
  function copyText(text, button, defaultLabel) {
    if (!navigator.clipboard) {
      return;
    }
    navigator.clipboard.writeText(text).then(function () {
      button.textContent = 'Copied';
      setTimeout(function () {
        button.textContent = defaultLabel;
      }, 1800);
    });
  }

  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.getAttribute('data-copy');
      if (email) {
        copyText(email, copyEmailBtn, 'Copy');
      }
    });
  }

  /* 5. BibTeX Citation Drawers & Copy */
  document.querySelectorAll('.cite-link').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-target');
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const isHidden = panel.hasAttribute('hidden');
      if (isHidden) {
        panel.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        panel.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.querySelectorAll('.copy-bibtex-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-copy-target');
      const panel = targetId ? document.getElementById(targetId) : null;
      const code = panel ? panel.querySelector('code') : null;
      if (code) {
        copyText(code.textContent.trim(), btn, 'Copy BibTeX');
      }
    });
  });

  /* 6. Print / Save CV as PDF */
  const printBtn = document.getElementById('print-cv-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }
})();

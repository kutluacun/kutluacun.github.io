/* ==========================================================================
   Kutlu Acun — Academic Website Tab Navigation & Interactions
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Pure White / Pure Black Theme Toggle */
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

  function closeMobileNav() {
    if (primaryNav && menuToggle) {
      primaryNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* 3. Non-Scrolling Tab Switcher */
  const validTabs = ['about', 'research', 'presentations', 'experience', 'cv'];
  const tabLinks = Array.from(document.querySelectorAll('[data-tab]'));
  const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));

  function activateTab(tabName, updateHash) {
    const target = validTabs.indexOf(tabName) !== -1 ? tabName : 'about';

    tabLinks.forEach(function (link) {
      const isActive = link.getAttribute('data-tab') === target;
      link.classList.toggle('is-active', isActive);
      link.setAttribute('aria-selected', String(isActive));
    });

    tabPanels.forEach(function (panel) {
      const isTarget = panel.id === 'panel-' + target;
      if (isTarget) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });

    if (updateHash) {
      const newHash = '#' + target;
      if (window.location.hash !== newHash) {
        history.replaceState(null, '', newHash);
      }
    }

    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    closeMobileNav();
  }

  /* Bind header tabs */
  tabLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      activateTab(link.getAttribute('data-tab'), true);
    });
  });

  /* Bind brand link & internal tab triggers (e.g. Curriculum Vitae button) */
  document.querySelectorAll('[data-tab-trigger]').forEach(function (trigger) {
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      activateTab(trigger.getAttribute('data-tab-trigger'), true);
    });
  });

  /* Support deep links (e.g. #research) and browser history */
  function syncTabFromHash() {
    const hash = window.location.hash.replace(/^#/, '');
    activateTab(hash || 'about', false);
  }

  window.addEventListener('hashchange', syncTabFromHash);
  syncTabFromHash();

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

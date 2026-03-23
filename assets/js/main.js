document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('dir-toggle');
  const htmlEl = document.documentElement;
  const siteHeader = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const headerTools = document.querySelector('.header-tools');
  const dropdownButtons = document.querySelectorAll('.nav-item-dropdown > .nav-parent');

  const savedDir = localStorage.getItem('site-dir') || 'ltr';
  htmlEl.setAttribute('dir', savedDir);
  updateToggleTitle(savedDir);
  closeMenu();

  dropdownButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      const parent = button.closest('.nav-item-dropdown');
      const isOpen = parent.classList.contains('open');

      document.querySelectorAll('.nav-item-dropdown.open').forEach((item) => {
        item.classList.remove('open');
      });

      if (!isOpen) {
        parent.classList.add('open');
      }

      event.stopPropagation();
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-item-dropdown.open').forEach((item) => {
      item.classList.remove('open');
    });

    if (siteHeader && siteHeader.classList.contains('menu-open')) {
      closeMenu();
    }
  });

  if (menuToggle && siteHeader) {
    menuToggle.addEventListener('click', (event) => {
      const isOpen = siteHeader.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      event.stopPropagation();
    });
  }

  if (primaryNav && siteHeader) {
    primaryNav.addEventListener('click', (event) => {
      event.stopPropagation();
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });
  }

  if (headerTools) {
    headerTools.addEventListener('click', (event) => {
      event.stopPropagation();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    const wideScreen = window.matchMedia('(min-width: 1025px) and (min-height: 721px)').matches;
    if (wideScreen) {
      closeMenu();
    }
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentDir = htmlEl.getAttribute('dir');
      const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';

      htmlEl.setAttribute('dir', newDir);
      localStorage.setItem('site-dir', newDir);
      updateToggleTitle(newDir);
    });
  }

  function updateToggleTitle(dir) {
    if (toggleBtn) {
      toggleBtn.title = dir === 'ltr' ? 'Switch to RTL' : 'Switch to LTR';
      toggleBtn.setAttribute('aria-label', dir === 'ltr' ? 'Switch to RTL' : 'Switch to LTR');
    }
  }

  function closeMenu() {
    if (siteHeader) {
      siteHeader.classList.remove('menu-open');
    }
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }
});
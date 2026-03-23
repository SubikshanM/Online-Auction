document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('dir-toggle');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;
  const siteHeader = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const headerTools = document.querySelector('.header-tools');
  const dropdownButtons = document.querySelectorAll('.nav-item-dropdown > .nav-parent');
  const adminNavLinks = document.querySelectorAll('.admin-nav-link[data-target]');
  const adminSections = document.querySelectorAll('.admin-section');
  const adminSectionTitle = document.getElementById('admin-section-title');
  const adminSectionSubtitle = document.getElementById('admin-section-subtitle');
  const adminMenuToggle = document.getElementById('admin-menu-toggle');
  const adminShellPage = document.querySelector('.admin-shell-page');
  const adminSidebar = document.querySelector('.admin-sidebar');
  const userNavLinks = document.querySelectorAll('.user-nav-link[data-target]');
  const userSections = document.querySelectorAll('.user-section');
  const userSectionTitle = document.getElementById('user-section-title');
  const userSectionSubtitle = document.getElementById('user-section-subtitle');
  const userMenuToggle = document.getElementById('user-menu-toggle');
  const userShellPage = document.querySelector('.user-shell-page');
  const userSidebar = document.querySelector('.user-sidebar');

  const savedDir = localStorage.getItem('site-dir') || 'ltr';
  const savedTheme = localStorage.getItem('site-theme') || 'dark';
  htmlEl.setAttribute('dir', savedDir);
  htmlEl.setAttribute('data-theme', savedTheme);
  updateToggleTitle(savedDir);
  updateThemeTitle(savedTheme);
  closeMenu();

  if (adminNavLinks.length && adminSections.length) {
    adminNavLinks.forEach((button) => {
      button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);
        if (!targetSection) {
          return;
        }

        adminNavLinks.forEach((link) => link.classList.remove('active'));
        button.classList.add('active');

        adminSections.forEach((section) => section.classList.remove('active'));
        targetSection.classList.add('active');

        if (adminSectionTitle) {
          adminSectionTitle.textContent = targetSection.dataset.title || 'Admin Dashboard';
        }
        if (adminSectionSubtitle) {
          adminSectionSubtitle.textContent = targetSection.dataset.subtitle || '';
        }

        closeAdminMenu();
      });
    });
  }

  if (userNavLinks.length && userSections.length) {
    userNavLinks.forEach((button) => {
      button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);
        if (!targetSection) {
          return;
        }

        userNavLinks.forEach((link) => link.classList.remove('active'));
        button.classList.add('active');

        userSections.forEach((section) => section.classList.remove('active'));
        targetSection.classList.add('active');

        if (userSectionTitle) {
          userSectionTitle.textContent = targetSection.dataset.title || 'User Dashboard';
        }
        if (userSectionSubtitle) {
          userSectionSubtitle.textContent = targetSection.dataset.subtitle || '';
        }

        closeUserMenu();
      });
    });
  }

  if (adminMenuToggle && adminShellPage && adminSidebar) {
    adminMenuToggle.addEventListener('click', (event) => {
      const isOpen = adminShellPage.classList.toggle('admin-menu-open');
      adminMenuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      adminMenuToggle.textContent = isOpen ? '✕' : '☰';
      event.stopPropagation();
    });

    adminSidebar.addEventListener('click', (event) => {
      event.stopPropagation();
    });
  }

  if (userMenuToggle && userShellPage && userSidebar) {
    userMenuToggle.addEventListener('click', (event) => {
      const isOpen = userShellPage.classList.toggle('user-menu-open');
      userMenuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      userMenuToggle.textContent = isOpen ? '✕' : '☰';
      event.stopPropagation();
    });

    userSidebar.addEventListener('click', (event) => {
      event.stopPropagation();
    });
  }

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

    closeAdminMenu();
    closeUserMenu();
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
      closeAdminMenu();
      closeUserMenu();
    }
  });

  window.addEventListener('resize', () => {
    const wideScreen = window.matchMedia('(min-width: 1025px) and (min-height: 721px)').matches;
    if (wideScreen) {
      closeMenu();
    }

    if (window.matchMedia('(min-width: 1181px)').matches) {
      closeAdminMenu();
      closeUserMenu();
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

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      htmlEl.setAttribute('data-theme', newTheme);
      localStorage.setItem('site-theme', newTheme);
      updateThemeTitle(newTheme);
    });
  }

  function updateToggleTitle(dir) {
    if (toggleBtn) {
      toggleBtn.title = dir === 'ltr' ? 'Switch to RTL' : 'Switch to LTR';
      toggleBtn.setAttribute('aria-label', dir === 'ltr' ? 'Switch to RTL' : 'Switch to LTR');
    }
  }

  function updateThemeTitle(theme) {
    if (themeToggleBtn) {
      themeToggleBtn.title = theme === 'dark' ? 'Switch to Light' : 'Switch to Dark';
      themeToggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Light' : 'Switch to Dark');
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

  function closeAdminMenu() {
    if (adminShellPage && adminShellPage.classList.contains('admin-menu-open')) {
      adminShellPage.classList.remove('admin-menu-open');
    }

    if (adminMenuToggle) {
      adminMenuToggle.setAttribute('aria-expanded', 'false');
      adminMenuToggle.textContent = '☰';
    }
  }

  function closeUserMenu() {
    if (userShellPage && userShellPage.classList.contains('user-menu-open')) {
      userShellPage.classList.remove('user-menu-open');
    }

    if (userMenuToggle) {
      userMenuToggle.setAttribute('aria-expanded', 'false');
      userMenuToggle.textContent = '☰';
    }
  }
});
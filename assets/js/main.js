'use strict';

// Bootstrap controls the responsive menu; close it after choosing a section.
const menu = document.getElementById('main-navigation');
const menuToggle = document.querySelector('.navbar-toggler');

if (menu && menuToggle && window.bootstrap) {
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link && window.getComputedStyle(menuToggle).display !== 'none') {
      bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    }
  });

  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
      menuToggle.focus();
    }
  });
}

// The supplied design has no backend or additional slides. Do not create fake
// accounts, article bodies, newsletter responses, or invented carousel content.

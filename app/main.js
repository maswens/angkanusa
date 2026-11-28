// AngkaNusa — entry point.
//
// Wires the navigation into the header, starts the hash router and
// re-renders on every hash change. All content lives in views.js and
// all figures in data.js; this file only boots the site.

import { route, navHtml } from './views.js';

const nav = document.getElementById('nav');
nav.innerHTML = navHtml();

const menuButton = document.getElementById('menu-btn');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
});
nav.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') nav.classList.remove('open');
});

window.addEventListener('hashchange', route);
route();

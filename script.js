const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');

if (menuButton && nav) {
  document.body.classList.add('has-menu');

  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  };

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });

  const desktop = window.matchMedia('(width > 740px)');
  desktop.addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });
}

const openLinkedCase = (hash) => {
  const target = document.getElementById(hash.slice(1));
  const details = target?.matches('.competition-case, .featured-card') && target.querySelector('.case-details');
  if (details) details.open = true;
};

document.querySelector('.competition-results')?.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link) openLinkedCase(link.hash);
});

window.addEventListener('hashchange', () => openLinkedCase(window.location.hash));
openLinkedCase(window.location.hash);

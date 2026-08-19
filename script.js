const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const projectRail = document.querySelector('.project-rail');
const projectStep = () => Math.min(430, window.innerWidth * 0.86);
document.querySelector('.project-prev')?.addEventListener('click', () => projectRail.scrollBy({ left: -projectStep(), behavior: 'smooth' }));
document.querySelector('.project-next')?.addEventListener('click', () => projectRail.scrollBy({ left: projectStep(), behavior: 'smooth' }));

let projectDragging = false;
let projectMoved = false;
let projectStartX = 0;
let projectStartScroll = 0;
projectRail?.addEventListener('pointerdown', event => {
  projectDragging = true;
  projectMoved = false;
  projectStartX = event.clientX;
  projectStartScroll = projectRail.scrollLeft;
  projectRail.classList.add('dragging');
  projectRail.setPointerCapture(event.pointerId);
});
projectRail?.addEventListener('pointermove', event => {
  if (!projectDragging) return;
  if (Math.abs(event.clientX - projectStartX) > 6) projectMoved = true;
  projectRail.scrollLeft = projectStartScroll - (event.clientX - projectStartX);
});
const stopProjectDrag = () => {
  projectDragging = false;
  projectRail?.classList.remove('dragging');
};
projectRail?.addEventListener('pointerup', stopProjectDrag);
projectRail?.addEventListener('pointercancel', stopProjectDrag);
projectRail?.addEventListener('click', event => {
  if (projectMoved) event.preventDefault();
}, true);

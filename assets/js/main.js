// Mobile menu
const menu = document.getElementById('menu');
const nav = document.querySelector('nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// Highlight the section being read
const links = new Map([...nav.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
const spy = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) links.get(target.id)?.setAttribute('aria-current', 'true');
    else links.get(target.id)?.removeAttribute('aria-current');
  }
}, { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('section[id]').forEach((s) => spy.observe(s));

// Demo videos load only when opened
const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
document.querySelectorAll('[data-video]').forEach((button) => {
  button.addEventListener('click', () => {
    dialog.querySelector('h2').textContent = button.dataset.title;
    video.src = button.dataset.video;
    dialog.showModal();
    video.play().catch(() => {});
  });
});
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); });

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

(() => {
  const nav = document.querySelector('.main-nav');
  const menu = document.querySelector('.nav-menu-button');
  if (!nav || !menu) return;
  const links = [...nav.querySelectorAll('a')];
  const current = location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = (link.getAttribute('href') || '').split('#')[0];
    const active = href === current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const close = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  links.forEach(link => link.addEventListener('click', close));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) close();
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 760) close(); });
})();

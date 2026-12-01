export function initNavigation() {
  const menu = document.getElementById('mainNav');
  const toggle = document.getElementById('menuToggle');
  if (!menu || !toggle) return;
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
  }));
}

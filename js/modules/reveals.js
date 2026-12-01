let observer;
export function revealAllImmediately(root = document) {
  root.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
}
export function initReveals(root = document) {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealAllImmediately(root); return;
  }
  observer?.disconnect();
  observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.04, rootMargin: '0px 0px 0px 0px' });
  root.querySelectorAll('.reveal:not(.is-visible)').forEach(el => observer.observe(el));
}

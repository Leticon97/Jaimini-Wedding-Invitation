export function initGallery(galleryImages) {
  let active = 0;
  const root = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightboxImage');
  const count = document.getElementById('lightboxCount');
  if (!root || !lightbox || !image) return;
  function show(index) {
    if (!galleryImages.length) return;
    active = (index + galleryImages.length) % galleryImages.length;
    image.src = galleryImages[active]; image.alt = `Wedding gallery photograph ${active + 1}`;
    if (count) count.textContent = `${active + 1} / ${galleryImages.length}`;
  }
  function close() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.classList.remove('no-scroll'); }
  root.addEventListener('click', event => {
    const item = event.target.closest('[data-gallery-index]'); if (!item) return;
    show(Number(item.dataset.galleryIndex)); lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll');
  });
  document.getElementById('lightboxClose')?.addEventListener('click', close);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => show(active - 1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => show(active + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(active - 1);
    if (event.key === 'ArrowRight') show(active + 1);
  });
}

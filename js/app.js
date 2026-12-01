import { renderContent } from './modules/content.js';
import { initInvitation } from './modules/invitation.js';
import { initNavigation } from './modules/navigation.js';
import { initCountdown } from './modules/countdown.js';
import { initRsvp } from './modules/rsvp.js';
import { initGallery } from './modules/gallery.js';
import { initMusic } from './modules/music.js';
import { initReveals } from './modules/reveals.js';

const weddingConfig = WEDDING;
if (!weddingConfig) {
  console.error('Wedding configuration is missing. Check that config.js loads before js/app.js.');
} else {
  const { names, galleryImages } = renderContent(weddingConfig);
  initReveals(document);
  initInvitation();
  initNavigation();
  initCountdown(weddingConfig);
  initRsvp(weddingConfig, names);
  initGallery(galleryImages);
  initMusic(weddingConfig);
  const backTop = document.querySelector('.back-top');
  window.addEventListener('scroll', () => backTop?.classList.toggle('visible', window.scrollY > 500), { passive: true });
}

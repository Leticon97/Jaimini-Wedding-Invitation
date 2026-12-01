import { initReveals, revealAllImmediately } from './reveals.js';
export function initInvitation() {
  const cover = document.getElementById('cover');
  const invitation = document.getElementById('invitation');
  const openButton = document.getElementById('openInvite');
  if (!cover || !invitation || !openButton) return;
  document.body.classList.add('no-scroll');
  openButton.addEventListener('click', () => {
    if (cover.classList.contains('is-opening')) return;
    cover.classList.add('is-opening');
    window.setTimeout(() => {
      cover.hidden = true;
      invitation.classList.remove('is-locked');
      invitation.classList.add('is-unlocked');
      document.body.classList.remove('no-scroll');
      // Let the browser paint the unlocked page once before triggering reveal transitions.
      // This avoids a blank screen while preserving the soft V2 fade-up animation.
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        revealAllImmediately(invitation);
        initReveals(invitation);
      });
    }, 900);
  });
}

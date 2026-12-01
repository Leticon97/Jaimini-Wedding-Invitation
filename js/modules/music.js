export function initMusic(WEDDING) {
  let audio;
  document.getElementById('musicBtn')?.addEventListener('click', async () => {
    if (!WEDDING.music) { alert('To add music, place a licensed MP3 in your repository (for example assets/music.mp3) and set music in config.js.'); return; }
    if (!audio) { audio = new Audio(WEDDING.music); audio.loop = true; audio.volume = 0.35; }
    const label = document.getElementById('musicLabel');
    const button = document.getElementById('musicBtn');
    try {
      if (audio.paused) { await audio.play(); if (label) label.textContent = 'Playing'; button.setAttribute('aria-label', 'Pause background music'); }
      else { audio.pause(); if (label) label.textContent = 'Music'; button.setAttribute('aria-label', 'Play background music'); }
    } catch (_) { alert('Music could not be played. Please check the audio file path.'); }
  });
}

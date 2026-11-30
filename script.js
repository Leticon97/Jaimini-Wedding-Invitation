(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const text = (id, value) => { const el = $(id); if (el && value != null) el.textContent = value; };
  const dateParts = (iso) => { const d = new Date(`${iso}T12:00:00`); return Number.isNaN(d.getTime()) ? null : d; };
  const dateDot = (iso) => { const d = dateParts(iso); return d ? `${String(d.getDate()).padStart(2,'0')} • ${String(d.getMonth()+1).padStart(2,'0')} • ${d.getFullYear()}` : ''; };
  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const names = `${WEDDING.bride} & ${WEDDING.groom}`;
  const shortNames = `${WEDDING.bride.charAt(0)} <span>✦</span> ${WEDDING.groom.charAt(0)}`;
  text('coverNames', names); text('coverMonogram', '');
  if ($('coverMonogram')) $('coverMonogram').innerHTML = shortNames;
  text('brandNames', `${WEDDING.bride.charAt(0)} ♥ ${WEDDING.groom.charAt(0)}`);
  text('coverDate', dateDot(WEDDING.date)); text('heroDate', (WEDDING.dateLabel || '').toUpperCase());
  text('brideName', WEDDING.bride); text('groomName', WEDDING.groom);
  text('welcomeText', WEDDING.welcome); text('brideFamily', WEDDING.brideFamily); text('groomFamily', WEDDING.groomFamily);
  text('storyText', WEDDING.story); text('storySignature', `With love, ${names}`);
  text('venueName', WEDDING.venue); text('venueAddress', WEDDING.address);
  text('footerNames', names); text('footerDate', dateDot(WEDDING.date));
  document.title = `${names} | Wedding Invitation`;
  if ($('storyPhoto') && WEDDING.storyPhoto) $('storyPhoto').src = WEDDING.storyPhoto;
  if ($('mapLink')) $('mapLink').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(WEDDING.mapQuery || `${WEDDING.venue}, ${WEDDING.address}`)}`;

  const eventRoot = $('eventCards');
  if (eventRoot) {
    eventRoot.innerHTML = (WEDDING.events || []).map((event, i) => {
      const query = encodeURIComponent(`${event.place || WEDDING.venue}, ${event.address || WEDDING.address}`);
      return `<article class="event-card reveal"><span class="event-number">0${i+1} / CELEBRATION</span><h3>${safe(event.name)}</h3><div class="event-meta"><strong>${safe(event.date)}</strong>${safe(event.time)}<br>${safe(event.place)}<br>${safe(event.address || '')}</div><p class="event-note">${safe(event.note || '')}</p><a class="event-map" href="https://www.google.com/maps/search/?api=1&query=${query}" target="_blank" rel="noopener">VIEW LOCATION ↗</a></article>`;
    }).join('');
  }

  const galleryRoot = $('galleryGrid');
  const galleryImages = (WEDDING.gallery || []).filter(Boolean);
  if (galleryRoot) galleryRoot.innerHTML = galleryImages.map((src, i) => `<button class="gallery-item reveal" type="button" data-gallery-index="${i}" aria-label="View gallery photograph ${i+1}"><img src="${safe(src)}" alt="Wedding memory ${i+1}" loading="lazy"></button>`).join('');

  // Envelope opening: one tap opens the letter and reveals the full invitation.
  const cover = $('cover'), invitation = $('invitation');
  $('openInvite')?.addEventListener('click', () => {
    if (cover.classList.contains('is-opening')) return;
    cover.classList.add('is-opening');
    window.setTimeout(() => {
      cover.hidden = true;
      invitation.classList.remove('is-locked');
      requestAnimationFrame(() => invitation.classList.add('is-unlocked'));
      document.body.classList.remove('no-scroll');
      observeReveals();
    }, 950);
  });

  // Reveal sections and cards gently as they enter the viewport.
  let revealObserver;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible')); return; }
    revealObserver?.disconnect();
    revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
    }), {threshold: .12, rootMargin: '0px 0px -35px 0px'});
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => revealObserver.observe(el));
  }
  observeReveals();

  // Mobile navigation.
  const menu = $('mainNav'), menuToggle = $('menuToggle');
  menuToggle?.addEventListener('click', () => {
    const open = menu.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open));
  });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.classList.remove('open'); menuToggle?.setAttribute('aria-expanded','false'); }));

  // Live countdown based on the wedding date, local browser time.
  function updateCountdown() {
    const target = new Date(`${WEDDING.date}T00:00:00`).getTime();
    if (!Number.isFinite(target)) return;
    let diff = Math.max(0, target - Date.now());
    const values = {days: Math.floor(diff / 86400000)}; diff %= 86400000;
    values.hours = Math.floor(diff / 3600000); diff %= 3600000;
    values.minutes = Math.floor(diff / 60000); values.seconds = Math.floor((diff % 60000) / 1000);
    Object.entries(values).forEach(([id, value]) => text(id, String(value).padStart(2,'0')));
    if (target <= Date.now()) text('countdownNote', 'TODAY IS THE DAY — LET THE CELEBRATION BEGIN');
  }
  updateCountdown(); window.setInterval(updateCountdown, 1000);

  // WhatsApp RSVP. It prepares a message; the guest chooses whether to send it.
  $('rsvpForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [`Wedding RSVP — ${names}`, `Name: ${form.get('name')}`, `Guests: ${form.get('guests')}`, `Attendance: ${form.get('attending')}`, form.get('message') ? `Message: ${form.get('message')}` : ''].filter(Boolean).join('\n');
    const number = String(WEDDING.whatsapp || '').replace(/\D/g, '');
    if (!number || number.includes('XXXXXXXX')) { alert('Please add your WhatsApp number in config.js first.'); return; }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });

  // Gallery lightbox with next/previous controls and keyboard support.
  let activeImage = 0;
  const lightbox = $('lightbox'), lightboxImage = $('lightboxImage');
  function showImage(index) {
    if (!galleryImages.length) return;
    activeImage = (index + galleryImages.length) % galleryImages.length;
    lightboxImage.src = galleryImages[activeImage];
    text('lightboxCount', `${activeImage + 1} / ${galleryImages.length}`);
  }
  function closeLightbox() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); document.body.classList.remove('no-scroll'); }
  galleryRoot?.addEventListener('click', (event) => {
    const item = event.target.closest('[data-gallery-index]'); if (!item) return;
    showImage(Number(item.dataset.galleryIndex)); lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); document.body.classList.add('no-scroll');
  });
  $('lightboxClose')?.addEventListener('click', closeLightbox);
  $('lightboxPrev')?.addEventListener('click', () => showImage(activeImage - 1));
  $('lightboxNext')?.addEventListener('click', () => showImage(activeImage + 1));
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox(); if (e.key === 'ArrowLeft') showImage(activeImage - 1); if (e.key === 'ArrowRight') showImage(activeImage + 1);
  });

  // Optional user-supplied music file. Browsers require a user gesture to start audio.
  let audio;
  $('musicBtn')?.addEventListener('click', async () => {
    if (!WEDDING.music) { alert('To add music, place a licensed MP3 in your repository (for example assets/music.mp3) and set music in config.js.'); return; }
    if (!audio) { audio = new Audio(WEDDING.music); audio.loop = true; audio.volume = .35; }
    try {
      if (audio.paused) { await audio.play(); text('musicLabel','Playing'); $('musicBtn').setAttribute('aria-label','Pause background music'); }
      else { audio.pause(); text('musicLabel','Music'); $('musicBtn').setAttribute('aria-label','Play background music'); }
    } catch (_) { alert('Music could not be played. Please check the audio file path.'); }
  });

  const backTop = document.querySelector('.back-top');
  window.addEventListener('scroll', () => backTop?.classList.toggle('visible', window.scrollY > 500), {passive:true});
})();

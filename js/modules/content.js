const $ = (id) => document.getElementById(id);
const text = (id, value) => { const el = $(id); if (el && value != null) el.textContent = value; };
const safe = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateParts = (iso) => { const d = new Date(`${iso}T12:00:00`); return Number.isNaN(d.getTime()) ? null : d; };
const dateDot = (iso) => { const d = dateParts(iso); return d ? `${String(d.getDate()).padStart(2,'0')} • ${String(d.getMonth()+1).padStart(2,'0')} • ${d.getFullYear()}` : ''; };

export function renderContent(WEDDING) {
  const names = `${WEDDING.bride} & ${WEDDING.groom}`;
  const shortNames = `${WEDDING.bride.charAt(0)} <span>✦</span> ${WEDDING.groom.charAt(0)}`;
  text('coverNames', names); if ($('coverMonogram')) $('coverMonogram').innerHTML = shortNames;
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
  if (eventRoot) eventRoot.innerHTML = (WEDDING.events || []).map((event, i) => {
    const query = encodeURIComponent(`${event.place || WEDDING.venue}, ${event.address || WEDDING.address}`);
    return `<article class="event-card reveal"><span class="event-number">${String(i+1).padStart(2,'0')} / CELEBRATION</span><h3>${safe(event.name)}</h3><div class="event-meta"><strong>${safe(event.date)}</strong>${safe(event.time)}<br>${safe(event.place)}<br>${safe(event.address || '')}</div><p class="event-note">${safe(event.note || '')}</p><a class="event-map" href="https://www.google.com/maps/search/?api=1&query=${query}" target="_blank" rel="noopener">VIEW LOCATION ↗</a></article>`;
  }).join('');
  const galleryImages = (WEDDING.gallery || []).filter(Boolean);
  const galleryRoot = $('galleryGrid');
  if (galleryRoot) galleryRoot.innerHTML = galleryImages.map((src, i) => `<button class="gallery-item reveal" type="button" data-gallery-index="${i}" aria-label="View gallery photograph ${i+1}"><img src="${safe(src)}" alt="Wedding memory ${i+1}" loading="lazy"></button>`).join('');
  return { names, galleryImages };
}

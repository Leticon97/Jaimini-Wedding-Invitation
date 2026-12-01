export function initRsvp(WEDDING, names) {
  document.getElementById('rsvpForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [`Wedding RSVP — ${names}`, `Name: ${form.get('name')}`, `Guests: ${form.get('guests')}`, `Attendance: ${form.get('attending')}`, form.get('message') ? `Message: ${form.get('message')}` : ''].filter(Boolean).join('\n');
    const number = String(WEDDING.whatsapp || '').replace(/\D/g, '');
    if (!number || number.includes('XXXXXXXX')) { alert('Please add your WhatsApp number in config.js first.'); return; }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
}

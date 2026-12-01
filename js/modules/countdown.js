export function initCountdown(WEDDING) {
  function update() {
    const target = new Date(`${WEDDING.date}T00:00:00`).getTime();
    if (!Number.isFinite(target)) return;
    let diff = Math.max(0, target - Date.now());
    const values = { days: Math.floor(diff / 86400000) }; diff %= 86400000;
    values.hours = Math.floor(diff / 3600000); diff %= 3600000;
    values.minutes = Math.floor(diff / 60000); values.seconds = Math.floor((diff % 60000) / 1000);
    Object.entries(values).forEach(([id, value]) => { const el = document.getElementById(id); if (el) el.textContent = String(value).padStart(2, '0'); });
    if (target <= Date.now()) { const note = document.getElementById('countdownNote'); if (note) note.textContent = 'TODAY IS THE DAY — LET THE CELEBRATION BEGIN'; }
  }
  update(); window.setInterval(update, 1000);
}

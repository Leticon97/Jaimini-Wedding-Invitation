# Gulmohar-inspired wedding invitation — upgraded version

This is an original, editable wedding invitation website inspired by the visual direction of the Invifest Gulmohar template (deep gulmohar red, warm ivory, elegant typography, a sealed-envelope opening and quiet transitions). It is not Invifest's source code or a pixel-perfect copy.

## Files
- `index.html` — page structure and invitation sections
- `style.css` — responsive design, envelope animation, transitions and layout
- `script.js` — envelope opening, scroll reveals, countdown, event cards, gallery lightbox, mobile navigation and WhatsApp RSVP
- `config.js` — names, dates, family details, events, venue, photos, WhatsApp number and optional music

## Publish this upgrade to your existing GitHub Pages repository
1. Keep a copy of your current repository files as a backup.
2. Open your repository in Chrome on Android or on a PC.
3. Choose **Add file → Upload files**.
4. Upload the four files above (`index.html`, `style.css`, `script.js`, `README.md`) and also upload the `config.js` supplied in this ZIP if you want to restore the sample settings. If you have already edited your own `config.js`, keep your existing one and do not overwrite it.
5. Commit the changes to the same `main` branch and repository root. GitHub Pages should publish the update automatically.
6. Refresh your live site. On Android Chrome, if the old design remains, open the page in an Incognito tab or clear the site's cached files and reload.

## Personalize the invitation
Edit `config.js`. Use your actual names, date (`YYYY-MM-DD`), date label, family lines, story, event list, gallery image URLs, venue/map query and WhatsApp number. For India, enter the WhatsApp number with country code 91 and digits only. Do not include `+` or spaces.

## Music
Music is optional. Add an MP3 that you own or have permission to use (for example `assets/music.mp3`), then set `music: "assets/music.mp3"` in `config.js`. Browsers only allow playback after the visitor taps the music control.

## RSVP
The RSVP form prepares a WhatsApp message. It does not save guest responses to a database. Add a valid WhatsApp number in `config.js`.

## Notes
- Designed for mobile and desktop, with no build step or paid hosting required.
- Google Fonts and the sample photographs load from external services; visitors need an internet connection to load them.
- Replace all sample names, dates, venue and photographs before sharing the final invitation.

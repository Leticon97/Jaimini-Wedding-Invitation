# Gulmohar-inspired wedding invitation — V3 modular edition

V3 keeps the V2 visual design, colour palette, typography, content, envelope cover, event cards, countdown, gallery lightbox, venue, WhatsApp RSVP and music control. The main improvement is a modular JavaScript structure and a more reliable invitation-opening/reveal flow.

## What's new in V3
- Fixed invitation opening flow: the cover is removed after its animation and the invitation is explicitly unlocked.
- Prevented the blank-screen/reveal issue by making existing invitation content visible immediately after opening. Scroll reveal remains available for elements that are added later.
- Split JavaScript into small independent modules so future changes to gallery, RSVP, music, countdown or navigation do not require editing one large script.
- Added stable section identifiers (`data-section`) to prepare for the future drag-and-drop builder.
- Kept the V2 CSS and design direction, with small reliability additions.
- No build tools, frameworks, paid hosting or installation required.

## Files
- `index.html` — page structure and wedding sections
- `style.css` — original V2 styling plus V3 reliability rules
- `config.js` — wedding names, dates, families, events, venue, gallery, music and WhatsApp settings
- `js/app.js` — initializes the website modules
- `js/modules/content.js` — fills the page from `config.js`
- `js/modules/invitation.js` — opening animation and unlock behavior
- `js/modules/reveals.js` — scroll reveal behavior
- `js/modules/navigation.js` — mobile menu
- `js/modules/countdown.js` — countdown timer
- `js/modules/gallery.js` — gallery lightbox
- `js/modules/rsvp.js` — WhatsApp RSVP
- `js/modules/music.js` — optional background music

## Publish to GitHub Pages
1. Back up your current repository first.
2. Extract this ZIP on your phone or computer.
3. Upload **all files and folders inside the extracted V3 folder** to the root of your existing GitHub repository. Keep the `js` folder and its `modules` subfolder structure.
4. Replace the old `index.html` and `style.css` with the V3 versions. Keep your own `config.js` if you have already personalized it; otherwise use the sample one in this ZIP.
5. Commit the upload to your Pages branch (usually `main`).
6. Wait for GitHub Pages to finish deploying, then open the website in a fresh/incognito browser tab if the old version is cached.

**Important:** `js/app.js` uses JavaScript modules. Open the site through GitHub Pages or a local web server; opening `index.html` directly as a `file://` URL may block module imports in some browsers.

## Personalize the website
Edit `config.js`. Dates use `YYYY-MM-DD`. Add your real couple names, family details, event list, venue, gallery image paths/URLs and WhatsApp number. For India, use country code 91 followed by digits only. Keep `music` empty until you add an MP3 you own or are licensed to use.

## Music and RSVP
Music starts only after the visitor taps the music control, as required by modern browsers. RSVP prepares a WhatsApp message and does not store guest information on a server.

## Future builder preparation
The major content areas have stable `data-section` identifiers. The next development stage can use these identifiers to enable/disable and reorder sections through configuration, followed by a visual drag-and-drop builder.

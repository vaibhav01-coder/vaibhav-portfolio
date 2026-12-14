# Vaibhav Chavda — Developer Portfolio

A Spider-Verse comic-book themed developer portfolio built with vanilla HTML, CSS, JavaScript, and GSAP.

- **Live Demo**: `https://YOUR-SITE-URL/` *(update after Vercel deploy)*
- **Screenshots**: Add screenshots to `assets/` after deployment.

## Tech Stack
- HTML5
- CSS3 (custom properties, CSS Grid, halftone overlay, comic panels)
- Vanilla JavaScript (ES6+)
- GSAP 3.12.5 + ScrollTrigger

## Features
- **Universe Switcher (`616` / `1610`)**: Toggles between Classic and Miles color palettes with `localStorage` persistence.
- **Simple View Mode**: Navbar & mobile toggle (`SIMPLE VIEW` / `COMIC VIEW`) that disables animations, halftone overlay, custom cursor, and comic effects; defaults to Simple View when `prefers-reduced-motion: reduce` is enabled.
- **Comic Cover Loader**: Once-per-session comic cover with spider-sense shake, split reveal, and a `Skip` button.
- **Interactive Hero Web Canvas**: Pointer-reactive node web paused when off-screen or when the tab is hidden.
- **Comic Sections**: Origin Story grid, Chapters horizontal/vertical strip with scrubbed web thread, Missions cards with `POW!`/`BAM!`/`ZAP!` bursts, Battles reports, hanging Powers badges with velocity swing, Allies web-shoot hover, and a Send a Signal contact form with `THWIP!` feedback.
- **Easter Egg & 404 Page**: Typing `spidey` triggers a swinging spider caption; custom `404.html` matches the comic theme.

## Run Locally
Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
npx serve .
```

## Configure Contact Form
1. Create a form at [Formspree](https://formspree.io/).
2. Open `script.js` and replace `REPLACE_ME` in `FORM_ENDPOINT`:
   ```js
   const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
   ```

## Folder Structure
```text
.
├── assets/
│   └── og-image.svg   # Export to og-image.png for social sharing
├── 404.html
├── index.html
├── README.md
├── script.js
└── style.css
```

## Disclaimer
The Spider-Verse comic-book look is original, fan-inspired styling and is not affiliated with or endorsed by Marvel.

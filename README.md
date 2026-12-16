# Pontos website

The site for Pontos Company Limited, a Vietnam-based import and export company. React + Vite, GSAP and Lenis. The opening story is a film of a crane, a truck and a container that plays forwards and backwards as visitors scroll.

## Run it
```
npm install
npm run dev       # http://localhost:5174
npm run build     # finished site in dist/ (serve it over HTTP, never open the file directly)
```

## Where things are
- `src/content.js`: contact details, menu, company text, the five services, values and market figures.
- `src/pages-content.js`: the name story, What we do, privacy policy and terms.
- `src/App.jsx`: the home page. `src/pages.jsx`, `src/pages.css`: About us, What we do, Let's connect, the legal pages and the "not found" page.
- `about/`, `what-we-do/` and so on: one small `index.html` per page (title, description). To add a page, add a folder here, list it in `vite.config.js`, and add it to `PAGES` in `src/content.js` for the menu.
- `src/parts.jsx`: menu, footer and the enquiry form. `src/base.js`: smooth scroll and reveals. `src/site.js`: motion below the story.
- `src/story.js`: the opening story, placed by scroll position (hundredths of a screen). `src/film.js` plays it: desktop uses `public/film.mp4`, phones use the pictures in `public/frames/`.

## The logo is a placeholder
No logo file was supplied, so PONTOS is set in Bricolage Grotesque by `tools/build-logo.py`. The script makes the logo, its letters, the tab icon and the share picture, and puts the name on the container in the film and phone pictures. It needs Python with OpenCV and Pillow, ffmpeg, and the blank film in `../assets/videos/`. When the real logo arrives, change the wordmark part of that script, run it again, and copy the `.hang` numbers it prints into `src/style.css`.

## Where enquiries go
Both forms open the visitor's own email app with a message to **sales@pontos.vn** filled in. Nothing is sent until they press send there, and nothing is stored on the site. To receive enquiries without the visitor's email app, replace `submit()` in `MailForm` (`src/parts.jsx`) with a form service.

## Confirm before launch
- The phone number: set `PHONE` and `PHONE_HREF` in `src/content.js`.
- The bullet points under the five services, and the details on What we do, expand on the supplied text. Check they match what Pontos offers.
- The market figures (2025, supplied by Pontos) are labelled as US dollars.
- The privacy policy and terms are drafts. Have a Vietnamese lawyer check them.
- The site must sit at the top of a domain, not in a subfolder. The share links assume https://www.pontos.vn/.

## License
Copyright (c) 2026 3rd Eye Media. All rights reserved. This is not open source: no copying, changing or redistributing without written permission. See [LICENSE](LICENSE).

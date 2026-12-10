# KakDiko Studio Portfolio (`kakdiko.web.id`)

Editorial portfolio and creative technology showcase for **Dicky Maulana Noko Rizqia** (KakDiko Studio), compiling six production tracks from the `Agy x Flow` studio pipeline alongside bilingual ATS-friendly CVs.

## Design & Technical Stack
- **Design System (Figma):** [KakDiko Studio Portfolio (kakdiko.web.id)](https://www.figma.com/design/S4S3vfKjGxLYr0SgN8YrFS)
- **Visual Direction:** Warm Archival Craft (`DESIGN.md` semantic palette with Light and Obsidian Dark modes, WCAG AA verified contrast, `Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono`)
- **Frontend:** Semantic HTML5, modular CSS3 custom properties, zero-dependency deferred JavaScript (`index.html`, `styles.css`, `app.js`)
- **Hosting:** Cloudflare Pages (`kakdiko-studio` -> `kakdiko.web.id`) with security & caching headers in `_headers`

## Structure
- `index.html`, `styles.css`, `app.js` — Main portfolio landing page (Light/Dark toggle, filterable 6-track archive, playable motion previews, lightbox modal, interactive Before/After studio proof slider, 7 live Google Flow Remix tools ledger, project brief composer)
- `assets/img/` — 16 optimized WebP/JPG showcase frames
- `assets/video/` — 3 web-compressed H.264 MP4 motion preview reels
- `cv/` — Online CV views (`en.html`, `id.html`) and ATS-friendly downloadable A4 PDFs (`Dicky-Maulana-Noko-Rizqia-CV-EN.pdf`, `Dicky-Maulana-Noko-Rizqia-CV-ID.pdf`)

# Royal Palm Hotel — Premium 3D Cinematic Website Demo

A luxury British hospitality demonstration website built on the `scroll-site-generator-google-flow` engine (vanilla HTML/CSS/JS scroll-film scrubber + GSAP ScrollTrigger + FFmpeg/Pillow WebP pipeline).

> **Demo Identity Notice:** *Royal Palm Hotel* is a temporary demonstration brand. Replace placeholder contact details, WhatsApp number, UK address/Google Maps embed, room rates/sizes, restaurant/bar details, and enquiry backend before publishing live.

---

## Project Contents

- `index.html` — Semantic British-English website with hero scroll-film stage and all sections in order (Introduction → 7 Rooms → Restaurant → Bar → Gallery → Location → Contact & Booking Enquiry → Footer) + Room Detail modal + Gallery Lightbox + floating WhatsApp button.
- `styles.css` — Deep forest green (`#12261e`), deep forest charcoal (`#0a120f`), warm ivory (`#f5efe4`), and champagne gold (`#c9a96e`) responsive design system with `Cormorant Garamond` + `Inter` and `prefers-reduced-motion` support.
- `main.js` — Scroll-film canvas engine (blob caching, sliding `ImageBitmap` window with `<img>` fallback, time-based lerp), calibrated caption sync, GSAP ScrollTrigger choreography, 3D-inspired room card tilt, modal/lightbox logic, frontend-only demo form validation, and configurable WhatsApp link builder.
- `frames/` — `336` optimised WebP scrub frames (`1280×720`) + `frames.json` (`22.4s` master film).
- `assets/web/` — `14` optimised `1600×900` WebP stills (`2.32 MB` total) used by the page for fast loading.
- `assets/stills/` — `14` full-resolution original JPEG stills (`2720×1530`).
- `assets/clips/` — `6` generated MP4 video chapters (`ch01`–`ch06`) + `qc/` video contact sheets.
- `assets/master.mp4` — Crossfaded master film produced by `scripts/build_master.py`.
- `assets/qc/` — Still-image contact grids from Phase 5 QC.
- `scripts/` — Local FFmpeg/Pillow processing scripts (`verify_media.py`, `build_master.py`, `extract.py`).
- `product-identity.md`, `storyboard.md`, `google-flow-prompts.md`, `generation-checklist.md` — Complete design brief, storyboard, prompts, and QC checklist.

---

## Run Locally

Because the scroll-film engine loads `frames/frames.json` and WebP frames over HTTP, serve the folder over a local server (do **not** double-click `index.html` via `file://`):

```bash
python -m http.server 4173
```

Then open **http://localhost:4173** in your browser.

---

## Easy Customisation Before Launch

1. **WhatsApp number:** Update `HOTEL_CONFIG.whatsappNumber` at the top of `main.js` (digits only, with country code, e.g. `"442079460000"`).
2. **Google Maps location:** Replace the `.location-map-frame` placeholder container inside `#location` in `index.html` with your official Google Maps `<iframe>` embed and update the region/address rows.
3. **Booking enquiry backend:** `#enquiry-form` in `main.js` currently runs frontend-only validation with a demo confirmation notice. Connect it to your chosen backend endpoint or email service when ready.
4. **Rebuild frames (if clips change):** Update `assets/clips/` and rerun `scripts/verify_media.py` followed by `scripts/build_master.py`.

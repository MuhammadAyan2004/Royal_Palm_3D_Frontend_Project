# Royal Palm Hotel — Brand, Design Direction & Architectural Identity Lock

> **Demo Identity Notice:** *Royal Palm Hotel* is a temporary demonstration brand for a UK-based luxury hotel. No real address, telephone number, email address, room pricing, availability, restaurant name, menu, opening hours, customer reviews, or ratings are assumed or fabricated anywhere in this document.

---

## 1. Phase 1 Analysis — Skill & Architecture

### Existing Skill Engine Preserved
This project is built strictly on the `scroll-site-generator-google-flow` skill:

- **Media generation:** Deliberately **manual** inside Google Flow. No Higgsfield, no imaginary APIs, no external paid generation services, and no credentials or `.env` files are required.
- **Local environment verified:**
  - Python `3.12` (`C:\Program Files\Python312\python.exe`)
  - Pillow `12.1.1`
  - FFmpeg `9.1-full_build` & FFprobe on `PATH`
- **Verification & FFmpeg pipeline:**
  - `scripts/verify_media.py` — validates MP4 clips with `ffprobe` and generates 5-frame contact sheets in `assets/clips/qc/`.
  - `scripts/build_master.py` — crossfade-concatenates chapter clips, normalises resolution/frame rate, outputs `assets/master.mp4`, extracts optimised WebP frames into `frames/`, writes `frames/frames.json`, and prints chapter scroll fractions for caption calibration.
- **Frontend engine selected:** **Vanilla scroll-film (`assets/scrubber-index.html` + `assets/scrubber-main.js` + `assets/brand-sections.html`) enhanced with GSAP + ScrollTrigger.**
  - *Why this architecture:* Zero build step, instant direct compatibility with `build_master.py`, proven sliding-window `ImageBitmap` decoding for smooth mobile memory usage, time-based frame lerp, and lightweight GSAP ScrollTrigger choreography for section reveals, parallax, image scaling, and subtle 3D-tilt room showcases.
  - *Enhancements planned for Phase 8:* `<img>` decode fallback if `createImageBitmap` is unavailable, full `prefers-reduced-motion` handling, adaptive 16:9 canvas framing blended into `--bg`, accessible semantic HTML, responsive mobile-first layout, and a floating WhatsApp link button with a configurable placeholder number.
  - *(Optional alternative: if you later prefer a Next.js/React build, the skill's `SmoothScroll.tsx` and `useFrameSequence.ts` helpers remain available before Phase 8.)*

### Frame Budget Target
- **6 cinematic video chapters** × ~6–8 seconds per clip (less `0.4s` crossfades between clips) ≈ **34–46 seconds** master duration.
- **Target WebP frame count:** **350–450 frames** (comfortably within the requested 300–500 range).
  - If clips average ~8s (total ≈ 46s): run `build_master.py` at `fps: 9` → ~414 frames (`width: 1400`, WebP `quality: 82`).
  - If clips average ~6s (total ≈ 34s): run `build_master.py` at `fps: 12` → ~408 frames.
  - Exact `fps` and `width` will be tuned after Phase 5 verification so total payload stays mobile-friendly.

---

## 2. Visual Identity & Design System

### Colour Palette
| Role | Name | Hex | Usage |
|---|---|---|---|
| Canvas / Film ground | Deep Forest Charcoal | `#0a120f` | Scroll-film stage, canvas edge vignette, dark sections |
| Primary Brand | Deep Forest Green | `#12261e` | Luxury editorial bands, header surface, overlays, accents |
| Secondary Surface | Heritage Pine | `#1a3329` | Subtle cards, hover elevation, borders on dark bands |
| Light Editorial | Warm Ivory | `#f5efe4` | Alternating editorial bands, crisp dark-on-light typography |
| Primary Text (dark) | Soft Parchment | `#f6f1e7` | Display headlines and body text on dark surfaces |
| Muted Text (dark) | Muted Ivory | `rgba(246, 241, 231, 0.68)` | Supporting copy, captions, metadata on dark surfaces |
| Primary Text (light) | Subtle Charcoal | `#1b201d` | Headings and copy on warm ivory surfaces |
| Accent | Champagne Gold | `#c9a96e` | Hairlines, active states, kickers, refined CTAs, icons |
| Accent Highlight | Pale Champagne | `#e2c997` | Hover states, delicate display highlights |

### Typography
- **Display / Headings (serif):** `Cormorant Garamond` (weights 400, 500, 600; tight optical tracking, classic British luxury editorial proportions).
- **Body / UI (sans-serif):** `Inter` (weights 300, 400, 500, 600; wide-tracked uppercase kickers and crisp readable body text).
- **Scale:** Fluid `clamp()` hierarchy with generous whitespace and balanced measure (`max-width: 48ch–60ch` for prose).

### Website Sitemap (Exact Required Order)
1. **Hero — Scroll-Driven Cinematic Film Stage** (`#track` / `#stage`)
   - Eyebrow: `ROYAL PALM HOTEL`
   - Headline: `A Refined Stay. An Exceptional Experience.`
   - Supporting text introducing accommodation and hospitality
   - Primary CTA: `Explore Our Rooms` (`#rooms`)
   - Secondary CTA: `Discover the Hotel` (`#introduction`)
   - Smooth scroll indicator
   - Chapter captions synced to `build_master.py` scroll fractions
2. **A. Introduction** (`#introduction`) — Editorial split with architectural courtyard still and hospitality introduction
3. **B. Rooms & Accommodation** (`#rooms`) — Curated editorial grid with subtle 3D perspective tilt & hover zoom for all 7 rooms in exact order:
   1. Grand Suite
   2. Cottage Rooms
   3. Business King
   4. King Bed Suite
   5. 2 King Bed Suite
   6. Twin
   7. Single
4. **C. Restaurant** (`#restaurant`) — Dining room & seasonal dish imagery, atmosphere introduction, `View Dining` CTA (no fabricated restaurant name, menu, or opening hours)
5. **D. Bar** (`#bar`) — Warm ambient interior showcase, hospitality note, `Discover the Bar` CTA
6. **E. Gallery** (`#gallery`) — Responsive asymmetric visual gallery (exterior, rooms, restaurant, bar, architectural details) with smooth transitions and optional accessible lightbox
7. **F. Location** (`#location`) — UK location placeholder framed inside a styled map-integration container ready for a future Google Maps embed (no fabricated address, pin, or nearby attractions)
8. **G. Contact & Booking Enquiry** (`#enquiry`) — Frontend-only demo form (Full name, Email address, Phone number, Room type select listing all 7 rooms, Check-in date, Check-out date, Number of guests, Message, Submit Enquiry button) with clear demo notice
9. **H. Footer** — Royal Palm Hotel branding, navigation links (Rooms, Restaurant, Bar, Gallery, Location), contact & social media placeholders, copyright & demo notice
10. **Persistent UI** — Sticky navigation (adapts seamlessly after the hero film) + fixed bottom-right floating **WhatsApp** chat button (configurable placeholder `https://wa.me/440000000000`, subtle hover animation, no chatbot)

> **Strict Exclusion:** Zero wedding sections, references, prompts, or imagery anywhere on the site.

---

## 3. Architectural & Visual Identity Lock (Repeat Across All Prompts)

Use this identity block consistently when generating every still and video scene in Google Flow so the hotel feels like **one real British luxury property**:

- **Property Archetype:** Refined British country-house estate blended with contemporary understated luxury — warm pale Bath-style limestone facade, dark bronze-framed tall sash and crittall-style windows, slate pitched roof, symmetrical timber-and-glass porte-cochère entrance.
- **Grounds & Landscaping:** Manicured deep-green English yew and boxwood hedging, gravel arrival forecourt, low stone retaining walls, subtle clipped ornamental grasses, warm low-level brass path bollards, mature evergreen trees. (Include tasteful architectural palms *only* subtly in conservatory/courtyard accents if desired, or keep the grounds authentically British luxury — **consistent choice:** timeless British evergreen landscaping with soft architectural stone planters and subtle warm-toned conservatory foliage; no tropical resort palm clichés that clash with a UK estate.)
- **Interior Material Palette:** Deep forest-green lacquered panelling and velvet upholstery (`#12261e`), pale warm limestone and honed travertine floors, brushed European oak herringbone parquet, unlacquered champagne-brass hardware/lighting (`#c9a96e`), crisp warm-ivory Belgian linen and wool bouclé (`#f5efe4`), dark smoked walnut joinery, delicate bronze accents.
- **Signature Lighting Direction:** Quiet luxury golden-hour to early blue-hour twilight for exteriors (warm 2700K interior windows and brass lanterns glowing against cool-slate dusk sky); soft directional overcast British daylight paired with warm 2700K bedside/wall sconces and candles for interiors. Rich shadows, gentle highlight roll-off, natural contrast — **never** flat HDR, neon, or harsh orange-teal grading.
- **Camera & Film Character:** Large-format architectural cinema look (ARRI Alexa / Hasselblad editorial photography feel), 24–50mm prime lenses, true vertical lines (no wide-angle distortion), slow weighted Steadicam/gimbal glides or locked tripod framing.
- **Immutable Exclusions:** Zero text overlays, zero hotel name signage/logos invented by the model, zero watermarks, zero distorted geometry, zero people unless explicitly subtle/unrecognisable (prefer tranquil architectural emptiness), zero event/banquet/ceremony setups, zero overly ornate gold gilding or dated chintz patterns.

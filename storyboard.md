# Royal Palm Hotel — Complete Visual Storyboard & Media Plan

> **Architecture:** Vanilla scroll-film engine (`build_master.py` + WebP sequence) + GSAP ScrollTrigger brand homepage  
> **Aspect Ratio:** `16:9` landscape for all video chapters and hero/wide stills (optional `4:3` or `16:9` for gallery/room cards — keeping `16:9` across Flow makes reuse in both film and cards effortless; `4:3` is noted where useful)  
> **Target Film Length:** 6 video chapters ≈ 34–46 seconds master → **~380–430 WebP frames** (tuned during Phase 7)  
> **Status:** Planning & Prompts Complete (Phases 1–3). **No media has been generated yet.**

---

## Part 1 — Scroll-Film Video Chapters (6 Clips)

These 6 clips crossfade into `assets/master.mp4` and power the full-screen scroll-scrubbed opening journey.

| Scene ID | Narrative Purpose | Visual / Action | Camera Movement | Start Reference / State | Intended End State | Duration Target | Media Type | Output Filename |
|---|---|---|---|---|---|---|---|---|
| `ch01` | **The Arrival (Hero)** — Establish prestige, scale & UK luxury identity | Golden-dusk view across the gravel forecourt toward the limestone facade, manicured evergreens, glowing amber windows, and dark-bronze porte-cochère entrance | Slow, smooth forward dolly push-in, centred symmetrical framing, true verticals | `assets/stills/hero-exterior.png` (as start frame & identity reference) | Closer framed view of the warm illuminated entrance doorway and limestone portico | 6–8s | Video (Flow Frames/I2V) | `ch01-estate-arrival.mp4` |
| `ch02` | **The Threshold** — Transition from exterior cool dusk into warm interior sanctuary | Inside the tranquil limestone-and-forest-green reception hall looking past a sculpted stone console, brass pendant light, and pale floral urn along dark oak parquet | Slow controlled forward glide through calm symmetry toward the softly lit archway | `assets/stills/intro-courtyard.png` or saved lobby still (`ref-lobby.png`) | Centered view of warm glowing timber-and-brass double doorway leading into guest corridors | 6–8s | Video (Flow I2V/Refs) | `ch02-grand-entrance.mp4` |
| `ch03` | **Grand Suite** — Showcase signature accommodation calm & craftsmanship | Serene late-afternoon sunlight brushing across crisp ivory linen bedding, forest-green panelled headboard wall, champagne-brass sconces, and sheer curtains gently breathing | Slow lateral slider pan left-to-right across the suite, revealing seated lounge nook | `assets/stills/room-grand-suite.png` | Balanced three-quarter composition of the king bed and sunlit mullioned window | 6–8s | Video (Flow I2V/Refs) | `ch03-grand-suite.mp4` |
| `ch04` | **Cottage Rooms** — Highlight private grounds & garden-side serenity | Winding York-stone garden path bordered by clipped boxwood and soft lavender leading to refined stone-and-timber cottage suites glowing warmly at early twilight | Gentle steady floating gimbal push forward along the stone pathway | `assets/stills/room-cottage-rooms.png` | Warmly lit cottage terrace doorway framed cleanly by evergreen foliage | 6–8s | Video (Flow I2V/Refs) | `ch04-cottage-retreat.mp4` |
| `ch05` | **The Restaurant** — Convey fine dining elegance without inventing a menu or brand | Candlelit deep-forest velvet banquettes, crisp ivory linen tables, crystal glassware, and brushed-brass table lamps glowing in warm amber light as candle flames softly shimmer | Slow low-angle glide past set glassware toward the intimate dining room | `assets/stills/dining-room.png` | Still, luminous table vignette ready to fade into moody evening light | 6–8s | Video (Flow I2V/Refs) | `ch05-dining-atmosphere.mp4` |
| `ch06` | **The Bar & Closing Hero** — Finish on atmospheric British evening warmth | Backlit amber bottle shelving behind a honed dark-marble and champagne-brass bar counter; soft glass reflections and warm pendant glow settling into calm stillness | Very slow subtle push-in with locked horizon, ending balanced for closing hero CTA | `assets/stills/bar-interior.png` | Rich, quiet architectural frame of the illuminated bar counter with clear negative space at bottom | 6–8s | Video (Flow I2V/Refs) | `ch06-evening-bar.mp4` |

### Continuity Ledger

| Scene | Start Frame / Reference Ingredient | Expected Ending Visual State | Saved End Frame (optional) | Consumed By |
|---|---|---|---|---|
| `ch01` | `assets/stills/hero-exterior.png` | Illuminated bronze-and-glass entrance portico framed symmetrically at twilight | `ch01-end.png` (optional visual cue) | `ch02` (colour/lighting transition via 0.4s crossfade) |
| `ch02` | `assets/stills/ref-lobby.png` + `hero-exterior.png` (palette ref) | Warm lit timber-and-brass inner archway | — | `ch03` (0.4s crossfade) |
| `ch03` | `assets/stills/room-grand-suite.png` | Sunlit king bed & mullioned window overlooking dark green foliage | — | `ch04` (0.4s crossfade) |
| `ch04` | `assets/stills/room-cottage-rooms.png` + `hero-exterior.png` (architecture ref) | Glowing cottage terrace doorway at blue-hour dusk | — | `ch05` (0.4s crossfade) |
| `ch05` | `assets/stills/dining-room.png` | Candlelit glassware and forest velvet dining table vignette | — | `ch06` (0.4s crossfade) |
| `ch06` | `assets/stills/bar-interior.png` | Balanced champagne-brass bar hero frame with dark lower vignette space | — | Closing hero CTA (`Explore Our Rooms`) |

---

## Part 2 — Website Section Still Images (14 Stills)

These stills serve two roles: (1) visual anchors/references for Google Flow video clips, and (2) high-resolution imagery for the website's editorial sections, all **7 rooms**, Restaurant, Bar, and Gallery.

| Asset Filename (`assets/stills/`) | Used In | Role | Aspect Ratio |
|---|---|---|---|
| `hero-exterior.png` | `ch01` reference + Hero fallback/poster + Gallery | Primary architectural identity anchor | `16:9` |
| `ref-lobby.png` | `ch02` reference + Gallery | Interior lobby/threshold anchor | `16:9` |
| `intro-courtyard.png` | Section A — Introduction + Gallery | Limestone courtyard/exterior architectural calm | `16:9` (or `4:3`) |
| `room-grand-suite.png` | Section B — 1. Grand Suite + `ch03` reference + Gallery | Signature luxury suite | `16:9` |
| `room-cottage-rooms.png` | Section B — 2. Cottage Rooms + `ch04` reference + Gallery | Private stone garden cottage suite | `16:9` |
| `room-business-king.png` | Section B — 3. Business King | Refined king bedroom with tailored walnut writing desk | `16:9` |
| `room-king-bed-suite.png` | Section B — 4. King Bed Suite | Generous king bedroom with calm sitting area | `16:9` |
| `room-2-king-bed-suite.png` | Section B — 5. 2 King Bed Suite | Spacious dual king bed suite in balanced symmetry | `16:9` |
| `room-twin.png` | Section B — 6. Twin | Elegant twin-bedded guest room with brass sconces | `16:9` |
| `room-single.png` | Section B — 7. Single | Quiet, boutique single guest room crafted for restful solo stays | `16:9` |
| `dining-room.png` | Section C — Restaurant + `ch05` reference + Gallery | Atmospheric evening dining room interior | `16:9` |
| `dining-dish.png` | Section C — Restaurant (secondary visual) + Gallery | Refined seasonal British fine-dining plate photography | `4:3` (or `16:9`) |
| `bar-interior.png` | Section D — Bar + `ch06` reference + Gallery | Moody champagne-brass & dark marble bar interior | `16:9` |
| `detail-architecture.png` | Section E — Gallery | Close-up editorial study: limestone, oak, forest velvet, brass | `4:3` (or `16:9`) |

*(Optional bonus still if you want an extra gallery image: `detail-garden-twilight.png` — manicured evergreen grounds & stone terrace lanterns at twilight.)*

---

## Part 3 — Scroll Caption Map (Preliminary; Calibrate After `build_master.py`)

Exact `data-in`, `data-hold`, and `data-out` fractions will be updated from the stdout of `scripts/build_master.py` in Phase 7.

| Caption | Position | Planned Text |
|---|---|---|
| Opening Hero (`ch01`) | Center | Eyebrow: `ROYAL PALM HOTEL` · H1: `A Refined Stay. An Exceptional Experience.` · Lead: `Contemporary comfort and quiet hospitality in the United Kingdom.` · CTAs: `Explore Our Rooms` / `Discover the Hotel` |
| `ch02` | Left | `An unhurried arrival.` / `Warm limestone, quiet symmetry, and thoughtful detail from the moment you step inside.` |
| `ch03` | Right | `Crafted for stillness.` / `Calm interiors dressed in warm ivory linen, forest panelling, and brushed brass.` |
| `ch04` | Left | `Private garden sanctuary.` / `Secluded cottage accommodation tucked beside manicured evergreen paths.` |
| `ch05` | Right | `The pleasure of the table.` / `Intimate dining shaped by warm light, fine textures, and attentive service.` |
| `ch06` Closing Card | Bottom-centre | `ROYAL PALM HOTEL` · `Discover our accommodation, dining, and bar.` · CTA: `Explore Our Rooms` |

---

## Part 4 — Website Narrative Copy Plan (Demo-Safe & British English)

- **Section A — Introduction:** Concise editorial statement framing Royal Palm Hotel as a refined demonstration identity for a UK luxury hotel, emphasising calm architecture, attentive hospitality, and restorative stays.
- **Section B — Rooms & Accommodation:** Individual cards for all 7 rooms (*Grand Suite, Cottage Rooms, Business King, King Bed Suite, 2 King Bed Suite, Twin, Single*). Each includes image, title, restrained British-English demo description, concise generic feature cues (e.g. *En-suite bathroom*, *Lounge area*, *Writing desk*, *Twin beds* — **never** inventing square footage, room counts, nightly rates, or live availability), and an `Explore Room` CTA opening an accessible detail modal / enquiry shortcut pre-selecting that room type.
- **Section C — Restaurant:** Atmosphere-led introduction + two editorial visuals (`dining-room.png` and `dining-dish.png`) + `View Dining` CTA (jumps to enquiry / dining preview note). Clearly labelled demo copy; no invented restaurant name, menu items, or opening hours.
- **Section D — Bar:** Warm interior photography + ambient evening description + `Discover the Bar` CTA. No invented cocktail lists or opening hours.
- **Section E — Gallery:** Curated asymmetric mosaic reusing approved stills (exterior, rooms, restaurant, bar, architectural detail) with keyboard-accessible lightbox preview.
- **Section F — Location:** Clean UK location overview block with an architectural placeholder frame stating: *"Exact UK address, directions, and interactive Google Maps pin to be added upon launch."* No fabricated city, postcode, or nearby landmarks.
- **Section G — Contact & Booking Enquiry:** Full frontend-only demo form with validation and instant local confirmation message stating clearly that this is a demonstration and no booking/enquiry has been transmitted.
- **Section H — Footer:** Royal Palm Hotel wordmark, navigation links (`Rooms`, `Restaurant`, `Bar`, `Gallery`, `Location`), clearly marked contact & social placeholders, copyright (`© 2026 Royal Palm Hotel — Demonstration Concept`), and note that imagery is AI-generated for concept preview.

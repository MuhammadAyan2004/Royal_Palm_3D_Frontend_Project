# Google Flow Generation Checklist — Royal Palm Hotel

> Track every manually generated asset here before moving to **Phase 5 (Verification)**.  
> Place approved stills in `assets/stills/` and approved MP4 clips in `assets/clips/` using the **exact filenames** below.  
> If you do a retake, save it as e.g. `ch03-grand-suite-take02.mp4` until approved, then rename the winner to the canonical filename.

---

## Pre-Flight (Before Generating)
- [ ] Review `product-identity.md` (palette, architecture lock, demo-safe rules, no wedding content).
- [ ] Review `storyboard.md` (6 video chapters + 11 section/reference stills).
- [ ] Open Google Flow and create **one dedicated project** named `Royal Palm Hotel`.
- [ ] Confirm current Flow model options, output aspect ratio (`16:9` landscape), duration limits, and credit budget in your account UI.

---

## Stage A — Hero & Core Reference Stills (`assets/stills/`)
Inspect each downloaded still at full resolution: no invented text/logos/signage, straight vertical lines, consistent Bath-style limestone + deep forest green + warm ivory + champagne gold palette.

- [ ] `hero-exterior.png` — Primary hotel facade at golden-dusk twilight (**anchor for `ch01` & entire brand**)
- [ ] `ref-lobby.png` — Limestone & forest-green reception gallery (**anchor for `ch02`**)
- [ ] `intro-courtyard.png` — Quiet stone courtyard (**Section A — Introduction**)

---

## Stage B — Rooms, Restaurant, Bar & Detail Stills (`assets/stills/`)
Attach `hero-exterior.png` or `ref-lobby.png` as a style/palette ingredient where supported by your Flow UI.

- [ ] `room-grand-suite.png` — **1. Grand Suite** *(also anchor for `ch03`)*
- [ ] `room-cottage-rooms.png` — **2. Cottage Rooms** *(also anchor for `ch04`)*
- [ ] `room-business-king.png` — **3. Business King**
- [ ] `room-king-bed-suite.png` — **4. King Bed Suite**
- [ ] `room-2-king-bed-suite.png` — **5. 2 King Bed Suite**
- [ ] `room-twin.png` — **6. Twin**
- [ ] `room-single.png` — **7. Single**
- [ ] `dining-room.png` — **Restaurant Interior** *(also anchor for `ch05`)*
- [ ] `dining-dish.png` — **Restaurant Food Photography** *(4:3 or 16:9)*
- [ ] `bar-interior.png` — **Bar Interior** *(also anchor for `ch06`)*
- [ ] `detail-architecture.png` — **Architectural Detail** *(Gallery, 4:3 or 16:9)*

---

## Stage C — Scroll-Film Video Chapters (`assets/clips/`)
Generate one chapter at a time in order. Download the **highest practical MP4 resolution** (not GIF or low-res preview).

| Done | Clip Filename | Reference / Start Frame Attached | Checkpoints |
|---|---|---|---|
| [ ] | `ch01-estate-arrival.mp4` | `hero-exterior.png` | Straight verticals, steady glow, slow forward push, no cars/people/text |
| [ ] | `ch02-grand-entrance.mp4` | `ref-lobby.png` | Smooth centre glide, no morphing walls or flickering sconce |
| [ ] | `ch03-grand-suite.mp4` | `room-grand-suite.png` | Gentle curtain breeze, slow left-to-right slide, stable bed geometry |
| [ ] | `ch04-cottage-retreat.mp4` | `room-cottage-rooms.png` (+ `hero-exterior.png` palette ref) | Steady push along stone path, subtle foliage sway, no room numbers |
| [ ] | `ch05-dining-atmosphere.mp4` | `dining-room.png` | Subtle candlelight shimmer, stable crystal glassware, no menus/people |
| [ ] | `ch06-evening-bar.mp4` | `bar-interior.png` | Almost imperceptible push-in, dark calm lower third, illegible bottle labels |

---

## Stage D — Handoff to Phase 5 (Antigravity Local Processing)
Once every file above is saved inside:
- `C:\Users\Lenovo\.gemini\antigravity\scratch\royal-palm-hotel\assets\stills\`
- `C:\Users\Lenovo\.gemini\antigravity\scratch\royal-palm-hotel\assets\clips\`

Let me know and I will proceed with:
- [ ] **Phase 5:** Run `scripts/verify_media.py assets/clips --contact-sheets` and inspect every clip & contact sheet
- [ ] **Phase 6:** Build `assets/master.mp4` with FFmpeg (`scripts/build_master.py`)
- [ ] **Phase 7:** Extract ~350–450 optimised WebP frames + `frames/frames.json` and calibrate caption scroll fractions
- [ ] **Phase 8:** Build the complete responsive Royal Palm Hotel website (exact section order, all 7 rooms, demo enquiry form, UK location placeholder, zero wedding content)
- [ ] **Phase 9:** Integrate scroll-scrubbing engine, GSAP ScrollTrigger motion, 3D-inspired room cards, `prefers-reduced-motion`, and floating WhatsApp button
- [ ] **Phase 10:** Test locally over HTTP across desktop, tablet, and mobile viewports

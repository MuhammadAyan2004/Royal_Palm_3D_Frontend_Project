/* ═══════════════════════════════════════════════════════════════════════
   Royal Palm Hotel — Scroll-Film Engine + GSAP + Interactive Site Logic
   Preserves the scroll-site-generator-google-flow canvas scrubber engine
   (blob cache, sliding ImageBitmap decode window + <img> fallback, lerp)
   and layers luxury interactions, room modal, gallery lightbox, and demo
   enquiry handling on top.
   ═══════════════════════════════════════════════════════════════════════ */

const HOTEL_CONFIG = {
  brandName: "Royal Palm Hotel",
  // Replace this placeholder with the real hotel WhatsApp number (digits only, with country code).
  whatsappNumber: "440000000000",
  whatsappMessage: "Hello Royal Palm Hotel, I would like to make an enquiry about a stay.",
};

const ROOM_DETAILS = {
  "Grand Suite": {
    index: "01",
    image: "assets/web/room-grand-suite.webp",
    alt: "Grand Suite featuring deep forest-green panelling, king bed, and bay window seating",
    summary:
      "A signature demonstration suite showcasing generous proportions, deep forest-green lacquered panelling, crisp warm-ivory Belgian linen, and a calm lounge nook framed by tall mullioned windows.",
    features: ["King bed", "Lounge seating", "En-suite bathroom", "Garden outlook"],
    note: "Demo description — actual room size, rate, and availability to be confirmed by the hotel.",
  },
  "Cottage Rooms": {
    index: "02",
    image: "assets/web/room-cottage-rooms.webp",
    alt: "Honey-limestone Cottage Rooms glowing warmly along a winding stone garden path at dusk",
    summary:
      "Set apart beside manicured evergreen paths, these demonstration cottage rooms pair honey-limestone architecture and slate roofs with quiet, private garden-side access.",
    features: ["Private garden entrance", "Stone cottage setting", "En-suite bathroom", "Quiet grounds"],
    note: "Demo description — actual layouts, rates, and availability to be confirmed by the hotel.",
  },
  "Business King": {
    index: "03",
    image: "assets/web/room-business-king.webp",
    alt: "Business King guest room with fluted walnut headboard and executive writing desk by the window",
    summary:
      "Thoughtfully composed for productive weekday stays, balancing a tailored king bed with a smoked-walnut writing desk positioned beside tall natural-light windows.",
    features: ["King bed", "Executive writing desk", "Reading lighting", "En-suite bathroom"],
    note: "Demo description — actual connectivity, rates, and availability to be confirmed by the hotel.",
  },
  "King Bed Suite": {
    index: "04",
    image: "assets/web/room-king-bed-suite.webp",
    alt: "King Bed Suite with upholstered ivory headboard, twin brass pendants, and arched window lounge",
    summary:
      "An airy suite combining soft warm-chalk panelling, an upholstered king bed, twin champagne-brass pendants, and an open seating area overlooking the gardens.",
    features: ["King bed", "Open seating area", "Arched window light", "En-suite bathroom"],
    note: "Demo description — actual suite dimensions, rates, and availability to be confirmed by the hotel.",
  },
  "2 King Bed Suite": {
    index: "05",
    image: "assets/web/room-2-king-bed-suite.webp",
    alt: "Spacious 2 King Bed Suite arranged symmetrically with twin king beds and herringbone parquet",
    summary:
      "Designed for shared stays without compromising calm, featuring two symmetrically arranged king beds, European oak herringbone flooring, and generous natural daylight.",
    features: ["Two king beds", "Spacious layout", "En-suite bathroom", "Ideal for shared stays"],
    note: "Demo description — maximum occupancy, rates, and availability to be confirmed by the hotel.",
  },
  "Twin": {
    index: "06",
    image: "assets/web/room-twin.webp",
    alt: "Twin guest room with two single beds, deep forest-green headboards, and brass sconces",
    summary:
      "A refined twin guest room dressed in crisp warm-ivory linen, deep forest-green wool headboards, and understated champagne-brass bedside lighting.",
    features: ["Two single beds", "Quiet outlook", "En-suite bathroom", "Classic finish"],
    note: "Demo description — actual configuration, rates, and availability to be confirmed by the hotel.",
  },
  "Single": {
    index: "07",
    image: "assets/web/room-single.webp",
    alt: "Serene boutique Single guest room with tailored single bed and compact walnut writing table",
    summary:
      "Calm, composed, and unhurried — a boutique single guest room crafted for restful solo visits with warm natural light and a compact walnut writing table.",
    features: ["Single bed", "Writing table", "En-suite bathroom", "Solo retreat"],
    note: "Demo description — actual room size, rates, and availability to be confirmed by the hotel.",
  },
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── 1. WhatsApp Link Setup ──────────────────────────────────────────── */
(function setupWhatsApp() {
  const waBtn = document.getElementById("whatsapp-btn");
  if (!waBtn) return;
  const num = HOTEL_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  const msg = encodeURIComponent(HOTEL_CONFIG.whatsappMessage);
  waBtn.href = `https://wa.me/${num}?text=${msg}`;
})();

/* ── 2. Scroll-Film Canvas Engine (Skill Core Preserved & Upgraded) ──── */
(function initScrollFilm() {
  const canvas = document.getElementById("film");
  const ctx = canvas?.getContext("2d");
  const track = document.getElementById("track");
  const loader = document.getElementById("loader");
  const loadbar = document.getElementById("loadbar");
  const scrollCue = document.getElementById("scroll-cue");
  const railFill = document.querySelector("#film-progress .rail i");
  const railPct = document.querySelector("#film-progress .pct");
  const bottomBar = document.querySelector("#film-bar i");
  const chapterRail = document.getElementById("chapter-rail");
  const chapterBtns = [...document.querySelectorAll(".chapter-btn")];
  const statusPill = document.getElementById("stage-status");
  const captions = [...document.querySelectorAll(".caption")];
  if (!canvas || !ctx || !track) return;

  // Chapter starts calibrated directly from scripts/build_master.py stdout
  const CHAPTER_STARTS = [0.0, 0.164, 0.328, 0.492, 0.656, 0.82];

  const KEEP = 110;
  const AHEAD = 28;

  const state = {
    blobs: [],
    bitmaps: new Map(), // index -> ImageBitmap | HTMLImageElement
    fetching: new Set(),
    count: 0,
    pattern: "",
    current: -1,
    target: 0,
    smooth: 0,
    dir: 1,
    ready: false,
    decoding: new Set(),
    stProgress: null,
  };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    state.current = -1;
    if (state.ready && state.bitmaps.size) drawFrame(Math.round(state.smooth));
  }

  function frameURL(i) {
    return state.pattern.replace("%04d", String(i + 1).padStart(4, "0"));
  }

  async function loadManifest() {
    const res = await fetch("frames/frames.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("Frame manifest not found");
    return res.json();
  }

  async function fetchBlob(i) {
    if (state.blobs[i]) return state.blobs[i];
    if (state.fetching.has(i)) return null;
    state.fetching.add(i);
    try {
      const res = await fetch(frameURL(i));
      if (!res.ok) throw new Error(`Missing frame ${i}`);
      state.blobs[i] = await res.blob();
      return state.blobs[i];
    } catch {
      return null;
    } finally {
      state.fetching.delete(i);
    }
  }

  function decodeViaImage(blob) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  async function decode(i) {
    if (state.bitmaps.has(i) || state.decoding.has(i)) return;
    const blob = state.blobs[i] || (await fetchBlob(i));
    if (!blob || state.bitmaps.has(i) || state.decoding.has(i)) return;
    state.decoding.add(i);
    try {
      const asset =
        typeof createImageBitmap === "function"
          ? await createImageBitmap(blob).catch(() => decodeViaImage(blob))
          : await decodeViaImage(blob);
      state.bitmaps.set(i, asset);
      // Refresh immediately if this newly decoded frame matches or improves the target
      if (Math.abs(i - Math.round(state.smooth)) < Math.abs(state.current - Math.round(state.smooth))) {
        drawFrame(Math.round(state.smooth));
      }
    } catch {
      /* transient decode failure — retried when back in window */
    }
    state.decoding.delete(i);
  }

  function manageWindow(center) {
    // Prioritise exact frame under playhead first, then decode ahead in scroll direction
    decode(center);
    for (let d = 1; d <= AHEAD; d++) {
      const fwd = center + d * state.dir;
      const back = center - Math.min(d, 12) * state.dir;
      if (fwd >= 0 && fwd < state.count) decode(fwd);
      if (back >= 0 && back < state.count) decode(back);
    }
    if (state.bitmaps.size > KEEP * 2) {
      for (const [idx, bmp] of state.bitmaps) {
        if (Math.abs(idx - center) > KEEP) {
          if (typeof bmp.close === "function") bmp.close();
          state.bitmaps.delete(idx);
        }
      }
    }
  }

  function nearestDecoded(i) {
    if (state.bitmaps.has(i)) return i;
    for (let d = 1; d < state.count; d++) {
      if (state.bitmaps.has(i - d)) return i - d;
      if (state.bitmaps.has(i + d)) return i + d;
    }
    return -1;
  }

  function drawMedia(img) {
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width || img.naturalWidth;
    const ih = img.height || img.naturalHeight;
    if (!iw || !ih) return;
    ctx.fillStyle = "#0a120f";
    ctx.fillRect(0, 0, cw, ch);
    // Cover-fit keeps the architectural film edge-to-edge on desktop and mobile
    const scale = Math.max(cw / iw, ch / ih);
    const w = iw * scale;
    const h = ih * scale;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
  }

  function drawFrame(i) {
    const j = nearestDecoded(i);
    if (j < 0) return;
    drawMedia(state.bitmaps.get(j));
    state.current = j;
  }

  function progress() {
    if (typeof state.stProgress === "number") return state.stProgress;
    const rect = track.getBoundingClientRect();
    const max = track.offsetHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, -rect.top / max));
  }

  function transformBase(el) {
    if (el.classList.contains("cap-center")) return "translate(-50%, -50%)";
    if (el.classList.contains("cap-top") || el.classList.contains("cap-bottom")) {
      return "translateX(-50%)";
    }
    return "translateY(-50%)";
  }

  function updateChapterRail(p) {
    if (!chapterRail) return;
    const inFilm = p >= 0.025 && p <= 0.995;
    chapterRail.classList.toggle("visible", inFilm);
    let activeIdx = 0;
    for (let i = 0; i < CHAPTER_STARTS.length; i++) {
      if (p >= CHAPTER_STARTS[i] - 0.01) activeIdx = i;
    }
    chapterBtns.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === activeIdx);
      btn.setAttribute("aria-current", idx === activeIdx ? "true" : "false");
    });
  }

  function updateCaptions(p) {
    for (const el of captions) {
      const tIn = +el.dataset.in;
      const tHold = +el.dataset.hold;
      const tOut = +el.dataset.out;
      const rise = Math.max((tHold - tIn) * 0.42, 0.012);
      const fall = Math.max((tOut - tHold) * 0.58, 0.012);
      let o = 0;
      if (p >= tIn && p <= tOut) {
        o = Math.min((p - tIn) / rise, 1) * Math.min((tOut - p) / fall, 1);
        o = Math.min(Math.max(o, 0), 1);
      }
      el.style.opacity = o.toFixed(3);
      const active = o > 0.35;
      el.classList.toggle("interactive", active);
      const drift = reducedMotion ? 0 : (p - tHold) * -38;
      el.style.transform = `${transformBase(el)} translateY(${drift.toFixed(1)}px)`;
    }

    if (scrollCue) scrollCue.style.opacity = p < 0.02 ? "1" : "0";
    const pct = `${(p * 100).toFixed(1)}%`;
    if (railFill) railFill.style.height = pct;
    if (bottomBar) bottomBar.style.width = pct;
    if (railPct) railPct.textContent = `${String(Math.round(p * 100)).padStart(2, "0")}%`;
    updateChapterRail(p);
  }

  // Clickable chapter buttons jump smoothly to the exact scroll-film fraction
  chapterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const frac = parseFloat(btn.dataset.seek);
      if (Number.isNaN(frac)) return;
      const max = track.offsetHeight - window.innerHeight;
      const y = track.offsetTop + Math.max(0, max * frac);
      window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
    });
  });

  function showStaticHero(reason) {
    const fallback = new Image();
    fallback.onload = () => {
      drawMedia(fallback);
      window.addEventListener("resize", () => {
        resize();
        drawMedia(fallback);
      });
    };
    fallback.src = "assets/web/hero-exterior.webp";
    updateCaptions(0);
    if (statusPill && reason) {
      statusPill.textContent = reason;
      statusPill.classList.add("show");
    }
    if (loader) loader.classList.add("done");
  }

  // Optional GSAP ScrollTrigger binding for ultra-accurate progress sync
  function bindScrollTrigger() {
    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") return;
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        state.stProgress = self.progress;
      },
      onRefresh: (self) => {
        state.stProgress = self.progress;
      },
    });
  }

  resize();
  window.addEventListener("resize", resize);

  let lastT = performance.now();
  function tick(now) {
    const dt = Math.min((now - lastT) / 1000, 0.5) || 0.016;
    lastT = now;
    if (state.ready) {
      const p = progress();
      const prevTarget = state.target;
      state.target = p * (state.count - 1);
      if (state.target !== prevTarget) state.dir = state.target >= prevTarget ? 1 : -1;
      if (reducedMotion) {
        // User-controlled scrubbing stays active under reduced-motion, without lerp lag
        state.smooth = state.target;
      } else {
        const k = 1 - Math.exp(-dt * 15);
        state.smooth += (state.target - state.smooth) * k;
        if (Math.abs(state.target - state.smooth) < 0.35) state.smooth = state.target;
      }
      const i = Math.round(state.smooth);
      manageWindow(i);
      if (i !== state.current) drawFrame(i);
      updateCaptions(p);
    }
    requestAnimationFrame(tick);
  }

  async function preload() {
    const { count } = state;
    const EAGER = Math.min(Math.ceil(count * 0.14), 56);
    let done = 0;
    await Promise.all(
      Array.from({ length: EAGER }, (_, i) =>
        fetchBlob(i).then(() => {
          done++;
          if (loadbar) loadbar.style.width = `${(done / EAGER) * 100}%`;
        })
      )
    );
    await decode(0);
    state.ready = true;
    bindScrollTrigger();
    const initialP = progress();
    state.target = initialP * (count - 1);
    state.smooth = state.target;
    manageWindow(Math.round(state.smooth));
    drawFrame(Math.round(state.smooth));
    updateCaptions(initialP);
    if (loader) loader.classList.add("done");

    // Stream remaining frames in the background with limited concurrency
    let next = EAGER;
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        while (next < count) {
          const i = next++;
          await fetchBlob(i);
        }
      })
    );
  }

  loadManifest()
    .then((m) => {
      state.count = m.count;
      state.pattern = m.pattern;
      state.blobs = new Array(m.count).fill(null);
      requestAnimationFrame(tick);
      return preload();
    })
    .catch(() => {
      const hint =
        location.protocol === "file:"
          ? "Scroll film requires HTTP — run: python -m http.server 4173 and open http://localhost:4173"
          : "Frame sequence unavailable — run scripts/build_master.py to generate frames/frames.json";
      showStaticHero(hint);
    });
})();

/* ── 3. Sticky Navigation & Mobile Drawer ────────────────────────────── */
(function initNavigation() {
  const nav = document.getElementById("brandnav");
  const toggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("mobile-menu");
  const navLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateNav() {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
    let currentId = "";
    const pivot = window.scrollY + window.innerHeight * 0.35;
    for (const sec of sections) {
      if (sec.offsetTop <= pivot) currentId = `#${sec.id}`;
    }
    for (const a of navLinks) {
      a.classList.toggle("active", a.getAttribute("href") === currentId);
    }
  }

  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  // Smooth anchor scroll that works reliably alongside the sticky scroll-film track
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (drawer?.classList.contains("open")) closeDrawer();
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    });
  });

  function openDrawer() {
    if (!drawer || !toggle) return;
    drawer.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!drawer || !toggle) return;
    drawer.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      drawer?.classList.contains("open") ? closeDrawer() : openDrawer();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("open")) closeDrawer();
  });
})();

/* ── 4. Section Reveals & GSAP ScrollTrigger Choreography ────────────── */
(function initMotion() {
  const reveals = [...document.querySelectorAll("[data-reveal]")];

  if (reducedMotion) {
    reveals.forEach((el) => el.classList.add("in"));
    return;
  }

  // Reliable IntersectionObserver + scroll fallback
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  reveals.forEach((el) => io.observe(el));

  const revealAboveFold = () => {
    reveals.forEach((el) => {
      if (el.classList.contains("in")) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94 && r.bottom > 0) {
        el.classList.add("in");
        io.unobserve(el);
      }
    });
  };
  window.addEventListener("scroll", revealAboveFold, { passive: true });
  revealAboveFold();

  // Enhance with GSAP ScrollTrigger parallax & scale when loaded
  if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") return;
  window.gsap.registerPlugin(window.ScrollTrigger);

  document.querySelectorAll("[data-parallax]").forEach((img) => {
    window.gsap.fromTo(
      img,
      { yPercent: -4, scale: 1.08 },
      {
        yPercent: 4,
        scale: 1.02,
        ease: "none",
        scrollTrigger: {
          trigger: img.closest(".media-frame") || img,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      }
    );
  });

  // Subtle staggered arrival on desktop room cards
  const cards = document.querySelectorAll(".room-card");
  if (cards.length) {
    window.gsap.from(cards, {
      y: 26,
      opacity: 0,
      duration: 0.75,
      ease: "power2.out",
      stagger: 0.08,
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: ".rooms-grid",
        start: "top 85%",
        once: true,
      },
    });
  }
})();

/* ── 5. Subtle 3D Perspective Tilt on Room Cards (Desktop Pointer Only) ─ */
(function initRoomTilt() {
  if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".room-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-py * 4.5).toFixed(2);
      const ry = (px * 4.5).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
})();

/* ── 6. Room Detail Modal & Enquiry Pre-Selection ────────────────────── */
(function initRoomModal() {
  const backdrop = document.getElementById("room-modal");
  const closeBtn = document.getElementById("room-modal-close");
  const imgEl = document.getElementById("room-modal-img");
  const titleEl = document.getElementById("room-modal-title");
  const summaryEl = document.getElementById("room-modal-summary");
  const featuresEl = document.getElementById("room-modal-features");
  const noteEl = document.getElementById("room-modal-note");
  const enquireBtn = document.getElementById("room-modal-enquire");
  const roomSelect = document.getElementById("room-type");
  let activeRoom = "";

  if (!backdrop) return;

  function openModal(name) {
    const data = ROOM_DETAILS[name];
    if (!data) return;
    activeRoom = name;
    imgEl.src = data.image;
    imgEl.alt = data.alt;
    titleEl.textContent = name;
    summaryEl.textContent = data.summary;
    noteEl.textContent = data.note;
    featuresEl.innerHTML = data.features.map((f) => `<li>${f}</li>`).join("");
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function closeModal() {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-room-open]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.roomOpen));
  });

  enquireBtn?.addEventListener("click", () => {
    if (roomSelect && activeRoom) roomSelect.value = activeRoom;
    closeModal();
    document.getElementById("enquiry")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
  });
})();

/* ── 7. Accessible Gallery Lightbox ──────────────────────────────────── */
(function initLightbox() {
  const items = [...document.querySelectorAll(".gallery-item")];
  const backdrop = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const capEl = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (!backdrop || !items.length) return;

  let index = 0;

  function render(i) {
    index = (i + items.length) % items.length;
    const item = items[index];
    const thumb = item.querySelector("img");
    imgEl.src = item.dataset.full || thumb.src;
    imgEl.alt = thumb.alt;
    capEl.textContent = item.dataset.caption || thumb.alt;
  }

  function open(i) {
    render(i);
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function close() {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  items.forEach((btn, i) => btn.addEventListener("click", () => open(i)));
  prevBtn?.addEventListener("click", () => render(index - 1));
  nextBtn?.addEventListener("click", () => render(index + 1));
  closeBtn?.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });

  window.addEventListener("keydown", (e) => {
    if (!backdrop.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") render(index - 1);
    if (e.key === "ArrowRight") render(index + 1);
  });
})();

/* ── 8. Frontend-Only Demo Enquiry Form ──────────────────────────────── */
(function initEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "form-status";

    const name = form.elements["full-name"].value.trim();
    const email = form.elements["email"].value.trim();
    const room = form.elements["room-type"].value;
    const checkIn = form.elements["check-in"].value;
    const checkOut = form.elements["check-out"].value;
    const guests = form.elements["guests"].value;

    if (!name || !email || !room) {
      status.classList.add("show", "demo-err");
      status.textContent = "Please complete your full name, email address, and preferred room type to preview this demonstration form.";
      return;
    }

    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
      status.classList.add("show", "demo-err");
      status.textContent = "Please select a check-out date after your check-in date.";
      return;
    }

    status.classList.add("show", "demo-ok");
    status.innerHTML =
      `<strong>Demonstration Preview Only</strong> — Thank you, ${escapeHTML(name)}. ` +
      `Your enquiry preview for <em>${escapeHTML(room)}</em>` +
      (guests ? ` (${escapeHTML(guests)} guest${guests === "1" ? "" : "s"})` : "") +
      ` has been validated locally. No enquiry has been submitted and no booking has been confirmed.`;
  });

  function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
    );
  }
})();

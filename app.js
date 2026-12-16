(function () {
  "use strict";

  const THEMES = [
    { id: "obsidian", label: "Obsidian", dot: "#c69c57" },
    { id: "parchment", label: "Parchment", dot: "#8c2d38" },
    { id: "slate", label: "Slate", dot: "#5a8a78" }
  ];

  const COURSES = {
    broth: {
      num: "COURSE I · SOMMELIER NOTE",
      dish: "Charred Kombu & Smoked Bonito Consommé",
      note: "Opened at 62°C tableside to release aromatic cedar smoke before the palate encounters the clean salinity of two-year aged Rishiri kelp.",
      wine: "2016 Jacques Selosse Initial Blanc",
      zero: "Cold-Brew Gyokuro & Cedar Mist",
      temp: "62°C Vessel / 10°C Glass"
    },
    scallop: {
      num: "COURSE III · SOMMELIER NOTE",
      dish: "Hokkaido Scallop in Brown Butter & Hazelnut",
      note: "Flash-kissed on one side over glowing binchotan while the center stays translucent, balanced by toasted hazelnut and crisp finger lime.",
      wine: "2019 Domaine Roulot Meursault",
      zero: "Clarified Green Apple & Verjus",
      temp: "44°C Stone / 11°C Glass"
    },
    root: {
      num: "COURSE V · SOMMELIER NOTE",
      dish: "Salt-Baked Celeriac & Black Winter Truffle",
      note: "Slow-roasted three hours inside sea-salt pastry to concentrate earthy sweetness, shaved generously with Périgord winter truffle.",
      wine: "2018 Domaine Ganevat Les Chalasses",
      zero: "Smoked Burdock Root & Black Garlic Broth",
      temp: "58°C Stoneware / 13°C Glass"
    },
    duck: {
      num: "COURSE VIII · SIGNATURE HEARTH",
      dish: "14-Day Dry-Aged Challans Duck Over White Oak",
      note: "Rested fourteen days in our cedar vault, lacquered with sansho peppercorn reduction, and carved tableside over roasted black mission fig.",
      wine: "2017 Domaine Dujac Morey-Saint-Denis",
      zero: "Fermented Sour Cherry & Juniper Oolong",
      temp: "54°C Core / 16°C Glass"
    },
    chestnut: {
      num: "COURSE X · PASTRY CELLAR",
      dish: "Smoked Chestnut Mille-Feuille & Aged Sake Lees",
      note: "Paper-thin caramelized rye layers folded with three-year kasu ice cream and a delicate whisper of dark Kyoto miso.",
      wine: "2009 Domaine Huet Vouvray Moelleux",
      zero: "Toasted Buckwheat & Smoked Pear Infusion",
      temp: "4°C Ice / 9°C Glass"
    },
    mignardise: {
      num: "COURSE XII · TEA LAB FINALE",
      dish: "Roasted Hojicha Canelé & Hinoki Bark Tincture",
      note: "Baked in beeswax copper molds for a crackling dark crust and custard center, served alongside single-estate Uji roasted twig tea.",
      wine: "1998 Château d'Yquem (30 mL Pour)",
      zero: "Single-Estate Uji Hojicha Reserve",
      temp: "68°C Cast Iron Pot"
    }
  };

  let themeIdx = 0;

  function applyTheme(id) {
    const idx = THEMES.findIndex((t) => t.id === id);
    themeIdx = idx >= 0 ? idx : 0;
    const t = THEMES[themeIdx];
    document.documentElement.setAttribute("data-theme", t.id);
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setTheme === t.id));
    });
    const mobDot = document.getElementById("mobSwatchDot");
    const mobLabel = document.getElementById("mobThemeLabel");
    if (mobDot) mobDot.style.background = t.dot;
    if (mobLabel) mobLabel.textContent = t.label;
  }

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
  });

  const mobThemeBtn = document.getElementById("mobThemeBtn");
  if (mobThemeBtn) {
    mobThemeBtn.addEventListener("click", () => {
      applyTheme(THEMES[(themeIdx + 1) % THEMES.length].id);
    });
  }

  // Mobile Curtain Drawer
  const drawer = document.getElementById("curtainDrawer");
  const openBtn = document.getElementById("mobMenuBtn");
  const closeBtn = document.getElementById("mobCloseBtn");
  function setDrawer(open) {
    if (!drawer || !openBtn) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    openBtn.setAttribute("aria-expanded", String(open));
  }
  if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
  if (drawer) {
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  }

  // Scroll Choreography: Hero Parallax + Dual-Track Kinetic Typography + Iris Clip-Path Reveal
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroArch = document.getElementById("heroArch");
  const ribbon = document.getElementById("kineticRibbon");
  const trackLeft = document.getElementById("trackLeft");
  const trackRight = document.getElementById("trackRight");
  const irisBox = document.getElementById("irisBox");
  const stanzas = Array.from(document.querySelectorAll(".stanza"));
  const stanzaCounter = document.getElementById("stanzaCounter");
  const stanzaFill = document.getElementById("stanzaFill");

  let rafPending = false;
  function onScrollFrame() {
    rafPending = false;
    if (reducedMotion) return;
    const vh = window.innerHeight || 900;
    const sy = window.scrollY || 0;

    // 1. Subtle parallax inside arch hero frame
    if (heroArch) {
      const shift = Math.min(48, Math.max(-24, sy * 0.08));
      heroArch.style.setProperty("--hero-parallax", (-shift).toFixed(1) + "px");
    }

    // 2. Counter-scrolling dual kinetic typography tracks (visibly driven by scroll)
    if (ribbon && trackLeft && trackRight) {
      const rect = ribbon.getBoundingClientRect();
      const progress = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.max(-0.2, Math.min(1.4, progress));
      const leftPx = -(clamped * 240);
      const rightPx = -260 + clamped * 240;
      trackLeft.style.setProperty("--ribbon-left", leftPx.toFixed(1) + "px");
      trackRight.style.setProperty("--ribbon-right", rightPx.toFixed(1) + "px");
    }

    // 3. Iris clip-path curtain reveal + stanza illumination
    if (irisBox && window.innerWidth > 960) {
      const mSec = document.getElementById("manifesto");
      if (mSec) {
        const mr = mSec.getBoundingClientRect();
        const mp = Math.max(0, Math.min(1, (vh * 0.75 - mr.top) / (vh * 0.75)));
        const insetPct = (1 - mp) * 14;
        const scaleVal = 1.12 - mp * 0.12;
        irisBox.style.setProperty("--iris-inset", insetPct.toFixed(2) + "%");
        irisBox.style.setProperty("--iris-scale", scaleVal.toFixed(3));
      }
    }

    let litIdx = 1;
    stanzas.forEach((st, idx) => {
      const r = st.getBoundingClientRect();
      const active = r.top < vh * 0.72;
      st.classList.toggle("is-lit", active || idx === 0);
      if (active) litIdx = idx + 1;
    });
    if (stanzaCounter) stanzaCounter.textContent = "0" + litIdx + " / 0" + stanzas.length;
    if (stanzaFill) stanzaFill.style.setProperty("--stanza-pct", (litIdx / stanzas.length) * 100 + "%");
  }

  window.addEventListener("scroll", () => {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });
  onScrollFrame();

  // Interactive Module 1: Michelin Course Ledger & Sommelier Drawer
  const courseRows = Array.from(document.querySelectorAll(".course-row"));
  function selectCourse(key) {
    const c = COURSES[key];
    if (!c) return;
    courseRows.forEach((r) => r.setAttribute("aria-current", String(r.dataset.course === key)));
    document.getElementById("sommCourseNum").textContent = c.num;
    document.getElementById("sommDish").textContent = c.dish;
    document.getElementById("sommNote").textContent = c.note;
    document.getElementById("sommWine").textContent = c.wine;
    document.getElementById("sommZero").textContent = c.zero;
    document.getElementById("sommTemp").textContent = c.temp;
  }

  courseRows.forEach((row) => {
    row.addEventListener("click", () => selectCourse(row.dataset.course));
  });

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      const cat = btn.dataset.filter;
      let firstVisible = null;
      courseRows.forEach((r) => {
        const show = cat === "all" || r.dataset.cat === cat;
        r.classList.toggle("is-hidden", !show);
        if (show && !firstVisible) firstVisible = r.dataset.course;
      });
      if (firstVisible) selectCourse(firstVisible);
    });
  });

  // Interactive Module 2: Evening Folio Calculator & Synced Reservation Form
  const guestsEl = document.getElementById("guestsInput");
  const guestSummaryEl = document.getElementById("guestSummary");
  let seatingLabel = "18:00 First Seating";
  let menuPrice = 275, menuName = "12-Course Tasting";
  let pairPrice = 135, pairName = "Classic Wine Pairing";

  function recalcEvening() {
    const g = Number(guestsEl.value);
    const perGuest = menuPrice + pairPrice;
    const total = perGuest * g;
    const deposit = Math.round(total * 0.3);

    document.getElementById("guestsVal").textContent = g + (g === 1 ? " Guest" : " Guests");
    document.getElementById("totalCost").textContent = "$" + total.toLocaleString("en-US");
    document.getElementById("expLine").textContent = menuName + " + " + pairName;
    document.getElementById("perGuestLine").textContent = "$" + perGuest.toLocaleString("en-US") + " / guest × " + g;
    document.getElementById("depositLine").textContent = "$" + deposit.toLocaleString("en-US") + " refundable up to 48 hrs";
    if (guestSummaryEl) {
      guestSummaryEl.value = g + (g === 1 ? " Guest" : " Guests") + " · " + seatingLabel + " · " + menuName;
    }
  }

  document.querySelectorAll("[data-seating]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-seating]").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      seatingLabel = btn.dataset.seating;
      document.getElementById("seatAvail").textContent = btn.dataset.avail;
      recalcEvening();
    });
  });

  document.querySelectorAll("[data-menu]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-menu]").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      menuPrice = Number(btn.dataset.menu);
      menuName = btn.dataset.mname;
      recalcEvening();
    });
  });

  document.querySelectorAll("[data-pair]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-pair]").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      pairPrice = Number(btn.dataset.pair);
      pairName = btn.dataset.pname;
      recalcEvening();
    });
  });

  if (guestsEl) guestsEl.addEventListener("input", recalcEvening);
  recalcEvening();

  const resForm = document.getElementById("reserveForm");
  const resStatus = document.getElementById("reserveStatus");
  if (resForm && resStatus) {
    resForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("guestName").value.trim() || "Guest";
      const diet = document.getElementById("dietNote").value;
      resStatus.textContent = "Reservation request logged for " + name + " (" + guestSummaryEl.value + " · " + diet + ", demo confirmation).";
      resForm.reset();
      recalcEvening();
    });
  }
})();

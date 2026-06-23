/* =====================================================================
   MAR — interactions (vanilla, no dependencies)
   ===================================================================== */

/* ---------------------------------------------------------------------
   EDIT ME — your real contact links.
   Change these four values and the buttons + footer update automatically.
   --------------------------------------------------------------------- */
const CONTACT = {
  whatsapp: "https://wa.me/0000000000",          // e.g. https://wa.me/212600000000
  email: "hello@mar.studio",                     // your email address
  instagram: "https://instagram.com/mar.studio", // your Instagram URL
  tiktok: "https://tiktok.com/@mar.studio",       // your TikTok URL
};

(function applyContactLinks() {
  const set = (id, href) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", href);
  };
  set("link-whatsapp", CONTACT.whatsapp);
  set("link-email", "mailto:" + CONTACT.email);
  set("link-instagram", CONTACT.instagram);
  set("link-tiktok", CONTACT.tiktok);

  // keep the visible email label in sync
  const emailLabel = document.querySelector("#link-email .label");
  if (emailLabel) emailLabel.textContent = CONTACT.email;
})();

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(hover: none)").matches;

/* ---------- Page load sequence ---------- */
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});
// fallback in case 'load' is slow
setTimeout(() => document.body.classList.add("loaded"), 600);

/* ---------- Current year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Sticky nav state ---------- */
const nav = document.getElementById("nav");
const onScroll = () => {
  nav.classList.toggle("is-stuck", window.scrollY > 24);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Mobile menu ---------- */
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("mobileMenu");
const closeMenu = () => {
  document.body.classList.remove("menu-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open menu");
};
toggle.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

/* ---------- Scroll reveals ---------- */
const revealEls = document.querySelectorAll(".reveal");
if (prefersReduced || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- Animated stat counters ---------- */
const counters = document.querySelectorAll("[data-count]");
const runCounter = (el) => {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || "";
  if (prefersReduced) { el.textContent = target + suffix; return; }
  const dur = 1400;
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if ("IntersectionObserver" in window && counters.length) {
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { runCounter(entry.target); cio.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  counters.forEach((c) => cio.observe(c));
} else {
  counters.forEach((c) => (c.textContent = c.dataset.count + (c.dataset.suffix || "")));
}

/* ---------- Magnetic buttons ---------- */
if (!isTouch && !prefersReduced) {
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    const strength = 0.28;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* ---------- Custom cursor ---------- */
const cursor = document.getElementById("cursor");
const dot = document.getElementById("cursorDot");
if (!isTouch && !prefersReduced && cursor && dot) {
  let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  let tx = cx, ty = cy;
  window.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    dot.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
  });
  const loop = () => {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  const hoverables = "a, button, .ba-handle, [data-magnetic]";
  document.querySelectorAll(hoverables).forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
  });
} else if (cursor && dot) {
  cursor.style.display = "none";
  dot.style.display = "none";
}

/* ---------- Before / After "Reimagine" slider ---------- */
(function beforeAfter() {
  const ba = document.getElementById("ba");
  const handle = document.getElementById("baHandle");
  if (!ba || !handle) return;

  let dragging = false;

  const setPos = (pct) => {
    const v = Math.max(0, Math.min(100, pct));
    ba.style.setProperty("--pos", v + "%");
    handle.setAttribute("aria-valuenow", Math.round(v));
  };

  const pointerToPct = (clientX) => {
    const r = ba.getBoundingClientRect();
    return ((clientX - r.left) / r.width) * 100;
  };

  const onMove = (clientX) => setPos(pointerToPct(clientX));

  // pointer events (mouse + touch unified)
  const start = (e) => {
    dragging = true;
    ba.style.cursor = "ew-resize";
    onMove(e.clientX ?? e.touches[0].clientX);
  };
  const move = (e) => {
    if (!dragging) return;
    const x = e.clientX ?? (e.touches && e.touches[0].clientX);
    if (x != null) onMove(x);
    if (e.cancelable) e.preventDefault();
  };
  const end = () => { dragging = false; ba.style.cursor = ""; };

  handle.addEventListener("pointerdown", start);
  ba.addEventListener("pointerdown", (e) => { if (e.target !== handle) start(e); });
  window.addEventListener("pointermove", move, { passive: false });
  window.addEventListener("pointerup", end);

  // keyboard support
  handle.addEventListener("keydown", (e) => {
    const cur = parseFloat(ba.style.getPropertyValue("--pos")) || 50;
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft") { setPos(cur - step); e.preventDefault(); }
    if (e.key === "ArrowRight") { setPos(cur + step); e.preventDefault(); }
    if (e.key === "Home") { setPos(0); e.preventDefault(); }
    if (e.key === "End") { setPos(100); e.preventDefault(); }
  });

  // subtle invitation: nudge once when it first scrolls into view
  if (!prefersReduced && "IntersectionObserver" in window) {
    const nudge = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          nudge.unobserve(entry.target);
          let t = 0;
          const anim = () => {
            t += 0.05;
            const p = 50 + Math.sin(t) * 14 * Math.max(0, 1 - t / 6);
            setPos(p);
            if (t < 6) requestAnimationFrame(anim); else setPos(50);
          };
          setTimeout(() => requestAnimationFrame(anim), 400);
        }
      });
    }, { threshold: 0.5 });
    nudge.observe(ba);
  }
})();

/* ---------- Smooth-scroll offset for fixed nav (anchor links) ---------- */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
  });
});

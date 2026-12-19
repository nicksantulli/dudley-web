const area = document.querySelector(".showroom");
const stage = area.querySelector(".projections");
const links = [...area.querySelectorAll(".scene-tabs a")];
const slides = [...stage.querySelectorAll("article")];
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
const toggle = area.querySelector(".rotate");
const rail = area.querySelector(".scene-tabs");
let active = 0, enabled = !reduced.matches, visible = false, hover = false, start = 0, elapsed = 0, frame = 0;
const interval = 4700;
let pointerX;
let panFrame = 0, panSpeed = 0, panTime = 0, panPosition = 0;
function stopPan() {
  cancelAnimationFrame(panFrame);
  panFrame = 0;
}
function pan(now) {
  const limit = rail.scrollWidth - rail.clientWidth;
  if (now < panTime) {
    panFrame = requestAnimationFrame(pan);
    return;
  }
  const seconds = Math.min(now - panTime, 48) / 1e3;
  panTime = now;
  panPosition = Math.max(0, Math.min(limit, panPosition + panSpeed * seconds));
  rail.scrollLeft = panPosition;
  const more = panSpeed > 0 ? panPosition < limit : panPosition > 0;
  panFrame = more ? requestAnimationFrame(pan) : 0;
}
function browse(e) {
  if (e.pointerType !== "mouse") return;
  if (e.clientX === pointerX) return;
  const entering = pointerX === void 0;
  pointerX = e.clientX;
  if (entering) play();
  if (e.buttons || reduced.matches || rail.scrollWidth <= rail.clientWidth) return stopPan();
  const { left, right, width } = rail.getBoundingClientRect();
  const zone = Math.min(84, width * 0.18);
  const distance = Math.min(e.clientX - left, right - e.clientX);
  if (distance >= zone) return stopPan();
  const direction = e.clientX - left < zone ? -1 : 1;
  if (direction < 0 ? rail.scrollLeft <= 0 : rail.scrollLeft >= rail.scrollWidth - rail.clientWidth) return stopPan();
  panSpeed = direction * (60 + 260 * (1 - distance / zone));
  if (!panFrame) {
    panPosition = rail.scrollLeft;
    panTime = performance.now() + 90;
    panFrame = requestAnimationFrame(pan);
  }
}
function leaveRail() {
  stopPan();
  if (pointerX !== void 0) {
    pointerX = void 0;
    play();
  }
}
function run(now) {
  elapsed += Math.max(0, Math.min(160, now - start));
  start = now;
  if (elapsed >= interval) show(active + 1);
  toggle.style.setProperty("--progress", elapsed / interval * 360 + "deg");
  frame = requestAnimationFrame(run);
}
// Selecting a tab stops rotation but still plays its one-shot scene.
const films = [...area.querySelectorAll("video")];
let playSelection = false;
function syncFilms() {
  for (const film of films) {
    const selected = slides[active].contains(film);
    if (selected && visible && (enabled || playSelection) && !document.hidden &&
        !reduced.matches && !document.querySelector("dialog[open]")) {
      if (film.paused && !film.ended) film.play().catch(() => {});
    } else {
      film.pause();
      if ((!selected || reduced.matches) && film.readyState > 0) film.load();
    }
  }
}
function play() {
  syncFilms();
  cancelAnimationFrame(frame);
  const playing = enabled && visible && !document.hidden && !document.querySelector("dialog[open]") && !hover && pointerX === void 0;
  toggle.dataset.live = String(enabled);
  toggle.setAttribute("aria-label", enabled ? "Pause examples" : "Play examples");
  area.classList.toggle("still", !playing);
  if (playing) {
    start = performance.now();
    frame = requestAnimationFrame(run);
  }
}
document.addEventListener("audit-visibility", play);
function show(target, manual = false) {
  stopPan();
  if (manual) {
    enabled = false;
    play();
  }
  playSelection = manual;
  active = (target + slides.length) % slides.length;
  slides.forEach((el, i) => {
    // Hidden stories reserve layout space. Keep their links out of the focus order.
    el.inert = i !== active;
    el.hidden = i !== active;
    links[i].setAttribute("aria-current", String(i === active));
  });
  syncFilms();
  const a = links[active];
  if (manual) {
    const heading = slides[active].querySelector("h3").textContent;
    area.querySelector("[data-announcement]").textContent = active + 1 + " of " + slides.length + ". " + a.textContent + ". " + heading;
  }
  const x = a.getBoundingClientRect().left - rail.getBoundingClientRect().left;
  if (x < 0 || x + a.offsetWidth > rail.clientWidth)
    rail.scrollBy({ left: x + (a.offsetWidth - rail.clientWidth) / 2, behavior: reduced.matches ? "instant" : "smooth" });
  elapsed = 0;
  toggle.style.setProperty("--progress", "0deg");
}
links.forEach((a, i) => a.addEventListener("click", (e) => {
  e.preventDefault();
  a.focus({ preventScroll: true });
  show(i, true);
}));
rail.addEventListener("pointerenter", browse);
rail.addEventListener("pointermove", browse);
rail.addEventListener("pointerleave", leaveRail);
rail.addEventListener("pointercancel", leaveRail);
rail.addEventListener("pointerdown", stopPan);
rail.addEventListener("wheel", stopPan, { passive: true });
rail.addEventListener("keydown", stopPan);
window.addEventListener("blur", leaveRail);
window.addEventListener("resize", leaveRail);
toggle.addEventListener("click", () => {
  playSelection = false;
  enabled = !enabled;
  play();
});
area.addEventListener("keydown", (e) => {
  if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  e.preventDefault();
  show(active + (e.key === "ArrowLeft" ? -1 : 1), true);
  links[active].focus({ preventScroll: true });
});
area.addEventListener("focusin", (e) => {
  if (e.target !== toggle) {
    enabled = false;
    play();
  }
});
area.addEventListener("mouseenter", () => {
  if (matchMedia("(hover:hover)").matches) {
    hover = true;
    play();
  }
});
area.addEventListener("mouseleave", () => {
  hover = false;
  play();
});
let touch;
stage.addEventListener("touchstart", (e) => {
  touch = e.touches.length === 1 ? e.touches[0] : void 0;
}, { passive: true });
stage.addEventListener("touchend", (e) => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
  touch = void 0;
  if (Math.abs(dx) > 42 && Math.abs(dx) > 1.5 * Math.abs(dy)) show(active + (dx < 0 ? 1 : -1), true);
}, { passive: true });
stage.addEventListener("touchcancel", () => {
  touch = void 0;
});
new IntersectionObserver((entries) => {
  visible = entries[0].isIntersecting;
  play();
}, { threshold: 0.18 }).observe(stage);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) leaveRail();
  play();
});
reduced.addEventListener("change", () => {
  stopPan();
  enabled = !reduced.matches;
  play();
});
function slideByHash() {
  const hash = location.hash === "#demo-crm-revenue-operations" ? "#demo-go-to-market" : location.hash;
  return slides.findIndex(s => "#" + s.id === hash);
}
const fromHash = slideByHash();
toggle.hidden = false;
show(Math.max(fromHash, 0));
play();
window.addEventListener("hashchange", () => {
  const i = slideByHash();
  if (i >= 0) {
    show(i, true);
    area.scrollIntoView({ block: "start" });
  }
});

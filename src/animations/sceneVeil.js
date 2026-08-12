// A single fixed full-viewport overlay (mounted once in App) that every
// section can pulse at the tail of its own ScrollTrigger timeline to fake
// a film-dissolve between "scenes" without ever colliding with another
// section's pin. Sections import getVeil() rather than querying the DOM
// themselves so gsap.context() in each section can still own the tween.
let veilEl = null;

export function setVeilEl(el) {
  veilEl = el;
}

export function getVeil() {
  return veilEl;
}

// Adds a quick opacity pulse (0 -> peak -> 0) to `timeline` at `position`,
// long enough to mask a pinned section handing off to the next.
export function addVeilPulse(gsap, timeline, position, peak = 0.85) {
  if (!veilEl) return timeline;
  timeline.to(veilEl, { opacity: peak, duration: 0.35, ease: "power1.in" }, position);
  timeline.to(veilEl, { opacity: 0, duration: 0.45, ease: "power1.out" }, position + 0.35);
  return timeline;
}

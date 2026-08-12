import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Navbar: transparent + tall at the top, compact + tinted once the user
// has scrolled past the first sliver of the hero.
export function initNavbarScroll(scope) {
  const nav = scope.current;
  if (!nav) return;

  gsap.set(nav, { "--nav-bg-opacity": 0, "--nav-pad": "2.5rem" });

  ScrollTrigger.create({
    trigger: document.body,
    start: "top top",
    end: "+=120",
    scrub: 0.4,
    onUpdate: (self) => {
      gsap.to(nav, {
        "--nav-bg-opacity": self.progress,
        "--nav-pad": gsap.utils.interpolate("2.5rem", "1.1rem", self.progress),
        duration: 0.2,
        overwrite: "auto",
      });
    },
  });
}

export function initFooterReveal(scope) {
  const root = scope.current;
  gsap.from(root.children, {
    autoAlpha: 0,
    y: 30,
    duration: 0.9,
    stagger: 0.08,
    ease: "power3.out",
    scrollTrigger: { trigger: root, start: "top 90%" },
  });
}

// Thin top progress bar tracking total document scroll.
export function initScrollProgress(scope) {
  const bar = scope.current;
  if (!bar) return;

  gsap.set(bar, { scaleX: 0 });

  ScrollTrigger.create({
    trigger: document.body,
    start: "top top",
    end: "bottom bottom",
    scrub: 0.2,
    onUpdate: (self) => {
      gsap.set(bar, { scaleX: self.progress });
    },
  });
}

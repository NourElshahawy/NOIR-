import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { addVeilPulse } from "./sceneVeil";

gsap.registerPlugin(ScrollTrigger);

export function createGrindAnimation(scope, { isMobile } = {}) {
  const root = scope.current;
  const bean = root.querySelector(".grind__bean");
  const label = root.querySelector(".grind__label");
  const line = root.querySelector(".grind__line");
  const particles = root.querySelectorAll(".grind__particle");
  const pile = root.querySelector(".grind__pile");
  const bg = root.querySelector(".grind__bg");

  gsap.set([label, line], { autoAlpha: 0, y: 40 });
  gsap.set(bean, { scale: 1, autoAlpha: 1 });
  gsap.set(particles, { autoAlpha: 0, scale: 0, x: 0, y: 0, rotate: 0 });
  gsap.set(pile, { autoAlpha: 0, scaleY: 0.4 });

  const distance = isMobile ? "+=110%" : "+=170%";

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: distance,
      scrub: 0.7,
      pin: true,
    },
  });

  tl.to(label, { autoAlpha: 1, y: 0, duration: 0.1 }, 0)
    .to(line, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.04)
    .to(bg, { scale: 1.1, duration: 1, ease: "none" }, 0)
    .to(bean, { scale: 1.15, duration: 0.15, ease: "power1.out" }, 0.12)
    .to(bean, { autoAlpha: 0, scale: 0.3, duration: 0.18, ease: "power2.in" }, 0.28)
    .to(
      particles,
      {
        autoAlpha: 1,
        scale: 1,
        x: (i, el) => parseFloat(el.dataset.dx),
        y: (i, el) => parseFloat(el.dataset.dy) * 0.35,
        rotate: (i, el) => parseFloat(el.dataset.rot),
        stagger: { each: 0.006, from: "center" },
        duration: 0.22,
        ease: "power2.out",
      },
      0.3
    )
    .to(
      particles,
      {
        y: (i, el) => parseFloat(el.dataset.dy),
        x: (i, el) => parseFloat(el.dataset.dx) * 1.3,
        rotate: (i, el) => parseFloat(el.dataset.rot) * 2,
        scale: 0.55,
        stagger: { each: 0.006, from: "center" },
        duration: 0.42,
        ease: "power1.in",
      },
      0.52
    )
    .to(
      particles,
      { autoAlpha: 0.25, stagger: { each: 0.004 }, duration: 0.15 },
      0.86
    )
    .to(pile, { autoAlpha: 1, scaleY: 1, duration: 0.3, ease: "power2.out" }, 0.78)
    .to([label, line], { autoAlpha: 0, y: -30, duration: 0.12 }, 0.84);

  addVeilPulse(gsap, tl, 0.9, 0.75);
}

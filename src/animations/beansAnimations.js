import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { addVeilPulse } from "./sceneVeil";

gsap.registerPlugin(ScrollTrigger);

export function createBeansAnimation(scope, { isMobile } = {}) {
  const root = scope.current;
  const bean = root.querySelector(".beans__hero-bean");
  const satellites = root.querySelectorAll(".beans__satellite-bean");
  const bg = root.querySelector(".beans__bg");
  const label = root.querySelector(".beans__label");
  const line = root.querySelector(".beans__line");

  gsap.set([label, line], { autoAlpha: 0, y: 40 });
  gsap.set(bean, { scale: 0.7, rotate: -18, autoAlpha: 0 });
  gsap.set(satellites, { autoAlpha: 0, scale: 0 });

  const distance = isMobile ? "+=90%" : "+=150%";

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: distance,
      scrub: 0.7,
      pin: true,
      pinSpacing: true,
    },
  });

  tl.to(bean, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.18, ease: "power2.out" }, 0)
    .to(label, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.02)
    .to(line, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.08)
    .to(
      satellites,
      {
        autoAlpha: 0.85,
        scale: 1,
        stagger: 0.02,
        duration: 0.2,
        ease: "back.out(2)",
      },
      0.15
    )
    .to(bg, { scale: 1.15, duration: 1, ease: "none" }, 0)
    .to(
      bean,
      {
        rotate: 220,
        scale: isMobile ? 1.1 : 1.35,
        duration: 0.55,
        ease: "power1.inOut",
      },
      0.25
    )
    .to(
      satellites,
      {
        rotate: (i) => (i % 2 === 0 ? 140 : -140),
        duration: 0.55,
        ease: "power1.inOut",
      },
      0.25
    )
    .to([label, line], { autoAlpha: 0, y: -30, duration: 0.12 }, 0.62)
    .to(
      bean,
      {
        x: isMobile ? "10vw" : "34vw",
        scale: isMobile ? 0.8 : 0.9,
        rotate: 320,
        duration: 0.25,
        ease: "power2.in",
      },
      0.68
    )
    .to(
      satellites,
      { autoAlpha: 0, x: isMobile ? "10vw" : "30vw", duration: 0.2, ease: "power2.in" },
      0.7
    );

  addVeilPulse(gsap, tl, 0.86, 0.75);
}

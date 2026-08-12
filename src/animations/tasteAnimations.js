import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { addVeilPulse } from "./sceneVeil";

gsap.registerPlugin(ScrollTrigger);

const FROM_OFFSET = {
  left: { x: -140, y: 0, scale: 1 },
  right: { x: 140, y: 0, scale: 1 },
  bottom: { x: 0, y: 120, scale: 1 },
  scale: { x: 0, y: 0, scale: 0 },
  fade: { x: 0, y: 0, scale: 1 },
};

export function createTasteAnimation(scope, { isMobile } = {}) {
  const root = scope.current;
  const label = root.querySelector(".taste__label");
  const line = root.querySelector(".taste__line");
  const cup = root.querySelector(".taste__cup");
  const bg = root.querySelector(".taste__bg");
  const words = root.querySelectorAll(".taste__word");

  gsap.set([label, line], { autoAlpha: 0, y: 40 });
  gsap.set(cup, { autoAlpha: 0, scale: 0.8 });

  words.forEach((word) => {
    const from = FROM_OFFSET[word.dataset.from] || FROM_OFFSET.fade;
    const scaleFactor = isMobile ? 0.55 : 1;
    gsap.set(word, {
      autoAlpha: 0,
      x: from.x * scaleFactor,
      y: from.y * scaleFactor,
      scale: from.scale,
    });
  });

  const distance = isMobile ? "+=90%" : "+=130%";

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: distance,
      scrub: 0.7,
      pin: true,
    },
  });

  tl.to(bg, { scale: 1.1, duration: 1, ease: "none" }, 0)
    .to(cup, { autoAlpha: 1, scale: 1, duration: 0.24, ease: "power3.out" }, 0)
    .to(label, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.04)
    .to(line, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.08)
    .to([label, line], { autoAlpha: 0, y: -24, duration: 0.1 }, 0.28)
    .to(
      words,
      {
        autoAlpha: 1,
        x: 0,
        y: 0,
        scale: 1,
        stagger: 0.08,
        duration: 0.5,
        ease: "power3.out",
      },
      0.34
    )
    .to(cup, { scale: 1.06, duration: 0.4 }, 0.7)
    .to(words, { autoAlpha: 0.7, scale: 0.94, duration: 0.2, stagger: 0.02 }, 0.86);

  addVeilPulse(gsap, tl, 0.92, 0.75);
}

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { addVeilPulse } from "./sceneVeil";

gsap.registerPlugin(ScrollTrigger);

export function createRoastAnimation(scope, { isMobile } = {}) {
  const root = scope.current;
  const bg = root.querySelector(".roast__bg");
  const warmth = root.querySelector(".roast__warmth");
  const label = root.querySelector(".roast__label");
  const line = root.querySelector(".roast__line");
  const drum = root.querySelector(".roast__drum");
  const drop = root.querySelector(".roast__bean-drop");
  const smoke = root.querySelectorAll(".roast__smoke-wisp");
  const tempValue = root.querySelector(".roast__temp-value");
  const tempWrap = root.querySelector(".roast__temp");

  gsap.set([label, line, tempWrap], { autoAlpha: 0, y: 40 });
  gsap.set(drum, { scale: 0.85, autoAlpha: 0 });
  gsap.set(drop, { y: "-38vh", rotate: 0, autoAlpha: 0 });
  gsap.set(smoke, { autoAlpha: 0, y: 0 });
  gsap.set(warmth, { opacity: 0 });

  const distance = isMobile ? "+=100%" : "+=160%";

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: distance,
      scrub: 0.7,
      pin: true,
    },
  });

  tl.to(drum, { autoAlpha: 1, scale: 1, duration: 0.18 }, 0)
    .to(label, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.02)
    .to(line, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.06)
    .to(tempWrap, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.1)
    .to(drop, { autoAlpha: 1, duration: 0.05 }, 0.16)
    .to(drop, { y: "0vh", rotate: 300, duration: 0.28, ease: "power2.in" }, 0.18)
    .to(drop, { autoAlpha: 0, duration: 0.06 }, 0.44)
    .to(
      smoke,
      {
        autoAlpha: 0.55,
        y: -60,
        stagger: 0.03,
        duration: 0.4,
        ease: "sine.out",
      },
      0.3
    )
    .to(warmth, { opacity: 0.55, duration: 0.6, ease: "none" }, 0.2)
    .to(bg, { scale: 1.12, duration: 1, ease: "none" }, 0)
    .call(() => setTempText(tempValue, "200°C"), null, 0.42)
    .call(() => setTempText(tempValue, "220°C"), null, 0.72)
    .to(drum, { rotate: isMobile ? 4 : 8, duration: 0.5, ease: "sine.inOut" }, 0.4)
    .to(drum, { rotate: 0, duration: 0.3, ease: "sine.inOut" }, 0.9)
    .to([label, line], { autoAlpha: 0, y: -30, duration: 0.12 }, 0.82)
    .to(tempWrap, { autoAlpha: 0, y: -20, duration: 0.12 }, 0.84);

  addVeilPulse(gsap, tl, 0.88, 0.75);

  smoke.forEach((wisp, i) => {
    gsap.to(wisp, {
      x: `+=${(i % 2 === 0 ? 1 : -1) * (10 + i * 4)}`,
      duration: 3 + i * 0.3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });
}

function setTempText(el, value) {
  if (!el) return;
  el.textContent = value;
  gsap.fromTo(
    el,
    { scale: 1.25, autoAlpha: 0.5 },
    { scale: 1, autoAlpha: 1, duration: 0.35, ease: "power2.out" }
  );
}

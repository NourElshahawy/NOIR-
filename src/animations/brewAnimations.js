import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { addVeilPulse } from "./sceneVeil";

gsap.registerPlugin(ScrollTrigger);

export function createBrewAnimation(scope, { isMobile } = {}) {
  const root = scope.current;
  const label = root.querySelector(".brew__label");
  const lines = root.querySelectorAll(".brew__line");
  const bg = root.querySelector(".brew__bg");
  const portafilter = root.querySelector(".brew__portafilter");
  const grounds = root.querySelector(".brew__grounds-fill");
  const water = root.querySelector(".brew__water");
  const machine = root.querySelector(".brew__machine-img");
  const stream = root.querySelector(".brew__stream");
  const cup = root.querySelector(".brew__cup");
  const liquid = root.querySelector(".brew__liquid");
  const crema = root.querySelector(".brew__crema");
  const cupPhoto = root.querySelector(".brew__cup-photo");

  gsap.set(label, { autoAlpha: 0, y: 40 });
  gsap.set(lines, { autoAlpha: 0, y: 24 });
  gsap.set(machine, { autoAlpha: 0, scale: 0.92 });
  gsap.set(portafilter, { autoAlpha: 0, y: -20 });
  gsap.set(grounds, { scaleY: 0, autoAlpha: 0 });
  gsap.set(water, { scaleY: 0, autoAlpha: 0 });
  gsap.set(stream, { scaleY: 0, autoAlpha: 0 });
  gsap.set(liquid, { height: "0%" });
  gsap.set(crema, { autoAlpha: 0 });
  gsap.set(cupPhoto, { autoAlpha: 0 });
  gsap.set(cup, { scale: 0.92 });

  const distance = isMobile ? "+=180%" : "+=260%";

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: distance,
      scrub: 0.8,
      pin: true,
      anticipatePin: 1,
    },
  });

  tl.to(bg, { opacity: 0.5, duration: 1, ease: "none" }, 0)
    .to(machine, { autoAlpha: 1, scale: 1, duration: 0.14 }, 0)
    .to(label, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.02)
    .to(lines[0], { autoAlpha: 1, y: 0, duration: 0.1 }, 0.04)
    .to(portafilter, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.1)
    .to(grounds, { scaleY: 1, autoAlpha: 1, duration: 0.14, ease: "power2.out" }, 0.16)
    .to(lines[0], { autoAlpha: 0, y: -16, duration: 0.08 }, 0.24)
    .to(lines[1], { autoAlpha: 1, y: 0, duration: 0.1 }, 0.26)
    .to(water, { autoAlpha: 1, scaleY: 1, duration: 0.22, ease: "power1.inOut" }, 0.3)
    .to(portafilter, { x: isMobile ? 1.5 : 3, duration: 0.08, repeat: 3, yoyo: true }, 0.32)
    .to(lines[1], { autoAlpha: 0, y: -16, duration: 0.08 }, 0.46)
    .to(lines[2], { autoAlpha: 1, y: 0, duration: 0.1 }, 0.48)
    .to(stream, { autoAlpha: 1, scaleY: 1, duration: 0.32, ease: "power1.inOut" }, 0.5)
    .to(liquid, { height: "82%", duration: 0.36, ease: "power1.in" }, 0.54)
    .to(water, { autoAlpha: 0, duration: 0.12 }, 0.78)
    .to(stream, { autoAlpha: 0, duration: 0.1 }, 0.86)
    .to(crema, { autoAlpha: 0.9, duration: 0.14 }, 0.8)
    .to(
      cup,
      { scale: isMobile ? 1.05 : 1.18, duration: 0.26, ease: "power2.out" },
      0.82
    )
    .to(cupPhoto, { autoAlpha: 1, duration: 0.2 }, 0.84)
    .to([portafilter, machine], { autoAlpha: 0, filter: "blur(10px)", duration: 0.16 }, 0.84)
    .to(lines[2], { autoAlpha: 0, y: -16, duration: 0.08 }, 0.9)
    .to(label, { autoAlpha: 0, y: -20, duration: 0.08 }, 0.9);

  addVeilPulse(gsap, tl, 0.95, 0.8);
}

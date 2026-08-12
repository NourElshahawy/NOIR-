import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function createFinalAnimation(scope, { isMobile } = {}) {
  const root = scope.current;
  const cup = root.querySelector(".final__cup");
  const headingWords = root.querySelectorAll(".final__heading-line .final__heading-inner");
  const subline = root.querySelector(".final__subline");
  const cta = root.querySelector(".final__cta");
  const bg = root.querySelector(".final__bg");

  gsap.set(cup, { autoAlpha: 0, scale: 0.7, y: 40 });
  gsap.set(headingWords, { yPercent: 100 });
  gsap.set([subline, cta], { autoAlpha: 0, y: 24 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top 75%",
      end: "top 20%",
      scrub: 0.6,
    },
  });

  tl.to(bg, { opacity: 1, duration: 1 }, 0)
    .to(cup, { autoAlpha: 1, scale: 1, y: 0, duration: 1, ease: "power3.out" }, 0)
    .to(headingWords, { yPercent: 0, duration: 1, stagger: 0.12, ease: "expo.out" }, 0.15)
    .to(subline, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.55)
    .to(cta, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.68);

  if (!isMobile) {
    gsap.to(cup, {
      y: -14,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1,
    });
  }
}

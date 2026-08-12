import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { addVeilPulse } from "./sceneVeil";

gsap.registerPlugin(ScrollTrigger);

export function createHeroAnimation(scope, { isMobile } = {}) {
  const root = scope.current;
  const lineInners = root.querySelectorAll(".hero__line-inner");
  const cup = root.querySelector(".hero__cup");
  const beans = root.querySelectorAll(".hero__bean");
  const cue = root.querySelector(".hero__scrollcue");
  const bg = root.querySelector(".hero__bg");
  const cupWrap = root.querySelector(".hero__cup-wrap");

  // yPercent must be established by GSAP itself (not a CSS-authored
  // percentage transform) or it can't be decomposed back out of the
  // resolved matrix that getComputedStyle reports.
  gsap.set(lineInners, { yPercent: 100 });

  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  tl.set(root, { autoAlpha: 1 })
    .from(
      cup,
      { autoAlpha: 0, scale: 0.82, rotate: -6, duration: 1.6, ease: "power3.out" },
      0.1
    )
    .to(
      lineInners,
      {
        yPercent: 0,
        duration: 1.3,
        stagger: 0.12,
        ease: "expo.out",
      },
      0.35
    )
    .from(
      beans,
      {
        autoAlpha: 0,
        scale: 0,
        y: 40,
        stagger: { each: 0.05, from: "random" },
        duration: 0.9,
        ease: "back.out(1.8)",
      },
      0.6
    )
    .from(cue, { autoAlpha: 0, y: 16, duration: 0.9 }, "-=0.4");

  // idle bean float, independent of scroll
  beans.forEach((bean, i) => {
    gsap.to(bean, {
      y: `+=${8 + (i % 4) * 4}`,
      duration: 2.4 + (i % 5) * 0.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: i * 0.15,
    });
  });

  gsap.to(cue, {
    y: 10,
    duration: 1.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // Exit: as the user scrolls through the hero's own height, pull the cup
  // back, fade the title, and darken toward the Beans scene.
  const exitTl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
    },
  });

  exitTl
    .to(cupWrap, { scale: isMobile ? 0.92 : 0.72, y: isMobile ? -20 : -60, filter: "blur(6px)" }, 0)
    .to(root.querySelectorAll(".hero__line"), { autoAlpha: 0, y: -60, stagger: 0.03 }, 0)
    .to(cue, { autoAlpha: 0 }, 0)
    .to(bg, { opacity: 0.65 }, 0);

  addVeilPulse(gsap, exitTl, 0.82, 0.6);

  let cleanupParallax;
  if (!isMobile) {
    const quickX = gsap.quickTo(cupWrap, "x", { duration: 0.9, ease: "power3.out" });
    const quickY = gsap.quickTo(cupWrap, "y", { duration: 0.9, ease: "power3.out" });
    const beanX = gsap.quickTo(beans, "x", { duration: 1.2, ease: "power3.out" });
    const beanY = gsap.quickTo(beans, "y", { duration: 1.2, ease: "power3.out" });

    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      quickX(nx * 30);
      quickY(ny * 20);
      beanX(nx * -46);
      beanY(ny * -32);
    };

    window.addEventListener("mousemove", onMove);
    cleanupParallax = () => window.removeEventListener("mousemove", onMove);
  }

  return cleanupParallax;
}

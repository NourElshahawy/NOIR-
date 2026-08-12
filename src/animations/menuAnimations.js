import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function createMenuEntrance(scope) {
  const root = scope.current;
  const heading = root.querySelector(".menu__heading");
  const items = root.querySelectorAll(".menu__item");

  gsap.set(heading, { autoAlpha: 0, y: 30 });
  gsap.set(items, { autoAlpha: 0, y: 50 });

  gsap.to(heading, {
    autoAlpha: 1,
    y: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: { trigger: heading, start: "top 85%" },
  });

  gsap.to(items, {
    autoAlpha: 1,
    y: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out",
    scrollTrigger: { trigger: root.querySelector(".menu__list"), start: "top 85%" },
  });

  const cleanups = [];
  items.forEach((item) => cleanups.push(attachMenuHover(item)));
  return () => cleanups.forEach((fn) => fn && fn());
}

export function attachMenuHover(itemEl) {
  const image = itemEl.querySelector(".menu__item-image img");
  const border = itemEl.querySelector(".menu__item-border");
  const price = itemEl.querySelector(".menu__item-price");
  const name = itemEl.querySelector(".menu__item-name");
  const arrow = itemEl.querySelector(".menu__item-arrow");

  const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out", duration: 0.55 } });
  tl.to(image, { scale: 1.08 }, 0)
    .to(border, { scaleX: 1 }, 0)
    .to(name, { x: 12 }, 0)
    .to(price, { autoAlpha: 1, x: 0 }, 0)
    .to(arrow, { x: 6, autoAlpha: 1 }, 0);

  const enter = () => tl.play();
  const leave = () => tl.reverse();

  itemEl.addEventListener("mouseenter", enter);
  itemEl.addEventListener("mouseleave", leave);

  return () => {
    itemEl.removeEventListener("mouseenter", enter);
    itemEl.removeEventListener("mouseleave", leave);
    tl.kill();
  };
}

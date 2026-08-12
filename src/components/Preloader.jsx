import { useEffect, useRef } from "react";
import gsap from "gsap";
import { BRAND, HERO } from "../data/content";
import "./Preloader.scss";

export function Preloader({ onComplete }) {
  const rootRef = useRef(null);
  const doneRef = useRef(false);
  const introTlRef = useRef(null);
  const exitTlRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const mark = root.querySelector(".preloader__mark");
    const sub = root.querySelector(".preloader__sub");
    const cue = root.querySelector(".preloader__cue");
    const rule = root.querySelector(".preloader__rule");

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      window.removeEventListener("wheel", finish);
      window.removeEventListener("touchstart", finish);
      window.removeEventListener("keydown", finish);
      cue.removeEventListener("click", finish);

      const exitTl = gsap.timeline({
        onComplete: () => onComplete(),
      });
      exitTlRef.current = exitTl;
      exitTl
        .to(cue, { autoAlpha: 0, duration: 0.35 }, 0)
        .to(rule, { scaleX: 0, duration: 0.5, ease: "power2.inOut" }, 0)
        .to(sub, { autoAlpha: 0, y: -10, duration: 0.4 }, 0.05)
        .to(mark, { autoAlpha: 0, scale: 1.08, filter: "blur(6px)", duration: 0.55 }, 0.1)
        .to(root, { autoAlpha: 0, duration: 0.5 }, 0.45);
    };

    const tl = gsap.timeline({ delay: 0.2 });
    introTlRef.current = tl;
    tl.from(mark, {
      autoAlpha: 0,
      y: 24,
      letterSpacing: "0.4em",
      duration: 1.1,
      ease: "power4.out",
    })
      .fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power2.out" }, "-=0.5")
      .from(sub, { autoAlpha: 0, y: 12, duration: 0.7, ease: "power3.out" }, "-=0.4")
      .from(cue, { autoAlpha: 0, duration: 0.8 }, "+=0.3")
      .call(() => {
        window.addEventListener("wheel", finish, { passive: true });
        window.addEventListener("touchstart", finish, { passive: true });
        window.addEventListener("keydown", finish);
        cue.addEventListener("click", finish);
      });

    const safety = window.setTimeout(finish, 6500);

    return () => {
      window.clearTimeout(safety);
      window.removeEventListener("wheel", finish);
      window.removeEventListener("touchstart", finish);
      window.removeEventListener("keydown", finish);
      introTlRef.current?.revert();
      exitTlRef.current?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="preloader" ref={rootRef}>
      <div className="preloader__inner">
        <h1 className="preloader__mark">{BRAND.name}</h1>
        <div className="preloader__rule" />
        <p className="preloader__sub">SPECIALTY COFFEE</p>
      </div>
      <button type="button" className="preloader__cue">
        <span>{HERO.scrollCue}</span>
        <span className="preloader__cue-line" />
      </button>
    </div>
  );
}

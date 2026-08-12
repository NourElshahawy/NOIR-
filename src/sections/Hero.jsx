import { useMemo } from "react";
import { useGsapContext } from "../hooks/useGsapContext";
import { createHeroAnimation } from "../animations/heroAnimations";
import { useIsMobile } from "../hooks/useIsMobile";
import { IMAGES, VIDEOS } from "../data/assets";
import { HERO } from "../data/content";
import "./Hero.scss";

const BEAN_COUNT = 10;

export function Hero({ active }) {
  const isMobile = useIsMobile();
  const beans = useMemo(
    () =>
      Array.from({ length: BEAN_COUNT }, (_, i) => ({
        id: i,
        top: 18 + Math.random() * 64,
        left: 12 + Math.random() * 76,
        size: 10 + Math.random() * 16,
        rotate: Math.random() * 180,
      })),
    []
  );

  const scope = useGsapContext(
    (s) => (active ? createHeroAnimation(s, { isMobile }) : undefined),
    [active, isMobile]
  );

  return (
    <section className="hero" id="top" ref={scope}>
      <div className="hero__bg">
        <video
          className="hero__bg-video"
          src={VIDEOS.ambientBeansLoop}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        />
        <div className="hero__bg-scrim" />
      </div>

      <div className="hero__cup-wrap">
        <img className="hero__cup" src={IMAGES.heroPourBeans} alt="Espresso pouring into a cup, coffee beans suspended around it" />
        {beans.map((bean) => (
          <span
            key={bean.id}
            className="hero__bean"
            style={{
              top: `${bean.top}%`,
              left: `${bean.left}%`,
              width: `${bean.size}px`,
              height: `${bean.size * 0.7}px`,
              transform: `rotate(${bean.rotate}deg)`,
            }}
          />
        ))}
      </div>

      <h1 className="hero__title">
        {HERO.lines.map((line, i) => (
          <span className="hero__line" key={i}>
            <span className="hero__line-inner">{line}</span>
          </span>
        ))}
      </h1>

      <button type="button" className="hero__scrollcue" data-cursor="">
        <span>{HERO.scrollCue}</span>
        <span className="hero__scrollcue-line" />
      </button>
    </section>
  );
}

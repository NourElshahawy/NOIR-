import { useMemo } from "react";
import { useGsapContext } from "../hooks/useGsapContext";
import { createBeansAnimation } from "../animations/beansAnimations";
import { useIsMobile } from "../hooks/useIsMobile";
import { IMAGES } from "../data/assets";
import { JOURNEY } from "../data/content";
import "./Beans.scss";

const data = JOURNEY[0];
const SATELLITE_COUNT = 8;

export function Beans() {
  const isMobile = useIsMobile();
  const satellites = useMemo(
    () =>
      Array.from({ length: SATELLITE_COUNT }, (_, i) => {
        const angle = (i / SATELLITE_COUNT) * Math.PI * 2;
        const radius = 30 + (i % 3) * 6;
        return {
          id: i,
          x: 50 + Math.cos(angle) * radius,
          y: 50 + Math.sin(angle) * radius * 0.7,
          size: 14 + (i % 4) * 6,
        };
      }),
    []
  );

  const scope = useGsapContext((s) => createBeansAnimation(s, { isMobile }), [isMobile]);

  return (
    <section className="beans" id="beans" ref={scope}>
      <div
        className="beans__bg"
        style={{ backgroundImage: `url(${IMAGES.beansMacroPile})` }}
      />
      <div className="beans__scrim" />

      <div className="beans__label">
        <span className="beans__index">{data.index}</span>
        <h2>{data.title}</h2>
      </div>
      <p className="beans__line">{data.line}</p>

      <div className="beans__stage">
        <img className="beans__hero-bean" src={IMAGES.beansSingleMacro} alt="A single roasted coffee bean, extreme macro" />
        {satellites.map((bean) => (
          <span
            key={bean.id}
            className="beans__satellite-bean"
            style={{
              top: `${bean.y}%`,
              left: `${bean.x}%`,
              width: `${bean.size}px`,
              height: `${bean.size * 0.7}px`,
            }}
          />
        ))}
      </div>
    </section>
  );
}

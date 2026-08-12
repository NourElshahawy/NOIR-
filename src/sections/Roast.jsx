import { useMemo } from "react";
import { useGsapContext } from "../hooks/useGsapContext";
import { createRoastAnimation } from "../animations/roastAnimations";
import { useIsMobile } from "../hooks/useIsMobile";
import { IMAGES } from "../data/assets";
import { JOURNEY } from "../data/content";
import "./Roast.scss";

const data = JOURNEY[1];
const SMOKE_COUNT = 5;

export function Roast() {
  const isMobile = useIsMobile();
  const wisps = useMemo(
    () =>
      Array.from({ length: SMOKE_COUNT }, (_, i) => ({
        id: i,
        left: 38 + i * 6,
        size: 40 + i * 14,
      })),
    []
  );

  const scope = useGsapContext((s) => createRoastAnimation(s, { isMobile }), [isMobile]);

  return (
    <section className="roast" id="roast" ref={scope}>
      <div
        className="roast__bg"
        style={{ backgroundImage: `url(${IMAGES.roastFireSparks})` }}
      />
      <div className="roast__warmth" />
      <div className="roast__scrim" />

      <div className="roast__label">
        <span className="roast__index">{data.index}</span>
        <h2>{data.title}</h2>
      </div>
      <p className="roast__line">{data.line}</p>

      <div className="roast__temp">
        <span className="roast__temp-value">{data.temps[0]}</span>
      </div>

      <div className="roast__stage">
        <img className="roast__drum" src={IMAGES.roastDrumPour} alt="Coffee roaster drum with beans" />
        <span className="roast__bean-drop" />
        <div className="roast__smoke">
          {wisps.map((w) => (
            <span
              key={w.id}
              className="roast__smoke-wisp"
              style={{
                left: `${w.left}%`,
                width: `${w.size}px`,
                height: `${w.size}px`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

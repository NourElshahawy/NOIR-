import { useMemo } from "react";
import { useGsapContext } from "../hooks/useGsapContext";
import { createGrindAnimation } from "../animations/grindAnimations";
import { useIsMobile } from "../hooks/useIsMobile";
import { JOURNEY } from "../data/content";
import "./Grind.scss";

const data = JOURNEY[2];

export function Grind() {
  const isMobile = useIsMobile();
  const particleCount = isMobile ? 30 : 70;

  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const spread = 40 + Math.random() * 220;
        return {
          id: i,
          dx: Math.cos(angle) * spread,
          dy: Math.abs(Math.sin(angle)) * spread * 2.2 + 120,
          rot: (Math.random() - 0.5) * 720,
          size: 3 + Math.random() * 5,
          startX: 46 + Math.random() * 8,
          startY: 44 + Math.random() * 8,
        };
      }),
    [particleCount]
  );

  const scope = useGsapContext((s) => createGrindAnimation(s, { isMobile }), [isMobile]);

  return (
    <section className="grind" id="grind" ref={scope}>
      <div className="grind__bg" />
      <div className="grind__scrim" />

      <div className="grind__label">
        <span className="grind__index">{data.index}</span>
        <h2>{data.title}</h2>
      </div>
      <p className="grind__line">{data.line}</p>

      <div className="grind__stage">
        <span className="grind__bean" />
        {particles.map((p) => (
          <span
            key={p.id}
            className="grind__particle"
            data-dx={p.dx}
            data-dy={p.dy}
            data-rot={p.rot}
            style={{
              left: `${p.startX}%`,
              top: `${p.startY}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
          />
        ))}
        <div className="grind__pile" />
      </div>
    </section>
  );
}

import { useGsapContext } from "../hooks/useGsapContext";
import { createTasteAnimation } from "../animations/tasteAnimations";
import { useIsMobile } from "../hooks/useIsMobile";
import { IMAGES } from "../data/assets";
import { JOURNEY } from "../data/content";
import "./Taste.scss";

const data = JOURNEY[4];

export function Taste() {
  const isMobile = useIsMobile();
  const scope = useGsapContext((s) => createTasteAnimation(s, { isMobile }), [isMobile]);

  return (
    <section className="taste" id="taste" ref={scope}>
      <div
        className="taste__bg"
        style={{ backgroundImage: `url(${IMAGES.brewEspressoMachine})` }}
      />
      <div className="taste__scrim" />

      <div className="taste__label">
        <span className="taste__index">{data.index}</span>
        <h2>{data.title}</h2>
      </div>
      <p className="taste__line">{data.line}</p>

      <div className="taste__stage">
        <img className="taste__cup" src={IMAGES.brewPourVertical} alt="A finished cup of specialty espresso" />
        <div className="taste__words">
          {data.words.map((word) => (
            <span
              key={word.label}
              className={`taste__word taste__word--${word.pos}`}
              data-from={word.from}
            >
              {word.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

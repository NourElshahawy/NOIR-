import { useGsapContext } from "../hooks/useGsapContext";
import { createBrewAnimation } from "../animations/brewAnimations";
import { useIsMobile } from "../hooks/useIsMobile";
import { IMAGES } from "../data/assets";
import { JOURNEY } from "../data/content";
import "./Brew.scss";

const data = JOURNEY[3];

export function Brew() {
  const isMobile = useIsMobile();
  const scope = useGsapContext((s) => createBrewAnimation(s, { isMobile }), [isMobile]);

  return (
    <section className="brew" id="brew" ref={scope}>
      <div
        className="brew__bg"
        style={{ backgroundImage: `url(${IMAGES.brewEspressoMachine})` }}
      />
      <div className="brew__scrim" />

      <div className="brew__label">
        <span className="brew__index">{data.index}</span>
        <h2>{data.title}</h2>
      </div>
      <div className="brew__lines">
        {data.lines.map((line) => (
          <span className="brew__line" key={line}>
            {line}
          </span>
        ))}
      </div>

      <div className="brew__stage">
        <img className="brew__machine-img" src={IMAGES.brewEspressoMachine} alt="Espresso machine group head" />

        <div className="brew__portafilter">
          <span className="brew__grounds-fill" />
        </div>

        <span className="brew__water" />
        <span className="brew__stream" />

        <div className="brew__cup">
          <span className="brew__liquid" />
          <span className="brew__crema" />
          <img className="brew__cup-photo" src={IMAGES.brewPourVertical} alt="Espresso in a white cup" />
        </div>
      </div>
    </section>
  );
}

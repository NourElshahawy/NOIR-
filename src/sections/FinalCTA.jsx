import { ArrowRight } from "lucide-react";
import { useGsapContext } from "../hooks/useGsapContext";
import { createFinalAnimation } from "../animations/finalAnimations";
import { useIsMobile } from "../hooks/useIsMobile";
import { useLenis } from "../hooks/LenisProvider";
import { MagneticButton } from "../components/MagneticButton";
import { IMAGES } from "../data/assets";
import { FINAL_CTA } from "../data/content";
import "./FinalCTA.scss";

export function FinalCTA() {
  const isMobile = useIsMobile();
  const lenis = useLenis();
  const scope = useGsapContext((s) => createFinalAnimation(s, { isMobile }), [isMobile]);

  const scrollToMenu = (e) => {
    e.preventDefault();
    const target = document.querySelector("#menu");
    if (target && lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="final" ref={scope}>
      <div className="final__bg" />

      <img className="final__cup" src={IMAGES.heroPourBeans} alt="Espresso cup, the journey complete" />

      <div className="final__content">
        <h2 className="final__heading">
          {FINAL_CTA.heading.map((line) => (
            <span className="final__heading-line" key={line}>
              <span className="final__heading-inner">{line}</span>
            </span>
          ))}
        </h2>
        <p className="final__subline">{FINAL_CTA.subline}</p>
        <MagneticButton as="a" href="#menu" className="final__cta" onClick={scrollToMenu} data-cursor="MENU">
          {FINAL_CTA.button}
          <ArrowRight size={16} strokeWidth={1.5} />
        </MagneticButton>
      </div>
    </section>
  );
}

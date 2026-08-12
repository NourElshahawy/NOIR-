import { ArrowUpRight } from "lucide-react";
import { useGsapContext } from "../hooks/useGsapContext";
import { createMenuEntrance } from "../animations/menuAnimations";
import { IMAGES } from "../data/assets";
import { MENU } from "../data/content";
import "./MenuPreview.scss";

const THUMBNAILS = {
  espresso: IMAGES.brewPourVertical,
  latte: IMAGES.heroEspressoMachineDark,
  v60: IMAGES.beansMacroPile,
  "cold-brew": IMAGES.beansSingleMacro,
};

export function MenuPreview() {
  const scope = useGsapContext((s) => createMenuEntrance(s));

  return (
    <section className="menu" id="menu" ref={scope}>
      <div className="menu__heading">
        <span className="eyebrow">The Menu</span>
        <h2>Find your ritual.</h2>
      </div>

      <div className="menu__list">
        {MENU.map((item) => (
          <a className="menu__item" href="#" key={item.id} data-cursor="VIEW">
            <span className="menu__item-border" />
            <div className="menu__item-image">
              <img src={THUMBNAILS[item.id]} alt={item.name} loading="lazy" />
            </div>
            <div className="menu__item-text">
              <span className="menu__item-name">{item.name}</span>
              <span className="menu__item-desc">{item.description}</span>
            </div>
            <span className="menu__item-price">{item.price} EGP</span>
            <span className="menu__item-arrow">
              <ArrowUpRight size={20} strokeWidth={1.25} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

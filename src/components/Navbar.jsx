import { useGsapContext } from "../hooks/useGsapContext";
import { initNavbarScroll } from "../animations/globalAnimations";
import { useLenis } from "../hooks/LenisProvider";
import { BRAND, NAV_LINKS } from "../data/content";
import "./Navbar.scss";

export function Navbar() {
  const scope = useGsapContext((s) => initNavbarScroll(s));
  const lenis = useLenis();

  const handleNav = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target && lenis) {
      lenis.scrollTo(target, { duration: 1.4 });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="navbar" ref={scope}>
      <a className="navbar__brand" href="#top" onClick={(e) => handleNav(e, "#top")} data-cursor="TOP">
        {BRAND.name}
      </a>
      <nav className="navbar__links">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="navbar__link"
            onClick={(e) => handleNav(e, link.href)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

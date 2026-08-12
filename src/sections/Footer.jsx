import { useGsapContext } from "../hooks/useGsapContext";
import { initFooterReveal } from "../animations/globalAnimations";
import { BRAND, NAV_LINKS } from "../data/content";
import "./Footer.scss";

export function Footer() {
  const scope = useGsapContext((s) => initFooterReveal(s));

  return (
    <footer className="footer" id="footer" ref={scope}>
      <div className="footer__brand">
        <h3>{BRAND.name}</h3>
        <p>
          {BRAND.tagline[0]}
          <br />
          {BRAND.tagline[1]}
        </p>
      </div>

      <nav className="footer__links">
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <p className="footer__meta">© {new Date().getFullYear()} NOIR Specialty Coffee</p>
    </footer>
  );
}

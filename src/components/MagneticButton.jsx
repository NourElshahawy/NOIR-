import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useIsMobile } from "../hooks/useIsMobile";
import "./MagneticButton.scss";

export function MagneticButton({ as: Tag = "button", children, className = "", ...props }) {
  const btnRef = useRef(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return undefined;
    const el = btnRef.current;
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      x(relX * 0.35);
      y(relY * 0.5);
    };
    const onLeave = () => {
      x(0);
      y(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [isMobile]);

  return (
    <Tag className={`magnetic-btn ${className}`} ref={btnRef} data-cursor="" {...props}>
      <span className="magnetic-btn__label">{children}</span>
    </Tag>
  );
}

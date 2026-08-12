import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useIsMobile } from "../hooks/useIsMobile";
import "./CustomCursor.scss";

export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return undefined;
    const dot = dotRef.current;
    const ring = ringRef.current;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (e) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const interactiveSelector = "a, button, [data-cursor]";

    const onOver = (e) => {
      if (e.target.closest?.(interactiveSelector)) {
        ring.classList.add("is-active");
        const label = e.target.closest(interactiveSelector).dataset.cursor;
        ring.textContent = label || "";
      }
    };
    const onOut = (e) => {
      if (e.target.closest?.(interactiveSelector)) {
        ring.classList.remove("is-active");
        ring.textContent = "";
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.body.classList.add("has-custom-cursor");

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div className="custom-cursor__dot" ref={dotRef} />
      <div className="custom-cursor__ring" ref={ringRef} />
    </div>
  );
}

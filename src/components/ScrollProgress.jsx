import { useGsapContext } from "../hooks/useGsapContext";
import { initScrollProgress } from "../animations/globalAnimations";
import "./ScrollProgress.scss";

export function ScrollProgress() {
  const scope = useGsapContext((s) => initScrollProgress(s));
  return (
    <div className="scroll-progress">
      <div className="scroll-progress__bar" ref={scope} />
    </div>
  );
}

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

// Runs `setup(scopeRef)` inside a gsap.context scoped to the returned ref.
// Every tween / ScrollTrigger created inside setup is automatically
// reverted and killed on unmount — no manual ScrollTrigger bookkeeping.
export function useGsapContext(setup, deps = []) {
  const scope = useRef(null);

  useLayoutEffect(() => {
    if (!scope.current) return undefined;
    let cleanup;
    const ctx = gsap.context(() => {
      cleanup = setup(scope);
    }, scope);
    return () => {
      if (typeof cleanup === "function") cleanup();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scope;
}

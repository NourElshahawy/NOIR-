import { useEffect, useRef } from "react";
import { setVeilEl } from "../animations/sceneVeil";
import "./SceneVeil.scss";

export function SceneVeil() {
  const ref = useRef(null);

  useEffect(() => {
    setVeilEl(ref.current);
    return () => setVeilEl(null);
  }, []);

  return <div className="scene-veil" ref={ref} aria-hidden="true" />;
}

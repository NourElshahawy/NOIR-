import { useEffect, useState } from "react";
import { LenisProvider, useLenis } from "./hooks/LenisProvider";
import { Preloader } from "./components/Preloader";
import { CustomCursor } from "./components/CustomCursor";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { SceneVeil } from "./components/SceneVeil";
import { Hero } from "./sections/Hero";
import { Beans } from "./sections/Beans";
import { Roast } from "./sections/Roast";
import { Grind } from "./sections/Grind";
import { Brew } from "./sections/Brew";
import { Taste } from "./sections/Taste";
import { FinalCTA } from "./sections/FinalCTA";
import { MenuPreview } from "./sections/MenuPreview";
import { Footer } from "./sections/Footer";

function Experience() {
  const [introDone, setIntroDone] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (introDone) {
      lenis.start();
      document.documentElement.style.overflow = "";
    } else {
      lenis.stop();
      document.documentElement.style.overflow = "hidden";
    }
  }, [introDone, lenis]);

  return (
    <>
      {!introDone && <Preloader onComplete={() => setIntroDone(true)} />}
      <CustomCursor />
      <ScrollProgress />
      <SceneVeil />
      <Navbar />
      <main>
        <Hero active={introDone} />
        <Beans />
        <Roast />
        <Grind />
        <Brew />
        <Taste />
        <FinalCTA />
        <MenuPreview />
        <Footer />
      </main>
    </>
  );
}

export default function App() {
  return (
    <LenisProvider>
      <Experience />
    </LenisProvider>
  );
}

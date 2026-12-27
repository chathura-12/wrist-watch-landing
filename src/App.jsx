import { ActiveIndexProvider } from "./components/ActiveIndexContext";
import LoadingScreen from "./components/LoadingScreen";
import MotionCanvas from "./components/MotionCanvas";
import Hero from "./components/Hero";
import SceneOverlay from "./components/SceneOverlay";
import ArticleView from "./components/ArticleView";
import VerticalLine from "./components/VerticalLine";
import SpecHighlight from "./components/SpecHighlight";
import Features from "./components/Features";
import Footer from "./components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ReactLenis } from "lenis/react";
import { useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

function App() {
  const containerRef = useRef(null);
  const lenisRef = useRef(null);

  const [isLoaded, setIsLoaded] = useState(false)

  useGSAP(
    () => {
      function update(time) {
        lenisRef.current?.lenis?.raf(time * 1000);
      }

      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);

      const fadeTexts = gsap.utils.toArray(".fade-type");
      fadeTexts.forEach((text) => {
        const maskProgress = { value: 100 };

        gsap.to(maskProgress, {
          value: -20,
          ease: "none",
          scrollTrigger: {
            trigger: text,
            start: "top 20%",
            end: "bottom top",
            scrub: 1,
          },
          onUpdate: () => {
            const stop = maskProgress.value;
            const mask = `linear-gradient(0deg, black ${stop - 20}%, transparent ${stop + 20}%)`;
            text.style.maskImage = mask;
            text.style.webkitMaskImage = mask;
          },
        });
      });

      let isMounted = true;
      document.fonts.ready.then(() => {
        if (isMounted) {
          ScrollTrigger.refresh();
        }
      });

      return () => {
        isMounted = false;
        gsap.ticker.remove(update);
      };
    },
    { scope: containerRef }
  );

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{ autoRaf: false, lerp: 0.1, duration: 1.2 }}
    >
      <main ref={containerRef}>
        <ActiveIndexProvider>
          <LoadingScreen onFinished={() => setIsLoaded(true)}/>
          <MotionCanvas />
          <Hero />
          <SceneOverlay isLoaded={isLoaded}/>
          <ArticleView />
          <VerticalLine />
          <SpecHighlight />
          <Features />
          <Footer />
        </ActiveIndexProvider>
      </main>
    </ReactLenis>
  );
}

export default App;

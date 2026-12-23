import { ActiveIndexProvider } from "./components/ActiveIndexContext";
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
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

function App() {
  const containerRef = useRef()

  useGSAP(() => {
    const fadeTexts = gsap.utils.toArray(".fade-type");

    fadeTexts.forEach((text) => {
      const maskProgress = { value: 100 };

      gsap.to(maskProgress, {
        value: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: text,
          start: 'top 20%',
          end: 'bottom top',
          scrub: 1,
        },
        onUpdate: () => {
          const stop = maskProgress.value;
          const mask = `linear-gradient(0deg, black ${stop - 20}%, transparent ${stop + 20}%)`;
          text.style.maskImage = mask;
          text.style.webkitMaskImage = mask;
        }
      })
    })

    let isMounted = true;
    document.fonts.ready.then(() => {
      if (isMounted) {
        ScrollTrigger.refresh();
      }
    });
    return () => {
      isMounted = false;
    };
  }, {scope: containerRef})
  return (
    <>
      <main ref={containerRef}>
        <ActiveIndexProvider>
          <MotionCanvas />
          <Hero />
          <SceneOverlay />
          <ArticleView />
          <VerticalLine />
          <SpecHighlight />
          <Features />
          <Footer />
        </ActiveIndexProvider>
      </main>
    </>
  )
}

export default App

import Watch from "./components/Watch";
import Hero from "./components/Hero";
import ArticleView from "./components/ArticleView";
import VerticalLine from "./components/VerticalLine";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText)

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
  }, {scope: containerRef})
  return (
    <>
      <main ref={containerRef}>
        <Watch />
        <Hero />
        <ArticleView />
        <VerticalLine />
      </main>
    </>
  )
}

export default App

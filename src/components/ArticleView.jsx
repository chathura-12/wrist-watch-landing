import { useGSAP } from "@gsap/react"
import gsap from 'gsap';
import "../styles/ArticleView.css"
import { useRef } from "react"


const ArticleView = () => {
  const articleRef = useRef(null)
  useGSAP(() => {
    const changeTypes = gsap.utils.toArray(".change-type")
    const fadeTypes = gsap.utils.toArray(".fade-type")

    changeTypes.forEach((type, index) => {
      const restColor = index % 2 === 0 ? '#BCBCBC' : 'white';

      gsap.set(type, {color: 'white'});

      const timeline = gsap.timeline({
        defaults: {ease: 'none'},
        scrollTrigger: {
          trigger: type,
          start: 'top 85%',
          end: 'bottom 10%',
          scrub: 1,
        }
      })

      timeline.to(type, {color : '#A0A0A0', duration: 1})
              .to(type, {color : 'black', duration: 1})
              .to(type, {color : 'black', duration: 1.5})
              .to(type, {color: '#BCBCBC', duration : 1})
              .to(type, {color: restColor, duration : 1})
    })
  }, {scope: articleRef})
  return (
    <section ref={articleRef} id="artcleView" className="layout-wrapper">
        <div className="big-text">
            <h2 className="change-type">ALPHA-60P</h2>
            <h2 className="change-type">THE</h2>
            <h2 className="change-type">TIMELESS</h2>
            <h2 className="change-type">AUTOMATIC</h2>
            <h2 className="change-type">60MM</h2>
            <h2 className="change-type">WATCH /</h2>
        </div>
        <div className="artcleView-contents">
          <div className="content fade-type">
            <p className="title">Chronograph</p>
            <p className="caption">A contemporary interpretation of the chronograph,
            combining precision engineering with refined aesthetics.
            Designed to capture every moment with accuracy and elegance.</p>
          </div>
          <div className="content fade-type">
            <p className="title">Automatic Movement</p>
            <p className="caption">Powered by a high-performance automatic calibre,
            delivering reliable precision and a smooth,
            continuous motion visible through every detail of the dial.</p>
          </div>
        </div>
    </section>
  )
}

export default ArticleView
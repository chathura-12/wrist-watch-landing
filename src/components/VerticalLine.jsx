import { useGSAP } from "@gsap/react"
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import "../styles/VerticalLine.css"
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const VerticalLine = () => {
  const verticalRef = useRef(null)

  const isMobile = useMediaQuery({ query: '(max-width: 480px)'})
  const isTablet = useMediaQuery({ query: '(max-width: 768px)'})
  const isSLaptop = useMediaQuery({ query: '(max-width: 1024px)'})

  const endPoint = isMobile ? 1000 : isTablet ? 1600 : isSLaptop ? 2000 : 2400
  const yDis = isTablet ? 200 : 400

  useGSAP(() => {
    const split = SplitText.create(".split-type", {
      type: "chars"
    });

    gsap.to(split.chars, {
      x: (index) => (index % 2 !== 0 ? -yDis : yDis),
      y: 300,
      opacity: 0,
      ease: 'power4.in',
      stagger: {
        each: 0.04,
        from: "end"
      },
      scrollTrigger:{
        trigger:verticalRef.current,
        start:"top 10%",
        end:`+=${endPoint}`,
        scrub: 4,
      }
    })
  }, {scope: verticalRef, dependencies: [endPoint, yDis], revertOnUpdate: true })
  return (
    <section ref={verticalRef} id='vertical-line' className="layout-wrapper">
      <div className="title-holder">
        <div className="main-title">
          <span className="split-type">ALPHA</span>
          <span className="split-type">60P</span>
          <span>ALPHA</span>
          <span>60P</span>
        </div>
      </div>
    </section>
  )
}

export default VerticalLine
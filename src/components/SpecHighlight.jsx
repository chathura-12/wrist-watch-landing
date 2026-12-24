import '../styles/SpecHighlight.css';
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';

const SpecHighlight = () => {
    const specContainerRef = useRef(null)
    const fadeOutRef = useRef(null)
    const contentRef = useRef(null)
    const emptyRef = useRef(null)

    useGSAP(() => {
        const changeClrTexts = gsap.utils.toArray('.clr-change');

        gsap.to(emptyRef.current, {
            scrollTrigger: {
                trigger:emptyRef.current,
                start: 'top top',
                end: '+=1000',
                pin: true,
                pinSpacing: true
            }
        })

        gsap.set(fadeOutRef.current, {opacity: 0})
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: fadeOutRef.current,
                start: 'top top',
                end: '+=4500',
                pin: fadeOutRef.current,
                pinSpacing: true,
                scrub: 1,
            },
        });

        tl.to(fadeOutRef.current, { opacity: 1, duration: 1 })
          .to(fadeOutRef.current, { opacity: 1, duration: 1 })
          .to(fadeOutRef.current, { opacity: 0, duration: 1 });

        changeClrTexts.forEach((text) => {
            gsap.set(text,{color: 'gray'})
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: text,
                    start: 'top 90%',
                    end: 'top 20%',
                    scrub: 1,
                },
            });

            timeline.to(text, { color: 'white', duration: 0.2 })
                .to(text, { color: 'white', duration: 0.7 })
                .to(text, { color: 'gray', duration: 0.1 });
        });

    }, {scope:specContainerRef})
  return (
    <section ref={specContainerRef} id='spec-highlight' className='layout-wrapper'>
        <div ref={emptyRef} className='empty-screen'/>
        <section className='section-heart'>
            <div ref={fadeOutRef} className='heart-content'>
                <div className="heart-title">
                    <h3 className='s-text-gray'>Mechanical</h3>
                    <h3>Heart</h3>
                </div>
                <div className="s-contents">
                    <div className="s-content">
                        <p className='s-text-gray'>Automatic Movement</p>
                        <p>The movement regulates the balance wheel for consistent and precise timing</p>
                    </div>
                    <div className="s-content">
                        <p className='s-text-gray'>Diameter</p>
                        <p>60mm</p>
                    </div>
                </div>
            </div>
        </section>
        <section ref={contentRef} className="section-contents-spec">
            <div className="big-letters">
                <h2 className='clr-change'>ALPHA-60P</h2>
                <h2 className='clr-change'>The</h2>
                <h2 className='clr-change'>/ highly</h2>
                <h2 className='clr-change'>precise</h2>
                <h2 className='clr-change'>automatic</h2>
                <h2 className='clr-change'>movement</h2>
            </div>
            <div className="s-contents details">
                <div className="s-content fade-type">
                    <p className='s-text-gray'>Self-Winding Movement</p>
                    <p>The movement regulates the balance wheel for consistent and precise timing.</p>
                </div>
                <div className="s-content fade-type">
                    <p className='s-text-gray'>Reliability</p>
                    <p>Built to maintain steady performance in a variety of conditions.</p>
                </div>
            </div>
        </section>
    </section>
  )
}

export default SpecHighlight
import '../styles/Feature.css';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Features = () => {
  const featureContainerRef = useRef(null);
  const pinWrapperRef = useRef(null)
  const feature_1Ref = useRef(null);
  const feature_2Ref = useRef(null);
  const feature_3Ref = useRef(null);

  useGSAP(() => {
    const changeClrTexts = gsap.utils.toArray('.clr-change');

    const features = [
      feature_1Ref.current,
      feature_2Ref.current,
      feature_3Ref.current,
    ];

    gsap.set(features, { autoAlpha: 0 });

    const pinTimeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: pinWrapperRef.current,
        start: 'top top',
        end: '+=12000',
        pin: true,
        pinSpacing: true,
        scrub: 1,
      },
    });

    features.forEach((feature) => {
      pinTimeline
        .to(feature, { autoAlpha: 1, duration: 0.5 })
        .to(feature, { autoAlpha: 0, duration: 0.5 }, '+=1');
    });

    changeClrTexts.forEach((text) => {
      gsap.set(text,{color: 'gray'})
      const timeline = gsap.timeline({
          scrollTrigger: {
              trigger: text,
              start: 'top 80%',
              end: 'top 20%',
              scrub: 1,
          },
      });

      timeline.to(text, { color: 'black', duration: 0.2 })
          .to(text, { color: 'black', duration: 0.7 })
          .to(text, { color: 'gray', duration: 0.1 });
    });

  }, {scope: featureContainerRef})
  return (
    <section ref={featureContainerRef} id='features' className='layout-wrapper'>
        <div ref={pinWrapperRef} className="pin-stage">
          <section ref={feature_1Ref} className='feature-1'>
              <div className="f-title">
                <span>Elegant</span>
                <span>contours</span>
              </div>
              <p className='f-des'>The subtly curved dial and beveled edges highlight the
              craftsmanship and create a refined visual depth</p>
          </section>
          <section ref={feature_2Ref} className="feature-2">
            <div className='f-2-content'>
              <p className='f-2-text-gray'>Refined Dial</p>
              <p>A clean, elegant dial designed for readability and timeless appeal</p>
            </div>
            <div className='f-2-content'>
              <p className='f-2-text-gray'>Polished Hands</p>
              <p>Sleek hour and minute hands glide smoothly, complementing the overall design</p>
            </div>
            <div className='f-2-content'>
              <p className='f-2-text-gray'>Premium Bezel</p>
              <p>The bezel adds depth and sophistication, highlighting the watch’s contours and finish</p>
            </div>
          </section>
          <section ref={feature_3Ref} className='feature-3'>
            <div className="f-title">
              <span>SLIM</span>
              <span>Profile</span>
            </div>
            <p className='f-des'>The side view highlights the sleek,
            refined silhouette of the case, with gently curved edges and
            a perfectly polished finish</p>
          </section>
        </div>
        <section className="feature-4">
          <div className="big-text">
            <h2 className='clr-change'>Alpha-60p</h2>
            <h2 className='clr-change'>the</h2>
            <h2 className='clr-change'>timeless</h2>
            <h2 className='clr-change'>automatic</h2>
            <h2 className='clr-change'>60mm</h2>
            <h2 className='clr-change'>watch /</h2>
          </div>
          <div className="other-contents">
            <div className="content fade-type">
              <p>Classic Edition</p>
              <p>A timeless design combining elegance and precision for everyday wear.</p>
            </div>
            <div className="content fade-type">
              <p>Sport Chronograph</p>
              <p>Durable and dynamic, crafted for active lifestyles without compromising style</p>
            </div>
          </div>
        </section>
    </section>
  )
}

export default Features
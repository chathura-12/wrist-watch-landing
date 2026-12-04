import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from 'gsap'
import "../styles/DetailGallery.css"

const DetailGallery = () => {
    const galleryRef = useRef(null);
    const contentRef = useRef(null);

    useGSAP(() => {
        const fadeTypes = gsap.utils.toArray(".fade-in")
            gsap.set(fadeTypes, {opacity: 0})
            gsap.to(fadeTypes, {
                opacity: 1,
                ease: 'power1.out',
                stagger:0.1,
                scrollTrigger:{
                    trigger:'#vertical-line',
                    start: 'top bottom',
                    end:'center 80%',
                    toggleActions: "play reverse play reverse",
                }
        })
    }, [])

    return (
        <section ref={galleryRef} id="detail-gallery" className="layout-wrapper">
            <div ref={contentRef} className="gallery-contents">
                <div className="content fade-in">
                    <p className="title">Case & Finishes</p>
                    <p className="caption">
                    Crafted with meticulous attention to detail, the case alternates between polished and satin-brushed surfaces,
                    creating subtle contrasts that enhance its presence and reflect light with precision.
                    </p>
                </div>
                <div className="content fade-in">
                    <p className="title">Dial & Complications</p>
                    <p className="caption">
                    The dial reveals a layered composition with refined textures and carefully balanced subdials.
                    Each element is designed to ensure clarity, depth, and a distinctive visual identity.
                    </p>
                </div>
            </div>
            <div className="gallery-text fade-in">
                <div className="text-holder">
                    <h3>ALPHA</h3>
                    <h3>-60P</h3>
                </div>
            </div>
        </section>
    )
}

export default DetailGallery
import { useRef, useState, useEffect } from 'react'
import '../styles/LoadingScreen.css'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useProgress } from "@react-three/drei";

const LoadingScreen = ({onFinished}) => {
  const { progress,active } = useProgress()

  const containerRef = useRef(null)
  const circleRef = useRef(null);
  const [isUnmounted, setIsUnmounted] = useState(false);

  const angle = useRef({ value: 0 });
  const hasFinished = useRef(false);

  useEffect(() => {
    if (!isUnmounted) {
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isUnmounted]);

  useGSAP(() => {
    gsap.to(angle.current, {
      value: progress * 3.6,
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
      onUpdate: () => {
        if (circleRef.current) {
          const currentAngle = angle.current.value;
          circleRef.current.style.background = `conic-gradient(#a8a8a8 0deg ${currentAngle}deg, #dbdbdb ${currentAngle}deg 360deg)`;
        }
      },
    })

    if (!active && progress === 100 && !hasFinished.current) {
      hasFinished.current = true;

      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        ease: "power2.inOut",
        onStart: () => {
          onFinished();
        },
        onComplete: () => {
          setIsUnmounted(true);
        },
      });
    }

  }, { dependencies: [progress, active], scope: containerRef })

  if (isUnmounted) return null;

  return (
    <section ref={containerRef} id='loading'>
      <div className="loading-circle" ref={circleRef}>
        <div className="circle-2">
          <p><span className='txt-gray'>Now </span>Loading</p>
        </div>
      </div>
    </section>
  )
}

export default LoadingScreen
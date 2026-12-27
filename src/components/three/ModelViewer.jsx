import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from 'three'
import Watch from "../models/Watch";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";
import { useProgress } from "@react-three/drei";


const ModelViewer = ({isLoaded}) => {
  const meshRef = useRef(null)
  const modelRef = useRef(null)
  const lookRef = useRef(0.008)
  const isActive = useRef(true)

  const { progress } = useProgress()

  const isSmallLaptop = useMediaQuery({ query: '(max-width: 1024px)'})

  const size = isSmallLaptop ? 2.5 : 3

  useGSAP(() => {
  if (!isLoaded || !modelRef.current) return;

  gsap.set(modelRef.current.position, { x: -2, y: -3, z: 2 });
  gsap.set(modelRef.current.rotation, { x: Math.PI / 2 });

  const tl_pageStart = gsap.timeline({
    delay: 0.2, // Lets GPU finish compiling shaders before frame 1 plays
    defaults: { ease: 'power3.out', duration: 1.2 },
  });

  tl_pageStart
    .to(modelRef.current.position, { x: 0, y: 0, z: 0 }, 0)
    .to(modelRef.current.rotation, { x: 0 }, 0);
}, { dependencies: [isLoaded] });


  useGSAP(() => {
    ScrollTrigger.create({
      trigger: '#artcleView',
      start: 'top 80%',
      end: 'bottom center',
      onEnter: () => {
        isActive.current = false;
        gsap.to(meshRef.current.rotation, {
          x: 0,
          y: 0,
          z: 0,
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      },
      onLeaveBack: () => {
        isActive.current = true
      }
    });
  }, []);


  useFrame((state) => {
    if(!meshRef.current || !isActive.current) return;

    const targetRotationY = state.pointer.x * 0.8;
    const targetRotationX = -state.pointer.y * 0.8;

    meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotationY,
        lookRef.current
    )

    meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotationX,
        lookRef.current
    )
  })

  return (
    <group>
      <group ref={modelRef} >
        <Watch ref={meshRef} scale={size}/>
      </group>
    </group>
  )
}

export default ModelViewer
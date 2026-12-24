import { useFrame } from "@react-three/fiber";
import { Text, Line } from '@react-three/drei';
import { useRef } from "react";
import * as THREE from 'three'
import Watch from "../models/Watch";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

const ModelViewer = () => {
  const meshRef = useRef(null)
  const lookRef = useRef(0.008)
  const isActive = useRef(true)

  const isTablet = useMediaQuery({ query: '(max-width: 768px)'})

  const size = isTablet ? 2.5 : 3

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
  });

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
      <Watch ref={meshRef} scale={size}/>
    </group>
  )
}

export default ModelViewer
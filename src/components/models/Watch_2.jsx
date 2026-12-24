import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useGLTF, Html, Line } from '@react-three/drei';
import { useRef } from 'react';

function Callout({ anchor = [0, 0, 0], offset = [0.25, 0.25, 0.1], label, visible }) {
  if (!visible) return null;

  return (
    <group>
      <Line points={[anchor, offset]} color="white" lineWidth={1.5} />
      <mesh position={anchor}>
        <sphereGeometry args={[0.006, 16, 16]} />
        <meshBasicMaterial color="white" />
      </mesh>
      <Html position={offset} center>
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.88)',
            color: 'white',
            padding: '5px 10px',
            borderRadius: '4px',
            border: '1px solid rgba(255, 255, 255, 0.35)',
            fontSize: '12px',
            fontFamily: 'sans-serif',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
          }}
        >
          {label}
        </div>
      </Html>
    </group>
  );
}

export  default function Watch_2(props) {
  const { nodes, materials } = useGLTF('/models/Watch.glb')

  const canHover = useRef(false)
  const hoveredPart = useRef(null)

  const innerRef = useRef(null)
  const outerRef = useRef(null)
  const caseRef = useRef(null);
  const crownRef = useRef(null);
  const crystalRef = useRef(null);
  const braceletRef = useRef(null);
  const handsRef = useRef(null)
  const dialRef = useRef(null)

  useGSAP(() => {
    if(!innerRef.current || !outerRef.current ||!caseRef.current || !crownRef.current || !crystalRef.current
    || !braceletRef.current || !handsRef.current || !dialRef.current) return;

    crystalRef.current.material.transparent = true
    crownRef.current.children.map((child) => {
      child.material = child.material.clone()
      child.material.transparent = true
    })
    braceletRef.current.children.map((child) => {
      child.material = child.material.clone()
      child.material.transparent = true
    })

    const innerPositions = innerRef.current.children.map((child) => child.position)
    const outerPositions = outerRef.current.children.map((child) => child.position)
    const crownPositions = crownRef.current.children.map((child) => child.position)
    const handsPositions = handsRef.current.children.map((child) => child.position)
    const braceletMaterials = braceletRef.current.children.map((child) => child.material)
    const crownMaterials  = crownRef.current.children.map((child) => child.material)

    const timeline = gsap.timeline({
      defaults: {ease: 'none'},
      scrollTrigger: {
        trigger: '#vertical-line',
        start: '60% top',
        end: '+=600',
        scrub: 2,
        markers: true,
        onUpdate: (self) => {
          canHover.current = self.progress >= 0.5;
          if (!canHover.current && hoveredPart.current) {
            document.body.style.cursor = 'auto';
            gsap.to(hoveredPart.current.rotation, {
              y: 0,
              duration: 1,
              ease: 'power2.out',
              overwrite: true
            });
            hoveredPart.current = null;
          }
        }
      }
    })
    timeline.to(crystalRef.current.position, {z : 4}, 0)
            .to(braceletRef.current.position, {z : -4}, 0)
            .to(crownPositions, {x : (index) => index % 2 === 0 ? 0.4 : -0.4}, 0)
            .to(innerPositions, {
              z: (index) => 0.8 - index * 0.4}, 0)
            .to(outerRef.current.position, {z: -0.5}, 0)
            .to(crystalRef.current.material, {opacity: 0, duration: 0.4}, 0)
            .to(braceletMaterials, {opacity: 0, duration: 0.4}, 0)
            .to(crownMaterials, {opacity: 0, duration: 0.4}, 0)
  }, [])

  const getExplodeTargets = (group) => {
    const items = [];
    if (!group || typeof group.traverse !== 'function') return items;

    group.traverse((child) => {
      if (child.name === 'explode') {
        if (child.userData.initialZ === undefined) {
          child.userData.initialZ = child.position.z;
        }
        items.push({ pos: child.position, initialZ: child.userData.initialZ });
      }
    });

    return items;
  };

  const handlePointerOver = (e) => {
    if(!canHover.current) return;
    e.stopPropagation();
    hoveredPart.current = e.eventObject;
    document.body.style.cursor = 'pointer'
    gsap.to(e.eventObject.rotation, {
      y: Math.PI / 9,
      duration: 1,
      ease: 'power2.out',
      overwrite: true
    });
  }

  
  const handlePointerOut = (e) => {
    e.stopPropagation();
    if (hoveredPart.current === e.eventObject) {
      hoveredPart.current = null
      document.body.style.cursor = 'auto'
      gsap.to(e.eventObject.rotation, {
        y: 0,
        duration: 1,
        ease: 'power2.out',
        overwrite: true
      });
    }
  }
  return (
    <group {...props} dispose={null}>
      <group ref={innerRef}>
        <group
          onPointerOver={handlePointerOver} onPointerOut={handlePointerOut}>
          <mesh
            name='explode'
            geometry={nodes.bezel.geometry}
            material={materials.bezel}
            position={[0.01, 0, 0.322]}/>
          <mesh
            name='explode'
            geometry={nodes.protectedCover.geometry}
            material={materials.secondaryMetalBrushed}
            position={[0.01, 0, 0.315]}/>
        </group>
        <group ref={dialRef}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}>
          <group ref={handsRef}>
            <group position={[0.082, 0.065, 0.32]}>
              <mesh geometry={nodes.minuteHand_1.geometry} material={materials.hands} />
              <mesh geometry={nodes.minuteHand_2.geometry} material={materials.hands2} />
            </group>
            <group position={[0.01, 0, 0.319]}>
              <mesh geometry={nodes.hourHand_1.geometry} material={materials.hands} />
              <mesh geometry={nodes.hourHand_2.geometry} material={materials.hands2} />
            </group>
            <group position={[0.01, 0, 0.33]}>
              <mesh geometry={nodes.secondHand_1.geometry} material={materials.hands} />
              <mesh geometry={nodes.secondHand_2.geometry} material={materials.hands2} />
              <mesh geometry={nodes.secondHand_3.geometry} material={materials.redPart} />
            </group>
            <mesh geometry={nodes.handsHolder.geometry} material={materials.primaryMetalBrushed} position={[0.01, 0, 0.325]} />
          </group>
          <group>
            <mesh geometry={nodes.dial.geometry} material={materials.dial} position={[0.01, 0, 0.315]} />
            <mesh geometry={nodes.quaterNums.geometry} material={materials.hands2} />
            <mesh geometry={nodes.numbers.geometry} material={materials.hands2} />  
          </group>
          <Callout
            visible={true}
            anchor={[0.01, -0.14, 0.325]}
            offset={[-0.28, -0.25, 0.38]}
            label="Dial & Hands"
          />
        </group>
      </group>
      <group ref={outerRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}>
        <mesh
          name='explode'
          geometry={nodes.backMetalCover.geometry} material={materials.secondaryMetalBrushed}
          position={[0.01, 0, 0.237]}/>
        <mesh
          name='explode'
          geometry={nodes.backCase.geometry} material={materials.primaryMetalBrushed}
          position={[0.01, 0, 0.243]} />
      </group>
      <group ref={caseRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}>
        <mesh  geometry={nodes['case'].geometry} material={materials.primaryMetalBrushed} position={[0.014, 0, 0.277]} />
        <mesh geometry={nodes.StrapAttachingPortion_1.geometry} material={materials.primaryMetalBrushed} />
        <mesh geometry={nodes.StrapAttachingPortion_2.geometry} material={materials.secondaryMetalBrushed} />
      </group>
      <group ref={crownRef}>
        <mesh geometry={nodes.crown.geometry} material={materials.primaryMetalBrushed} />
        <mesh geometry={nodes.sideCrown.geometry} material={materials.primaryMetalBrushed} />
      </group>
      <mesh ref={crystalRef} geometry={nodes.crystal.geometry} material={materials.glass} position={[0.01, 0, 0.339]} />
      <group ref={braceletRef}>
        <mesh geometry={nodes.bracelet_1.geometry} material={materials.primaryMetalBrushed} />
        <mesh geometry={nodes.bracelet_2.geometry} material={materials.secondaryMetalBrushed} />  
      </group>
    </group>
  )
}

            // .to(handsPositions, {
            //   z: (index) => (0.14 + index * 0.02)}, 0)

useGLTF.preload('/models/Watch.glb')

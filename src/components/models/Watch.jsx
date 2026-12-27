import { useGLTF, Text, Line } from '@react-three/drei';
import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { useActiveIndex } from '../ActiveIndexContext';
import { useMediaQuery } from "react-responsive";

const colorThemes = [
  { primary: '#D1D5DB', secondary: '#FFFFFF' },
  { primary: '#434141', secondary: '#575555' },
  { primary: '#DEB9A3', secondary: '#E9CBBE' },
  { primary: '#D4AF37', secondary: '#FFDF6D' },
];

const activeTheme = {
  primary: '#D1D5DB',
  secondary: '#000000',
};

export default function Watch(props) {
  const { nodes, materials } = useGLTF('/models/Watch.glb');

  const index = useActiveIndex();
  const activeColor = colorThemes[index] || activeTheme;

  const innerRef = useRef(null);
  const backRef = useRef(null);

  const watchRef = useRef(null);
  const group_1Ref = useRef(null);
  const group_2Ref = useRef(null);
  const groupRef = useRef(null);

  const specLayerRefs = useRef([]);
  const calloutOpacity = useRef({ value: 0 });

  useEffect(() => {
    if (!materials.primaryMetalBrushed || !materials.secondaryMetalBrushed) return;

    materials.primaryMetalBrushed.color.set(activeColor.primary);
    materials.secondaryMetalBrushed.color.set(activeColor.secondary);

    backRef.current?.traverse((child) => {
      if (child.isMesh && child.material) {
        if (child.material.name === materials.primaryMetalBrushed.name) {
          child.material.color.set(activeColor.primary);
        } else if (child.material.name === materials.secondaryMetalBrushed.name) {
          child.material.color.set(activeColor.secondary);
        }
      }
    });
  }, [activeColor, materials]);

  useGSAP(() => {
    if (!watchRef.current || !groupRef.current || !innerRef.current || !backRef.current) return;

    const section_article = document.getElementById('artcleView');
    const vertical_line = document.getElementById('vertical-line');
    const spec_highlight = document.getElementById('spec-highlight');
    const heart_section = document.querySelector('.section-heart');
    const spec_content = document.querySelector('.section-contents-spec');
    const pinStage = document.querySelector('.pin-stage');

    const backMaterials = [];

    backRef.current.traverse((child) => {
      if (child.isMesh && child.material) {
        const clonedMaterial = child.material.clone();
        clonedMaterial.name = child.material.name;
        clonedMaterial.transparent = true;
        clonedMaterial.opacity = 1;
        clonedMaterial.needsUpdate = true;
        child.material = clonedMaterial;

        backMaterials.push(clonedMaterial);
      }
    });

    if (!section_article || !vertical_line || !spec_highlight) return;

    const groupPositions = group_2Ref.current.children.map((child) => child.position);
    const innerPositions = innerRef.current.children.map((child) => child.position);
    const specPositions = specLayerRefs.current.map((child) => child.position);

    const tl_article = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section_article,
        start: 'top 90%',
        end: 'bottom 20%',
        scrub: 1,
      },
    });

    tl_article
      .to(watchRef.current.rotation, { x: -Math.PI / 4, duration: 0.3 }, 0)
      .to(watchRef.current.rotation, { y: Math.PI * 2, duration: 1 }, 0)
      .to(watchRef.current.rotation, { x: 0, duration: 0.3 }, 0.6);


    const tl_fadeOut = gsap.timeline({
      defaults: {ease : 'none'},
      scrollTrigger: {
        trigger: spec_highlight,
        start: 'top bottom',
        end: '15% 50%',
        scrub:true,
      }
    })

    tl_fadeOut.to(calloutOpacity.current, { value: 1, duration: 0.2 }, 0)
              .to(calloutOpacity.current, { value: 0, duration: 0.2 }, 0.8)

    if (spec_content) {
      gsap.to(groupRef.current.rotation, {
        x: Math.PI / 4,
        ease: 'none',
        scrollTrigger: {
          trigger: spec_content,
          start: 'top bottom',
          end: 'center center',
          scrub: true,
        },
      });
    }

    const tl_mateFadeOut = gsap.timeline({
      defaults: {ease : 'none'},
      scrollTrigger: {
        trigger: vertical_line,
        start: '80% center',
        endTrigger: heart_section,
        end: '50% center',
        scrub:true,
      }
    })

    tl_mateFadeOut.to(backMaterials, { opacity: 0, duration: 0.05 }, 0)
                  .to(backMaterials, { opacity: 1, duration: 0.05}, 0.9)

    const match_media_1 = gsap.matchMedia();

    match_media_1.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { isDesktop } = context.conditions;

        gsap.set(groupPositions, { z: 0 });
        gsap.set(innerPositions, { z: 0 });
        gsap.set(specPositions, { z: 0 });
        gsap.set(groupRef.current.position, { x: 0, y: 0, z: 0 });
        gsap.set(groupRef.current.rotation, { x: 0, y: 0, z: 0 });
        gsap.set(group_1Ref.current.rotation, { x: 0, y: 0, z: 0 });
        gsap.set(groupPositions, {
          z: (index) => (index === 0 ? 0.289 : 0),
        });

        const tl_vertical_line = gsap.timeline({
          defaults: { ease: 'none', immediateRender: false},
          scrollTrigger: {
            trigger: vertical_line,
            start: 'top center',
            end: 'bottom center',
            scrub: 1,
          },
        });

        const innerPos = isDesktop ? [0.2, 0, -0.2, -0.5, -0.8] : [0, -0.1, -0.25, -0.4, -0.55];

        tl_vertical_line
          .to(groupRef.current.rotation, { y: -Math.PI / 2, duration: 0.6 }, 0)
          .to(
            groupPositions,
            {
              z: (index) => (index === 0 ? 3 : index === 2 ? -3 : 0),
              duration: 0.4,
            },
            0.6
          )
          .to(groupRef.current.position, { z: 0.5, duration: 0.3 }, 0.6)
          .to(
            innerPositions,
            {
              z: (index) => innerPos[index],
              duration: 0.4,
            },
            0.6
          )

        if (heart_section) {
          const tl_heart_section = gsap.timeline({
            defaults: { ease: 'none', immediateRender: false},
            scrollTrigger: {
              trigger: heart_section,
              start: 'top bottom',
              end: '+=4000',
              scrub: 1,
            },
          });

          const returnInnerPos = isDesktop ? [1.8, -0.13, 0.06, 0.36, 0.66] : [1.8, -0.03, 0.11, 0.26, 0.41];

          tl_heart_section
            .to(
              specPositions,
              {
                z: (index) => returnInnerPos[index],
                duration: 0.3,
              },
              0
            )
            .to(group_1Ref.current.rotation, { y: Math.PI / 2, duration: 0.3 }, 0.1)
            .to(group_2Ref.current.rotation, { x: -Math.PI / 4, duration: 0.4 }, 0.2)
            .to(groupRef.current.position, { z: 0.1, duration: 0.4 }, 0.2)
            .to(specPositions[0], { z: isDesktop ? -0.328 : -0.13, duration: 0.4 }, 0.5)
            .to(
              groupPositions,
              {
                z: (index) => [0.15, -0.01, -0.14][index],
                duration: 0.4,
              },
              0.5
            )
        }
      }
    );

    const match_media_2 = gsap.matchMedia();

    match_media_2.add(
      {
        isDesktop: '(min-width: 1024px)',
        isMobile: '(max-width: 1023px)',
      },
      (context) => {
        const { isDesktop } = context.conditions;

        if (pinStage) {
          const tl_feature_1 = gsap.timeline({
            defaults: { ease: 'none', immediateRender: false},
            scrollTrigger: {
              trigger: pinStage,
              start: 'top top',
              end: '+=12000',
              scrub: 1,
            },
          });

          tl_feature_1
            .to(watchRef.current.rotation, { x: -Math.PI / 3, duration: 2 }, 0)
            .to(watchRef.current.position, { z: isDesktop ? 0.5 : 0.2, y: -0.4, duration: 2 }, 0)
            .to(watchRef.current.position, { x: isDesktop ? 0.5 : 0.4, y: 0, duration: 2 }, 4)
            .to(watchRef.current.rotation, { x: 0, duration: 2 }, 4)
            .to(watchRef.current.position, { x: 0, y: isDesktop ? -0.5 : -0.65, duration: 2 }, 8)
            .to(watchRef.current.rotation, { x: -Math.PI / 1.5, z: Math.PI / 2, duration: 2 }, 8)
            .to(watchRef.current.rotation, { x: -Math.PI / 2, duration: 2 }, 12)
            .to(watchRef.current.position, { z: isDesktop ? 1.8 : 2, y: -0.4, duration: 2 }, 12);
        }
      }
    )

  });

  return (
    <group {...props} dispose={null}>
      <group ref={watchRef}>
        <group ref={groupRef}>
          <group ref={group_1Ref}>
            <group ref={group_2Ref}>
              <group position={[0, 0, 0.289]}>
                <mesh geometry={nodes.protectedCover_1.geometry} material={materials.secondaryMetalBrushed} />
                <mesh geometry={nodes.protectedCover_2.geometry} material={materials.bezel} />
              </group>
              <group ref={innerRef}>
                <group>
                  <group ref={(el) => (specLayerRefs.current[0] = el)}>
                    <mesh geometry={nodes.handsHolder.geometry} material={materials.hands} position={[0, 0, 0.296]} />
                    <group position={[-0.018, -0.022, 0.298]}>
                      <mesh geometry={nodes.secondHand_1.geometry} material={materials.hands} />
                      <mesh geometry={nodes.secondHand_2.geometry} material={materials.hands2} />
                      <mesh geometry={nodes.secondHand_3.geometry} material={materials.redPart} />
                    </group>
                    <group position={[0.051, 0.047, 0.293]}>
                      <mesh geometry={nodes.minuteHand_1.geometry} material={materials.hands} />
                      <mesh geometry={nodes.minuteHand_2.geometry} material={materials.hands2} />
                    </group>
                    <group position={[-0.038, 0.027, 0.291]}>
                      <mesh geometry={nodes.hourHand_1.geometry} material={materials.hands} />
                      <mesh geometry={nodes.hourHand_2.geometry} material={materials.hands2} />
                    </group>
                    <group position={[0, 0.003, 0.29]}>
                      <mesh geometry={nodes.dial_1.geometry} material={materials['Material.002']} />
                      <mesh geometry={nodes.dial_2.geometry} material={materials.hands2} />
                      <mesh geometry={nodes.dial_3.geometry} material={materials.hands} />
                    </group>
                  </group>
                  <Callout label="Dial" calloutOpacity={calloutOpacity} />
                </group>
                <group>
                  <group ref={(el) => (specLayerRefs.current[1] = el)}>
                    <mesh geometry={nodes.toubion_1.geometry} material={materials.metalColorSilver} position={[0.03, -0.045, 0.283]} />
                    <mesh geometry={nodes.toubion_2.geometry} material={materials.metalColorSilver} position={[0.022, -0.061, 0.281]} />
                    <group position={[-0.01, -0.061, 0.281]}>
                      <mesh geometry={nodes.toubion_3_1.geometry} material={materials.metalColorSilver} />
                      <mesh geometry={nodes.toubion_3_2.geometry} material={materials.capColor} />
                    </group>
                    <mesh geometry={nodes.toubion_4.geometry} material={materials.metalColorBronze} position={[0.047, -0.064, 0.272]} />
                    <mesh geometry={nodes.toubion_5.geometry} material={materials.metalColorSilver} position={[0.006, -0.06, 0.276]} />
                    <mesh geometry={nodes.toubion_6.geometry} material={materials.metalColorSilver} position={[0.022, -0.06, 0.273]} />
                    <mesh geometry={nodes.toubion_7.geometry} material={materials.metalColorBronze} position={[-0.033, -0.053, 0.273]} />
                    <group position={[-0.007, -0.055, 0.266]}>
                      <mesh geometry={nodes.toubion.geometry} material={materials.metalColorSilver} />
                      <mesh geometry={nodes.toubion.geometry} material={materials.capColor} />
                    </group>
                  </group>
                  <Callout
                    label="Tourbillon"
                    start={[0, -0.1, 0.22]}
                    end={[0, -0.5, 0.22]}
                    calloutOpacity={calloutOpacity}
                  />
                </group>
                <group>
                  <group ref={(el) => (specLayerRefs.current[2] = el)}>
                    <mesh geometry={nodes.mainPlate_1.geometry} material={materials.metalColorBronze} position={[-0.083, 0.048, 0.268]} />
                    <mesh geometry={nodes.mainPlate_2.geometry} material={materials.metalColorBronze} position={[-0.015, -0.111, 0.27]} />
                    <mesh geometry={nodes.mainPlate_3.geometry} material={materials.capColor} position={[0.082, -0.021, 0.263]} />
                    <mesh geometry={nodes.mainPlate_4.geometry} material={materials.capColor} position={[0.052, 0.056, 0.263]} />
                    <mesh geometry={nodes.mainPlate_5.geometry} material={materials.metalColorSilver} position={[-0.02, -0.009, 0.266]} />
                    <mesh geometry={nodes.mainPlate_6.geometry} material={materials.metalColorSilver} position={[0.098, 0.012, 0.264]} />
                    <mesh geometry={nodes.mainPlate_7.geometry} material={materials.metalColorSilver} position={[0.061, 0.077, 0.262]} />
                    <mesh geometry={nodes.mainPlate_8.geometry} material={materials.metalColorBronze} position={[0.103, -0.052, 0.261]} />
                    <mesh geometry={nodes.mainPlate_9.geometry} material={materials.metalColorSilver} position={[-0.003, -0.07, 0.265]} />
                    <mesh geometry={nodes.mainPlate_10.geometry} material={materials.metalColorSilver} position={[-0.076, -0.06, 0.263]} />
                    <mesh geometry={nodes.mainPlate_11.geometry} material={materials.metalColorSilver} position={[-0.088, 0.045, 0.251]} />
                    <mesh geometry={nodes.mainPlate_12.geometry} material={materials.MetalLihght} position={[0.046, -0.008, 0.259]} />
                  </group>
                  <Callout
                    start={[0, -0.1, 0.22]}
                    end={[0, -0.5, 0.22]}
                    label="Mainplate"
                    anchorY="110%"
                    calloutOpacity={calloutOpacity}
                  />
                </group>
                <group>
                  <group ref={(el) => (specLayerRefs.current[3] = el)}>
                    <mesh geometry={nodes.backPlate_1.geometry} material={materials.metalColorSilver} position={[0.035, 0.019, 0.253]} />
                    <group position={[-0.09, -0.051, 0.259]}>
                      <mesh geometry={nodes.backPlate_2_1.geometry} material={materials.primaryMetalBrushed} />
                      <mesh geometry={nodes.backPlate_2_2.geometry} material={materials.metalColorSilver} />
                    </group>
                    <mesh geometry={nodes.backPlate_3.geometry} material={materials.metalColorBronze} position={[0.001, 0.059, 0.248]} />
                    <mesh geometry={nodes.backPlate_4.geometry} material={materials.secondaryMetalBrushed} position={[-0.07, 0.004, 0.246]} />
                  </group>
                  <Callout anchorY="140%" label="Backplate" calloutOpacity={calloutOpacity} />
                </group>
                <group>
                  <group ref={(el) => (specLayerRefs.current[4] = el)}>
                    <mesh geometry={nodes.weight_1.geometry} material={materials.metalColorSilver} position={[-0.022, -0.064, 0.257]} />
                    <mesh geometry={nodes.weight_2.geometry} material={materials.metalColorSilver} position={[-0.043, -0.051, 0.255]} />
                    <mesh geometry={nodes.weight_3.geometry} material={materials.metalColorSilver} position={[-0.055, -0.026, 0.252]} />
                    <mesh geometry={nodes.weight_4.geometry} material={materials.metalColorSilver} position={[-0.009, -0.049, 0.251]} />
                    <mesh geometry={nodes.weight_5.geometry} material={materials.primaryMetalBrushed} position={[0.056, -0.032, 0.252]} />
                    <group position={[-0.002, -0.003, 0.248]}>
                      <mesh geometry={nodes.weight_6_1.geometry} material={materials.primaryMetalBrushed} />
                      <mesh geometry={nodes.weight_6_2.geometry} material={materials.capColor} />
                    </group>
                    <mesh geometry={nodes.weight_7.geometry} material={materials.primaryMetalBrushed} position={[0.002, -0.038, 0.244]} />
                  </group>
                  <Callout anchorY="160%" label="Weight" calloutOpacity={calloutOpacity} />
                </group>
              </group>
              <group ref={backRef}>
                <mesh geometry={nodes.crown.geometry} material={materials.primaryMetalBrushed} position={[0.253, 0.001, 0.262]} />
                <mesh geometry={nodes.sideCrown.geometry} material={materials.primaryMetalBrushed} position={[-0.216, 0.119, 0.265]} />
                <mesh geometry={nodes.case_1.geometry} material={materials.primaryMetalBrushed} />
                <mesh geometry={nodes.case_2.geometry} material={materials.secondaryMetalBrushed} />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload('/models/Watch.glb');

function Callout({
  start,
  end,
  label,
  fontSize = 0.03,
  color = '#7e7e7e',
  fontColor = 'black',
  textOffset = [0.04, 0, 0],
  anchorY = '100%',
  calloutOpacity,
}) {
  const lineRef = useRef(null);
  const textRef = useRef(null);

  useFrame(() => {
    const alpha = calloutOpacity.current.value;
    if (lineRef.current) lineRef.current.material.opacity = alpha;
    if (textRef.current) textRef.current.fillOpacity = alpha;
  });

  const isTablet = useMediaQuery({ query: '(max-width: 768px)' });

  const resolvedStart = start ?? (isTablet ? [0, -0.1, 0.3] : [0, -0.1, 0.2]);
  const resolvedEnd = end ?? (isTablet ? [0, -0.5, 0.3] : [0, -0.5, 0.2]);

  return (
    <group>
      <Line
        ref={lineRef}
        points={[resolvedStart, resolvedEnd]}
        color={color}
        lineWidth={0.8}
        transparent
        opacity={0}
      />
      <group position={resolvedEnd}>
        <Text
          ref={textRef}
          fillOpacity={0}
          position={textOffset}
          rotation={[0, Math.PI / 2, Math.PI / 2]}
          fontSize={fontSize}
          color={fontColor}
          anchorX="0%"
          anchorY={anchorY}
        >
          {label}
        </Text>
      </group>
    </group>
  );
}

"use client";

import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CarModel from "./CarModel";
import Lighting from "./Lighting";
import Environment from "./Environment";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CameraRigProps {
  carColor: string;
}

export default function CameraRig({ carColor }: CameraRigProps) {
  const { camera, scene } = useThree();
  const timelineRef = useRef<gsap.core.Timeline>(null);
  const carGroupRef = useRef<THREE.Group>(null);

  // Using a ref for the lookAt target so GSAP can animate it, 
  // and we apply it every frame.
  const lookAtTarget = useRef(new THREE.Vector3(0, 0.5, 0));

  useFrame(() => {
    camera.lookAt(lookAtTarget.current);
  });

  useEffect(() => {
    if (!document.getElementById("hero")) return;

    // Deep, premium jewel tones for aesthetic background transitions
    const bgColors = {
      hero: "#050505",     // Deep Space Black
      section2: "#240b36", // Rich Deep Violet / Purple
      section3: "#0b132b", // Deep Sapphire Blue
      section4: "#3b0918", // Deep Crimson / Ruby Red
      section5: "#0d2818", // Deep Emerald Green
      section6: "#050505", // Back to Deep Space Black
    };

    scene.background = new THREE.Color(bgColors.hero);

    // Proxy object for animating scene background color
    const colorProxy = { val: bgColors.hero };
    const onColorUpdate = () => {
      if (scene.background instanceof THREE.Color) {
        scene.background.set(colorProxy.val);
      }
    };

    if (carGroupRef.current) {
      gsap.set(carGroupRef.current.rotation, { y: Math.PI / 4 }); // initial 45 deg angle
    }

    // Set initial camera position
    camera.position.set(0, 1.2, 4);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        endTrigger: "#section-6",
        end: "bottom bottom",
        scrub: 1.5, // slightly increased scrub for even smoother lag-free trailing
      },
    });

    timelineRef.current = tl;

    // Using ease: "none" is crucial for scrub animations to prevent jerky start/stop motion
    // Transition 1: Hero -> Section 2 (Design)
    tl.to(camera.position, { x: -5, y: 1.5, z: 5, ease: "none", duration: 1 }, 0)
      .to(lookAtTarget.current, { x: 0, y: 0.5, z: 0, ease: "none", duration: 1 }, 0)
      .to(carGroupRef.current!.rotation, { y: 0, ease: "none", duration: 1 }, 0)
      .to(colorProxy, { val: bgColors.section2, ease: "none", duration: 1, onUpdate: onColorUpdate }, 0);

    // Transition 2: Section 2 -> Section 3 (Performance)
    tl.to(camera.position, { x: 4, y: 1.0, z: 4, ease: "none", duration: 1 }, 1)
      .to(lookAtTarget.current, { x: 0, y: 0.3, z: 0, ease: "none", duration: 1 }, 1)
      .to(carGroupRef.current!.rotation, { y: Math.PI / 2, ease: "none", duration: 1 }, 1)
      .to(colorProxy, { val: bgColors.section3, ease: "none", duration: 1, onUpdate: onColorUpdate }, 1);

    // Transition 3: Section 3 -> Section 4 (Materials)
    tl.to(camera.position, { x: 0, y: 4.5, z: 6, ease: "none", duration: 1 }, 2)
      .to(lookAtTarget.current, { x: 0, y: 0.5, z: 0, ease: "none", duration: 1 }, 2)
      .to(carGroupRef.current!.rotation, { y: Math.PI, ease: "none", duration: 1 }, 2)
      .to(colorProxy, { val: bgColors.section4, ease: "none", duration: 1, onUpdate: onColorUpdate }, 2);

    // Transition 4: Section 4 -> Section 5 (Photography)
    tl.to(camera.position, { x: -4, y: 0.5, z: -4, ease: "none", duration: 1 }, 3)
      .to(lookAtTarget.current, { x: 0, y: 0.8, z: 0, ease: "none", duration: 1 }, 3)
      .to(carGroupRef.current!.rotation, { y: Math.PI * 1.5, ease: "none", duration: 1 }, 3)
      .to(colorProxy, { val: bgColors.section5, ease: "none", duration: 1, onUpdate: onColorUpdate }, 3);

    // Transition 5: Section 5 -> Section 6 (Reveal)
    tl.to(camera.position, { x: 0, y: 1.5, z: 8, ease: "none", duration: 1 }, 4)
      .to(lookAtTarget.current, { x: 0, y: 0.5, z: 0, ease: "none", duration: 1 }, 4)
      .to(carGroupRef.current!.rotation, { y: Math.PI * 2 + Math.PI / 4, ease: "none", duration: 1 }, 4)
      .to(colorProxy, { val: bgColors.section6, ease: "none", duration: 1, onUpdate: onColorUpdate }, 4);

    // Transition 6: The Drive Off (End of Section 6 scroll)
    tl.to(carGroupRef.current!.position, { z: 15, x: 15, ease: "power1.in", duration: 1 }, 5)
      .to(carGroupRef.current!.rotation, { y: Math.PI * 2 + Math.PI / 4 + 0.1, ease: "power1.in", duration: 1 }, 5);




    return () => {
      if (tl) tl.kill();
    };
  }, [scene, camera]);

  return (
    <>
      <Environment />
      <Lighting />
      <group ref={carGroupRef}>
        <CarModel color={carColor} />
      </group>
    </>
  );
}

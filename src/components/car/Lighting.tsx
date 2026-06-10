"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export default function Lighting() {
  const heroLightRef = useRef<THREE.SpotLight>(null);

  // Animate the hero light to sweep across the car slowly
  useFrame((state) => {
    if (heroLightRef.current) {
      heroLightRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 5;
    }
  });

  return (
    <group>
      {/* Ambient base */}
      <ambientLight intensity={0.2} color="#ffffff" />

      {/* Main Overhead Softbox Light (simulating a studio rect light) */}
      <directionalLight
        position={[0, 10, 0]}
        intensity={2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
      />

      {/* Dynamic Sweep SpotLight for Hero Section */}
      <spotLight
        ref={heroLightRef}
        position={[0, 5, 10]}
        angle={0.6}
        penumbra={0.5}
        intensity={3}
        distance={20}
        color="#ffffff"
        castShadow
      />

      {/* Colorful Rim lights for cinematic edges */}
      <spotLight
        position={[-10, 2, -10]}
        angle={0.8}
        penumbra={1}
        intensity={200}
        distance={50}
        decay={2}
        color="#8E2DE2"
      />
      <spotLight
        position={[10, 2, -10]}
        angle={0.8}
        penumbra={1}
        intensity={200}
        distance={50}
        decay={2}
        color="#00C9FF"
      />

      {/* Front colorful fill lights */}
      <spotLight
        position={[-5, 0, 5]}
        angle={0.5}
        penumbra={1}
        intensity={50}
        distance={50}
        decay={2}
        color="#4A00E0"
      />
      <spotLight
        position={[5, 0, 5]}
        angle={0.5}
        penumbra={1}
        intensity={50}
        distance={50}
        decay={2}
        color="#92FE9D"
      />
    </group>
  );
}

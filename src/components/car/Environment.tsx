"use client";

import { Environment as DreiEnvironment, ContactShadows, Lightformer, MeshReflectorMaterial, Sparkles, Grid } from "@react-three/drei";
import * as THREE from "three";

export default function Environment() {
  return (
    <>
      {/* 
        Premium studio reflection map
      */}
      <DreiEnvironment resolution={512}>
        {/* Ceiling softbox */}
        <Lightformer form="rect" intensity={2} position={[0, 5, -2]} scale={[10, 5, 1]} target={[0, 0, 0]} />
        {/* Side rim lights for sleek car reflections */}
        <Lightformer form="rect" intensity={2} position={[-5, 2, 0]} scale={[10, 2, 1]} target={[0, 0, 0]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} position={[5, 2, 0]} scale={[10, 2, 1]} target={[0, 0, 0]} rotation-y={-Math.PI / 2} />
        {/* Ambient fill */}
        <Lightformer form="circle" intensity={0.5} position={[0, 10, 0]} scale={[10, 10, 1]} target={[0, 0, 0]} rotation-x={-Math.PI / 2} />
      </DreiEnvironment>

      {/* Atmospheric floating particles for a dynamic sense of depth */}
      <Sparkles count={150} scale={15} size={1.2} speed={0.4} opacity={0.3} color="#ffffff" position={[0, 2, 0]} />

      {/* Elegant high-tech reflective floor */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={80}
          roughness={0.8}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050505"
          metalness={0.7}
          mirror={0} // Need to provide mirror property, usually 0 is fine for this material type, but wait...
        />
      </mesh>

      {/* Premium subtle grid to give a sense of scale and motion */}
      <Grid
        position={[0, -0.005, 0]}
        args={[50, 50]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#333333"
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor="#240b36"
        fadeDistance={20}
        fadeStrength={1}
      />

      <ContactShadows
        position={[0, -0.009, 0]}
        opacity={0.8}
        scale={10}
        blur={2}
        far={4}
        resolution={1024}
        color="#000000"
      />
    </>
  );
}

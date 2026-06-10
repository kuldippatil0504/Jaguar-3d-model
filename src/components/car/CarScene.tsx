"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";
import { Html, useProgress } from "@react-three/drei";
import CameraRig from "./CameraRig";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-white font-sans text-sm tracking-widest uppercase text-center w-72 flex flex-col items-center">
        <div className="flex justify-between w-full mb-2 text-[#e0e0e0]">
          <span>Loading Jaguar</span>
          <span className="font-mono">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-[2px] bg-white/10 mt-2 relative overflow-hidden rounded-full">
          <div
            className="absolute top-0 left-0 h-full bg-white transition-all duration-300 ease-out shadow-[0_0_10px_rgba(255,255,255,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 text-[10px] text-white/40 tracking-wider">INITIALIZING SYSTEMS...</p>
      </div>
    </Html>
  );
}

interface CarSceneProps {
  carColor: string;
}

export default function CarScene({ carColor }: CarSceneProps) {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none bg-black">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.2, 4], fov: 45 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0
        }}
      >
        <Suspense fallback={<Loader />}>
          <CameraRig carColor={carColor} />
        </Suspense>
      </Canvas>
    </div>
  );
}

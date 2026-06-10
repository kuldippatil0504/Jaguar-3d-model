"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Resize } from "@react-three/drei";
import * as THREE from "three";

const DRACO_URL = "https://www.gstatic.com/draco/versioned/decoders/1.5.5/";
useGLTF.preload("/models/jaguar-compressed.glb", DRACO_URL);

interface CarModelProps {
  color: string;
}

export default function CarModel({ color }: CarModelProps) {
  const { scene } = useGLTF("/models/jaguar-compressed.glb", DRACO_URL);
  const modelRef = useRef<THREE.Group>(null);

  const targetColor = new THREE.Color(color);
  const paintMaterials = useRef<THREE.MeshStandardMaterial[]>([]);

  useEffect(() => {
    // 1. Remove any embedded lights or cameras from the GLB
    const toRemove: THREE.Object3D[] = [];
    scene.traverse((child) => {
      if ((child as any).isLight || (child as any).isCamera) {
        toRemove.push(child);
      }
    });
    toRemove.forEach((child) => child.removeFromParent());

    // 2. Identify materials
    const paints: THREE.MeshStandardMaterial[] = [];
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (mesh.material) {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          mesh.material = mat.clone();
          const newMat = mesh.material as THREE.MeshStandardMaterial;

          if (newMat.metalness !== undefined) {
            newMat.envMapIntensity = 2; // enhance reflections
          }

          const name = (newMat.name || "").toLowerCase();
          if (name.includes('paint') || name.includes('body') || name.includes('exterior') || name.includes('metal')) {
            paints.push(newMat);
          } else if (paints.length === 0 && newMat.roughness < 0.5 && newMat.metalness > 0.1) {
            paints.push(newMat);
          }
        }
      }
    });
    paintMaterials.current = paints;
  }, [scene]);

  useFrame((state, delta) => {
    // Smoothly transition the color of all identified paint materials
    paintMaterials.current.forEach((mat) => {
      if (mat.color) {
        mat.color.lerp(targetColor, delta * 2);
      }
    });
  });

  return (
    <group ref={modelRef} dispose={null}>
      {/* 
        Drei's Resize component mathematically calculates the exact bounds and perfectly 
        scales and centers the model to exactly 5 units on its longest axis.
      */}
      <Resize scale={5}>
        <primitive object={scene} />
      </Resize>
    </group>
  );
}

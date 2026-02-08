import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import { useVisuals } from '../../context/VisualContext';
import * as THREE from 'three';

export function MiraA() {
  const materialRef = useRef();
  const meshRef = useRef();
  const { params } = useVisuals();
  const { miraA } = params;
  
  // Interaction state
  const flareIntensity = useRef(0);
  
  const handleClick = () => {
    // Trigger flare: boost intensity by 5
    flareIntensity.current = 5;
  };

  useFrame((state, delta) => {
    if (materialRef.current) {
      // Decay flare
      flareIntensity.current = THREE.MathUtils.lerp(flareIntensity.current, 0, delta * 3);

      // Apply base intensity + flare
      const targetIntensity = miraA.intensity + flareIntensity.current;
      
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        materialRef.current.emissiveIntensity, 
        targetIntensity, 
        delta * 5
      );

      // Scale = base scale + flare boost
      const baseScale = miraA.scale || 1.2;
      const targetScale = baseScale + flareIntensity.current * 0.05;
      meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, delta * 5));
    }
  });

  return (
    <group>
        <mesh 
            ref={meshRef}
            onClick={handleClick}
            onPointerOver={() => document.body.style.cursor = 'pointer'}
            onPointerOut={() => document.body.style.cursor = 'default'}
        >
        <sphereGeometry args={[1, 64, 64]} /> 
        <MeshDistortMaterial 
            ref={materialRef}
            color={miraA.color} 
            emissive={miraA.color}
            emissiveIntensity={miraA.intensity}
            roughness={miraA.roughness !== undefined ? miraA.roughness : 0.2}
            metalness={miraA.metalness !== undefined ? miraA.metalness : 0.8}
            distort={miraA.distortion} 
            speed={miraA.speed} 
        />
        {/* Fresnel-like Glow Layer */}
        <mesh scale={[1.05, 1.05, 1.05]}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshBasicMaterial 
                color={miraA.color} 
                transparent 
                opacity={0.1} 
                side={THREE.BackSide}
                blending={THREE.AdditiveBlending}
            />
        </mesh>
        </mesh>
    </group>
  );
}

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Trail, Sparkles, Float } from '@react-three/drei';
import { useVisuals } from '../../context/VisualContext';
import * as THREE from 'three';

export function MiraB() {
  const ref = useRef();
  const groupRef = useRef();
  const materialRef = useRef();
  const burstRef = useRef();
  const { params } = useVisuals();
  const { miraB } = params;
  
  const burstIntensity = useRef(0);

  const handleClick = (e) => {
    e.stopPropagation();
    burstIntensity.current = 1;
  };

  useFrame(({ clock }, delta) => {
    // Use dynamic orbit speed
    const speed = miraB.orbitSpeed || 0.3;
    const t = clock.getElapsedTime() * speed;
    
    if (groupRef.current) {
        groupRef.current.position.x = Math.sin(t) * 4.5; 
        groupRef.current.position.z = Math.cos(t) * 3.5; 
        groupRef.current.rotation.y = -t; 
    }

    // Decay burst
    burstIntensity.current = THREE.MathUtils.lerp(burstIntensity.current, 0, delta * 3);

    // Flash the core star
    if (materialRef.current) {
        materialRef.current.emissiveIntensity = miraB.intensity + burstIntensity.current * 10;
        // Turn white on burst
        const targetColor = new THREE.Color(miraB.color).lerp(new THREE.Color('#ffffff'), burstIntensity.current);
        materialRef.current.emissive.copy(targetColor);
    }

    // Burst Sparkles logic
    if (burstRef.current) {
        // Fade in/out based on intensity
        burstRef.current.material.opacity = burstIntensity.current;
        // Expand scale
        const scale = 1 + burstIntensity.current * 3;
        burstRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={groupRef}>
       <Trail 
         width={miraB.trailWidth} 
         length={miraB.trailLength} 
         color={new THREE.Color(miraB.color)} 
         attenuation={(t) => t * t}
       >
          {/* The Star Core */}
          <Float speed={5} rotationIntensity={2} floatIntensity={2}>
            <mesh 
                ref={ref}
                onClick={handleClick}
                onPointerOver={() => document.body.style.cursor = 'pointer'}
                onPointerOut={() => document.body.style.cursor = 'default'}
                scale={[miraB.scale || 0.2, miraB.scale || 0.2, miraB.scale || 0.2]}
            >
                <sphereGeometry args={[1, 32, 32]} />
                <meshStandardMaterial 
                    ref={materialRef}
                    color="#ffffff" 
                    emissive={miraB.color} 
                    emissiveIntensity={miraB.intensity} 
                    toneMapped={false} 
                />
                <pointLight distance={8} intensity={miraB.intensity * 0.8} color={miraB.color} decay={2} />
            </mesh>
          </Float>
       </Trail>

       {/* Stardust Trail Particles (Always visible) */}
       <Sparkles 
         count={miraB.particles} 
         scale={[1, 1, 1]} 
         size={4} 
         speed={0.4} 
         opacity={0.5} 
         color={miraB.color}
         noise={1} 
       />

       {/* Burst Particles (Visible only on click) */}
       <Sparkles 
         ref={burstRef}
         count={100} 
         scale={[1, 1, 1]} 
         size={10} 
         speed={2} 
         opacity={0} 
         color="#ffffff"
         noise={0.5}
       />
    </group>
  );
}

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useVisuals } from '../../context/VisualContext';

export function CosmicFlow() {
  const { viewMode } = useVisuals();
  const count = 1000; // Number of flow particles
  const mesh = useRef();
  
  // Initialize particles in a long tunnel along Z axis
  const [positions, opacity] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const op = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100;     // X: Wide spread
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;  // Y: Medium spread
      pos[i * 3 + 2] = (Math.random() - 0.5) * 200; // Z: Long depth
      
      op[i] = Math.random();
    }
    return [pos, op];
  }, []);

  useFrame((state, delta) => {
    if (!mesh.current) return;
    
    // Speed is higher in COSMIC mode to emphasize the "trajectory"
    // In other modes, it's a subtle drift
    const speed = viewMode === 'COSMIC' ? 15 : 1; 
    
    const posAttr = mesh.current.geometry.attributes.position;
    const positions = posAttr.array;
    
    for (let i = 0; i < count; i++) {
      const zIndex = i * 3 + 2;
      
      // Move particles towards positive Z (simulating camera/stars moving negative Z)
      positions[zIndex] += delta * speed;
      
      // Reset if passed camera (assuming camera is around z=10-20)
      if (positions[zIndex] > 50) {
        positions[zIndex] = -150;
      }
    }
    
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-opacity"
          count={count}
          array={opacity}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        color="#88ccff"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

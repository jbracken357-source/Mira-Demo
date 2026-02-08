import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useVisuals } from '../../context/VisualContext';
import * as THREE from 'three';

export function CameraRig() {
  const { params, viewMode } = useVisuals();
  const controls = useRef();
  
  // Target vectors for smooth transitions
  const targetFocus = useRef(new THREE.Vector3(0, 0, 0));
  const targetCameraPos = useRef(new THREE.Vector3(0, 0, 10));

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const { miraB } = params;

    // 1. Calculate Targets based on View Mode
    if (viewMode === 'COSMIC') {
      targetFocus.current.set(0, 0, 0);
      // Cosmic view: High angle, far out
      // We don't force position every frame to allow rotation, 
      // but we might want to suggest a distance if we implemented a full cinematic director.
      // For now, we mainly focus on the target.
    } else if (viewMode === 'MIRA_A') {
      targetFocus.current.set(0, 0, 0);
    } else if (viewMode === 'MIRA_B') {
      // Replicate Mira B orbit logic
      const speed = miraB.orbitSpeed || 0.3;
      const time = t * speed;
      const x = Math.sin(time) * 4.5;
      const z = Math.cos(time) * 3.5;
      targetFocus.current.set(x, 0, z);
    }

    if (controls.current) {
      // 2. Smoothly interpolate control target
      // This makes the camera pan smoothly to the new subject
      controls.current.target.lerp(targetFocus.current, 0.05);

      // 3. Breathing (FOV Oscillation)
      // Subtle zoom in/out effect to simulate breathing
      // Base FOV 45, fluctuate +/- 1.5
      state.camera.fov = 45 + Math.sin(t * 0.5) * 1.5;
      state.camera.updateProjectionMatrix();

      // 4. Organic Rotation Speed
      // Only apply auto-rotation if in Cosmic or Mira A mode to avoid dizziness in Mira B mode
      if (viewMode !== 'MIRA_B') {
         controls.current.autoRotate = true;
         controls.current.autoRotateSpeed = params.scene.speed * (1 + Math.sin(t * 0.1) * 0.5);
      } else {
         controls.current.autoRotate = false;
      }

      // 5. Vertical Drift (only for Cosmic/Mira A)
      if (viewMode !== 'MIRA_B') {
          controls.current.target.y += Math.sin(t * 0.2) * 0.002;
      }
      
      controls.current.update();
    }
  });

  return (
    <OrbitControls 
      ref={controls}
      autoRotate 
      enableZoom={true} 
      enablePan={false} 
      minDistance={2}
      maxDistance={50}
      enableDamping
      dampingFactor={0.05}
    />
  );
}

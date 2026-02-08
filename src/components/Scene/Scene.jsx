import React from 'react';
import { Stars, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { useVisuals } from '../../context/VisualContext';
import { MiraA } from './MiraA';
import { MiraB } from './MiraB';
import { CameraRig } from './CameraRig';
import { CosmicFlow } from './CosmicFlow';

export function Scene() {
  const { params, viewMode } = useVisuals();
  const { scene } = params;

  return (
    <>
      <color attach="background" args={['#050714']} />
      <fog attach="fog" args={['#020208', scene.fogStart || 5, scene.fogEnd || 30]} />

      <Stars 
        radius={100} 
        depth={50} 
        count={scene.starCount} 
        factor={4} 
        saturation={0.5} 
        fade 
        speed={1} 
      />
      
      {/* Dynamic flow particles for trajectory effect */}
      <CosmicFlow />
      
      {/* Additional ambient sparkles */}
      <Sparkles 
        count={300} 
        scale={[12, 12, 12]} 
        size={2} 
        speed={0.2} 
        opacity={0.3}
        color="#ffffff"
      />

      <ambientLight intensity={0.1} />
      
      <MiraA />
      <MiraB />
      
      <EffectComposer disableNormalPass>
        <Bloom 
            luminanceThreshold={scene.bloomThreshold} 
            luminanceSmoothing={0.9} 
            height={300} 
            intensity={scene.bloomStrength} 
            mipmapBlur 
        />
        <Noise opacity={scene.noise} />
        <Vignette eskil={false} offset={scene.vignetteOffset || 0.1} darkness={scene.vignetteDarkness || 1.1} />
      </EffectComposer>
      
      <CameraRig />
    </>
  );
}

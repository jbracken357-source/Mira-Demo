import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence } from 'framer-motion';
import { Scene } from './components/Scene/Scene';
import { Opening } from './components/UI/Opening';
import { Overlay } from './components/UI/Overlay';
import { VisualProvider } from './context/VisualContext';

function App() {
  const [started, setStarted] = useState(false);

  return (
    <VisualProvider>
      <div className="w-full h-full relative bg-deep-space overflow-hidden">
        <AnimatePresence>
          {!started && <Opening onStart={() => setStarted(true)} />}
        </AnimatePresence>

        <div className={`w-full h-full transition-opacity duration-[3000ms] ${started ? 'opacity-100' : 'opacity-0'}`}>
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </Canvas>
          
          <Overlay visible={started} />
        </div>
      </div>
    </VisualProvider>
  );
}

export default App;

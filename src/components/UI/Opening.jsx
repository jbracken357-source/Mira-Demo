import React from 'react';
import { motion } from 'framer-motion';

export function Opening({ onStart }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0, transition: { duration: 2 } }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
    >
      <h1 className="text-5xl md:text-7xl font-serif mb-8 text-transparent bg-clip-text bg-gradient-to-br from-orange-400 via-red-500 to-purple-600 drop-shadow-[0_0_15px_rgba(255,69,0,0.5)]">
        Mira
      </h1>
      <p className="mb-12 font-serif text-gray-400 italic tracking-widest text-sm md:text-base">THE BINARY WALTZ</p>
      <button 
        onClick={onStart}
        className="px-8 py-3 border border-white/20 rounded-full hover:bg-white/10 hover:border-white/50 hover:scale-105 active:scale-95 transition-all duration-500 font-serif tracking-[0.2em] text-xs"
      >
        START OBSERVATION
      </button>
    </motion.div>
  );
}

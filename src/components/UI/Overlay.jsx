import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SettingsPanel } from './SettingsPanel';
import { useVisuals } from '../../context/VisualContext';

export function Overlay({ visible }) {
  const { t, lang, toggleLanguage, viewMode, setViewMode } = useVisuals();
  const [showSettings, setShowSettings] = useState(false);
  const [dedication, setDedication] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toName = params.get('to') || params.get('name');
    if (toName) {
      setDedication(toName);
    }
  }, []);

  const ViewModeButton = ({ mode, label }) => (
    <button
        onClick={() => setViewMode(mode)}
        className={`text-[10px] font-serif tracking-[0.2em] transition-all duration-300 uppercase ${
            viewMode === mode 
            ? 'text-[#FFE4B5] border-b border-[#FFE4B5]' 
            : 'text-[#E0C9A6]/40 hover:text-[#E0C9A6]'
        }`}
    >
        {label}
    </button>
  );

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 pointer-events-none flex flex-col justify-between p-12 z-10"
          >
              {/* Top Bar */}
              <div className="flex justify-between items-start pointer-events-auto">
                  <div className="flex flex-col">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-[#E0C9A6] font-serif text-sm tracking-[0.3em] uppercase opacity-60 drop-shadow-md"
                    >
                        Mira System • 300 Light Years Away
                    </motion.div>
                    {dedication && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2, duration: 1 }}
                            className="text-[#FFE4B5] font-serif text-xs tracking-[0.2em] mt-2 opacity-80"
                        >
                            {t.dedicatedTo} {dedication}
                        </motion.div>
                    )}
                  </div>

                  <div className="flex flex-col items-end space-y-4">
                      <button 
                        onClick={toggleLanguage}
                        className="text-[#E0C9A6]/40 hover:text-[#FFE4B5] font-serif text-[10px] tracking-[0.2em] transition-colors"
                      >
                        {lang === 'EN' ? 'CN' : 'EN'}
                      </button>

                      <div className="flex items-center space-x-8">
                          {/* View Modes */}
                          <div className="flex space-x-4">
                              <ViewModeButton mode="COSMIC" label={t.view_cosmic} />
                              <ViewModeButton mode="MIRA_A" label={t.view_miraA} />
                              <ViewModeButton mode="MIRA_B" label={t.view_miraB} />
                          </div>

                          <motion.button 
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 1.5, duration: 1 }}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setShowSettings(true)}
                              className="text-[#FFE4B5] font-serif text-xs tracking-[0.2em] border border-[#FFE4B5]/30 px-6 py-2 rounded-sm hover:bg-[#FFE4B5]/10 transition-all backdrop-blur-sm"
                          >
                              {t.settingsBtn}
                          </motion.button>
                      </div>
                  </div>
              </div>

              {/* Center-Bottom Content */}
              {!showSettings && (
                <div className="text-center pb-12 relative transition-opacity duration-500">
                     <motion.div 
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: "100px", opacity: 0.5 }}
                        transition={{ delay: 1.5, duration: 1.5 }}
                        className="h-[1px] bg-gradient-to-r from-transparent via-[#E0C9A6] to-transparent mx-auto mb-6"
                     />

                     <motion.h1 
                        key={`title-${lang}`}
                        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
                        className="text-[#FFE4B5] font-serif text-4xl md:text-5xl mb-4 tracking-wide drop-shadow-[0_0_15px_rgba(255,200,100,0.3)]"
                        style={{ fontFamily: '"Playfair Display", serif' }}
                     >
                        {t.title}
                     </motion.h1>
                     
                     <motion.p 
                        key={`sub-${lang}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 1 }}
                        className="text-[#E0C9A6] font-serif italic text-lg mb-8 opacity-80"
                     >
                        {t.subtitle}
                     </motion.p>

                     <motion.div 
                        key={`body-${lang}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2, duration: 1.5 }}
                        className="max-w-xl mx-auto backdrop-blur-[2px] rounded-xl p-4"
                     >
                         <p className="text-[#F5DEB3] font-serif text-lg leading-loose tracking-wide opacity-90 text-shadow-sm">
                            {t.body}
                         </p>
                     </motion.div>
                </div>
              )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSettings && (
          <div className="absolute inset-0 z-50 pointer-events-none">
             <div className="pointer-events-auto h-full w-full">
                <SettingsPanel visible={showSettings} onClose={() => setShowSettings(false)} />
             </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

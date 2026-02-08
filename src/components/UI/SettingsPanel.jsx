import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVisuals, PRESETS, COLOR_PALETTES } from '../../context/VisualContext';

const TabButton = ({ active, onClick, label }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-xs font-serif tracking-widest transition-all duration-300 ${
      active 
        ? 'text-[#FFE4B5] border-b border-[#FFE4B5]' 
        : 'text-[#E0C9A6]/50 hover:text-[#E0C9A6]'
    }`}
  >
    {label}
  </button>
);

const SectionHeader = ({ label }) => (
    <h4 className="text-[10px] font-serif text-[#E0C9A6]/40 uppercase tracking-[0.2em] mb-3 mt-6 border-b border-[#E0C9A6]/10 pb-1">
        {label}
    </h4>
);

const Slider = ({ label, value, onChange, min, max, step = 0.1 }) => (
  <div className="mb-4">
    <div className="flex justify-between text-xs font-serif text-[#E0C9A6]/80 mb-2">
      <span>{label}</span>
      <span className="opacity-60 font-mono text-[10px]">{typeof value === 'number' ? value.toFixed(2) : value}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value || 0}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-1 bg-[#E0C9A6]/20 rounded-lg appearance-none cursor-pointer hover:bg-[#E0C9A6]/30 transition-colors [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-[#FFE4B5] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
    />
  </div>
);

const ColorPicker = ({ label, value, onChange, palette }) => (
  <div className="mb-4">
    <span className="text-xs font-serif text-[#E0C9A6]/80 mb-2 block">{label}</span>
    <div className="flex gap-2 flex-wrap">
      {palette.map((color) => (
        <button
          key={color}
          onClick={() => onChange(color)}
          className={`w-6 h-6 rounded-full border transition-transform hover:scale-110 ${
            value === color ? 'border-[#FFE4B5] scale-110' : 'border-transparent opacity-70 hover:opacity-100'
          }`}
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  </div>
);

export function SettingsPanel({ visible, onClose }) {
  const { params, updateParam, applyPreset, t } = useVisuals();
  const [activeTab, setActiveTab] = useState('scene');
  const [dedicationName, setDedicationName] = useState('');
  const [copyStatus, setCopyStatus] = useState(null);

  const handleShare = () => {
    const url = new URL(window.location.href);
    if (dedicationName) {
      url.searchParams.set('to', dedicationName);
    } else {
      url.searchParams.delete('to');
    }
    navigator.clipboard.writeText(url.toString());
    setCopyStatus(t.copied);
    setTimeout(() => setCopyStatus(null), 2000);
  };

  if (!visible) return null;

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="absolute top-0 right-0 h-full w-96 bg-[#050714]/90 backdrop-blur-xl border-l border-[#E0C9A6]/10 z-50 p-6 overflow-y-auto shadow-2xl"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-[#FFE4B5] font-serif text-lg tracking-widest">{t.visualControl}</h2>
        <button 
          onClick={onClose}
          className="text-[#E0C9A6]/50 hover:text-[#FFE4B5] transition-colors"
        >
          ✕
        </button>
      </div>

      {/* Preset Section */}
      <div className="mb-8">
        <h3 className="text-xs font-serif text-[#E0C9A6]/50 uppercase tracking-widest mb-4">{t.themes}</h3>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(PRESETS).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => applyPreset(key)}
              className="px-3 py-2 text-xs font-serif text-[#E0C9A6] border border-[#E0C9A6]/20 rounded hover:bg-[#E0C9A6]/10 hover:border-[#E0C9A6]/50 transition-all text-left truncate"
            >
              {t[`preset_${preset.id}`]}
            </button>
          ))}
        </div>
      </div>

      {/* Dedication Section */}
      <div className="mb-8 p-4 bg-[#E0C9A6]/5 rounded-lg border border-[#E0C9A6]/10">
        <h3 className="text-xs font-serif text-[#E0C9A6]/50 uppercase tracking-widest mb-3">{t.dedication}</h3>
        <div className="flex gap-2">
            <input 
                type="text" 
                placeholder={t.namePlaceholder}
                value={dedicationName}
                onChange={(e) => setDedicationName(e.target.value)}
                className="w-full bg-[#050714]/50 border border-[#E0C9A6]/20 rounded px-2 py-1 text-[#FFE4B5] text-xs font-serif focus:outline-none focus:border-[#E0C9A6]/50"
            />
            <button 
                onClick={handleShare}
                className="px-3 py-1 bg-[#E0C9A6]/10 hover:bg-[#E0C9A6]/20 border border-[#E0C9A6]/30 rounded text-[#FFE4B5] text-xs font-serif transition-colors min-w-[60px]"
            >
                {copyStatus || t.share}
            </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex mb-6 border-b border-[#E0C9A6]/10">
        <TabButton active={activeTab === 'scene'} onClick={() => setActiveTab('scene')} label={t.space} />
        <TabButton active={activeTab === 'miraA'} onClick={() => setActiveTab('miraA')} label={t.miraA} />
        <TabButton active={activeTab === 'miraB'} onClick={() => setActiveTab('miraB')} label={t.miraB} />
      </div>

      {/* Controls */}
      <div className="space-y-6 pb-12">
        {activeTab === 'scene' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionHeader label={t.environment} />
            <Slider label={t.starCount} value={params.scene.starCount} min={0} max={10000} step={100} onChange={(v) => updateParam('scene', 'starCount', v)} />
            <Slider label={t.rotationSpeed} value={params.scene.speed} min={0} max={2} step={0.01} onChange={(v) => updateParam('scene', 'speed', v)} />
            <Slider label={t.fogStart} value={params.scene.fogStart} min={0} max={50} step={1} onChange={(v) => updateParam('scene', 'fogStart', v)} />
            <Slider label={t.fogEnd} value={params.scene.fogEnd} min={10} max={100} step={1} onChange={(v) => updateParam('scene', 'fogEnd', v)} />

            <SectionHeader label={t.lensEffects} />
            <Slider label={t.bloomStrength} value={params.scene.bloomStrength} min={0} max={10} step={0.1} onChange={(v) => updateParam('scene', 'bloomStrength', v)} />
            <Slider label={t.bloomThreshold} value={params.scene.bloomThreshold} min={0} max={1} step={0.01} onChange={(v) => updateParam('scene', 'bloomThreshold', v)} />
            <Slider label={t.filmNoise} value={params.scene.noise} min={0} max={0.2} step={0.001} onChange={(v) => updateParam('scene', 'noise', v)} />
            <Slider label={t.vignetteOffset} value={params.scene.vignetteOffset} min={0} max={1} step={0.01} onChange={(v) => updateParam('scene', 'vignetteOffset', v)} />
            <Slider label={t.vignetteDarkness} value={params.scene.vignetteDarkness} min={0} max={2} step={0.01} onChange={(v) => updateParam('scene', 'vignetteDarkness', v)} />
          </motion.div>
        )}

        {activeTab === 'miraA' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
             <SectionHeader label={t.coreProperties} />
             <ColorPicker label={t.starColor} value={params.miraA.color} palette={COLOR_PALETTES.miraA} onChange={(v) => updateParam('miraA', 'color', v)} />
             <Slider label={t.intensity} value={params.miraA.intensity} min={0} max={20} step={0.1} onChange={(v) => updateParam('miraA', 'intensity', v)} />
             <Slider label={t.sizeScale} value={params.miraA.scale} min={0.5} max={5} step={0.1} onChange={(v) => updateParam('miraA', 'scale', v)} />
             
             <SectionHeader label={t.surfaceMaterial} />
             <Slider label={t.distortionScale} value={params.miraA.distortion} min={0} max={5} step={0.1} onChange={(v) => updateParam('miraA', 'distortion', v)} />
             <Slider label={t.distortionSpeed} value={params.miraA.speed} min={0} max={10} step={0.1} onChange={(v) => updateParam('miraA', 'speed', v)} />
             <Slider label={t.roughness} value={params.miraA.roughness} min={0} max={1} step={0.01} onChange={(v) => updateParam('miraA', 'roughness', v)} />
             <Slider label={t.metalness} value={params.miraA.metalness} min={0} max={1} step={0.01} onChange={(v) => updateParam('miraA', 'metalness', v)} />
          </motion.div>
        )}

        {activeTab === 'miraB' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
             <SectionHeader label={t.orbitalMechanics} />
             <ColorPicker label={t.starColor} value={params.miraB.color} palette={COLOR_PALETTES.miraB} onChange={(v) => updateParam('miraB', 'color', v)} />
             <Slider label={t.orbitSpeed} value={params.miraB.orbitSpeed} min={0} max={2} step={0.01} onChange={(v) => updateParam('miraB', 'orbitSpeed', v)} />
             
             <SectionHeader label={t.visuals} />
             <Slider label={t.coreScale} value={params.miraB.scale} min={0.05} max={1} step={0.01} onChange={(v) => updateParam('miraB', 'scale', v)} />
             <Slider label={t.intensity} value={params.miraB.intensity} min={0} max={20} step={0.1} onChange={(v) => updateParam('miraB', 'intensity', v)} />
             
             <SectionHeader label={t.trailsParticles} />
             <Slider label={t.trailLength} value={params.miraB.trailLength} min={0} max={300} step={1} onChange={(v) => updateParam('miraB', 'trailLength', v)} />
             <Slider label={t.trailWidth} value={params.miraB.trailWidth} min={0} max={20} step={0.1} onChange={(v) => updateParam('miraB', 'trailWidth', v)} />
             <Slider label={t.particleCount} value={params.miraB.particles} min={0} max={2000} step={10} onChange={(v) => updateParam('miraB', 'particles', v)} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

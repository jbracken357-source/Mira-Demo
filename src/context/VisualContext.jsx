import React, { createContext, useContext, useState } from 'react';

const VisualContext = createContext();

export const TRANSLATIONS = {
  EN: {
    // Overlay
    title: "Mira: The Binary Waltz",
    subtitle: "In the vastness of space, I am your echo.",
    body: "Mira A burns bright, pulsing with life. Mira B follows silently, catching the wind. Like us, they dance a binary waltz that defies the silence of space.",
    settingsBtn: "SETTINGS",
    dedicatedTo: "Dedicated to",
    
    // Settings - Headers
    visualControl: "VISUAL CONTROL",
    themes: "THEMES",
    dedication: "DEDICATION",
    space: "Space",
    miraA: "Mira A",
    miraB: "Mira B",
    
    // Settings - Sections
    environment: "ENVIRONMENT",
    lensEffects: "LENS EFFECTS",
    coreProperties: "CORE PROPERTIES",
    surfaceMaterial: "SURFACE MATERIAL",
    orbitalMechanics: "ORBITAL MECHANICS",
    visuals: "VISUALS",
    trailsParticles: "TRAILS & PARTICLES",
    
    // Settings - Labels
    starCount: "Star Count",
    rotationSpeed: "Rotation Speed",
    fogStart: "Fog Start (Near)",
    fogEnd: "Fog End (Far)",
    bloomStrength: "Bloom Strength",
    bloomThreshold: "Bloom Threshold",
    filmNoise: "Film Noise",
    vignetteOffset: "Vignette Offset",
    vignetteDarkness: "Vignette Darkness",
    starColor: "Star Color",
    intensity: "Intensity",
    sizeScale: "Size Scale",
    distortionScale: "Distortion Scale",
    distortionSpeed: "Distortion Speed",
    roughness: "Roughness",
    metalness: "Metalness",
    orbitSpeed: "Orbit Speed",
    coreScale: "Core Scale",
    trailLength: "Trail Length",
    trailWidth: "Trail Width",
    particleCount: "Particle Count",

    // View Modes
    view_cosmic: "Cosmic",
    view_miraA: "Mira A",
    view_miraB: "Mira B",
    
    // Actions
    share: "Share",
    copied: "Copied!",
    namePlaceholder: "Name...",
    
    // Presets
    preset_decay: "Blood Decay",
    preset_silence: "Deep Silence",
    preset_sun: "Warm Sun"
  },
  CN: {
    // Overlay
    title: "双星共舞",
    subtitle: "在这寂静的宇宙中，我是你的回声。",
    body: "红巨星如你，炽热脉动；伴星如我，静默相随。在这寂静的宇宙中，我们跳着亿万年的双星华尔兹。",
    settingsBtn: "设置",
    dedicatedTo: "致以此星：",
    
    // Settings - Headers
    visualControl: "视觉控制台",
    themes: "主题风格",
    dedication: "致以此星",
    space: "环境",
    miraA: "主星",
    miraB: "伴星",
    
    // Settings - Sections
    environment: "宇宙环境",
    lensEffects: "镜头特效",
    coreProperties: "核心属性",
    surfaceMaterial: "表面材质",
    orbitalMechanics: "轨道力学",
    visuals: "视觉表现",
    trailsParticles: "拖尾与粒子",
    
    // Settings - Labels
    starCount: "星星数量",
    rotationSpeed: "旋转速度",
    fogStart: "雾气起点 (近)",
    fogEnd: "雾气终点 (远)",
    bloomStrength: "辉光强度",
    bloomThreshold: "辉光阈值",
    filmNoise: "胶片噪点",
    vignetteOffset: "暗角范围",
    vignetteDarkness: "暗角深度",
    starColor: "星体颜色",
    intensity: "发光强度",
    sizeScale: "体积缩放",
    distortionScale: "扭曲程度",
    distortionSpeed: "扭曲速度",
    roughness: "粗糙度",
    metalness: "金属度",
    orbitSpeed: "公转速度",
    coreScale: "核心大小",
    trailLength: "拖尾长度",
    trailWidth: "拖尾宽度",
    particleCount: "粒子数量",

    // View Modes
    view_cosmic: "宇宙视角",
    view_miraA: "主星视角",
    view_miraB: "伴星视角",
    
    // Actions
    share: "分享链接",
    copied: "已复制!",
    namePlaceholder: "输入名字...",
    
    // Presets
    preset_decay: "鲜血衰败",
    preset_silence: "紫色幽深静谧",
    preset_sun: "橙色温暖烈阳"
  }
};

export const PRESETS = {
  DECAY: {
    id: "decay",
    miraA: { color: '#4a0000', distortion: 0.4, speed: 0.8, intensity: 6.0, scale: 1.4, roughness: 0.7, metalness: 0.4 },
    miraB: { color: '#ff2400', intensity: 8.0, trailLength: 80, trailWidth: 2, particles: 300, scale: 0.15, orbitSpeed: 0.8 },
    scene: { starCount: 5000, bloomStrength: 6.0, bloomThreshold: 0.23, noise: 0.15, speed: 0.8, fogStart: 2, fogEnd: 25, vignetteOffset: 0.2, vignetteDarkness: 1.8 }
  },
  SILENCE: {
    id: "silence",
    miraA: { color: '#0f0c29', distortion: 0.4, speed: 0.4, intensity: 6.0, scale: 1.2, roughness: 0.1, metalness: 0.9 },
    miraB: { color: '#a6c0fe', intensity: 3.5, trailLength: 150, trailWidth: 0.5, particles: 50, scale: 0.1, orbitSpeed: 0.15 },
    scene: { starCount: 5000, bloomStrength: 6.0, bloomThreshold: 0.23, noise: 0.04, speed: 0.05, fogStart: 10, fogEnd: 60, vignetteOffset: 0.1, vignetteDarkness: 0.9 }
  },
  SUN: {
    id: "sun",
    miraA: { color: '#FFB347', distortion: 0.3, speed: 1.2, intensity: 5.0, scale: 1.8, roughness: 0.2, metalness: 0.6 },
    miraB: { color: '#FFD1DC', intensity: 6.0, trailLength: 45, trailWidth: 3, particles: 400, scale: 0.25, orbitSpeed: 0.5 },
    scene: { starCount: 6000, bloomStrength: 2.5, bloomThreshold: 0.15, noise: 0.02, speed: 0.3, fogStart: 0, fogEnd: 50, vignetteOffset: 0.1, vignetteDarkness: 0.8 }
  }
};

export const COLOR_PALETTES = {
  miraA: ['#4a0000', '#0f0c29', '#FFB347', '#8B0000', '#4B0082', '#FF4500'],
  miraB: ['#ff2400', '#a6c0fe', '#FFD1DC', '#FFD700', '#E6E6FA', '#00FFFF']
};

export function VisualProvider({ children }) {
  const [params, setParams] = useState(PRESETS.SUN);
  const [lang, setLang] = useState('CN');
  const [viewMode, setViewMode] = useState('MIRA_A'); // 'COSMIC', 'MIRA_A', 'MIRA_B'

  const updateParam = (section, key, value) => {
    setParams(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const applyPreset = (presetKey) => {
    if (PRESETS[presetKey]) {
      setParams(PRESETS[presetKey]);
    }
  };

  const toggleLanguage = () => {
    setLang(prev => prev === 'EN' ? 'CN' : 'EN');
  };

  return (
    <VisualContext.Provider value={{ params, updateParam, applyPreset, lang, toggleLanguage, t: TRANSLATIONS[lang], viewMode, setViewMode }}>
      {children}
    </VisualContext.Provider>
  );
}

export function useVisuals() {
  return useContext(VisualContext);
}

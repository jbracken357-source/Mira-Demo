# Starline-Demo Phase 2: "Visual Pure" Implementation Plan

## Overview
This phase focuses on transforming the visual demo into a complete emotional experience, following the "Aesthetic 3.0" PRD. The focus is purely on high-end visuals, personalization, and cinematic presentation. **Audio features have been removed.**

## Tasks

### 1. New Visual Themes (The "Palette")
- [ ] Update `VisualContext.jsx` with new presets:
    - [ ] **Blood Decay (鲜血衰败)**: Dark Crimson/Black, unstable distortion.
    - [ ] **Deep Silence (紫色幽深静谧)**: Deep Purple/Indigo, low light, mysterious.
    - [ ] **Warm Sun (橙色温暖烈阳)**: Bright Orange/Gold, high bloom, comforting.
- [ ] Ensure `SettingsPanel` correctly displays and applies these themes.

### 2. Cinematic Camera ("The Director")
- [ ] Create `CameraRig.jsx` wrapper around `OrbitControls`.
    - [ ] Implement smooth auto-rotation (slower, more elliptical).
    - [ ] Add gentle "breathing" zoom (slowly in and out).
    - [ ] Ensure manual override works (user can still drag).

### 3. Personalization ("The Dedication")
- [ ] Update `Overlay.jsx` to parse URL parameters.
    - [ ] Look for `?to=Name` or `?name=Name`.
    - [ ] Display "Dedicated to [Name]" in the opening or top bar with elegant typography.
    - [ ] Add a "Share" button in Settings that copies the current URL with parameters.

### 4. Polish & Interaction
- [ ] **Mira A Interaction**:
    - [ ] Clicking Mira A triggers a "Solar Flare" (temporarily boosts intensity and bloom).
- [ ] **Mira B Interaction**:
    - [ ] Clicking Mira B triggers a "Sparkle Burst".

## Execution Order
1.  **New Themes** (Immediate visual impact).
2.  **Personalization** (High value for sharing).
3.  **Camera Rig** (Subtle polish).
4.  **Visual Interaction** (Final touch).

# Starline-Demo: Mira - The Binary Waltz (Phase 2)

## 1. Project Overview
**Mira: The Binary Waltz** is a high-fidelity, "Visual Pure" web experience designed to evoke romance and cosmic awe. It visualizes a binary star system—a red giant (Mira A) and its companion (Mira B)—dancing in eternal silence. 

**Core Philosophy**: 
- **Visual Pure**: No audio. The storytelling is purely visual (color, motion, light).
- **Cinematic**: Camera work mimics high-end sci-fi cinematography.
- **Glassmorphism**: UI is elegant, translucent, and unobtrusive.

## 2. Technical Stack
- **Framework**: React + Vite
- **3D Engine**: React Three Fiber (R3F) + Drei
- **Styling**: Tailwind CSS + Framer Motion
- **Post-Processing**: @react-three/postprocessing (Bloom, Noise, Vignette)
- **State Management**: React Context (VisualContext)

## 3. Key Features

### 3.1 Visual Themes (Presets)
Three distinct emotional palettes, now fully refined:
1.  **Warm Sun (橙色温暖烈阳)**: *Default*. Golden amber and soft pink. High visibility, warm, hopeful.
    - Mira A: Golden Amber (#FFB347)
    - Mira B: Soft Pink (#FFD1DC)
    - Mood: Romantic, bright, "morning in space".
2.  **Blood Decay (鲜血衰败)**: Dramatic, intense, unstable.
    - Mira A: Deep Crimson (#4a0000)
    - Mira B: Fiery Red (#ff2400)
    - Mood: Dangerous, dying star, high distortion.
3.  **Deep Silence (紫色幽深静谧)**: Cold, vast, mysterious.
    - Mira A: Midnight Blue (#0f0c29)
    - Mira B: Icy Blue (#a6c0fe)
    - Mood: Deep space, loneliness, ethereal.

### 3.2 View Modes (New)
Users can switch between three camera perspectives:
- **COSMIC (宇宙视角)**: "The Journey". The camera pulls back to show the binary pair moving together through the starfield. A "Star Flow" effect simulates high-speed travel along a cosmic trajectory.
- **MIRA A (主星视角)**: "The Heart". Focuses on the pulsing Red Giant. Camera slowly breathes and rotates.
- **MIRA B (伴星视角)**: "The Dancer". Camera locks onto the orbiting companion star, allowing the user to "ride" the planet as it trails through the Red Giant's wind.

### 3.3 Internationalization (i18n)
- **Dual Language**: Full English/Chinese support.
- **Global Toggle**: Switch language instantly from the UI.
- **Content**: All narrative text, buttons, and settings labels are translated.

### 3.4 Cinematic Camera
- **Breathing**: Subtle FOV oscillation mimics a living observer.
- **Drift**: Organic camera movement, never perfectly still.
- **Smooth Transitions**: Lerped movement when switching targets.

## 4. User Stories

| ID | User Story | Acceptance Criteria |
| :--- | :--- | :--- |
| US-1 | As a user, I want to switch perspectives so I can see the stars from different angles. | Clicking "COSMIC", "MIRA A", or "MIRA B" smoothly moves the camera. |
| US-2 | As a user, I want to feel the system moving through space. | In Cosmic view, stars flow past the system to simulate trajectory/velocity. |
| US-3 | As a user, I want to switch languages. | Clicking EN/CN updates all text immediately without reloading. |
| US-4 | As a user, I want to customize the look. | Settings panel allows tweaking bloom, colors, and speed. |
| US-5 | As a user, I want to share this specific dedication. | Adding `?to=Name` to URL updates the "Dedicated to" text. |

## 5. Implementation Status
- [x] Core 3D Scene (Mira A, Mira B, Trails)
- [x] Post-processing (Bloom, Vignette, Noise)
- [x] UI Overlay & Glassmorphism Settings
- [x] i18n System (VisualContext + Translations)
- [x] View Modes & Camera Logic
- [x] Cosmic Flow Effect

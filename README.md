# Mira: The Binary Waltz

![Mira System](https://img.shields.io/badge/Status-Visual%20Pure-ffb347) ![License](https://img.shields.io/badge/License-MIT-blue)

**Mira: The Binary Waltz** is a high-fidelity, interactive 3D web experience that visualizes the eternal dance of a binary star system.

The maintained project is `mira-cosmic-river`. This demo keeps its own silent Visual Pure cut. 

Designed with a "Visual Pure" philosophy, it abandons audio to focus entirely on storytelling through color, motion, and light. It combines scientific inspiration with cinematic artistry to create a romantic, meditative cosmic experience.

## 🌟 Features

### 🎨 Visual Themes (Presets)
Switch between three distinct emotional atmospheres:
- **Warm Sun (橙色温暖烈阳)**: A hopeful, golden-amber dawn. The default state, radiating warmth and visibility.
- **Blood Decay (鲜血衰败)**: A dramatic, high-contrast crimson vision of a dying star system.
- **Deep Silence (紫色幽深静谧)**: A cold, ethereal journey into the deep void of space.

### 🎥 Cinematic View Modes
Experience the cosmos from three unique perspectives:
- **COSMIC**: The "Journey" view. Watch the binary system travel through the galaxy with a dynamic "Star Flow" effect.
- **MIRA A**: The "Heart" view. Focus on the pulsing Red Giant.
- **MIRA B**: The "Dancer" view. Ride the companion star as it orbits and trails through the stellar wind.

### 🌍 Internationalization (i18n)
- **Dual Language Support**: Seamlessly toggle between English and Chinese (CN/EN).
- **Localized Experience**: All narrative text, settings, and controls are fully translated.

### 🎛️ Glassmorphism Control Panel
- **Custom Settings**: Tweak bloom strength, star count, orbital speed, and more.
- **Dedication System**: Personalize the experience with URL parameters (e.g., `?to=Name`).

## 🛠️ Tech Stack

- **Core**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **3D Engine**: [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) (Three.js)
- **Effects**: [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) (Bloom, Noise, Vignette)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/starline-demo.git
   cd starline-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

## 🤝 Dedication Feature

You can create a personalized link to share with someone special:
Append `?to=YourName` to the URL.

Example: `http://localhost:5173/?to=Alice`

## 📄 License

This project is licensed under the MIT License.

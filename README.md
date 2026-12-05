<div align="center">

# Kids Typing (小练习家)

**A fun, interactive keyboard typing practice app designed for kids.**

<p>
  <strong>English</strong> | <a href="./README.zh-CN.md">中文</a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

</div>

<p align="center">
  <img src="./docs/images/crocodile-mode.png" alt="Kids Typing — Crocodile Challenge Mode" width="100%" />
  <br />
  <em>Crocodile Challenge (Default Mode) — Feed the crocodile, fill the evolution bar, and watch the 98% virtual keyboard guide each key.</em>
</p>

---

## Features

- **4 Engaging Practice Modes**
  - **Crocodile Challenge (Default)**: Press the target key to feed the hungry crocodile. Every hit grows the crocodile and fills the evolution progress bar; reaching each stage threshold (starting at 10, increasing by +10 per level) triggers confetti and evolves the crocodile through 5 color themes (`Emerald`, `Amber`, `Rose`, `Indigo`, `Violet`) synced with the keyboard highlight. Wrong keys roll back progress, and 3 consecutive errors automatically skip to the next key.
  - **Whack-a-Mole**: A mole pops up from a 3D hole with a floating target character. Hit the matching key to swing the hammer with playful animations and voice reactions.
  - **Random Practice**: Focused single-key drills showing oversized uppercase & lowercase letters, glowing keyboard guidance, confetti rewards, and auto-skip after 3 consecutive errors.
  - **Free Practice**: Open exploration mode that displays typed letters in large format, speaks every key aloud, and bursts confetti every 10 characters.
- **1800-Compact (98%) Virtual Mechanical Keyboard**: Realistic dark-themed full layout featuring the main typing cluster, navigation column, and CSS Grid numpad (including multi-row `+` and `Enter` keys) with tactile press animations and pulsing target highlights.
- **Zero-Latency Audio & Voice Guidance**:
  - **Web Audio API**: Synthesizes instant key clicks, ascending success chimes, and soft error thumps with zero external audio loading delay.
  - **Web Speech API**: Reads letters in English (`en-US`) and numbers/symbols/special keys in Chinese (`zh-CN`) with a bright, child-friendly pitch.
- **Global Key Range Settings (`/settings`)**: Choose between **All Keys**, **Letters (A–Z)**, **Top Numbers (0–9)**, **Numpad**, and **Symbols**. Preferences persist automatically in `localStorage` across all modes.
- **Daily Typing Statistics**: Real-time typing speed (WPM) and daily character count persisted per calendar day in `localStorage`.

---

## Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/images/whack-a-mole.png" alt="Whack-a-Mole Mode" width="100%" />
      <br />
      <strong>Whack-a-Mole Mode</strong>
    </td>
    <td align="center" width="50%">
      <img src="./docs/images/random-mode.png" alt="Random Practice Mode" width="100%" />
      <br />
      <strong>Random Practice Mode</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/images/free-mode.png" alt="Free Practice Mode" width="100%" />
      <br />
      <strong>Free Practice Mode</strong>
    </td>
    <td align="center" width="50%">
      <img src="./docs/images/settings.png" alt="Global Practice Settings" width="100%" />
      <br />
      <strong>Global Practice Settings (<code>/settings</code>)</strong>
    </td>
  </tr>
</table>

---

## Tech Stack

| Category | Technology |
| :--- | :--- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Core | [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| UI & Icons | [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/) |
| Audio & FX | Web Audio API, Web Speech API, [Canvas Confetti](https://github.com/catdad/canvas-confetti) |

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or pnpm / yarn)

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/msmaocom/kids-typing.git
cd kids-typing

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a desktop browser (1024px+ viewport recommended for the full 98% keyboard layout).

### Scripts

```bash
npm run dev     # Start local development server
npm run build   # Build optimized production bundle
npm run start   # Start production server
npm run lint    # Run ESLint checks
```

---

## Project Structure

```text
├── docs/
│   └── images/                     # Website screenshots for README
└── src/
    ├── app/
    │   ├── layout.tsx              # Root layout & SettingsProvider
    │   ├── page.tsx                # Main typing workspace & mode switching
    │   └── settings/
    │       └── page.tsx            # Global practice key range settings
    ├── components/
    │   ├── crocodile-challenge.tsx # Crocodile Challenge game component
    │   ├── whack-a-mole.tsx        # Whack-a-Mole game component
    │   ├── keyboard/
    │   │   └── keyboard-view.tsx   # 1800-Compact (98%) virtual keyboard
    │   └── ui/                     # Reusable UI primitives
    ├── config/
    │   └── keyboard.ts             # Keyboard layout & key range definitions
    ├── hooks/
    │   └── use-typing-stats.ts     # WPM & daily character count hook
    └── lib/
        ├── settings-context.tsx    # Persistent practice settings context
        └── utils.ts                # Tailwind class merging helper
```

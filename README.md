# Blockchain Camp Landing (Vue 3)

An immersive landing page for the **Blockchain Camp** Web3 programming course. The experience focuses on high-impact storytelling, cinematic gradients, and GSAP-powered motion to deliver a premium “wow” factor.

## Stack
- Vue 3 with `<script setup>` and Vite
- Tailwind CSS 3.4 (custom theme tokens, glassmorphism UI)
- GSAP + ScrollTrigger for hero reveals, marquee motion, and scroll-based staging
- PostCSS + Autoprefixer

## Getting Started

```powershell
npm install
npm run dev
```

The dev task is also available via VS Code Tasks (`npm: dev`).

### Production Build

```powershell
npm run build
npm run preview # optional local preview
```

## Structure Highlights
- `src/App.vue` – full landing layout: hero, marquee, curriculum, venture labs, mentor roster, FAQ, and CTA.
- `tailwind.config.js` – custom palette (`midnight`, `aurora`, `neon`, `flame`), typography, motion keyframes.
- `src/style.css` – Tailwind entry point with global dark theme baseline.

## Customization Notes
- Update content in `App.vue` to localize copy or adjust modules, mentors, or FAQ entries.
- Animations are orchestrated in `App.vue` (`gsap.context`). Add new selectors to the `.reveal-on-scroll` utility to extend staged reveals.
- Replace CTA targets (`mailto`, `cal.com`) with production links before launch.

## Licensing
All placeholder names, cohorts, and organizations are fictional unless explicitly replaced. Provide your own brand assets, icons, and analytics snippets.

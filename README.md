# NEXORA AI — AI Discovery Universe

> **Explore What Comes Next.**

An interactive 3D AI Discovery Universe built with React 18, TypeScript, Vite, Tailwind CSS, Three.js, React Three Fiber, Drei, Framer Motion, GSAP, Lucide React, and on-demand TensorFlow.js MobileNet v2.

## Features

- **Immersive 3D Hero (`/`)** — Massive animated 3D AI Core with plasma core, wireframe violet lattice, gyroscopic rings, neural connections, starfield, mouse-reactive camera parallax, and scroll-triggered sections.
- **Interactive 3D AI Universe (`/universe`)** — Full-screen 12-planet galaxy covering Generative AI, Agentic AI, Computer Vision, Robotics & Physical AI, Multimodal AI, Neural Networks, NLP, Quantum Computing & AI, AGI Research, Spatial Computing, World Models, and Brain-Computer Interfaces. Includes search highlighting, pause/resume orbits, camera reset, glowing orbital paths, neural cross-links, hover telemetry, and a 2D WebGL fallback.
- **Technology Explorer (`/technologies` & `/technologies/:slug`)** — Searchable & filterable library with dedicated dossier pages featuring **Beginner / Intermediate / Advanced** explanations, interactive workflow steps, key concepts, applications, advantages, limitations, industry use cases, related worlds, and primary references.
- **Interactive AI Lab (`/lab`)** — Five real browser-based experiments:
  1. **Neural Network Visualizer** — Live Tanh MLP + backpropagation trainer with decision boundary heatmap (XOR, Circle, Quadrant).
  2. **Image Recognition Demo** — Local image upload with on-demand **TensorFlow.js MobileNet v2** inference plus instant Canvas pixel diagnostics.
  3. **AI Text Playground** — Transparent deterministic client-side NLP analyzer (tokens, Flesch readability, lexicon tone, keyword counts, heuristic entities — explicitly labeled as not an LLM).
  4. **Computer Vision Explorer** — Real HTML5 Canvas convolution filters (Grayscale, Sobel Edges, Sharpen, Box Blur, Binary Threshold) with live 3×3 kernel matrices.
  5. **AI Agent Workflow Simulator** — Step-by-step goal parsing, planning, real browser tool calls (safe arithmetic evaluator & local index search), observation, verification, and final grounded answer.
- **AI Discovery Radar (`/discoveries`)** — Curated archive of verified primary publications (2017–2025) with direct external source links, category filters, search, and date sorting.
- **3D Future Timeline (`/timeline`)** — Interactive 3D helix ribbon paired with a vertical timeline clearly separating **Documented History**, **Current Research**, and **Speculative Scenarios**.
- **UX & Accessibility** — Global `Ctrl + K` search, responsive mobile navigation, custom glowing cursor with particle trails (auto-disabled on touch and reduced-motion devices), magnetic buttons, breadcrumbs, back-to-top button, lazy-loaded routes, and WebGL error boundaries.

## Run Locally

```powershell
cd C:\Users\Bajrang\.gemini\antigravity\scratch\nexora-ai
npm install --legacy-peer-deps
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build & Preview

```powershell
npm run build
npm run preview
```

## Optional Backend LLM Proxy

Copy `.env.example` to `.env` if you wish to connect a live LLM endpoint through your own backend server (FastAPI or Node.js). Never place private API keys in `VITE_*` frontend variables.

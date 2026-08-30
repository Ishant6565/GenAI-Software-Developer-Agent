---
name: vibe-design-fixer
description: Audits web applications and landing pages for visual aesthetic polish, typography hierarchy, micro-interactions, spatial rhythm, and modern dark minimalist UI aesthetics.
---

# Vibe Design Fixer Skill

Use this skill when auditing and refining frontend web design, landing pages, and interactive dashboards to ensure an elite, high-end visual aesthetic.

## 🎨 Core Design Principles

### 1. Spatial Rhythm & Layout
- Enforce strict 4px/8px spacing grid (`p-4`, `p-6`, `p-8`, `gap-3`, `gap-6`).
- Generous breathing room: Avoid cramped cards and cluttered containers.
- Balanced vertical rhythm: Headings, subheadings, and body copy must have distinct font sizes (`text-xs`, `text-sm`, `text-base`, `text-xl`, `text-2xl`) and line heights (`leading-relaxed`, `leading-tight`).

### 2. Typography & Contrast Hierarchy
- Primary Title: Bold/Extrabold, crisp white (`text-white` / `#FFFFFF`), tight tracking (`tracking-tight`).
- Section Labels & Monospaced metadata: Small uppercase with expanded tracking (`text-[10px] font-mono uppercase tracking-wider text-zinc-400`).
- Body / Supporting Text: Muted zinc (`text-zinc-400` / `text-zinc-300`).
- Interactive Code / Numbers: JetBrains Mono or tabular nums for counters, elapsed timers, and token usage.

### 3. Glassmorphism & Surface Elevation
- Layered surfaces: Base `#000000` -> Cards `rgba(9, 9, 11, 0.8)` -> Sub-panels `rgba(18, 18, 20, 0.9)`.
- Borders: Ultra-crisp 1px translucent borders (`border-zinc-800`, `border-white/10`).
- Shadows & Highlights: Subtle white glow (`box-shadow: 0 0 25px -5px rgba(255, 255, 255, 0.05)`).

### 4. Interactive Micro-Interactions
- Hover states: Smooth `transition-all duration-200` with subtle border brightening (`hover:border-zinc-700`, `hover:bg-zinc-900/80`).
- Active feedback: Scale lifts (`hover:scale-[1.01]`), focus rings (`focus:ring-1 focus:ring-white/30`).
- Animated state indicators: Pulsing status rings, spinning loader badges, and clean checkmarks.

### 5. Responsive Viewport Adaptability
- Mobile-first flexible layouts with responsive breakpoint containers (`grid-cols-1 md:grid-cols-2 lg:grid-cols-12`).

# Frontend 3D Configurator & Interactive Showcase — BAYLINE-Style Patterns

**Read after `frontend-excellence.md`.** This file documents patterns for interactive
3D product configurators, telemetry/motion views, dual-viewport responsive layouts,
and editorial/product web concepts — as exemplified by BAYLINE-style automotive
configurators (interactive 3D car configurator, telemetry/motion views, responsive
mobile/desktop layouts) and editorial product showcases combining art-directed UI/UX,
choreographed motion, and real-time 3D/media rendering.

---

## 1. Visual & Interaction Architecture

### Dual-Viewport Presentation (Desktop + Mobile)

Responsive layouts using:
- **Fluid typography** (`clamp()`) — text scales smoothly between breakpoints
- **CSS Grid / Flexbox** — breakpoint-aware layout without media-query bloat
- **Breakpoint-aware navigation**:
  - Desktop: top bar + side nav
  - Mobile: bottom sheets, drawers, or compact cards
- **No horizontal scroll** at any width from 320px upward
- Touch targets ≥ 44×44 CSS px on mobile

### Interactive Product / Asset Configurator

Live state updates that change materials, colors, camera angles, or part visibility
without page reload:

| Control | Effect |
|---------|--------|
| Paint/finish swatch | Updates PBR material (color, roughness, metalness) on the 3D model |
| Camera preset | Smoothly interpolates (lerp/damp) camera position + target |
| Part visibility toggle | Shows/hides meshes (interior/exterior/top/side views) |
| Spec comparison | Side-by-side animated metric bars (0–100, torque, top speed) |

State is a **single source of truth** — UI panels, comparison views, and 3D/media states
all read from the same dataset.

### Motion-Driven Storytelling & Telemetry

- Scroll-linked or state-triggered transitions
- Animated comparison bars/races (0 to 100)
- Radial gauges / tachometers ("Redline" style)
- Interactive cards / carousels ("Sideways" style product grids)
- **Motion durations** (interactive): 150–300ms; marketing/hero: 500–800ms
- Respect `prefers-reduced-motion` (crossfade or nothing)
- Exits faster than entries (⅓–½ entry duration)

### Editorial & Experimental Typography

- High-contrast display face paired with tight tracking
- Clean metadata tags
- Restrained color palettes (dark surfaces with crisp accents, or bold single-color backdrops)
- One dominant visual idea per screen — no competing sections

---

## 2. Core Tech Stack

| Layer | Choice | Purpose |
|-------|--------|---------|
| Framework & Routing | React / Next.js (or Vite + React/Vue/Svelte) | Component state, view switching, responsive layouts |
| Styling | Tailwind CSS or CSS Modules/variables | Design tokens (colors, spacing, type scale, glass/blur, responsive rules) |
| Animation & Motion | Framer Motion (or GSAP) | Layout transitions, spring/ease curves, scroll progress, animated counters/gauges |
| Real-Time 3D / WebGL | Three.js + React Three Fiber (`@react-three/fiber` + `@react-three/drei`) or Babylon.js | 3D scenes, `.glb/.gltf` models (Draco/Meshopt compressed), HDRI/environment lighting |
| Media & Data | JSON/TypeScript data models | Specs, color hexes, camera positions, copy; optimized images/video for non-3D sections |

---

## 3. Step-by-Step Build Workflow

### Step 1 — Define the Data Model First

Create a single source of truth for every item:

```typescript
// src/data/items.ts
export interface ColorVariant {
  name: string;
  hex: string;
  metalness: number;   // 0–1
  roughness: number;   // 0–1
}

export interface CameraPreset {
  name: 'overview' | 'front' | 'side' | 'rear' | 'interior';
  position: [number, number, number];  // camera [x, y, z]
  target: [number, number, number];    // look-at [x, y, z]
}

export interface Highlight {
  id: string;
  label: string;
  description: string;
  anchor: string;  // mesh name or part identifier
}

export interface Item {
  id: string;
  brand: string;
  name: string;
  tagline: string;
  category: string;
  specs: {
    power: string;
    torque: string;
    zeroToHundred: string;
    topSpeed: string;
    weight: string;
    drivetrain: string;
  };
  colors: ColorVariant[];
  cameraPresets: CameraPreset[];
  highlights: Highlight[];
}
```

### Step 2 — Build the Design System & Shell

- Theme tokens (colors, spacing, type scale, glass/blur surfaces, responsive rules)
- Responsive containers and navigation between sections/views:
  - Hub / Showcase Grid
  - Detail / Configurator
  - Comparison / Telemetry
  - Booking / Action modal

### Step 3 — Integrate the 3D or Visual Stage

1. Load the `.glb` asset; normalize scale and pivot
2. Map UI controls (color swatches, camera buttons, highlight toggles) to React state
3. State smoothly interpolates (lerp/damp) camera positions/targets
4. Update PBR material properties (color, roughness, metalness) or mesh visibility

### Step 4 — Add Motion & Interactive States

- Animate view transitions, gauge/progress indicators, hover/drag interactions
- Keep animations subtle and fast (150ms–450ms UI state; smooth damped motion for cameras)
- Respect `prefers-reduced-motion`

### Step 5 — Optimize Performance & Responsiveness

- Cap device pixel ratio: `Math.min(window.devicePixelRatio, 2)`
- Dispose unused geometries/textures; keep draw calls low for mobile GPUs
- Test narrow mobile (390×844) and wide desktop (1440×900) viewports
- Prevent text clipping, overlapping HUD controls, heavy touch-scroll locks

---

## 4. Detailed Blueprint for Coding Agents

### Goal

Build an interactive responsive web showcase and configurator ("BAYLINE"-style
automotive/product hub) using React, TypeScript, Tailwind CSS, Framer Motion,
and Three.js (`@react-three/fiber` + `@react-three/drei`).

### 1. Data & State Architecture

Typed dataset (`src/data/items.ts`) with 4–6 items, each with:
- `id`, `brand`, `name`, `tagline`, `category`
- `specs`: power, torque, zeroToHundred, topSpeed, weight, drivetrain
- `colors`: array of `{ name, hex, metalness, roughness }`
- `cameraPresets`: `{ overview, front, side, rear, interior }` with position/target
- `highlights`: array of `{ id, label, description, anchor }`

Global UI state: selected item, active view mode, selected color, active camera
preset, active highlight, mobile drawer open.

### 2. Core Views & Features

| View | Features |
|------|----------|
| **Hub / Showcase Grid** | Filterable/selectable cards with bold editorial typography, key stats, quick launch into configurator or comparison |
| **Configurator** | Real-time 3D model viewer (`.glb` with procedural fallback), orbit controls with damping, smooth camera preset transitions, studio environment lighting; paint/finish swatches, camera angles, feature highlights; 2D/UI fallback if WebGL unavailable |
| **Comparison / Telemetry** | Side-by-side comparison, animated `0–100` bars/race, live gauge/readout widget |
| **Action / Reservation** | Drawer/modal form: pick item, finish, date/session; instant confirmation state |

### 3. Layout, Motion & Quality Rules

- **Responsive:** sharp and usable on mobile (390×844) and desktop (1440×900); no horizontal overflow or overlapping controls
- **Motion:** Framer Motion for panel transitions, tab/pill indicators, animated metric bars; respect `prefers-reduced-motion`
- **Modular:** `src/components/`, `src/scene/`, `src/data/`
- **Error states:** loading, error, WebGL-unavailable fallback
- **Quality:** no TypeScript or runtime errors; WCAG AA contrast; keyboard navigable

### 4. Acceptance Criteria

- [ ] Configurator changes material color on swatch click
- [ ] Camera preset transitions are smooth (damped, not instant)
- [ ] Comparison gauges animate 0→100 on state change
- [ ] Mobile drawer opens/closes without layout shift
- [ ] WebGL falls back to static 2D image when unavailable
- [ ] Screenshots pass at 360×640, 390×844, 768×1024, 1280×800, 1440×900
- [ ] Reduced-motion mode disables choreographed animation

---

## 5. Routing to Frontend Modules

For BAYLINE-style work, route through AF Master Intelligence modules:

| Concern | Module |
|---------|--------|
| Overall frontend entry | Read `references/frontend-excellence.md` first |
| Frontend implementation / shell | `af-frontend-design` |
| Polish / anti-slop / finish gate | `af-design-taste` |
| User flows / information architecture | `af-ux-pro-max` |
| Visual identity / color / type / layout | `af-canvas-design` |
| Responsive / accessibility / performance | `af-web-design-guidelines` |
| 3D material / camera / visual hierarchy | `af-canvas-design` + `af-frontend-design` |
| Telemetry / motion views | `af-web-design-guidelines` + `af-ux-pro-max` |

# Portfolio Architecture & Motion Upgrade Spec — `My-portfolio`

## 1. Strict Repository & Git Guardrails
- **DO NOT TOUCH GIT:** Never execute `git init`, `git add`, `git commit`, `git push`, `git checkout`, `git branch`, `git reset`, or any Git CLI commands.
- **No Automated Deployment Changes:** Do not modify Git remotes or run deployment scripts. The repository owner (Joseph Rohith) will review all code changes locally and handle all Git staging, commits, and pushes manually.
- **Live URL Compatibility:** Ensure all asset paths, CSS, and scripts remain compatible with GitHub Pages subpath hosting at `https://rohith676-svg.github.io/My-portfolio/` (use relative paths `./` in vanilla HTML/CSS/JS, or `base: '/My-portfolio/'` if using Vite).

---

## 2. Design Philosophy & Visual Direction
- **Identity:** Joseph Rohith (`J. ROHITH`) — 3rd-year B.Tech Computer Science & Engineering student at SVCE Tirupati, building frontend and full-stack web applications.
- **Aesthetic Rules:**
  - Clean, minimal, editorial developer portfolio following the **60-30-10 color rule**.
  - Avoid generic AI gradients, neon purple/cyan palettes, or cluttered layouts.
  - **Preserve All Existing Sections & Content for Phase 1:** Keep the exact structure and current copy of `Navbar`, `Hero`, `About Me`, `Skills & Tools`, `Selected Projects` (`01`–`05`), `Education`, `Contact`, and the `Rohith's Assistant` interactive chat widget intact while upgrading the scroll atmosphere and footer.
  - **Negative Constraint:** Never add unrequested hosted-platform technologies to skills, tags, or bio text.

---

## 3. Component 1: Scroll-Triggered Background Changer
**Reference Inspiration:** Framer Marketplace — *Background Changer* (by Eduardo Casarini)

### Core Architecture
- **Fixed Full-Viewport Backdrop Layer:**
  - Render a single fixed layer (`position: fixed; inset: 0; width: 100%; height: 100vh; z-index: -1; pointer-events: none;`) behind the entire page.
  - Strip opaque section-level `background-color` overrides from `Hero`, `About`, `Skills`, `Projects`, `Education`, and `Contact` (`background: transparent`) so the fixed backdrop controls the entire page atmosphere seamlessly.
  - Apply smooth GPU-composited transitions (`transition: background-color 650ms cubic-bezier(0.22, 1, 0.36, 1)`).
- **Synchronized Foreground Contrast Tokens (Critical):**
  - Whenever the background shifts between light and dark stops, update root CSS variables (`--bg-surface`, `--text-primary`, `--text-secondary`, `--border-subtle`, `--card-surface`, `--accent`) simultaneously so text, project cards, navbar links, and `Rohith's Assistant` always maintain crisp WCAG AA+ contrast.

### Section-by-Section Color Progression (60-30-10 Editorial Palette)
Configure section triggers (via `IntersectionObserver` with `rootMargin: "-40% 0px -40% 0px"` or scroll-progress thresholds) across the existing sections:
1. **Hero (`#hero`):** `#F7F6F2` (Warm Editorial Paper) — Dark ink text `#141517`, subtle accent `#2563EB`.
2. **About Me (`#about`):** `#F0EFEA` (Soft Stone Neutral) — Dark ink text `#141517`.
3. **Skills & Tools (`#skills`):** `#F7F6F2` (Warm Editorial Paper) — Dark ink text `#141517`.
4. **Selected Projects (`#projects`):** `#111316` (Deep Charcoal Ink — cinematic dark showcase for project cards `01`–`05`) — Crisp off-white text `#F3F2EE`, subtle dark card surface `#191C21`, subtle border `#272B33`.
5. **Education (`#education`):** `#16191E` (Elevated Slate Charcoal) — Crisp off-white text `#F3F2EE`.
6. **Contact & Halftone Footer (`#contact`, `footer`):** `#F7F6F2` (Return to Warm Editorial Paper so the dark ink Halftone Footer wordmark pops cleanly).

### Smooth Scroll Integration
- Add lightweight inertial smooth scrolling (e.g., **Lenis** via CDN/npm or native smooth anchor scrolling paired with `requestAnimationFrame`) with automatic fallback to `scroll-behavior: auto` when `prefers-reduced-motion: reduce` is active.

---

## 4. Component 2: Interactive Halftone Wordmark Footer
**Reference Inspiration:** Framer Marketplace — *Halftone Footer* (Interactive Halftone Wordmark by RS Studio)

### Visual & Layout Behavior
- **Wordmark Text:** Full-width oversized typographic signature displaying `J. ROHITH` (configurable option for `JOSEPH ROHITH`).
- **Alignment:** `Bottom Flush` — sits cleanly at the bottom edge of the footer below a minimal metadata row (`© 2026 Joseph Rohith`, `GitHub ↗` → `https://github.com/Rohith676-svg`, `LinkedIn ↗` → `https://www.linkedin.com/in/rohith-joseph6`, and a one-click email copy action).
- **Color Theme (Paper Preset):**
  - Matches the `#F7F6F2` footer background with `#141517` charcoal halftone dots and a subtle `#2563EB` accent tint near the active pointer radius.
  - Optional subtle print grain texture (`opacity: 0.035`) for editorial print character.

### Technical & Spring-Physics Engine
- **Zero-Dependency HTML5 `<canvas>` Implementation:**
  1. Render `J. ROHITH` onto an off-screen `<canvas>` sized dynamically to the footer width using bold geometric/editorial sans-serif typography (`font-weight: 800`, tight letter-spacing `-0.03em`).
  2. Sample alpha values across a uniform grid (`dotSpacing`: `6px–7px` desktop, `8px–9px` mobile; `baseDotRadius`: `2.2px`) to build particle anchors `(originX, originY)`.
  3. **Pointer Spring Physics:**
     - Track pointer coordinates `(mouseX, mouseY)` relative to the canvas; smoothly clear on `pointerleave`.
     - Within `interactionRadius` (`120px`), apply smooth radial repulsion around the cursor.
     - Integrate each dot's `(x, y, vx, vy)` per frame using spring stiffness (`0.08`) and velocity damping (`0.82`) so particles fluidly part around the cursor and snap crisply back into the letterforms.
- **Performance & Accessibility Guardrails:**
  - Cap canvas DPR at `Math.min(window.devicePixelRatio, 2)`.
  - Recalculate text layout and particle anchors via `ResizeObserver`.
  - Pause the animation loop via `IntersectionObserver` whenever the footer is off-screen.
  - Render a static halftone wordmark with zero particle displacement when `prefers-reduced-motion: reduce` is enabled.

---

## 5. Verification Checklist (For Local Testing Before User's Manual Git Push)
- [ ] Smooth background transitions trigger accurately as each section enters the center viewport.
- [ ] All text, navbar items, project cards (`01`–`05`), and `Rohith's Assistant` remain legible across both light (`#F7F6F2`) and dark (`#111316`) background states.
- [ ] `J. ROHITH` halftone canvas renders crisply on desktop and mobile viewports and responds smoothly to cursor movement.
- [ ] Zero broken relative links or assets when served from a `/My-portfolio/` subpath.
- [ ] Zero Git commands executed by the assistant.
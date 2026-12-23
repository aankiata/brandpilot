# BRANDPILOT · Precision. Presence in Motion.

An independent, locally runnable frontend prototype for a premium automotive campaign and brand-intelligence workspace. It is a concept demonstration, not a commissioned, affiliated, or endorsed Mercedes-Benz product.

## Requirements

- Node.js 20.9 or newer (Node.js 22 LTS recommended)
- npm 10 or newer
- The sibling GSAP checkout at `D:\Codex_projects\GSAP` for the current local dependency declaration

The workspace did not contain an existing BRANDPILOT codebase. This project was created as `D:\Codex_projects\BRANDPILOT`; the source media folders remain intact.

## Run in Visual Studio Code on Windows

1. Open `D:\Codex_projects\BRANDPILOT` in Visual Studio Code.
2. Open **Terminal → New Terminal**.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the local development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

Useful commands:

```bash
npm run typecheck
npm run build
npm run start
```

`npm run start` serves the production build after `npm run build`.

## GSAP setup

The local checkout at `D:\Codex_projects\GSAP` is the official GSAP 3.15.1 package-shaped source tree. Its `package.json` exports ESM, CommonJS, plugin entry points and TypeScript declarations; it includes `src`, `esm`, `dist` and `types`, and its ScrollTrigger source is present. This app uses the correct package imports (`gsap`, `gsap/ScrollTrigger`) and `@gsap/react`'s `useGSAP` hook. It does not copy the entire GSAP repository into the application.

`package.json` points to `file:../GSAP`, so keep the two folders as siblings. If you move BRANDPILOT elsewhere, update that dependency to an installed `gsap` 3.15.x package or to the new relative location, then run `npm install` again. The checked-in GSAP standard license file remains with the source checkout.

## Routes

- `/` — public cinematic campaign story
- `/campaign/the-quiet-arrival` — campaign route
- `/workspace` — campaign workspace overview
- `/workspace/brand-dna`
- `/workspace/audience`
- `/workspace/creative-strategy`
- `/workspace/creative-direction`
- `/workspace/campaign-engine`
- `/workspace/evaluation`
- `/workspace/experience-performance`

## What is implemented

- One GSAP master timeline choreographs six named chapters, pinned and scrubbed on desktop and sticky with native scrolling on mobile. The mobile trigger ends at the section edge so the closing chapter completes before the stage releases. Photo transitions, clip reveals, copy, chapter navigation and progress all follow the same reversible timeline.
- On capable desktop devices, a Three.js GLSL stage blends the genuine photo textures and adds restrained refraction, moving reflections, sparse particles and image-plane camera motion. It is image-based 2.5D, not a 3D Mercedes vehicle model; rendering pauses when the stage leaves view. Mobile uses the DOM photo crossfades and a deliberate close-up crop for the detail chapter.
- Chapter 03 includes accessible hotspots and a moving detail strip that shares the master timeline. The final full-screen photograph carries the campaign statement and a magnetic studio CTA.
- The DOM photo stack is the no-WebGL fallback. The experience supports small screens and reduced-motion preferences.
- Seven connected workspace modules with persistent browser-local demo state, simulated creative output edit/regenerate/compare/reject/approve actions, review checklists and an interactive 30-point scorecard.
- Local Cormorant Garamond and Inter fonts with included OFL license texts.

## Media and verification boundaries

- The collected vehicle photographs are 1024-pixel Flickr preview renditions from the Mercedes-Benz Photopass album credited to Oskar Bakke. They are useful for the prototype and are not full-resolution campaign masters. Before publication, confirm the current usage terms and talent-use window for identifiable people, and credit the photographer as required. See `public/assets/ASSET_NOTES.md` and the source `photo_manifest.csv`.
- All 13 supplied MP4 clips in the source collection were marked portrait, visibly overlaid and not independently cleared. The site does not use them, remove overlays, or infer that their rights are cleared.
- The source photos mix daylight and dusk setups. The experience is edited as an emotional campaign sequence; it cannot claim the frames show one literal trip in real-time order.
- No continuous campaign film is included, so the story uses six stills with explicit chapter transitions and a shader blend on desktop. This is not continuous camera footage.
- There is no authentic 3D vehicle model in the supplied assets. The product display uses genuine photographed imagery, image-based camera movement and clickable observations; it does not fake vehicle geometry or product details.
- The audience notes and workspace metrics are illustrative hypotheses / interface examples. They are not validated research, MBI requirements, or Mercedes-Benz campaign results.
- No AI API, backend, authentication, production database, paid asset or subscription service is used. Workflow edits persist in browser `localStorage` only.

## Verification completed

- `npm run typecheck` passed.
- `npm run build` passed with Next.js 16.5.3 and the sibling GSAP dependency; Next generated `/`, `/campaign/the-quiet-arrival`, `/workspace` and `/workspace/[module]`.
- The local production server started, but HTTP access from the available browser shell timed out and Chrome did not create a screenshot. Frame-to-frame motion, chapter controls and responsive text placement therefore remain unverified in a live browser.
- The assets were inspected directly. Official model references and the project's visual-system notes are in [DESIGN.md](DESIGN.md).

## Troubleshooting

- **`npm` is not recognized:** install Node.js 22 LTS and reopen the VS Code terminal so `node` and `npm` are on PATH.
- **GSAP local dependency cannot be found:** verify `D:\Codex_projects\GSAP\package.json` exists and `package.json` still contains `"gsap": "file:../GSAP"`.
- **Port 3000 is occupied:** stop the other process or run `npm run dev -- --port 3001` and open `http://localhost:3001`.
- **WebGL is unavailable:** the campaign falls back to the authentic still image. The rest of the experience remains usable.
- **Motion is reduced:** the system follows the OS reduced-motion preference and uses the static sequence without pinning or animated shader accents.
- **The shader does not appear:** the campaign keeps the genuine DOM photographs visible when WebGL is unavailable or the device prefers reduced motion.

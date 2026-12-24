# BRANDPILOT · Precision. Presence in Motion.

**BRANDPILOT is an independent brand-intelligence and campaign-engineering prototype for brand strategists and marketing teams exploring how brand knowledge, audience understanding, creative development, campaign planning and evaluation could work as one connected system.**

> Functional frontend prototype · Independent concept study · Not commissioned, affiliated with, or endorsed by Mercedes-Benz.

## Contents

[Live demo](#live-demo) · [Product idea](#the-product-idea) · [Seven modules](#seven-connected-modules) · [Implementation](#what-is-implemented) · [Architecture](#architecture) · [Tech stack](#tech-stack) · [Run locally](#run-locally) · [Engineering decision](#one-key-engineering-decision) · [Project status](#project-status-and-verification) · [Case study](#short-case-study) · [Limitations](#known-limitations) · [Roadmap](#roadmap) · [Licensing](#licensing-and-reuse) · [Project notes](#project-notes)

## Live demo

**[Open BRANDPILOT](https://brandpilot-mu.vercel.app/)** · [Workspace](https://brandpilot-mu.vercel.app/workspace) · [GitHub repository](https://github.com/aankiata/brandpilot)

The live experience uses **The Quiet Arrival**, an independent campaign concept using the Mercedes-Maybach EQS 680 SUV as its creative context.

### Watch the website walkthrough

[![BRANDPILOT live demo](docs/assets/brandpilot-campaign-screenshot.png)](docs/assets/brandpilot-demo.mp4)

[**Watch the full website walkthrough (MP4)**](docs/assets/brandpilot-demo.mp4)

A 43-second browser-recorded walkthrough of the deployed BRANDPILOT prototype, featuring the campaign experience and seven connected workspace modules. The video includes an opening title, section labels and closing card.

### Original UI/UX design exploration

[**Watch the original Canva UI/UX presentation (MP4)**](docs/design-exploration/BRANDPILOT·TheQuietArrivalconceptdeck.mp4)

This presentation documents the original design exploration behind BRANDPILOT.

### A few screens

| Campaign experience | Workspace overview |
|---|---|
| ![The Quiet Arrival campaign](docs/assets/brandpilot-campaign-screenshot.png) | ![BRANDPILOT workspace](docs/assets/brandpilot-workspace-screenshot.png) |

| Creative strategy | Evaluation |
|---|---|
| ![Creative strategy module](docs/assets/brandpilot-creative-strategy-screenshot.png) | ![Evaluation module](docs/assets/brandpilot-evaluation-screenshot.png) |

## The product idea

Brand strategy, audience understanding, creative development, production planning and campaign measurement can become fragmented across teams and tools. BRANDPILOT explores a connected workflow that keeps the reasoning behind a campaign visible as work moves from brand understanding to execution and review.

### Seven connected modules

![BRANDPILOT seven-module workflow](docs/assets/brandpilot-workflow.png)

| Module | What it explores |
|---|---|
| **01 · Brand DNA Intelligence** | Brand positioning, voice, communication principles, product context and guardrails. |
| **02 · Audience & Cultural Intelligence** | Audience hypotheses, motivations, barriers and Indian cultural context. |
| **03 · Creative Strategy Intelligence** | The reasoning chain from brand truth and human truth to a campaign proposition. |
| **04 · Creative Direction Studio** | Creative territories, concepts, narrative and art direction. |
| **05 · Campaign Engineering Engine** | Campaign architecture, scene planning, scripts, deliverables and production requirements. |
| **06 · Brand & Creative Evaluation** | Structured review across brand alignment, audience relevance, originality, product accuracy, execution and measurement readiness. |
| **07 · Experience & Performance Intelligence** | Customer-journey thinking, KPI definitions and measurement planning. |

The intended workflow is iterative: evidence and audience understanding inform strategy; strategy informs creative direction and production; evaluation and measurement planning feed the next round of decisions. Human review remains part of the process.

## What is implemented

- A six-chapter, image-led campaign experience with a scroll-driven GSAP timeline and chapter navigation.
- A Three.js / GLSL image stage on capable desktop devices, with restrained refraction, reflections, particles and image-plane camera motion. This is **image-based 2.5D**, not a real-time 3D vehicle model.
- A DOM-image fallback for devices where WebGL is unavailable, small screens and reduced-motion preferences.
- Seven connected workspace modules with browser-local state, editable sample outputs, simulated edit/regenerate/compare/reject/approve actions, review checklists and a 30-point evaluation scorecard.
- Local Cormorant Garamond and Inter font assets.

**Important:** the workspace demonstrates interaction and workflow design. It does not call an AI model. Creative outputs and workflow actions are illustrative frontend behaviour, not live AI-generated results or production integrations.

## Architecture

BRANDPILOT is organised around two connected frontend experiences: a cinematic campaign experience and a seven-module campaign intelligence workspace.

```mermaid
flowchart TB
    USER["Visitor"] --> APP["Next.js App Router"]

    APP --> CAM["Campaign Experience<br/>/"]
    APP --> WORK["Campaign Workspace<br/>/workspace"]

    CAM --> STORY["CampaignExperience<br/>CinematicStory"]
    STORY --> GSAP["GSAP + ScrollTrigger<br/>Six-chapter timeline"]
    STORY --> THREE["ThreeImageStage<br/>Three.js + GLSL effects"]
    STORY --> FALLBACK["DOM image fallback<br/>Reduced motion / no WebGL"]

    WORK --> SHELL["WorkspaceShell<br/>WorkspacePages"]
    SHELL --> MODULES["Seven workflow modules"]

    MODULES --> MODEL["workspace-model.ts<br/>Evidence, strategy, risks, KPIs"]
    MODULES --> STATE["WorkspaceState.tsx<br/>Edits, reviews, revisions"]

    STATE --> STORAGE["Browser localStorage<br/>Current browser only"]

    STATE -.-> LIMIT["No backend, authentication,<br/>live AI or analytics"]
```

### Architecture notes

- **Campaign experience:** A shared GSAP timeline coordinates the six-chapter photographic story, with Three.js image-based effects and a DOM fallback.
- **Workspace:** Seven modules use shared strategy and workflow data, with connected review and status changes.
- **State management:** React context manages workspace state; `localStorage` provides browser-local persistence.
- **Current boundary:** No server-side database, authentication, remote collaboration, live AI provider or analytics service is connected.

## Tech stack

- **Application:** Next.js, React, TypeScript
- **Animation:** GSAP, `@gsap/react`, ScrollTrigger
- **Creative technology:** Three.js, custom GLSL shader
- **Browser state:** React state and `localStorage`
- **Styling:** CSS

Exact dependency versions are recorded in `package.json` and `package-lock.json`.

## Run locally

**Requirements:** Node.js 20.9 or newer (Node.js 22 LTS recommended) and npm 10 or newer.

```bash
git clone https://github.com/aankiata/brandpilot.git
cd brandpilot
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run typecheck
npm run build
npm run start
```

`npm run start` serves the production build after `npm run build`. **No separate GSAP checkout is required**; GSAP is installed from npm and locked in the repository's package lockfile.

## One key engineering decision

**Keep the campaign sequence coherent without making WebGL a requirement.**

The six chapters are orchestrated by one reversible GSAP master timeline. That keeps imagery, copy, progress and chapter navigation in sync as the viewer scrolls forward or backward. The Three.js shader is a progressive visual layer rather than the source of truth: the DOM image sequence remains available when WebGL is unavailable or reduced motion is preferred.

This lets the prototype demonstrate advanced creative technology while retaining a usable path for more devices and accessibility settings. The shader operates on photographed image planes; it does not simulate vehicle geometry.

## Project status and verification

**Status:** Deployed independent frontend prototype. Built for product exploration, technical demonstration and portfolio review. Not intended as a production-ready SaaS platform.

### Implementation status

| Area | Status | Details |
|---|---|---|
| Campaign experience | Implemented | Six-chapter GSAP-driven photographic experience |
| Workspace | Implemented | Seven connected frontend modules |
| Workflow interactions | Implemented | Editable outputs, review states, checklists and risk tracking |
| Browser persistence | Implemented | State saved using localStorage |
| Responsive experience | Implemented | Desktop and mobile layouts with reduced-motion fallback |
| Backend and authentication | Not implemented | No server-side application or user accounts |
| AI integration | Not implemented | No live LLM API or AI agent |
| Analytics | Not implemented | KPI definitions only; no live tracking |
| Multi-user collaboration | Not implemented | Workspace state is browser-local |

### Verification performed

The implementation verification included:

- **Production build:** Passed during the final implementation review. This was an implementation-stage check, not an automated CI result.
- **Route checks:** The campaign page, workspace overview and seven workspace module routes were checked in the production build.
- **Workspace interactions:** Editing outputs, changing review decisions, updating risks and changing evaluation scores were manually checked for browser-local persistence.
- **Responsive layout:** A 390px mobile viewport was inspected, including the workspace navigation.
- **Motion and rendering:** The reduced-motion fallback and WebGL/DOM presentation paths were inspected.

### Automated testing

No automated unit-test or end-to-end test suite is currently configured. There is no `npm test` command or GitHub Actions CI workflow in this repository.

Available project checks:

```bash
npm run typecheck
npm run build
```

These commands can be used for local TypeScript and production-build verification. Manual verification does not replace an automated regression-testing suite.

**Verification scope:** Checks described above are implementation-stage checks, not an independent security, accessibility, performance or production-readiness audit.

## Short case study

### Challenge

Explore how a campaign concept could move from brand context and audience understanding into creative decisions, production planning and evaluation without losing the reasoning between stages.

### Approach

I treated BRANDPILOT as both a product concept and a working frontend prototype. I mapped the intended workflow into seven modules, then used **The Quiet Arrival** as a concrete campaign context to connect the workspace to a public-facing digital experience.

### What I built

The result combines a six-chapter cinematic campaign page with a seven-module workspace. The campaign experience demonstrates scroll choreography and image-based creative technology; the workspace demonstrates how evidence, hypotheses, strategic choices, production dependencies and human review could be organised together.

### What it demonstrates

Product framing, workflow architecture, frontend implementation and creative-technology execution. It does **not** demonstrate validated audience insight, live AI capability, approved Mercedes-Benz creative or measurable campaign uplift.

### What I would validate next

Test the workflow with marketing practitioners; validate Indian audience hypotheses through research; verify product information against current official sources; and prototype AI-assisted functions only where source traceability and human review can be maintained.

## Known limitations

- **Frontend prototype only:** no backend, authentication, production database or live campaign integrations.
- **Local persistence:** workspace edits are stored in the current browser through `localStorage`; they are not shared across users or devices.
- **No live AI:** generation and regeneration controls demonstrate the interaction model with illustrative content; no AI API or agent is connected.
- **Audience hypotheses:** India audience notes are strategic hypotheses, not primary research or validated market findings.
- **Product verification:** product and market details require review against current official sources before any real campaign use.
- **Measurement:** KPI definitions are planning examples. No analytics events, consent flow, campaign baseline or observed performance data are connected.
- **Image and video rights:** the vehicle photography uses 1024-pixel Flickr preview renditions from a Mercedes-Benz Photopass album credited to Oskar Bakke. Confirm current image usage terms, photographer-credit requirements and talent-use windows before wider publication. The supplied overlaid portrait MP4 clips are not used in the site and have not been independently cleared.
- **No continuous campaign film or 3D model:** the campaign is an edited sequence of separate still photographs with explicit chapter transitions. The shader adds effects to image planes; it does not create continuous filmed footage or vehicle geometry.

## Roadmap

1. **Validate the strategy inputs:** replace audience hypotheses with research and practitioner feedback; document source quality and confidence.
2. **Strengthen product truth:** connect product statements to current, reviewable official sources and make verification status visible.
3. **Prototype selective AI assistance:** start with one or two well-defined workflows, with evidence traceability, guardrails and human approval.
4. **Make measurement real:** define event schemas, consent and privacy handling, baselines and a small set of observable KPIs.
5. **Test with users:** evaluate whether the workflow helps marketing and creative teams make clearer decisions.

## Licensing and reuse

This repository currently does not include a project-level license for the original BRANDPILOT source code. Public visibility on GitHub does not automatically grant permission to copy, modify, redistribute or commercially reuse that code.

### Third-party assets

Some assets included in this repository are subject to separate ownership and licensing terms:

- **Vehicle photography:** Images credited to Oskar Bakke / Mercedes-Benz Photopass. These are 1024px preview renditions. Their use remains subject to the original source terms and applicable image and talent permissions. Confirm clearance before reuse or commercial publication.
- **Fonts:** Cormorant Garamond and Inter are distributed under their respective SIL Open Font License terms. See `public/assets/licenses/`.
- **Trademarks and product imagery:** Mercedes-Benz, Mercedes-Maybach and EQS names and associated marks belong to their respective owners. Their appearance in this project does not imply affiliation or endorsement.

The inclusion of third-party assets in this repository does not grant permission to reuse them.

For asset provenance and review information, see [Asset Notes](public/assets/ASSET_NOTES.md) and the [Photo Manifest](public/assets/photo_manifest.csv).

## Project notes

- [Design notes](https://github.com/aankiata/brandpilot/blob/main/DESIGN.md)
- [Asset provenance and review notes](https://github.com/aankiata/brandpilot/blob/main/public/assets/ASSET_NOTES.md)
- [Photo manifest](https://github.com/aankiata/brandpilot/blob/main/public/assets/photo_manifest.csv)

---

*An independent exploration of how brand strategy, creative work and engineering might connect—not a claim of affiliation or a production-ready marketing platform.*

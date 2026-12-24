# BRANDPILOT implementation report

## Summary

BRANDPILOT is a connected, browser-local frontend prototype built around *The Quiet Arrival* campaign concept. It brings seven campaign-workflow modules together with a six-chapter cinematic experience and makes evidence, risks, evaluation criteria, and measurement requirements visible.

It is a concept and engineering demonstration, not a production campaign platform. It does not include cleared continuous vehicle footage, verified audience research, high-resolution source masters or complete rights clearances, measured campaign results, or production analytics. Workspace scores and sample outputs are illustrative and human-editable; no live AI service is connected.

## Initial project audit

- The project already contained a Next.js and TypeScript frontend, a six-chapter GSAP/ScrollTrigger campaign page, local vehicle image assets, a WebGL image treatment, and seven workspace routes.
- The source set includes 1024 × 768 preview photographs. The supplied short clips are portrait and include visible embedded text/handles; the campaign does not use or obscure them.
- The existing campaign’s chapter transitions were still based on photography. There is no cleared continuous landscape film, authentic vehicle mesh, or audio master in the project to support video scrubbing or a full 3D vehicle scene.
- Workspace routes and images were inspected in the running production build. A short initial route sweep checked images before all below-fold images had decoded; a follow-up decode check confirmed each image on the Creative Direction and Campaign Engineering routes loaded at 1024 × 768 with no failed network responses.

## Architecture and product changes

- Added [lib/workspace-model.ts](./lib/workspace-model.ts) as the shared source for strategy stages, evidence, review criteria, audience hypotheses, creative territories, scene planning, risks, and KPI definitions.
- Rebuilt [components/WorkspaceState.tsx](./components/WorkspaceState.tsx) around versioned browser-local state, migration, output history, approvals, editable statements, module status, scene checks, review answers, and risk status. Changes flag connected work for review.
- Rebuilt [components/WorkspacePages.tsx](./components/WorkspacePages.tsx) with a seven-stage strategy canvas, decision trail, risk register, searchable evidence library, six-dimension scorecard, and seven module-specific workbenches.
- Added [app/workspace/workspace-experience.css](./app/workspace/workspace-experience.css) for the responsive workspace presentation and updated [components/WorkspaceShell.tsx](./components/WorkspaceShell.tsx) with a named mobile module navigation.
- The workspace is local-only. It does not call an AI service, write to a remote approval system, collect analytics, clear media rights, or publish campaign content.

## Cinematic experience

- The campaign has six scroll-controlled chapters with synchronized copy, image transitions, progress state, and reverse-scroll behavior. ScrollTrigger drives the sequence.
- The visible visual treatment uses the supplied photographic stills, image-plane movement, and a WebGL shader. The reduced-motion path falls back to a simpler static presentation.
- The ending now has a brighter front-hero frame, a reduced dark overlay, a quieter proposition, and space around the final vehicle image.
- The page labels its imagery as a photographic sequence of separate campaign stills. It does not suggest that the different setups are continuous footage.
- No real video playback or scrubbing, authentic 3D vehicle geometry, verified Three.js vehicle lighting/reflections, particle system, or cleared soundtrack was added. Those would need genuine, authorized source material and a real vehicle model.

## Workspace capabilities

| Area | Implemented behavior | Evidence and remaining limit |
|---|---|---|
| Brand DNA | Source notes, brand truth, guardrails, editable working statements | Local source/evidence references are visible; no brand-owner approval |
| Audience and culture | Hypothesis views, questions, uncertainty labels | No field research or audience dataset is supplied |
| Creative strategy | Alternatives, rationale, downstream review flags | Simulated local alternatives; not AI-generated research |
| Creative direction | Three visual territories using the supplied photographs | Image rights and model identity still require review |
| Campaign engineering | Six-scene sequence, checks, production dependencies | No cleared continuous video; stills are 1024px previews |
| Evaluation | Brand alignment, audience relevance, originality, product accuracy, execution quality, measurement readiness | User-editable scorecard with evidence, risk, recommendation, and approval state; not a calibrated external benchmark |
| Experience and performance | KPI/event definitions with method and source requirements | No event collection, baseline, attribution, or performance data |

The evaluation interface reports a 0–30 total. Its scores are deliberately editable and should not be read as an independent acceptance result. The scorecard remains below the requested bar because research, product verification, rights, and measurement evidence are absent.

## Verification

- Production build: passed after the final product-code changes.
- Browser routes: `/`, `/workspace`, and all seven workspace module routes loaded in the production build.
- Cinematic behavior: all six chapter positions were inspected; reverse scrolling returned to Chapter 01. The WebGL treatment reported ready on desktop. Reduced-motion mode selected the simplified fallback.
- Workspace interactions: edited strategy persisted across routes; an alternative was created and approved; scene planning, evaluation answer/score, and a risk status changed and persisted; no interaction-script exceptions were reported.
- CTA: `View Campaign` links to `/campaign/the-quiet-arrival`. Its normal, hover, keyboard-focus, and active states were inspected. The link uses the intended champagne underline for keyboard focus without an additional background box or shadow.
- Assets and responsive layout: after awaiting image decode, all nine images on the Creative Direction and Campaign Engineering pages loaded at 1024 × 768; the final focused browser pass reported no failed network responses. The 390px mobile viewport had a 390px document width and a labelled `Workspace modules` navigation.
- Public project previews: Selected campaign and workspace screenshots, the seven-module workflow diagram, and the website walkthrough are available in [`docs/assets/`](./docs/assets/). These are presentation assets, not a complete browser-testing evidence archive.

## Remaining limitations

1. The website is still a photographic scroll experience, not a hybrid video-and-still film. The short-form clips are excluded because of portrait framing, embedded overlays, and unresolved permissions.
2. The supplied stills are 1024 × 768 previews, not verified high-resolution masters. Image provenance, commercial usage rights, talent releases, and model details require human confirmation.
3. The scene imagery uses separate settings and people; it is presented as an editorial sequence, not verified continuous passenger or vehicle chronology.
4. No genuine vehicle mesh, video-scrubbing chapter, production-grade reflection/refraction system, or documented audio master is present.
5. Audience/cultural insights and all performance values remain hypotheses or definitions until research and analytics are connected.
6. The prototype has no backend, authentication, multi-user collaboration, remote approvals, or live AI provider.
7. A generic 404 console entry appeared during the broad route sweep. The focused follow-up asset/network audit returned no failed responses, and all inspected route images decoded; the transient console entry was not traced to a persistent critical defect.


## Public project assets

The following published assets provide visual previews of the implementation:

- [Campaign experience screenshot](./docs/assets/brandpilot-campaign-screenshot.png)
- [Workspace overview screenshot](./docs/assets/brandpilot-workspace-screenshot.png)
- [Creative strategy screenshot](./docs/assets/brandpilot-creative-strategy-screenshot.png)
- [Evaluation module screenshot](./docs/assets/brandpilot-evaluation-screenshot.png)
- [Seven-module workflow diagram](./docs/assets/brandpilot-workflow.png)
- [Website walkthrough (MP4)](./docs/assets/brandpilot-demo.mp4)

These are selected presentation assets, not a complete browser-testing evidence archive.

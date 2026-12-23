# BRANDPILOT visual direction

## Reference and capture context

- Official model reference: [Mercedes-Benz Media — Mercedes-Maybach EQS SUV design and comfort](https://media.mercedes-benz.com/en/article/513c48d1-48d8-4d8a-b2c4-71a1b92d7c89). This is an archived 2023 product release. It describes the upright Mercedes star, black-panel front with vertical chrome trim, continuous rear light strip, Maybach cabin materials and rear lounge atmosphere.
- Official launch reference: [Mercedes-Benz Media — first all-electric Mercedes-Maybach model](https://media.mercedes-benz.com/en/article/77b84178-fd43-4bee-bef5-7d8dc99a9505).
- The local Photopass source images were inspected directly from `public/assets/images`. No external reference images were copied into the project. A browser screenshot of the reference page or this local build was not available during this pass.
- Vehicle source, photographer credit and preview-size limitations are recorded in [public/assets/ASSET_NOTES.md](public/assets/ASSET_NOTES.md) and `public/assets/photo_manifest.csv`.

## Vehicle cues to preserve

The exterior photographs in this prototype show the upright hood star, deep black-panel grille with vertical brightwork, and a wide rear light band. Those cues match Mercedes-Benz's own model description. Keep the photos authentic and do not add badges, model-specific trim, or vehicle geometry through code or generative edits.

The six chapters are an arrival, a desert journey, exterior details, the rear passenger cabin, a dusk arrival and a final exterior signature. The photographs are distinct stills; the daytime journey and dusk arrival make this an editorial campaign story rather than one literal continuous trip.

## Project design tokens

These values describe the current BRANDPILOT prototype; they are not official Mercedes-Benz brand standards.

| Role | Value | Use |
| --- | --- | --- |
| Ink | `#0e0e0f` | Main page background |
| Graphite | `#202126` | Cards and image placeholders |
| Ivory | `#f2ede3` | Primary text |
| Champagne | `#c8b48a` | Small labels, dividers and actions |
| Cool grey | `#8d939b` | Supporting text and inactive controls |
| Display | Local Cormorant Garamond | Campaign headlines and editorial statements |
| Interface | Local Inter | Navigation, body copy and controls |

The campaign uses large serif headlines, narrow uppercase labels, generous dark space and full-bleed vehicle photographs with restrained dark gradients behind text. The wider BRANDPILOT site shares those tokens with its workspace UI.

The opening uses the wide golden-hour road frame. Its headline sits in open sky on the right, clear of the vehicle. The grille photograph reserves a darker area to the right for chapter copy; the full-vehicle dusk image carries the final statement in the upper-left sky.

## Campaign layout and motion

- One GSAP master timeline scrubs the opening reveal, six chapter photo transitions, synchronized headlines, counter, progress line and image shader. Desktop uses a pinned ScrollTrigger; mobile uses a sticky stage within a seven-viewport section, with the timeline ending as the stage reaches the section edge. The timeline reverses naturally when the visitor scrolls back.
- Chapter 03 has three accessible hotspots over the genuine grille photograph and a compact image rail that moves on the same master timeline. Its notes describe visible details and reference Mercedes-Benz model material where relevant.
- The final full-screen image carries the campaign statement, then hands off to a small BRANDPILOT footer.
- On capable desktop devices, the Three.js canvas blends the supplied photo textures and adds restrained reflection, refraction and sparse atmospheric particles. Its camera movement is image-plane movement, not a 3D vehicle model. It stops rendering when out of view and yields to the DOM photo layers when WebGL is unavailable. Mobile uses the DOM photo crossfades and a tighter genuine detail crop.
- Reduced-motion mode removes image-plane movement, the particle loop, pinning and magnetic motion while retaining keyboard-accessible chapter controls and brief scene changes.

## Image references used in the campaign sequence

| Chapter | Local image | Composition note |
| --- | --- | --- |
| 01 · The arrival | `06-Wide-desert-drive.jpg` | Car low in frame with broad sky for the opening title |
| 02 · The journey | `04-Desert-driving-front-three-quarter.jpg` | Moving front three-quarter view with road context |
| 03 · The details | `07-Grille-detail.jpg` | Hood star, grille brightwork and lamp; darker area to the right |
| 04 · The experience | `12-Rear-passenger-seating.jpg` | Two campaign talents in the rear cabin |
| 05 · The reveal | `14-Passenger-door-arrival.jpg` | Passenger beside the vehicle at dusk |
| 06 · The signature | `15-Front-hero-at-dusk.jpg` | Frontal vehicle below open sky for closing copy |

Other available source images remain in the local asset collection for future pages. All local photos are 1024-pixel preview renditions; they will look soft at large 4K displays. Obtain authorized high-resolution masters for a production campaign and verify the usage and talent windows before publishing.

## Remaining checks

- The production build passes. A local server started, but HTTP access from the available browser shell timed out and Chrome did not create a screenshot. Desktop/mobile frame motion and live interaction checks could not be completed here.
- The supplied stills use different daylight and dusk setups. The darker cabin-to-arrival portion is tonally grouped, but the daytime journey frames remain an editorial cut rather than strict real-time chronology.
- No clean cleared campaign video or authentic 3D vehicle model is included. The campaign therefore uses six still photographs and an image-based 2.5D shader stage.
- The supplied MP4 assets were excluded because the source manifest marks them portrait, overlaid and not independently cleared.

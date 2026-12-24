# Game Dev Deck

[Open the 470 illustrated flashcards](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/). The deck starts directly with Coyote time. Press Space or Right to advance, Left to go back, Home or End to jump to a boundary, or / to browse terms. Swipe horizontally on touch screens. The progress bar lets you scrub through cards.

Browse searches titles, aliases, definitions and categories. The bookmark saves a term in this browser. Choose Saved in Browse to find it again. Shuffle keeps the current card first and randomizes the rest. Turn shuffle off to restore the original order. The URL fragment links to the current term.

## Content and illustrations

Each of the 12 entries in the opening list also appears in the categorized list. Each has one card. The deck treats Systems correctness as a heading, keeps the two meanings of rubber-banding separate, and keeps closely related comparisons together. Reflection probes appear in the introduction to probes and again in the specific context of box projection.

The source data in `cards.js` contains the title, explanation, illustration selection and optional search aliases. Diagrams and example values are illustrative. The visual comparisons show the principles behind techniques such as anti-aliasing, denoising and ray tracing. They are not benchmarks or outputs from those algorithms.

## Build and publish

Edit the source on `main`. Run `node build.mjs` with Node.js 24 to create `Game Dev Deck.html`. Open that file in a browser to study offline. The build requires no package installation and writes only to your local checkout. Git ignores the generated file.

For a local preview, set `HOST` to the intended interface and optionally `PORT` and `PREVIEW_HOSTNAME` before running `node serve.mjs`. The preview serves only the browser source and assets.

Pushing to `main` runs [Publish flashcards](.github/workflows/publish.yml). If the build changes, the workflow commits the standalone deck as `index.html` on `gh-pages` and requests a Pages build if one hasn’t started. GitHub Pages serves the root of that branch. To retry publication, run the workflow manually from `main` in the Actions tab.

## Technical references

- [Game Developer on hidden mechanics and coyote time](https://www.gamedeveloper.com/design/appreciating-the-magic-and-power-of-hidden-game-mechanics)
- [Gabriel Gambetta on multiplayer prediction and reconciliation](https://www.gabrielgambetta.com/client-side-prediction-server-reconciliation.html)
- [Jepsen on linearizability](https://jepsen.io/consistency/models/linearizable)
- [Glenn Fiedler on fixed timesteps](https://new.gafferongames.com/post/fix_your_timestep/)
- [AMD GPUOpen on register pressure and occupancy](https://gpuopen.com/learn/occupancy-explained/)
- [Godot on occlusion culling](https://docs.godotengine.org/en/stable/tutorials/3d/occlusion_culling.html)
- [Physically Based Rendering on scattering and sampling](https://pbr-book.org/4ed/Light_Transport_II_Volume_Rendering/Scattering_from_Layered_Materials)
- [NVIDIA on light probes and DDGI](https://developer.nvidia.com/blog/rtx-global-illumination-part-i/)
- [NVIDIA Research on ReSTIR](https://research.nvidia.com/publication/2020-07_spatiotemporal-reservoir-resampling-real-time-ray-tracing-dynamic-direct)
- [NVIDIA Research on SVGF](https://research.nvidia.com/sites/default/files/pubs/2017-07_Spatiotemporal-Variance-Guided-Filtering%3A/svgf_preprint.pdf)

- [Epic Games on Lumen screen traces and scene tracing](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-technical-details-in-unreal-engine)
- [Epic Games on MegaLights sampling](https://dev.epicgames.com/documentation/unreal-engine/megalights-in-unreal-engine)
- [NVIDIA on HBAO+](https://developer.nvidia.com/rendering-technologies/horizon-based-ambient-occlusion-plus)
- [NVIDIA Real-Time Denoisers](https://github.com/NVIDIA-RTX/NRD/blob/master/README.md)
- [Microsoft on inline ray tracing](https://learn.microsoft.com/en-us/windows/pix/gpu-captures/directx-raytracing)
- [NVIDIA Research on blue noise masks](https://research.nvidia.com/publication/2021-12_scalar-spatiotemporal-blue-noise-masks)
- [ACES output transforms](https://docs.acescentral.com/system-components/output-transforms/)
- [Blender on AgX and view transforms](https://docs.blender.org/manual/en/5.0/render/color_management/displays_views.html)
- [Epic Games on Temporal Super Resolution](https://dev.epicgames.com/documentation/en-us/unreal-engine/temporal-super-resolution-in-unreal-engine)
- [AMD on FidelityFX Super Resolution 2](https://gpuopen.com/fidelityfx-superresolution-2/)
- [Intel on XeSS Super Resolution](https://www.intel.com/content/www/us/en/developer/articles/technical/xess-sr-developer-guide.html)
- [Epic Games on PSO precaching](https://dev.epicgames.com/documentation/en-us/unreal-engine/pso-precaching-for-unreal-engine)

## Artwork

The four background and sample sheets below were created with the built-in image generation tool and stored locally as WebP. The character, diagrams, paths, annotations and effect comparisons are assembled in `art.js`. Inter ships with its [SIL Open Font License](assets/inter-LICENSE.txt).

### assets/valley.webp

Use case: stylized-concept. Asset type: panoramic 2D platformer level background for a game design flashcard. Generate one beautiful wide image in landscape aspect ratio 3:1 (e.g. 2112x704). Professional handcrafted chunky 16-bit pixel art, classic gorgeous side scrolling retro game screenshot, clearly visible crisp clusters of square pixels, limited palette. No UI or text. Twilight alpine valley, midnight indigo sky fading to periwinkle, purple and luminous peach pink sunset on the horizon. A few tiny bright golden square stars, a small pale yellow pixel crescent moon upper left at x=22%, y=23%, long streaky coral pixel clouds. Enchanting layers of distant violet mountains and hazy blue pine silhouettes fading away in the depths of the valley. Dark pine trees frame far left and far right. In the foreground, two chunky side-view horizontal floating cliff platforms at the exact same height across a deep open chasm, vivid lime and emerald grassy tops running perfectly flat at 62 percent of canvas height, cute little tufts, a few tiny yellow and white pixel flowers and mushrooms, dark navy and purple pixel rock sides hanging down to bottom, trailing vines. Left cliff comes in from left edge of image and stops with vertical drop at 34 percent width. Right cliff starts at 72 percent width and goes to right edge. MIDDLE 38% OF IMAGE IS AN EMPTY GAP with mountain background only, no platform. Keep middle airy and readable for an overlay to be added later. Empty level, NO character, NO coins, NO path, NO labels, NO arrows or dots, NO lines, no words, no frame, no border, no watermark. Pixel art, not smooth digital painting.

### assets/sprites.webp

Use case: stylized-concept. A square 1536x1536 sprite sheet of exactly 36 separate retro pixel art icons, precisely aligned in a square 6 columns wide by 6 rows high invisible grid. Each icon centered exactly in its own equal size cell, occupying at most 70% of cell width/height, plenty of clear black padding between icons. Pure SOLID BLACK #000000 background, NO frames, no borders, no grid lines, no shadows, no labels, no writing, no additional objects. Each item looks like an exquisite handcrafted richly colored SNES item sprite around 32x32 chunky pixels with dark purple outlines and highlights, visible pixels, vibrant limited palette. Objects must be as follows, each row left to right in this exact order.
Row 1: golden coin, open golden treasure chest, ornate golden key, red pixel heart, sparkling blue diamond, yellow star.
Row 2: pine tree, snowy mountain, medieval castle turret, small cottage, wooden signpost, red flag on flagpole.
Row 3: white gamepad, pale blue desktop computer, purple server rack with glowing lights, stopwatch, blue envelope, yellow folder.
Row 4: golden trophy, wooden crate, leather backpack, rolled parchment map, gold padlock, red winged running shoe.
Row 5: sunny yellow sun, blue rain cloud, glowing campfire, green broad leaf, blue water drop, hanging glowing lantern.
Row 6: blue eye, silver camera, silver gear, magnifying glass, purple music note, audio speaker.
Be rigorous about SIX columns and SIX rows, consistent spacing and perfect centering.

### assets/lake.webp

Stylized-concept. Make a very wide 3:1 panoramic 16 bit pixel art landscape for use in a game development course teaching rendering. A luminous golden sunset behind a little pine covered island with a tiny stone tower and small yellow lit windows on a still blue alpine lake reflecting the tower and sky. The island and tower are in the middle, tower top at 23% height and shoreline at 65% height. Warm soft clouds at dusk. Distant glowy blue mountains. Foreground plants, flowers and rocks only at extreme left and right edges. Brilliant atmospheric perspective, crisp pixels, beautiful contrasting gold and indigo colors, classic adventure indie game pixel art, richly detailed. No UI or text or characters or border. Full bleed landscape format.

### assets/materials.webp

Use case: scientific-educational. A square sprite sheet containing exactly 25 different photorealistic material sample spheres arranged perfectly in an invisible regular 5 x 5 grid. EXACTLY five columns and five rows, each sphere centered in its identical square cell, occupying 80% width of cell. Solid pure black #000000 seamless background, no lines, no text, no labels, no ground, no shadows below. Each object a single round ball, same size. Professional 3D render studio lighting, highlights from upper left. Careful adherence to this EXACT order from left to right in each row:
Row 1: matte red clay, glossy red plastic, clear-coated metallic red car paint, polished mirror chrome, rough matte silver metal.
Row 2: fine brushed gold with anisotropic streak highlight, dark blue velvet with bright sheen around the edges, milky glowing pink wax with subsurface scattering, clear transparent glass with white rim, iridescent rainbow soap bubble.
Row 3: dull dark rough stone, cobblestone with shallow bumps, deep chunky cobblestones jutting out of surface, fine brown leather, smooth oak wood.
Row 4: clean painted blue metal, worn blue paint with rusty patches, brown dried mud, dark wet glistening mud, dark rock with white snow on top.
Row 5: highly polished gold, bright glowing orange, rough green moss, grey and white small checker pattern, white marble with grey veins.
Strictly 5 by 5 grid, no borders. Render realistic tactile surfaces.

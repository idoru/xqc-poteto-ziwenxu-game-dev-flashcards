# ziwenxu_’s list compared with Game Dev Deck

I compared the 345 bullets in the pasted list with the titles, aliases and explanations of all 308 [published cards](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/) at [a943f06](https://github.com/idoru/xqc-poteto-ziwenxu-game-dev-flashcards/commit/a943f06). The original post wasn’t available for a line-by-line edit history. The links below open the existing cards.

- **Missing** means the deck doesn’t teach this topic. A related technique or an incidental mention alone doesn’t count.
- **Partial** means a card gives a starting point. The table identifies the specific idea the new wording adds.
- **Shared** means a combined card or a concrete example already explains the basic idea. A separate card could still add depth.
- **Direct** means the deck already covers the topic as a main subject, including synonymous titles, acronyms and spelling variants.

## Coverage by section

| Section | Missing | Partial | Shared | Direct | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Lighting | 19 | 8 | 5 | 10 | 42 |
| Shadows & Occlusion | 9 | 2 | 4 | 8 | 23 |
| Reflections | 2 | 2 | 2 | 7 | 13 |
| Ray Tracing & Path Tracing | 2 | 4 | 3 | 6 | 15 |
| Materials & Surfaces | 11 | 8 | 7 | 18 | 44 |
| Geometry & Detail | 7 | 3 | 5 | 12 | 27 |
| Atmosphere & Sky | 8 | 4 | 2 | 6 | 20 |
| Water | 3 | 2 | 4 | 3 | 12 |
| Foliage & Nature | 3 | 5 | 2 | 6 | 16 |
| Post-Processing & Camera | 6 | 4 | 2 | 15 | 27 |
| Anti-Aliasing & Upscaling | 4 | 3 | 3 | 3 | 13 |
| Animation & Characters | 9 | 6 | 2 | 7 | 24 |
| VFX & Physics | 13 | 2 | 0 | 0 | 15 |
| Game Feel | 0 | 1 | 2 | 11 | 14 |
| Audio | 4 | 1 | 2 | 5 | 12 |
| World Building | 12 | 3 | 1 | 1 | 17 |
| Performance | 2 | 3 | 2 | 4 | 11 |
| **All sections** | 114 | 61 | 48 | 122 | 345 |

Each bullet counts once in its original section, even if it combines several terms. **114 missing entries give 113 distinct missing labels** after counting Cloud Shadows once. Some related labels may work well on one card.

Other repeats include Ray-Traced Shadows and RT Shadows, Ray-Traced Reflections and RT Reflections, and Camera Shake and Screen Shake. The same card can also answer more than one question. For example, [Animation principles](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#animation-principles) explains both anticipation and follow-through.

## Missing topics

### Lighting (19)

- Baked GI
- Lightmaps
- Lumen-style Hybrid GI
- Skylight Occlusion
- Spherical Harmonics (SH) Lighting
- Directional Light
- LTC Area Lights
- Light Functions / Gobos / Cookies
- Practical Lights
- Motivated Lighting
- Three-Point Lighting
- Rim Light
- Bounce Card / Fill Light
- Light Portals
- MegaLights-style Stochastic Lighting
- Light Leaking Prevention
- Physically Based Light Units (Lux, Lumens, Candela)
- Kelvin Color Temperature
- Time-of-Day Lighting

### Shadows & Occlusion (9)

- Cascade Blending
- Screen-Space Shadows
- Distance Field Shadows
- Cloud Shadows — Also listed under Atmosphere & Sky.
- HBAO+
- Distance Field AO
- Baked AO
- Micro-Shadowing
- Horizon-Based Occlusion

### Reflections (2)

- Hi-Z SSR
- Stochastic SSR

### Ray Tracing & Path Tracing (2)

- RT Translucency
- NRD-style Denoising

### Materials & Surfaces (11)

- Micro-Displacement
- Vertex Color Blending
- Height-Based Blending
- Screen-Space Subsurface Scattering
- Texture Atlases
- Trim Sheets
- Tileable Textures
- Deferred Decals
- Mesh Decals
- Curvature Maps
- Procedural Materials

### Geometry & Detail (7)

- Hierarchical Instanced Meshes
- Octahedral Impostors
- Weighted Normals
- Smoothing Groups
- Kitbashing
- Modular Assets
- Runtime Virtual Texturing

### Atmosphere & Sky (8)

- Mie Scattering
- Exponential Height Fog
- Cloud Shadows — Repeat of Cloud Shadows under Shadows & Occlusion.
- Sky Dome
- Star Field / Night Sky
- Moonlight
- Weather System
- Heat Shimmer

### Water (3)

- Gerstner Waves
- Shoreline Waves — Shoreline wetness describes the mark left by water, not wave motion.
- Flow Maps

### Foliage & Nature (3)

- Pivot Painter
- Grass Interaction
- Dithered LOD Transition

### Post-Processing & Camera (6)

- EV100 Exposure
- Local Exposure
- Anamorphic Flare
- Sharpening
- Cine Camera
- Focal Length / Sensor Size

### Anti-Aliasing & Upscaling (4)

- DLSS
- FSR
- XeSS
- Frame Generation

### Animation & Characters (9)

- Control Rig
- Full-Body IK
- Animation Blending
- Blend Spaces
- State Machines
- Motion Warping
- Additive Animation
- Eye Shading
- Retargeting

### VFX & Physics (13)

- Particle Systems
- GPU Particles
- Niagara-style VFX
- Flipbook Textures
- Soft Particles
- Fluid Simulation
- Smoke / Fire Simulation
- Destruction
- Fracture
- Rigid Body Physics
- Vehicle Physics
- Soft Body
- Debris

### Game Feel (0)

Every entry has at least some coverage.

### Audio (4)

- Ambisonics
- Procedural Audio
- Dynamic Mixing
- Footstep Surface Detection — Randomized variation changes pitch or volume, without detecting the surface.

### World Building (12)

- Data Layers
- Level Instances
- Landscape Sculpting
- Spline Tools
- Road Generation
- Set Dressing
- Composition
- Leading Lines
- Value Hierarchy — Visual hierarchy in the deck focuses on UI. This entry concerns arranging light and dark values in a scene.
- Color Scripting
- Scale Reference
- Clutter / Props

### Performance (2)

- Bindless Rendering
- Render Graph

## Partial matches and changes in scope

### Lighting

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Real-time GI | [Global illumination](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#global-illumination) · [Dynamic diffuse GI](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#dynamic-diffuse-gi) | DDGI is a dynamic example. Explain the general real-time versus baked tradeoff. |
| Irradiance Volumes | [Radiance and irradiance caches](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#radiance-and-irradiance-caches) · [Dynamic diffuse GI](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#dynamic-diffuse-gi) | The deck covers cached lighting and probe grids. Explain sampling irradiance throughout a volume. |
| Surfel GI | [Surfels](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#surfels) | Surfels store light on patches. Explain how the patches exchange or contribute indirect light. |
| HDRI Environment Lighting | [Image-based lighting](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#image-based-lighting) · [HDR rendering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#hdr-rendering) | Explain why the panorama’s dynamic range matters for illumination. |
| Physical Sun & Sky | [Sun and sky intensity](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#sun-and-sky-intensity) · [Atmospheric scattering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#atmospheric-scattering) | The deck treats intensity and scattering separately. Connect sun position to sky lighting. |
| Point / Spot / Rect / Area Lights | [Area lights](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#area-lights) | Area lights are covered. Add point, spot and rectangular emitters and compare their light distributions. |
| Clustered Forward / Deferred Lighting | [Tiled and clustered lighting](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#tiled-and-clustered-lighting) | The card explains depth clusters. Add how forward and deferred renderers use the light lists. |
| Many-Light Sampling | [ReSTIR](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#restir) · [Importance sampling](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#importance-sampling) | Explain how to choose among many candidate lights. ReSTIR is one approach. |

### Shadows & Occlusion

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Shadow Bias / Slope Bias | [Shadow bias](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#shadow-bias) | Constant depth bias is covered. Add how slope changes the offset. |
| GTAO | [Ambient occlusion](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ambient-occlusion) | Named alongside SSAO. Explain what distinguishes GTAO. |

### Reflections

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Specular Highlights | [GGX microfacets](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ggx-microfacets) · [Roughness and metalness](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#roughness-and-metalness) | Highlight shape and roughness appear in the deck. Define the highlight itself. |
| Specular Anti-Aliasing | [Specular aliasing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#specular-aliasing) | The card explains the sparkle artifact. Add how to suppress it. |

### Ray Tracing & Path Tracing

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Ray Queries / Inline Ray Tracing | [Ray tracing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ray-tracing) | Ray queries are a search alias only. Explain inline intersection tests in a shader. |
| RT Global Illumination (RTGI) | [Global illumination](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#global-illumination) · [Ray tracing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ray-tracing) | Connect ray tracing to estimating indirect light. |
| RT Caustics | [Caustics](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#caustics) | The pool example shows the effect. Explain tracing paths that concentrate light. |
| Blue Noise Sampling | [Blue noise and dithering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#blue-noise-and-dithering) | The card explains dithering. Add blue noise as a way to distribute samples. |

### Materials & Surfaces

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Albedo / Base Color | [Roughness and metalness](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#roughness-and-metalness) | The card mentions base color. Define it independently of lighting and shadows. |
| Detail Normal Maps | [Normal mapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#normal-mapping) · [Detail maps](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#detail-maps) | Explain layering a fine normal texture over the main normals. |
| Roughness Maps | [Roughness and metalness](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#roughness-and-metalness) | Add how a texture varies roughness across a surface. |
| Height Maps | [Parallax occlusion mapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#parallax-occlusion-mapping) | The POM example uses a height texture. Define what its values represent. |
| Two-Sided Foliage Shading | [Foliage translucency](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#foliage-translucency) | The card covers transmitted light. Add shading the front and back faces of a leaf. |
| Stochastic Texturing | [Texture bombing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#texture-bombing) | The example randomizes texture pieces. Explain randomized sampling and blending more generally. |
| Grime / Dirt Masks | [Weathering masks](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#weathering-masks) | The card discusses worn paint. Add dirt accumulating in sheltered areas. |
| Moss / Age Layers | [Material layering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#material-layering) · [Weathering masks](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#weathering-masks) | Apply layering and weathering to gradual surface growth and aging. |

### Geometry & Detail

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Billboards | [Impostors](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#impostors) | The card covers flat stand-ins. Explain orienting a plane toward the camera. |
| Mesh Simplification | [Level of detail](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#level-of-detail) | LOD uses simpler meshes. Add how to reduce geometry while preserving shape. |
| Texture Streaming | [Streaming](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#streaming) · [Virtual texturing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#virtual-texturing) · [Mipmapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#mipmapping) | Explain loading and evicting texture detail as needed. |

### Atmosphere & Sky

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Rayleigh Scattering | [Atmospheric scattering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#atmospheric-scattering) | The blue sky and warm sunset example describes the effect. Add the term and distinguish it from Mie scattering. |
| Rain / Snow Particles | [Rain effects](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#rain-effects) · [Snow and dust accumulation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#snow-and-dust-accumulation) | The deck shows rain streaks and settled snow. Add falling particles and how they move. |
| Wind System | [Wind animation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#wind-animation) | The deck animates trees. Add a shared wind field affecting multiple objects and effects. |
| Dust / Haze | [Aerial perspective](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#aerial-perspective) · [Participating media](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#participating-media) | Haze is illustrated by distant scenery. Add airborne dust as a scattering medium. |

### Water

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Depth-Based Water Color | [Underwater light](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#underwater-light) | The card explains absorption over distance. Add how water depth drives surface color. |
| Ripples | [Rain effects](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#rain-effects) | Ripples are mentioned as rain impacts. Explain the spreading surface disturbance. |

### Foliage & Nature

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Vertex Wind | [Wind animation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#wind-animation) | Explain moving mesh vertices to produce the wind motion. |
| Grass Instancing | [Instancing and batching](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#instancing-and-batching) · [Grass blades](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#grass-blades) | Combine the existing concepts to explain drawing many copies of grass. |
| Ground Cover | [Grass blades](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#grass-blades) · [Leaf litter](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#leaf-litter) | Grass and leaf litter are examples. Add their role in covering the terrain. |
| Rocks & Debris Scattering | [Procedural scattering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#procedural-scattering) | Add placement rules specific to rocks and debris. |
| Landscape Layers | [Material layering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#material-layering) · [Terrain blending](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#terrain-blending) | The deck blends materials and object edges. Add overlapping terrain layers. |

### Post-Processing & Camera

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| ACES | [Tone mapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#tone-mapping) | Named only in a comparison with AgX. Explain what ACES does. |
| Filmic Tone Curve | [Tone mapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#tone-mapping) | Explain the shape of the curve in shadows, midtones and highlights. |
| AgX | [Tone mapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#tone-mapping) | Named only in a comparison with ACES. Explain its highlight and color behavior. |
| Per-Object Motion Blur | [Motion blur](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#motion-blur) · [Motion vectors](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#motion-vectors) | Explain independent object movement versus camera movement. |

### Anti-Aliasing & Upscaling

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| TSR (Temporal Super Resolution) | [Temporal upscaling](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#temporal-upscaling) | The deck explains generic temporal upscaling. Add TSR specifically. |
| Temporal Reprojection | [Temporal anti-aliasing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#temporal-anti-aliasing) · [Motion vectors](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#motion-vectors) | Matching pixels is mentioned. Explain mapping earlier samples to the new frame. |
| Jitter | [Temporal anti-aliasing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#temporal-anti-aliasing) | TAA mentions slightly shifted frames. Explain subpixel sample offsets. The multiplayer jitter buffer is unrelated. |

### Animation & Characters

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Skeletal Animation | [Skinning and blend shapes](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#skinning-and-blend-shapes) | Skinning connects vertices to a skeleton. Add how animated bone transforms drive the pose. |
| Physical Animation | [Ragdoll physics](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ragdoll-physics) | An active ragdoll is the example. Expand on driving a simulated body toward an animated pose. |
| Hair / Groom | [Hair and fur strands](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#hair-and-fur-strands) | Strands and highlights are covered. Add how a groom defines hair shape and direction. |
| Facial Animation | [Skinning and blend shapes](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#skinning-and-blend-shapes) | A smile is one blend-shape example. Add facial posing and animation over time. |
| Skin Shading | [Subsurface scattering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#subsurface-scattering) | Skin is an example of subsurface scattering. Add the other components of the skin’s appearance. |
| Secondary Motion | [Animation principles](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#animation-principles) | The scarf illustrates follow-through. Explain secondary movement more broadly. |

### VFX & Physics

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Impact Effects | [Impact frame](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#impact-frame) · [Screen shake](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#screen-shake) · [Feedback layering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#feedback-layering) | The deck covers impact feedback. Add visual effects spawned at the hit location. |
| Screen-Space Effects | [Screen-space GI](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#screen-space-gi) · [Screen-space reflections](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#screen-space-reflections) | SSGI and SSR are examples. Explain their shared use of visible frame data. |

### Game Feel

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Responsive Controls | [Input buffering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#input-buffering) · [Instant feedback](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#instant-feedback) · [Input-to-photon latency](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#input-to-photon-latency) | Input buffering, immediate feedback and latency each cover part of this broader idea. |

### Audio

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Ambient Soundscapes | [Ambience beds](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ambience-beds) | The card covers a background bed. Add individual environmental sounds and how they change. |

### World Building

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| World Partition / Streaming | [Streaming](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#streaming) | Generic streaming is covered. Add how a partition divides the world into cells. |
| Procedural Content Generation (PCG) | [Procedural scattering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#procedural-scattering) · [Tree growth models](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#tree-growth-models) | Scattering and tree generation are examples. Explain the broader generation workflow. |
| Silhouette Readability | [Silhouette detail](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#silhouette-detail) | The existing example covers a recognizable outline. Add separating the shape from its background. |

### Performance

| Listed term | Existing card | What the list adds |
| --- | --- | --- |
| Shader Caching | [Shader precompilation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#shader-precompilation) | Precompilation is covered. Add storing and reusing compiled shader results. |
| PSO Precaching | [Shader precompilation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#shader-precompilation) | The card mentions caching pipeline settings. Explain preparing complete pipeline state objects ahead of use. |
| Overdraw Reduction | [Overdraw](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#overdraw) | The card explains redundant shading. Add ways to avoid it. |

## Already covered, including alternate names and combined cards

### Lighting

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Global Illumination (GI) | [Global illumination](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#global-illumination) | Direct |
| Light Probes | [Light and reflection probes](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#light-and-reflection-probes) | Shared |
| DDGI (Dynamic Diffuse Global Illumination) | [Dynamic diffuse GI](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#dynamic-diffuse-gi) | Direct |
| Radiance Cache | [Radiance and irradiance caches](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#radiance-and-irradiance-caches) | Shared |
| Voxel GI (VXGI) | [Voxel GI](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#voxel-gi) | Direct |
| Screen-Space GI (SSGI) | [Screen-space GI](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#screen-space-gi) | Direct |
| Multi-Bounce Indirect Light | [Multi-bounce GI](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#multi-bounce-gi) | Direct |
| Color Bleeding | [Global illumination](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#global-illumination) | Shared — The red wall tinting a white floor is the example. |
| Sky Light | [Sun and sky intensity](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#sun-and-sky-intensity) | Shared |
| Bent Normals | [Bent normals](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#bent-normals) | Direct |
| Image-Based Lighting (IBL) | [Image-based lighting](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#image-based-lighting) | Direct |
| IES Light Profiles | [Photometric lights](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#photometric-lights) | Direct |
| Emissive Lighting | [Emissive surfaces](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#emissive-surfaces) | Direct |
| Tiled Lighting | [Tiled and clustered lighting](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#tiled-and-clustered-lighting) | Shared |
| ReSTIR | [ReSTIR](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#restir) | Direct |

### Shadows & Occlusion

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Shadow Maps | [Shadow maps](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#shadow-maps) | Direct |
| Cascaded Shadow Maps (CSM) | [Cascaded shadow maps](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#cascaded-shadow-maps) | Direct |
| Virtual Shadow Maps | [Virtual shadow maps](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#virtual-shadow-maps) | Direct |
| PCF Soft Shadows | [PCF and PCSS](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#pcf-and-pcss) | Shared |
| PCSS (Percentage-Closer Soft Shadows) | [PCF and PCSS](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#pcf-and-pcss) | Shared |
| Contact Shadows | [Contact shadows](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#contact-shadows) | Direct |
| Capsule Shadows | [Capsule shadows](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#capsule-shadows) | Direct |
| Ray-Traced Shadows | [Ray-traced shadows](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ray-traced-shadows) | Direct |
| Ambient Occlusion (AO) | [Ambient occlusion](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ambient-occlusion) | Direct |
| SSAO | [Ambient occlusion](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ambient-occlusion) | Shared — The card groups SSAO and GTAO as screen-depth methods. |
| Ray-Traced AO (RTAO) | [Ambient occlusion](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ambient-occlusion) | Shared |
| Specular Occlusion | [Specular occlusion](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#specular-occlusion) | Direct |

### Reflections

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Screen-Space Reflections (SSR) | [Screen-space reflections](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#screen-space-reflections) | Direct |
| Reflection Probes | [Light and reflection probes](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#light-and-reflection-probes) | Shared |
| Reflection Captures | [Light and reflection probes](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#light-and-reflection-probes) | Shared — Covered as capturing the local view for a probe. |
| Box-Projected / Parallax-Corrected Cubemaps | [Box-projected reflections](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#box-projected-reflections) | Direct |
| Planar Reflections | [Planar reflections](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#planar-reflections) | Direct |
| Ray-Traced Reflections | [Ray-traced reflections](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ray-traced-reflections) | Direct |
| Hybrid Reflections (SSR + RT Fallback) | [Hybrid reflections](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#hybrid-reflections) | Direct |
| Glossy Reflections | [Glossy reflections](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#glossy-reflections) | Direct |
| Fresnel | [Fresnel](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#fresnel) | Direct |

### Ray Tracing & Path Tracing

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Hardware Ray Tracing | [Ray tracing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ray-tracing) | Direct |
| BVH (Bounding Volume Hierarchy) | [BVH, BLAS and TLAS](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#bvh-blas-and-tlas) | Shared |
| TLAS / BLAS | [BVH, BLAS and TLAS](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#bvh-blas-and-tlas) | Shared |
| RT Reflections | [Ray-traced reflections](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ray-traced-reflections) | Direct — Repeat of Ray-Traced Reflections. |
| RT Shadows | [Ray-traced shadows](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ray-traced-shadows) | Direct — Repeat of Ray-Traced Shadows. |
| Path Tracing | [Path tracing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#path-tracing) | Direct |
| Denoising | [Denoising](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#denoising) | Direct |
| SVGF / Temporal Denoiser | [Denoising](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#denoising) | Shared |
| Importance Sampling | [Importance sampling](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#importance-sampling) | Direct |

### Materials & Surfaces

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| PBR (Physically Based Rendering) | [Physically based rendering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#physically-based-rendering) | Direct |
| Metallic / Roughness Workflow | [Roughness and metalness](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#roughness-and-metalness) | Direct |
| Normal Maps | [Normal mapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#normal-mapping) | Direct |
| Parallax Occlusion Mapping (POM) | [Parallax occlusion mapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#parallax-occlusion-mapping) | Direct |
| Displacement | [Displacement and tessellation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#displacement-and-tessellation) | Shared |
| Tessellation | [Displacement and tessellation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#displacement-and-tessellation) | Shared |
| Triplanar Mapping | [Triplanar mapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#triplanar-mapping) | Direct |
| Layered Materials | [Material layering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#material-layering) | Direct |
| Material Blending | [Material layering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#material-layering) | Shared |
| Clear Coat | [Clear coat](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#clear-coat) | Direct |
| Anisotropy | [Anisotropy](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#anisotropy) | Direct |
| Sheen | [Sheen](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#sheen) | Direct |
| Thin-Film Iridescence | [Thin-film interference](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#thin-film-interference) | Direct |
| Subsurface Scattering (SSS) | [Subsurface scattering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#subsurface-scattering) | Direct |
| Translucency | [Translucency and transmission](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#translucency-and-transmission) | Shared |
| Transmission | [Translucency and transmission](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#translucency-and-transmission) | Shared |
| Multi-Scatter Energy Compensation | [Energy compensation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#energy-compensation) | Direct |
| GGX / Microfacet BRDF | [BRDF](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#brdf) · [GGX microfacets](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ggx-microfacets) | Direct |
| Detail Textures | [Detail maps](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#detail-maps) | Direct |
| Texture Bombing / Anti-Tiling | [Texture bombing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#texture-bombing) | Direct |
| Decals | [Decals](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#decals) | Direct |
| Wear & Tear / Edge Wear | [Weathering masks](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#weathering-masks) · [Beveled edges](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#beveled-edges) | Shared |
| Weathering | [Weathering masks](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#weathering-masks) | Direct |
| Wetness / Rain Puddles | [Wetness and puddles](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#wetness-and-puddles) | Direct |
| Snow Accumulation | [Snow and dust accumulation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#snow-and-dust-accumulation) | Shared |

### Geometry & Detail

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Level of Detail (LOD) | [Level of detail](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#level-of-detail) | Direct |
| HLOD (Hierarchical LOD) | [Hierarchical LOD](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#hierarchical-lod) | Direct |
| Virtual Geometry (Nanite-style) | [Virtualized geometry](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#virtualized-geometry) | Direct |
| Meshlets / Cluster Culling | [Virtualized geometry](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#virtualized-geometry) | Shared — The card describes selecting visible mesh groups. |
| GPU-Driven Rendering | [GPU-driven rendering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#gpu-driven-rendering) | Direct |
| Indirect Draw | [Indirect draws](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#indirect-draws) | Direct |
| Instancing | [Instancing and batching](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#instancing-and-batching) | Shared |
| Impostors | [Impostors](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#impostors) | Direct |
| Bevel / Chamfer Edges | [Beveled edges](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#beveled-edges) | Direct |
| Silhouette Detail | [Silhouette detail](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#silhouette-detail) | Direct |
| Frustum Culling | [Culling](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#culling) | Shared |
| Occlusion Culling | [Culling](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#culling) | Shared |
| Hi-Z Occlusion | [Hierarchical Z-buffer](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#hierarchical-z-buffer) | Direct |
| Distance Culling | [Culling](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#culling) | Shared |
| Streaming | [Streaming](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#streaming) | Direct |
| Virtual Texturing | [Virtual texturing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#virtual-texturing) | Direct |
| Mipmapping | [Mipmapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#mipmapping) | Direct |

### Atmosphere & Sky

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Physical Sky Atmosphere | [Atmospheric scattering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#atmospheric-scattering) | Direct |
| Aerial Perspective | [Aerial perspective](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#aerial-perspective) | Direct |
| Height Fog | [Height fog](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#height-fog) | Direct |
| Volumetric Fog | [Volumetric fog](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#volumetric-fog) | Direct |
| Froxel Fog | [Volumetric fog](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#volumetric-fog) | Shared |
| God Rays / Light Shafts | [Light shafts](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#light-shafts) | Direct |
| Crepuscular Rays | [Light shafts](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#light-shafts) | Shared — Sunbeams through cloud gaps are an existing example. |
| Volumetric Clouds | [Volumetric clouds](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#volumetric-clouds) | Direct |

### Water

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| FFT Ocean | [FFT ocean](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#fft-ocean) | Direct |
| Water Caustics | [Caustics](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#caustics) | Shared |
| Underwater Fog | [Underwater light](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#underwater-light) | Shared |
| Refraction | [Refraction](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#refraction) | Direct |
| Foam | [Foam and whitecaps](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#foam-and-whitecaps) | Direct |
| Water Reflections | [Planar reflections](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#planar-reflections) | Shared — Still water illustrates planar reflections. |
| Wet Surfaces | [Wetness and puddles](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#wetness-and-puddles) | Shared |

### Foliage & Nature

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Foliage Wind Animation | [Wind animation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#wind-animation) | Direct |
| Tree Impostors | [Impostors](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#impostors) | Shared — The forest is the existing example. |
| Foliage Translucency | [Foliage translucency](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#foliage-translucency) | Direct |
| Leaf Backlighting | [Foliage translucency](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#foliage-translucency) | Shared |
| Alpha-to-Coverage | [Alpha to coverage](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#alpha-to-coverage) | Direct |
| Procedural Scattering | [Procedural scattering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#procedural-scattering) | Direct |
| Biome Rules | [Biome rules](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#biome-rules) | Direct |
| Terrain Blending | [Terrain blending](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#terrain-blending) | Direct |

### Post-Processing & Camera

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| HDR Rendering | [HDR rendering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#hdr-rendering) | Direct |
| Tone Mapping | [Tone mapping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#tone-mapping) | Direct |
| Color Grading | [Color grading](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#color-grading) | Direct |
| LUTs | [Color grading](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#color-grading) | Shared |
| Auto-Exposure / Eye Adaptation | [Exposure and eye adaptation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#exposure-and-eye-adaptation) | Direct |
| Bloom | [Bloom and glare](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#bloom-and-glare) | Direct |
| Lens Flare | [Lens flare](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#lens-flare) | Direct |
| Depth of Field (DoF) | [Depth of field](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#depth-of-field) | Direct |
| Bokeh | [Depth of field](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#depth-of-field) | Shared |
| Motion Blur | [Motion blur](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#motion-blur) | Direct |
| Chromatic Aberration | [Chromatic aberration](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#chromatic-aberration) | Direct |
| Vignette | [Vignetting](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#vignetting) | Direct |
| Film Grain | [Film grain](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#film-grain) | Direct |
| Lens Distortion | [Lens distortion](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#lens-distortion) | Direct |
| Physical Camera (Aperture, Shutter, ISO) | [Physical camera](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#physical-camera) | Direct |
| Camera Shake | [Screen shake](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#screen-shake) | Direct — Also listed as Screen Shake under Game Feel. |
| White Balance | [White balance](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#white-balance) | Direct |

### Anti-Aliasing & Upscaling

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| TAA (Temporal Anti-Aliasing) | [Temporal anti-aliasing](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#temporal-anti-aliasing) | Direct |
| MSAA | [MSAA, FXAA and SMAA](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#msaa-fxaa-and-smaa) | Shared |
| FXAA | [MSAA, FXAA and SMAA](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#msaa-fxaa-and-smaa) | Shared |
| SMAA | [MSAA, FXAA and SMAA](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#msaa-fxaa-and-smaa) | Shared |
| Motion Vectors | [Motion vectors](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#motion-vectors) | Direct |
| Dynamic Resolution | [Dynamic resolution](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#dynamic-resolution) | Direct |

### Animation & Characters

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| IK (Inverse Kinematics) | [Inverse kinematics](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#inverse-kinematics) | Direct |
| Foot IK / Foot Placement | [Inverse kinematics](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#inverse-kinematics) | Shared |
| Motion Matching | [Motion matching](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#motion-matching) | Direct |
| Root Motion | [Root motion](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#root-motion) | Direct |
| Procedural Animation | [Procedural animation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#procedural-animation) | Direct |
| Ragdoll | [Ragdoll physics](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#ragdoll-physics) | Direct |
| Cloth Simulation | [Cloth simulation](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#cloth-simulation) | Direct |
| Strand Hair | [Hair and fur strands](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#hair-and-fur-strands) | Direct |
| Blend Shapes / Morph Targets | [Skinning and blend shapes](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#skinning-and-blend-shapes) | Shared |

### Game Feel

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Hit Stop | [Hitstop](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#hitstop) | Direct |
| Screen Shake | [Screen shake](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#screen-shake) | Direct — Same effect as Camera Shake above. |
| Camera Lag / Smoothing | [Camera damping](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#camera-damping) | Direct |
| Camera Look-Ahead | [Camera lead](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#camera-lead) | Direct |
| Coyote Time | [Coyote time](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#coyote-time) | Direct |
| Input Buffering | [Input buffering](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#input-buffering) | Direct |
| Animation Canceling | [Animation cancelling](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#animation-cancelling) | Direct |
| Juice | [Juice](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#juice) | Direct |
| Haptics / Rumble | [Haptics](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#haptics) | Direct |
| Easing Curves | [Easing curves](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#easing-curves) | Direct |
| Squash & Stretch | [Squash and stretch](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#squash-and-stretch) | Direct |
| Anticipation | [Animation principles](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#animation-principles) | Shared |
| Follow-Through | [Animation principles](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#animation-principles) | Shared |

### Audio

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Spatial Audio | [Spatial audio](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#spatial-audio) | Direct |
| HRTF | [Spatial audio](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#spatial-audio) | Shared |
| Occlusion / Obstruction | [Occlusion and obstruction](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#occlusion-and-obstruction) | Direct |
| Reverb Zones | [Reverb zones](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#reverb-zones) | Direct |
| Convolution Reverb | [Reverb zones](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#reverb-zones) | Shared |
| Adaptive Music | [Adaptive music](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#adaptive-music) | Direct |
| Doppler Effect | [Doppler effect](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#doppler-effect) | Direct |

### World Building

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Open World Streaming | [Streaming](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#streaming) | Shared |
| Environmental Storytelling | [Environmental storytelling](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#environmental-storytelling) | Direct |

### Performance

| Listed term | Existing card | Coverage |
| --- | --- | --- |
| Frame Budget | [Frame budget](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#frame-budget) | Direct |
| GPU Profiling | [Profiling](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#profiling) | Direct |
| Draw Call Batching | [Instancing and batching](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#instancing-and-batching) | Shared |
| Async Compute | [Async compute](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#async-compute) | Direct |
| Variable Rate Shading | [Variable rate shading](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#variable-rate-shading) | Direct |
| Memory Streaming | [Streaming](https://idoru.github.io/xqc-poteto-ziwenxu-game-dev-flashcards/#streaming) | Shared — The existing example loads and releases world data to control memory. |

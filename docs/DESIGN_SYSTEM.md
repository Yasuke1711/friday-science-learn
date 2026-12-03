# Friday Sessions visual system

## Product identity

Friday Sessions is a community learning room and public knowledge archive. It has its own identity. It is not a sub-brand, visual extension or reskin of the facilitator's portfolio.

The visual metaphor is a **contemporary science journal / field guide**: approachable, curious, tactile and editorial. It should feel like a publication where ideas are investigated, not a software dashboard and not a portfolio.

## Visual references

Use editorial composition, asymmetric grids, clear typographic hierarchy and content-first card layouts. FreeFrontend references that informed the layout exploration:

- [Editorial Grid Magazine Layouts](https://freefrontend.com/css-magazine-layouts/) for asymmetric editorial composition and image/text balance.
- [CSS Grid Examples](https://freefrontend.com/css-grid/) for grid-based layouts with sticky labels and deliberate whitespace.
- [CSS Card Layouts](https://freefrontend.com/css-card-layouts/) for responsive card composition and responsive grid patterns.

These are reference patterns, not templates to copy. Select only the parts that support reading, discovery and learning. Avoid portfolio showcases, holographic effects, neon treatments and decorative motion.

## Colour system

- Paper: `#f5f1e7`
- Deep paper: `#ece6d8`
- Main ink: `#1e2d26`
- Muted text: `#626d64`
- Forest: `#244536`
- Deep forest: `#1b3428`
- Burnt orange: `#d96543`
- Warm yellow: `#e8c96b`
- Secondary blue: `#59798a`
- Surface: `#fffdf8`

Use forest for stable structure and high-contrast learning panels. Burnt orange is the signal accent for active states and important cues. Warm yellow is reserved for annotations and highlights. Subject cards may use quiet semantic tints, but the site must still feel like one publication.

## Typography

- **Archivo:** interface and display sans. Confident, direct headings and readable body copy.
- **Fraunces:** expressive editorial voice for questions, quotations and short emphasis.
- **IBM Plex Mono:** measurements, scientific notation, indices and compact metadata only.

Do not use the typography from the facilitator's portfolio.

## Layout and components

- Masthead navigation is part of the page flow. It is not a floating glass capsule.
- Use a compact editorial navigation with clear active underlines.
- Primary and secondary actions use a modest corner radius, not pill controls.
- Cards use solid surfaces, fine borders and restrained 10–16px radii. No frosted glass, backdrop blur or translucent white layers.
- Use the page grid to create hierarchy: large editorial hero, one featured session, topic tiles, and a clean archive.
- The classroom is a reading environment. Keep a legible central content column, a persistent session outline on desktop, and optional notes/materials to the side.
- Learning blocks should have their own semantic treatment: questions, concepts, worked examples, experiments and reflections must be visually distinguishable.
- Prefer useful diagrams, measurement graphics and topic-specific visual models over abstract decorative orbits.
- Use a consistent layout shell while allowing the content visualisation to change with each subject.

## Interaction and accessibility

- Controls have clear labels, visible focus states and generous hit areas.
- Motion is brief and functional. Respect `prefers-reduced-motion`.
- Keep contrast strong on paper and dark-green surfaces.
- On mobile, the navigation remains usable and the lesson outline moves into the normal reading flow.
- The site must remain usable without WebGL. Three.js is reserved for activities where spatial interaction genuinely improves understanding.

## Do not reintroduce

- The portfolio's cool-indigo colour system.
- DM Sans, Syne, DM Serif Display or JetBrains Mono.
- Floating frosted-glass navigation or glass cards.
- Pill-shaped controls as the defining interaction motif.
- Generic analytics/dashboard furniture, excessive tiny labels or decorative arrows.
- Orbital illustrations used as generic decoration. A visual model must explain something.

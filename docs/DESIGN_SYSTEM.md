# Friday Sessions Design System

This interface is an extension of Onkemetse Khavara's existing portfolio design language. It should feel like the same designer built it, while remaining calm and legible enough for a learning environment.

## Visual references

Primary reference:
- Repository: https://github.com/Yasuke1711/onkemetse-portfolio
- Branch: `redesign/matrix-opening-glass-navigation`
- CSS source: `src/app/globals.css`
- The existing portfolio establishes the floating frosted-glass navigation, cool neutral canvas, soft indigo accent, pill controls, restrained depth and editorial typography.

Secondary inspiration:
- FreeFrontend CSS glassmorphism collection: https://freefrontend.com/css-glassmorphism/
- Use its underlying techniques selectively: translucent surfaces, backdrop blur, fine light borders, edge highlights and soft layered shadows.
- Avoid neon-glow buttons, excessive iridescence, giant gradient blobs, novelty glass refraction and constant motion. The goal is refined translucency, not a sci-fi control panel.

## Core tokens

- Page canvas: `#f3f5fa`
- Secondary cool surface: `#e9edf6`
- Ink: `#202431`
- Muted text: `#626978`
- Accent: `#4856a6`
- Accent dark: `#35417f`
- Accent soft: `#e6eaf7`
- Body: DM Sans
- Display: Syne
- Editorial accent: DM Serif Display
- Technical metadata: JetBrains Mono

These are shared defaults. Topic-specific accents may be introduced as small semantic variations, but must not replace the global palette or turn each session into a completely different website.

## Non-negotiable interface rules

1. **Buttons are pills.** Use a 999px radius for primary actions, secondary actions, navigation chips and filter controls.
2. **No decorative arrows.** Do not add arrow glyphs, arrow-ended buttons or arrow icons to create a false sense of action. Use direct language such as "Open session", "Continue" or "View notes".
3. **No sharp geometry.** Cards, panels, form fields, media frames and rectangular containers all use intentional rounded corners. The radius may vary by hierarchy, but never default to square boxes.
4. **Glass is layered, not muddy.** Use a translucent white surface, a subtle bright border, restrained backdrop blur, an inset light edge and a soft shadow. Keep content contrast readable.
5. **Whitespace does real work.** Use fewer, more deliberate elements. Avoid dense grids of tiny labels, unnecessary counters and decorative metadata.
6. **Typography has hierarchy.** Syne is for display headings and selective labels. DM Sans carries the content. JetBrains Mono is reserved for technical metadata, indices, units and compact labels. Do not set all copy in monospace.
7. **Motion is restrained.** Interactions should feel responsive and purposeful. Respect reduced-motion preferences. Never animate every panel or element continuously.
8. **Content leads.** Learning text, formulas, questions and models must be more prominent than decorative UI. The website should not feel like a generic admin template.
9. **Mobile is a real layout.** Learners open session links from WhatsApp, often on a phone. Preserve readable typography, tappable pill controls and natural content flow.
10. **3D has a teaching job.** Use Three.js when spatial interaction improves comprehension. Use SVG, CSS, Canvas or a static diagram where those are clearer and faster. Every essential 3D activity must have a non-WebGL explanatory fallback.

## Component language

- Floating top navigation: pill-shaped shell, translucent white, fine border, backdrop blur, subtle shadow.
- Primary action: dark ink pill with a restrained indigo hover.
- Secondary action: translucent white pill with fine indigo border.
- Content panel: rounded frosted surface with low-contrast light rim.
- Concept cards: separate rounded surfaces, not square tiles.
- Lesson outline: clear and compact, with a pill highlight on the active section.
- Topic configuration: may tint a label or a visual module; never recolour the complete application without a reason.
- Facilitator Studio: may use a slightly denser workspace layout, but must share the same navigation, pills, rounded panels and type system.

## Anti-patterns

- Square button corners, square cards or square input fields.
- Decorative arrows in buttons, links or cards.
- Bright neon gradients, glowing borders or iridescent buttons.
- A dashboard filled with tiny mono labels.
- Multiple competing accent colours on one screen.
- Excessive glass blur behind long text.
- A 3D model used only as decoration.
- A fixed "course" structure that forces unrelated Friday topics into a school syllabus.

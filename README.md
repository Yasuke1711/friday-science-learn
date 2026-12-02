# Friday Sessions — The Learning Room

A weekly, facilitator-led learning experience for a WhatsApp community. Every Friday is a chance to explore one idea, ask better questions and leave knowing something useful.

The subject is deliberately open. Science is the facilitator's strongest area, but the programme can move between physics, astronomy, computing, mathematics, critical thinking, history, practical knowledge and life skills.

## Product model

**Series → Friday Session → Learning Blocks**

A series is an optional collection. A Friday Session is the core unit and can stand on its own. Learning Blocks are reusable pieces of content chosen to suit the topic.

Examples of learning blocks:
- Explanations and key concepts
- Worked examples
- Images, diagrams and media
- Three.js experiments and other interactive models
- Knowledge checks and short-answer prompts
- Guided experiments and reflections
- Resource lists, timelines and code activities

The classroom shell stays familiar while the subject and activity change.

## Current prototype

- A learner-facing overview introducing the wider programme
- A first session on observation, measurement and evidence
- A reusable typed content model for sessions and blocks
- Subject areas covering science, astronomy, computing, reasoning and everyday knowledge
- A responsive classroom view with a session outline, worked example, knowledge check and learning outcomes
- A Three.js constant-speed motion experiment
- Lightweight local completion tracking

## Technology

- Next.js App Router
- React and TypeScript
- Three.js
- CSS glass surfaces and pill-shaped controls

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run lint
```

## Architecture and planning

- [Product and classroom architecture](docs/PRODUCT_AND_CLASSROOM_ARCHITECTURE.md)
- [Friday Sessions 2027 planning framework](docs/2027_SESSION_PLANNING.md)
- [Portfolio-derived design system](docs/DESIGN_SYSTEM.md)

## Important status notes

This branch is a design and product prototype. It does not yet include a connected facilitator publishing dashboard, database persistence, instructor authentication, learner accounts or live-class synchronization.

The intended publishing architecture is a protected Facilitator Studio backed by Supabase. Published session content will update the learner site automatically. Learners should be able to open a session from WhatsApp without creating an account; progress can remain local until cross-device accounts are genuinely useful.

The current first lesson is draft teaching material and should be reviewed before it is delivered as formal instruction. The Three.js model is a simplified constant-speed demonstration, not a complete physical simulation.

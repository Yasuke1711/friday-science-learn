# Friday Sessions — Learning Lab

An interactive learning space for a weekly community teaching session. Friday Sessions is designed to move across science, astronomy, computing, mathematics, history, critical thinking, practical knowledge and life skills. It is not a physics-only course platform.

## Prototype

The initial prototype contains:
- A learner-facing course overview and first lesson
- A first lesson on scientific measurement
- Worked examples and a short knowledge check
- A Three.js constant-speed motion laboratory
- Responsive learner interface

## Stack
- Next.js App Router
- React
- TypeScript
- Three.js

## Run locally
Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Product direction

The platform is being developed around a flexible content model:

**Series → Friday Session → Learning Blocks**

A series is an optional collection of related sessions. A Friday Session is the core teaching unit and may be a standalone lesson. Learning Blocks are reusable elements such as explanations, diagrams, worked examples, 3D experiments, simulations, questions, reflections, discussion prompts, media and resources.

The subject, visual accent and available interactive tools can change from session to session. The classroom shell, navigation, accessibility and learning interactions remain consistent.

## Current limitations

This is the first front-end prototype. It does not yet include instructor authentication, a content-management dashboard, database persistence, learner accounts, live-class synchronization or server-side progress tracking. Progress currently lives in React state and resets on refresh.

Course content is draft teaching material and should be reviewed by the facilitator before delivery.

Three.js is installed as a local npm dependency rather than loaded from a third-party runtime CDN.

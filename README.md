# CoPilot Car Dealership Landing Page

A high-converting dealership landing page built with Next.js, Tailwind CSS, and shadcn-style reusable UI components.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS v4
- shadcn-style UI primitives (`Button`, `Card`, `Input`, `Badge`)
- Framer Motion (section reveals, list transitions, mobile filter drawer)

## Features

- Sticky nav with responsive mobile behavior
- Hero with search and conversion-focused CTAs
- Live inventory filters (make, fuel, body, max price, min year)
- Animated vehicle grid with result-count updates
- Trust badges and testimonials
- How-it-works section
- Dynamic finance calculator (code-split)
- Multi-step lead form with inline validation
- Accessibility-friendly labels, live regions, and reduced motion support

## Local Setup

Use Node.js 20+:

```bash
nvm use 20
npm install
npm run dev
```

Open http://localhost:3000.

## Quality Checks

```bash
npm run lint
npm run build
```

## Handoff Docs

See `docs/copilot-landing-handoff.md` for:

- UI architecture and component inventory
- Motion system guidance
- Performance and accessibility checklist
- Analytics and A/B test plan
- Mermaid user-flow diagram
- Delivery timeline

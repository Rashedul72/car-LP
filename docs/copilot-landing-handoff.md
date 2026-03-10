# CoPilot Car Dealership Landing Page Handoff

## 1) Information Architecture

1. Sticky navigation
2. Hero with value proposition + search
3. Key features
4. Inventory search and filters
5. Vehicle listings grid
6. Trust and testimonials
7. How it works
8. Finance calculator
9. Multi-step lead capture
10. Footer

## 2) Mermaid Flow

```mermaid
flowchart TD
  Nav[NAV BAR] --> Hero[Hero + Search + CTAs]
  Hero --> Features[Key Features]
  Features --> Filters[Inventory Filters]
  Filters --> Grid[Vehicle Listings Grid]
  Grid --> Trust[Testimonials + Trust Badges]
  Trust --> How[How It Works]
  How --> Finance[Finance Calculator]
  Finance --> Lead[Multi-step Lead Form]
  Lead --> Footer[Footer]

  Hero -->|Search/CTA click| Filters
  Filters -->|Filter change| Grid
  Grid -->|View details| Lead
  Trust -->|Proof reinforces| Lead
```

## 3) Component Inventory (Tailwind + shadcn style)

- `NavigationBar`: sticky, desktop links + mobile menu action
- `Hero`: background media, title/subtitle, primary/secondary CTA, hero search
- `FeatureCards`: 3 value-prop cards
- `SearchFilters`: make/fuel/body dropdowns + price/year sliders
- `VehicleCard`: image, badges, specs, price, CTA
- `TrustSection`: star ratings, testimonials, trust logos
- `HowItWorks`: 3-step explainer cards
- `FinanceCalculator`: monthly estimate with APR/term/down-payment controls
- `LeadForm`: 2-step form with inline validation
- `Footer`: multi-column resource/contact links

## 4) Motion Design System

- Reveal transitions: 200–300ms (`easeInOut`) on section entrances
- Card/list interactions: 100–200ms hover and list reflow
- Mobile filter drawer: slide-in/out ~280ms
- Results updates: `AnimatePresence` for add/remove transitions
- Reduced motion: disables non-essential animation via `prefers-reduced-motion`

## 5) Accessibility Checklist (WCAG 2.1 AA)

- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`
- Form controls have labels or `aria-label`
- Keyboard-focusable controls and visible focus states
- `aria-live` used for dynamic results count updates
- Informative alt text for content images
- Contrast-friendly palette (dark on light / light on dark)
- Reduced-motion media query in global CSS

## 6) Performance Budget Targets

- Initial payload target: <3MB total page resources
- Prioritize LCP media optimization (`next/image`)
- Use dynamic import for non-critical interactive section (`FinanceCalculator`)
- Keep animation on transform/opacity only
- Core goals:
  - LCP <2.5s (mid-tier mobile, good 4G)
  - TTI <5s
  - CLS <0.1

## 7) Analytics Event Plan

- `hero_search_submitted`
- `filter_changed`
- `inventory_card_viewed`
- `lead_step_completed`
- `lead_form_submitted`
- `finance_calculator_interacted`

Recommended properties: `make`, `fuel`, `body`, `max_price`, `min_year`, `results_count`, `source_section`.

## 8) A/B Test Backlog

1. Hero media: static image vs short looped video
2. Primary CTA copy: “Start Buying” vs “Browse Inventory”
3. Trust placement: hero-adjacent vs mid-page
4. Lead form placement: inline section vs sticky CTA trigger

Run one variable per experiment and evaluate conversion to lead submission.

## 9) Delivery Timeline (Agile Estimate)

- Sprint 1 (Week 1–2): IA, UI foundations, hero, inventory, responsive shell
- Sprint 2 (Week 3): finance tools, lead flows, trust and social proof
- Sprint 3 (Week 4): optimization, accessibility audit, analytics and A/B instrumentation

Estimated effort: 3–5 weeks depending on team size and QA depth.
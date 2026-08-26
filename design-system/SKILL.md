---
name: ximena-miranda-portfolio-design
description: Design system for Ximena Miranda's UX portfolio, a research-driven designer and builder. Use this skill to create well-branded interfaces and assets for the portfolio or downstream products. Contains essential design guidelines, typography, color system, spacing structure, and reusable UI components for rapid prototyping and production builds.
user-invocable: true
---

# Ximena Miranda Portfolio Design System

Read the README.md file within this skill for the full design philosophy, component inventory, and token documentation.

## Quick Start

If creating visual artifacts (mocks, prototypes, presentations), copy assets and create static HTML files. If working on production code, link the tokens and import components from the compiled bundle.

### Import in Your Project

```html
<!-- Link global styles -->
<link rel="stylesheet" href="path/to/styles.css">

<!-- Load compiled bundle -->
<script src="path/to/_ds_bundle.js"></script>

<!-- Use components -->
<script>
  const { Button, IconBadge, Stepper } = window.XimenaMirandaDesign;
</script>
```

### Available Tokens

Use as CSS custom properties:

```css
/* Colors */
color: var(--mint);              /* #3FEEB0 - primary accent */
background: var(--yellow);       /* #FFDE03 - secondary */
color: var(--ink);               /* #101010 - body text */

/* Type */
font-size: var(--font-size-display);  /* 56px */
font-weight: var(--weight-h2);        /* 800 */

/* Spacing */
padding: var(--spacing-lg);      /* 24px */
gap: var(--spacing-md);          /* 16px */
```

## Component Reference

### Core Components
- **Button** — `primary` | `accent` | `secondary` variants, 44px min height
- **IconBadge** — Icon + label in mint/yellow circle

### Content Components
- **ProjectCard** — Title, subtitle, role, impact metric
- **DataTable** — Semantic tables for metrics and benchmarks
- **SummaryTable** — Lightweight key findings table

### Navigation & Flow
- **Stepper** — Multi-step flow navigation (Background → Research → Design → Testing → Impact)

### Motion & Interaction
- **WaveField** — Cursor-reactive canvas background; respects `prefers-reduced-motion`
- **NdaGate** — Client-side password gate for sensitive content

## Key Design Principles

**Direct, data-forward voice** — No filler. Bold caps for data labels. Serious, research-credible tone.

**Two-color accent system** — Mint and yellow on dark and white backgrounds. Sharp corners, flat aesthetic.

**Split-column layout** — Narrative + evidence: left column for story, right for visual/data blocks.

**Motion as signature** — Ambient, cursor-reactive wave field behind hero and section breaks.

**Accessibility first** — WCAG AA compliance, semantic HTML, visible focus states, keyboard navigation, respects motion preferences.

## If Invoking Without Guidance

Ask the user:
1. What are you building? (prototype, website section, deck, mockup)
2. Is this a throwaway or production-ready?
3. Any specific component or pattern you need to emphasize?

Then act as an expert designer, outputting HTML artifacts or production code depending on the need. Lean on the color system, type scale, and component inventory to stay on-brand.

---

*Design system for Ximena Miranda's UX portfolio. Questions? Reach out to ximemira@gmail.com or www.linkedin.com/in/xmiranda-phd-ux*

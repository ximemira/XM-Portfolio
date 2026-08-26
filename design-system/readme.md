# Ximena Miranda: Design System

A design system for a UX portfolio website showcasing 10+ years of design, research, and technical leadership across banking, cultural heritage, and digital media. This system emphasizes direct storytelling, data-forward communication, and technical credibility.

## About Ximena

**UX Designer & Researcher** with a PhD in Digital Humanities. Known for rigorous mixed-methods research paired with hands-on maker skills. Specialties: design systems, user research, multilingual form architecture, and bridging research to product. Currently Senior Product Designer at RBC, building enterprise design systems and advancing AI-ready design patterns.

**Career highlights:**

- Governance and maintenance of 80+ component enterprise design system (RBC)
- Redesigned 300+ financial forms, reducing client onboarding time by 40% (Peak Financial Group)
- Led digital heritage platform achieving 80% unassisted completion rate with +5min engagement (Costa Rican cultural initiative)
- Proven track record of taking ownership of unclaimed problems: agentic AI readiness, cross-cultural design, research systematization

## Sources

This design system is built from:

- **Portfolio codebase** (`Portfolio Page/` folder): the ground truth for components and tokens
- **Portfolio brief** (`Portfolio Page/uploads/portfolio-context.md`): full career summary, case studies, and strategic direction
- **Original Canva deck** (`Portfolio Page/uploads/Ximena Miranda UX Designer & Resercher.pdf`): visual and structural reference

## Design Principles

### Content Fundamentals

- **Voice**: Direct, factual, data-forward. No filler or corporate softening.
- **No em dashes**: Never used in copy, anywhere in this system. Use a period, comma, or colon instead.
- **Data labels**: Bold caps (e.g., "IMPACT," "AIM"), mirroring the deck structure, giving clear visual emphasis.
- **Emoji**: Never used. Keeps the brand serious and research-credible.
- **Case study structure**: Background, Research/Aim, Design/Solution, Testing/Results, Impact. Consistent across all projects.

### Visual Foundations

**Color system**: a bold two-color accent palette on neutral ground.

- **Mint** (`#3FEEB0`): Primary accent, CTAs, section backgrounds
- **Yellow** (`#FFDE03`): Secondary accent, data blocks, emphasis
- **Dark Accent** (`#14342B`): Deliberately mint-adjacent (not navy), used for hero sections and dark backgrounds
- **Ink** (`#101010`): Body text, primary UI elements
- **White** (`#FFFFFF`): Page background
- **Grays**: Neutral palette (gray-100 through gray-700) for surfaces, borders, and muted text

**Typography**: unified sans-serif (Inter).

- **Display** (56px, weight 800, tight tracking): Main headlines, bold presence
- **Heading 2** (34px, weight 800): Section headers
- **Heading 3** (26px, weight 700): Subsection titles
- **Body** (18px, weight 400, 1.6 line-height): Narrative text, readable and generous
- **Label** (12px, weight 800, caps, wide tracking): Data labels, metadata

**Layout**

- Two-column split panels for case studies: narrative and research on the left, visual or data block on the right
- Full-bleed mint/yellow blocks as section breaks and emphasis areas
- Generous whitespace; no drop shadows (clean, modern aesthetic)
- Grid-based alignment with consistent padding (24px, 32px, 48px, 64px increments)

**Signature Motion Element**: Wave field canvas.

- Dense, twisted contour lines (dune-like appearance) animating slowly in the background
- Cursor-reactive with spring damping (bends toward cursor, returns smoothly)
- Used behind hero sections and major breaks
- Respects `prefers-reduced-motion` for accessibility

**Shape & Interaction**

- No rounded corners. Sharp, chamfered (notched) corners via `clip-path`, sized 2px (buttons, inputs), 4px (cards, tags), 8px (larger containers)
- Thin 1px borders in light gray (`--gray-200`), no heavy shadows
- Flat, minimalist aesthetic; buttons and CTAs drive interaction
- Focus states: 1px mint outline ring, chamfered to match the element

**Imagery & Graphics**

- No decorative SVGs; icons sourced from Lucide (open-source, CDN-loaded)
- Icons shown in solid mint or yellow circle badges for emphasis
- Data visualizations as semantic HTML tables
- No AI slop: no aggressive gradients, emoji, or trendy visual shortcuts

## Component Inventory

### Core (`components/core/`)

- **Button**: Primary (yellow bg), accent (mint bg), secondary (outlined, transparent bg). All have 44px min height, chamfered corners, and a visible focus ring.
- **IconBadge**: Icon inside a solid mint/yellow circle with a label; used for research, user insight, and impact callouts.

### Cards (`components/cards/`)

- **ProjectCard**: Displays project title, subtitle, tags, and an image slot. Used in portfolio listings.

### Data (`components/data/`)

- **DataTable**: Semantic table with a dark header row, for heuristic scores, engagement metrics, and benchmarking data. Props: `headers` (string array) and `rows` (array of string arrays, one per row, matching the header length).
- **SummaryTable**: Compact yellow key/value table for at-a-glance project summaries and research takeaways. Props: `rows`, an array of `{ key, value }` pairs.

### Navigation (`components/navigation/`)

- **Stepper**: Numbered navigation (Background, Research, Design, Testing, Impact). Built from native buttons, so it is keyboard-reachable by default; used for case study multi-step flows.
- **NavLink**: Animated link with a sliding mint underline on hover. Underline starts 4px displaced right and slides into place over 200ms.

### Motion (`components/motion/`)

- **WaveField**: Animated canvas background with cursor-reactive physics. Dense contour lines with spring damping. Respects `prefers-reduced-motion`.

### Security (`components/security/`)

- **NdaGate**: Client-side password gate for sensitive case study details. Used for Peak Financial Group NDA-gated content. Props: `title`, `description`, `password`, `onUnlock`.

## Intentional Additions

The following components are not from a standard UI kit. They are project-specific tools built directly from the portfolio brief:

- **IconBadge**: Extends core button/badge patterns to icon and label combinations, giving visual emphasis to research insights.
- **WaveField**: Signature motion element requested in the brief, creating ambient, cursor-reactive background energy.
- **NdaGate**: Security requirement for the Peak case study, protecting client-sensitive design and compliance details.
- **Stepper**: Navigation pattern for multi-step case study flows, matching the slide-deck structure from the original Canva presentation.
- **SummaryTable**: Lightweight table for key research takeaways, distinct from the heavier DataTable used for metrics.

## Spacing & Structure

### Spacing Scale (4px base, 2x progression)

- `--spacing-xs`: 4px
- `--spacing-sm`: 8px
- `--spacing-md`: 16px
- `--spacing-lg`: 24px (standard padding/margins)
- `--spacing-xl`: 32px
- `--spacing-2xl`: 48px (section spacing)
- `--spacing-3xl`: 64px
- `--spacing-4xl`: 80px (hero sections)
- `--spacing-5xl`: 96px

### Corners

No rounded corners, anywhere. Sharp, chamfered (notched) corners via `clip-path`, sized 2px (buttons, inputs), 4px (cards, tags), 8px (larger containers).

### Shadows

- `--shadow-subtle`: Used for light hover states
- `--shadow-medium`: Used for cards and lifted states
- `--shadow-focus`: Reference value for the mint focus ring

## File Structure

```
/
├── styles.css                    # Global entry point (@import only)
├── tokens/
│   ├── colors.css                # Color palette and semantic aliases
│   ├── typography.css            # Type scale, weights, tracking
│   └── spacing.css                # Spacing scale
├── components/
│   ├── core/
│   │   ├── Button.jsx
│   │   ├── Button.d.ts
│   │   ├── Button.prompt.md
│   │   ├── IconBadge.jsx
│   │   ├── IconBadge.d.ts
│   │   ├── IconBadge.prompt.md
│   │   └── core.card.html        # @dsCard specimen
│   ├── cards/
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectCard.d.ts
│   │   ├── ProjectCard.prompt.md
│   │   └── cards.card.html       # @dsCard specimen
│   ├── data/
│   │   ├── DataTable.jsx
│   │   ├── DataTable.d.ts
│   │   ├── DataTable.prompt.md
│   │   ├── SummaryTable.jsx
│   │   ├── SummaryTable.d.ts
│   │   ├── SummaryTable.prompt.md
│   │   └── data.card.html        # @dsCard specimen
│   ├── navigation/
│   │   ├── Stepper.jsx
│   │   ├── Stepper.d.ts
│   │   ├── Stepper.prompt.md
│   │   ├── NavLink.jsx
│   │   ├── NavLink.d.ts
│   │   ├── NavLink.html          # @dsCard specimen
│   │   └── navigation.card.html  # @dsCard specimen
│   ├── motion/
│   │   ├── WaveField.jsx
│   │   ├── WaveField.d.ts
│   │   ├── WaveField.prompt.md
│   │   └── motion.card.html      # @dsCard specimen
│   └── security/
│       ├── NdaGate.jsx
│       ├── NdaGate.d.ts
│       ├── NdaGate.prompt.md
│       └── security.card.html    # @dsCard specimen
├── guidelines/
│   ├── colors-accent.html        # @dsCard
│   ├── colors-dark.html          # @dsCard
│   ├── colors-neutral.html       # @dsCard
│   ├── type-display.html         # @dsCard
│   ├── type-body.html            # @dsCard
│   ├── spacing.html              # @dsCard
│   ├── radii.html                # @dsCard
│   └── patterns.html             # @dsCard
├── templates/
│   └── navigation/                # Navigation template + ds-base.js loader
└── readme.md                      # This file
```

## Using This Design System

### For Portfolio Projects

1. Import the global styles: `<link rel="stylesheet" href="path/to/styles.css">`
2. Load the compiled component bundle: `<script src="path/to/_ds_bundle.js"></script>`
3. Use components from the namespace: `const { Button, IconBadge } = window.XimenaMirandaPortfolioDesignSystem_82e726`

### For Consuming Projects

This design system is structured to be consumed by downstream projects (e.g., the actual portfolio website). Components, tokens, and guidelines are all discoverable via the Design System tab and can be referenced in builds.

### Design Tokens

All tokens are available as CSS custom properties:

- Colors: `var(--mint)`, `var(--yellow)`, `var(--dark-accent)`, etc.
- Typography: `var(--font-size-display)`, `var(--weight-h2)`, etc.
- Spacing: `var(--spacing-lg)`, `var(--spacing-2xl)`, etc.

### Accessibility

- All components have WCAG AA compliant contrast ratios
- Focus states are visible: a 1px mint outline ring, chamfered to match the element
- Keyboard navigation is fully supported on Stepper and other interactive components
- WaveField respects `prefers-reduced-motion`
- Semantic HTML used throughout

## Caveats

- **Icons**: Sourced from Lucide CDN (`unpkg.com/lucide-static`). This is a deliberate choice to avoid bundling binaries; icons load at runtime.
- **Component namespace**: Verify the compiled namespace matches `XimenaMirandaPortfolioDesignSystem_82e726` (check against `_ds_manifest.json` if the bundle was recently recompiled).
- **NdaGate**: Client-side password only; use a real authentication system for production environments.
- **WaveField**: Canvas-based animation; performance on low-end devices may vary. Respects `prefers-reduced-motion` to disable animation for accessibility.

## Contact

**Ximena Miranda**

- Email: ximemira@gmail.com
- LinkedIn: www.linkedin.com/in/xmiranda-phd-ux
- Phone: +1 (438) 880-6493

---

*Design system compiled and maintained by Claude. Last updated: August 2026.*

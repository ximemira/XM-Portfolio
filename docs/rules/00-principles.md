# Principles (one page)

Read this first. Each line links to the full rule.

**The look** ([style.md](style.md))
Flat, bold, geometric research report. Mint ground, yellow structure, ink text, crimson only for negatives. Chamfered corners, diamond markers, orthogonal connectors. No shadows, no gradients, no rounded cards, no ornament that carries no information.

**The grid** ([grid.md](grid.md))
One 12-column Swiss grid per page. Every edge on a column line. Flush-left, ragged-right. Unequal splits (7/5, 8/4), never mirrored. Spacing in multiples of 8. White space is structure.

**The words** ([content.md](content.md))
Headlines state conclusions. Evidence in every claim: a number, a method, a sample. First person in case studies, third person in the bio. No hype words. Proofread; never copy from the source PDFs.

**The drawings** ([illustration.md](illustration.md))
Two-pixel strokes, chamfers, diamonds, hatching for depth. Starter SVGs live in `src/assets/illustrations/`.

**Motion** ([motion.md](motion.md))
Wave field and parallax are ambient background layers, never on text. 150ms hover feedback. Everything honours `prefers-reduced-motion`.

**Accessibility** ([accessibility.md](accessibility.md))
Ink on mint, yellow and white (white on mint fails). 16px minimum reading size, 44px targets, visible 3px ink focus ring, semantic elements, no meaning by colour alone.

## How the code enforces this

1. **Tokens only.** Colours, spacing, type and shape come from `src/styles/tokens/`. Raw hex, off-scale px, shadows and gradients fail lint.
2. **One home per component.** Every component lives in `src/design-system/<layer>/<Name>/` with the same six files, and is imported from `@ds` only.
3. **Compose, don't multiply.** Bigger components are built from smaller ones (`Stack`, `ChamferCard`, `Figure`, `Heading`, `Text`, `StatTile`) and their variants. A new look is first a variant of an existing component, then a recipe documented in its `RULES.md`; only then a new component.
4. **Variation by typed props.** Components accept no `className` or `style`. A new look is a new documented variant.
5. **Every component has `RULES.md`.** `npm run ds:index` fails without it.
6. **Accessibility is tested.** `jsx-a11y` lint plus axe on every story in a real browser (including contrast) fail the build; keyboard and screen-reader checks stay manual.

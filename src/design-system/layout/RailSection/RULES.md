---
name: RailSection
layer: layout
status: beta
element: <section>
tokens: [--rail-width, --color-surface-structure, --color-surface-mint, --font-size-h2, --font-size-lead, --outline-stroke, --grid-margin]
a11y: [section is a region named by the rail, rail is decorative and aria-hidden, rail collapses to a top bar under 720px, ink text on yellow and mint]
---

# RailSection

A case-study section with the deck's vertical rail: Overview, Exploration, Definition, Brand identity, Testing, Impact.

## Use when
- Each of the six main sections of a case-study page. The names match the `Stepper` steps.

## Don't use when
- Landing-page screens or any non-case-study section.
- Naming something that is not one of the six rail names. The type allows only those.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | Overview \| Exploration \| Definition \| Brand identity \| Testing \| Impact | required | Also the accessible name of the section. |
| `sub` | string | none | Outlined white sub-label. Decorative only. |
| `tone` | yellow \| mint | yellow | Rail colour. Mint on showcase and brand-identity sections. |
| `ground` | white \| mint | white | Colour behind the content. Alternate white and mint. |
| `id` | string | none | Anchor for the Stepper (`#exploration`). |
| `children` | ReactNode | required | Put a `Container` or a band inside. |

## Accessibility contract
- A `section` with `aria-label` is exposed as a region. Headings inside it define the structure.
- The rail's text is `aria-hidden`: it repeats the region name, so screen readers do not hear it twice.
- Never put information only in `sub`; it is decorative.
- Under 720px the rail is a top bar and the name reads left to right.

## Do
- Give each rail an `id` that the Stepper links to.
- Alternate white and mint grounds between neighbouring sections.

## Don't
- Don't put two mint grounds next to each other without a yellow or mint rail between them.
- Don't use the rail for navigation: it is a label.

## Related
`Stepper`, `ImpactBand`, `TakeawayBand`, `Container`

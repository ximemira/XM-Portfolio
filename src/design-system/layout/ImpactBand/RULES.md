---
name: ImpactBand
layer: layout
status: beta
element: <section>
tokens: [--color-surface-mint, --marker-size, --border-strong, --space-3, --space-4, --space-6, --font-size-body, --white]
a11y: [named region, ordered list with list role kept for Safari, nodes and line are decorative, ink text on mint, stacks under 720px]
---

# ImpactBand

The full-bleed mint "My impact" band at the end of Overview: diamond nodes on a white line, one short phrase each.

## Use when
- Summarising 4 or 5 outcomes at the end of the Overview section.

## Don't use when
- Detailed results with numbers and methods: use `StatTile` and `DataTable` in Testing.
- Closing a case study: use `TakeawayBand`.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | "My impact" | |
| `items` | string[] | required | 4 or 5 phrases, each with a number where one exists. |
| `level` | 2 \| 3 | 3 | Heading level of the title. |

## Accessibility contract
- An ordered list: the sequence is real. The line and diamonds are CSS decoration and add nothing to the accessibility tree.
- Ink on mint (high contrast). The white line and node edges are decorative, so the 3:1 non-text rule does not apply to them.
- Under 720px the nodes stack vertically with the line on the left.

## Do
- Keep each phrase to one line of 8 words or fewer, number first.

## Don't
- Don't use more than 5 nodes, or put two mint bands back to back.

## Related
`TakeawayBand`, `StatTile`, `RailSection`

---
name: ImpactBand
layer: layout
status: beta
element: <section>
tokens: [--color-surface-mint, --space-3, --space-4, --space-6, --grid-margin]
a11y: [named region, ordered list with list role kept for Safari, nodes and line are decorative, ink text on mint, stacks under 720px]
---

# ImpactBand

The full-bleed mint "My impact" band at the end of Overview: diamond nodes on a white line, one short phrase each.

## Use when
- Summarising 4 or 5 outcomes at the end of the Overview section (text only).
- The landing page's "By the numbers" band (key values with text, closed by a bare diamond).

## Don't use when
- Detailed results with methods: use `StatTile` and `DataTable` in Testing.
- Closing a case study: use `TakeawayBand`.

## Variants and props
The band only arranges `TimelineNode`s; each node's look is in `TimelineNode/RULES.md`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | `(string \| { value?, text? })[]` | required | 4 or 5. A string is text only. `{ value }` is a key value alone; `{ value, text }` adds its meaning. The first is the start node, the last the end node. |
| `terminator` | boolean | false | Closes the line with a bare diamond after the last item; every item is then a start or middle node. |
| `title` | string | "My impact" | Also the band's accessible name. |
| `showTitle` | boolean | true | Hide the visible title when a heading already sits above the band. |
| `titleSize` | `h3` \| `label` | `h3` | `label` = small bold caps ("By the numbers"). |
| `level` | 2 \| 3 | 3 | Heading level of the title. |

## Accessibility contract
- An ordered list of `TimelineNode`s: the sequence is real. The line and diamonds are CSS decoration and add nothing to the accessibility tree.
- Ink on mint (high contrast). The white line and node edges are decorative, so the 3:1 non-text rule does not apply to them.
- Under 720px the nodes stack vertically with the line on the left.

## Do
- Keep each phrase to one line of 8 words or fewer, number first.

## Don't
- Don't use more than 5 nodes, or put two mint bands back to back.

## Related
`TimelineNode`, `TakeawayBand`, `StatTile`, `Stack`, `RailSection`

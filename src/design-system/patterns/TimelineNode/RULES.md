---
name: TimelineNode
layer: patterns
status: beta
element: <li>
tokens: [--marker-size, --border-strong, --space-3, --space-4, --white, --ink, --color-text]
a11y: [list item inside an ordered list, diamond and line are decorative, ink text on mint, stacks under 720px, order is the sequence]
---

# TimelineNode

One diamond on a line with a key value and/or text under it. The part that impact bands, proof bands and career timelines are made of. A `start`, `middle` and `end` position make the nodes join into one line.

## Use when
- Inside an `ImpactBand`, or any ordered sequence on a mint ground that is shown as a line (outcomes, career steps).

## Don't use when
- Isolated numbers with no sequence: use `StatTile` in a `Grid`.
- A boxed number: use `StatTile` with a tone.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `position` | `start` \| `middle` \| `end` | `middle` | start: the line begins here. end: the line stops on this node's diamond, at its right edge. |
| `value` | string | none | The key value with its unit. Rendered by `StatTile` with no box. |
| `text` | string | none | With a `value`: its label. Without one: a short phrase on its own. |

Content combinations: value + text, value only, text only, or neither (just the diamond, as a line terminator).

## Accessibility contract
- Renders an `li`: always place nodes in an `ol` (`Stack as="ol"`, or `ImpactBand`).
- The line and the diamonds are CSS decoration; the list order carries the sequence.
- White line on mint is decoration, so the 3:1 non-text rule does not apply; text is ink on mint.
- Under 720px the nodes stack and the line runs down the left.

## Do
- Start with a `start` node and finish with an `end` node, so the line is closed at both ends.
- Keep `text` to 8 words or fewer.

## Don't
- Don't use it on white: the line is white.

## Related
`ImpactBand`, `StatTile`, `Stack`

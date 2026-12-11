---
name: NodeLine
layer: patterns
status: beta
element: <ol> of LineNode
tokens: [--white, --ink, --marker-size, --border-strong, --space-3]
a11y: [ordered list so the sequence is real, line and diamonds are decorative and share one colour, ink text on every ground, stacks under 720px]
---

# NodeLine

A line with a diamond node for each item. Each node holds a key value and/or text. Built from `LineNode` (start, middle, end), which join into one continuous line. The line and every diamond are always the same colour: white or ink (black).

## Use when
- Outcomes, proof points or steps in order: the "My impact" band, the landing page's "By the numbers", a career timeline.

## Don't use when
- Numbers with no sequence: `StatTile` in a `Grid`.
- More than 5 nodes: cut, or split into two lines.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | `(string \| { value?, text? })[]` | required | 3 to 5. A string is text only. `{ value }` is a key value alone; `{ value, text }` adds its meaning. The first is the start node, the last the end node. |
| `tone` | `white` \| `ink` | `white` | One colour for the line and all diamonds. White on mint or ink grounds; ink on white, mint or yellow. |
| `terminator` | boolean | false | Closes the line with a bare diamond after the last item. |

## Accessibility contract
- An ordered list: the sequence is real. The line and the diamonds are CSS decoration and add nothing to the accessibility tree.
- Text is ink on every ground. The line is decoration, so choose the tone that shows on the ground, not to meet a contrast ratio.
- Under 720px the nodes stack and the line runs down the left.

## Do
- Put it inside a band or section with a heading above (`ImpactBand` does).
- Keep `text` to 8 words or fewer.

## Don't
- Don't use the white tone on white or yellow: it disappears.
- Don't mix colours: the line and diamonds are one tone.

## Related
`LineNode`, `ImpactBand`, `StatTile`, `Stack`

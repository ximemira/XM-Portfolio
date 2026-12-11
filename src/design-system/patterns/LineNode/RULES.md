---
name: LineNode
layer: patterns
status: beta
element: <li>
tokens: [--marker-size, --border-strong, --space-3, --space-4, --white, --ink, --color-text]
a11y: [list item inside an ordered list, diamond and line are decorative, ink text on mint, stacks under 720px, order is the sequence]
---

# LineNode

One diamond on a line with a key value and/or text under it. The part a `NodeLine` is made of. A `start`, `middle` and `end` position make the nodes join into one line.

## Use when
- Only inside a `NodeLine`, which sets the positions and the tone for you. Use `LineNode` directly only for a one-off in an `ol` you build.

## Don't use when
- Isolated numbers with no sequence: use `StatTile` in a `Grid`.
- A boxed number: use `StatTile` with a tone.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `position` | `start` \| `middle` \| `end` | `middle` | start: the line begins here. end: the line runs across the node and stops on a **second diamond** at its far edge, so the end node has one at each end. |
| `tone` | `white` \| `ink` | `white` | Colour of the line **and** its diamonds, always the same. White on mint or ink grounds; ink on white, mint or yellow. |
| `value` | string | none | The key value with its unit. Rendered by `StatTile` with no box. |
| `text` | string | none | With a `value`: its label. Without one: a short phrase on its own. |

Content combinations: value + text, value only, text only, or neither. With neither, an end node is a bare terminator: a single diamond that closes the line after the last content node.

## Accessibility contract
- Renders an `li`: always place nodes in an `ol` (`NodeLine` does).
- The line and the diamonds (including the end node's second one, which is `aria-hidden`) are decoration; the list order carries the sequence.
- The line and diamonds are decoration, so the 3:1 non-text rule does not apply; they still need a ground they show on (white tone: mint or ink; ink tone: white, mint or yellow). Text is always ink.
- Under 720px the nodes stack and the line runs down the left.

## Do
- Start with a `start` node and finish with an `end` node, so the line is closed at both ends.
- Keep `text` to 8 words or fewer.

## Don't
- Don't use the white tone on a white or yellow ground: it disappears.

## Related
`NodeLine`, `StatTile`, `Stack`

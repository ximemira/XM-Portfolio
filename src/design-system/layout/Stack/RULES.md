---
name: Stack
layer: layout
status: beta
element: <div>, <ul>, <ol> or <li>
tokens: [--space-1, --space-2, --space-3, --space-4, --space-6]
a11y: [no semantics of its own, lists get role="list", source order is reading order]
---

# Stack

Puts children in a line (column or row) with one token gap. It is the building block for composed components: use it instead of writing flex CSS in a new component.

## Use when
- Composing a bigger component from smaller ones (a card's parts, an icon beside two lines of text, a number beside its label).

## Don't use when
- Two or more blocks side by side on the page grid: use `Grid` and `GridItem`.
- Page margins: use `Container`.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `direction` | `column` \| `row` | `column` | |
| `gap` | 1 \| 2 \| 3 \| 4 \| 6 | 2 | 8 / 16 / 24 / 32 / 48 px. |
| `align` | `start` \| `center` \| `baseline` \| `end` \| `stretch` | `start` | `baseline` for a big number beside a small label. |
| `wrap` | boolean | false | Rows only. |
| `as` | `div` \| `ul` \| `ol` \| `li` | `div` | Lists get `role="list"`. |

## Accessibility contract
- No landmark or role of its own, apart from `list` on `ul` and `ol`.
- Never reorder visually: the DOM order is the reading order.

## Do
- Nest Stacks (a row inside a column) to build most card layouts.

## Don't
- Don't use it to centre text. Alignment is for boxes; text stays flush-left.

## Related
`Grid`, `Container`, `ChamferCard`

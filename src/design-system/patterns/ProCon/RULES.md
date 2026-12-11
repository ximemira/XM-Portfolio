---
name: ProCon
layer: patterns
status: stable
element: <ul> with role="list"
tokens: [--space-1, --space-4, --marker-size, --color-positive, --color-negative, --font-size-body, --line-height-tight, --measure, --color-text]
a11y: [shape differs (up and down triangles), hidden "Pro:" and "Con:" text, markers pass 3:1 on white and tint]
---

# ProCon

▲ pro and ▼ con lists for comparison matrices and benchmark columns.

## Use when
- Listing strengths and weaknesses of a competitor, option or prototype.

## Don't use when
- For neutral lists (use `DiamondList`).
- Crimson is for **negatives only**: never use the ▼ marker decoratively.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `pros` | string array | `[]` | Rendered first. |
| `cons` | string array | `[]` | Rendered after the pros. |

## Accessibility contract
- Two signals besides colour: the triangle points up or down, and each item has visually hidden "Pro: " or "Con: " text.
- Marker colours are `--color-positive` (dark mint-green) and `--color-negative` (crimson); both pass the 3:1 non-text contrast on white and mint tint. Plain mint would not.
- Real list semantics (`role="list"`).

## Do
- One idea per item, under 12 words.

## Don't
- Don't put ProCon directly on mint or yellow grounds: the markers are tuned for white and tint. Wrap it in a white or tint `ChamferCard`.

## Related
`DiamondList`, `ChamferCard`

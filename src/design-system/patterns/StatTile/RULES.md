---
name: StatTile
layer: patterns
status: stable
element: <div> with two <p>
tokens: [--space-1, --space-3, --space-12, --font-size-stat, --font-size-small, --weight-black, --weight-bold, --tracking-tight, --color-text, --color-surface-structure, --color-surface-mint, --color-surface-tint]
a11y: [ink on yellow mint and tint, tabular numerals, number then label in reading order]
---

# StatTile

One big number and a three-word label. The evidence block of a case study.

## Use when
- A measured result: completion rate, score, sample size, time saved.

## Don't use when
- For a number without a unit or a method: add both nearby ("3.2/5 vs 2.6/5 overall engagement", "N=25").
- For decoration.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | string | required | Include the unit: `85%`, `+0.8`, `3.2/5`, `N=25`. Decimal points, not commas. |
| `label` | string | none | 3 words or fewer. Leave it out for a key value on its own. |
| `tone` | `yellow` \| `mint` \| `tint` \| `none` | `yellow` | `none` drops the box: the number and label alone, for use inside a card or on a band. |
| `layout` | `stacked` \| `inline` | `stacked` | `inline` puts the label beside the number in small caps on one baseline (used in `ProjectCard`). |

## Accessibility contract
- Ink on all three tones passes contrast.
- Number first, label second, in both visual and reading order.
- Tabular numerals so figures line up across tiles.

## Do
- Group tiles in a row with a label that says what they compare ("A: vs benchmark").

## Don't
- No numbers that appear nowhere else in the copy; numbers must match everywhere they repeat.

## Related
`SummaryTable`, `InsightList`

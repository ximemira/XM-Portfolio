---
name: TakeawayBand
layer: layout
status: beta
element: <section>
tokens: [--color-surface-mint, --border-strong, --space-4, --space-6, --space-8, --font-size-lead, --font-size-body, --weight-heavy]
a11y: [named region, list semantics kept, ink on mint, columns reflow with the viewport]
---

# TakeawayBand

The closing "Key takeaways" band of a case study: 3 or 4 columns, a bold lead and one sentence each.

## Use when
- Closing a case study, after Impact and learnings.

## Don't use when
- Mid-page summaries: use `ImpactBand`.
- Repeating the Impact section's insights word for word. The band is the 3 or 4 sentences a reader would keep.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | "Key takeaways" | |
| `items` | `{ lead, text }[]` | required | 3 or 4. `lead` is bold; `text` is one sentence. |
| `level` | 2 \| 3 | 2 | |

## Accessibility contract
- List semantics, so a screen reader announces "list, 4 items".
- Ink on mint. The 2px ink rule above each column is decoration.
- Columns reflow (`auto-fit`) from 4 to 1 as the viewport narrows; nothing is clipped at 400% zoom.

## Do
- Write the lead as a transferable lesson, in first person where it helps.

## Don't
- Don't add a fifth column. Cut instead.

## Related
`ImpactBand`, `InsightList`, `RailSection`

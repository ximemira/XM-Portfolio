---
name: DataTable
layer: patterns
status: stable
element: <table> in a focusable region
tokens: [--space-1, --space-2, --border-strong, --border-hairline, --font-size-small, --font-size-label, --weight-heavy, --weight-semibold, --weight-bold, --tracking-label, --line-height-tight, --color-surface-mint, --color-text, --color-border-subtle]
a11y: [caption names the table, th scope col and row, scrollable region is keyboard focusable, ink on mint header]
---

# DataTable

Comparison and scoring tables: heuristic scores, benchmark matrices, the method table in a case study's Testing section.

## Use when
- Data with rows and several columns that readers compare.

## Don't use when
- For key/value facts (use `SummaryTable`) or for layout.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `caption` | string | required | Names the table. Hidden unless `captionVisible`. |
| `captionVisible` | boolean | false | Show the caption as a caps label above the table. |
| `headers` | string array | required | Column headers. |
| `rows` | `ReactNode[][]` | required | One cell per header. The first cell must be unique per row. |
| `rowHeaders` | boolean | true | First cell is a `<th scope="row">`. |
| `emphasizeLastColumn` | boolean | false | Bold result column. |

## Accessibility contract
- Real table: `<caption>`, `<th scope="col">`, `<th scope="row">`.
- A table wider than its container scrolls inside a `role="region"` with `tabindex="0"` and the caption as its name, so keyboard users can scroll it.
- Header is ink on mint with a 2px ink rule; rows use a 1px gray-200 rule. Decimal points, not commas (`2.25`).

## Do
- Put units in the header, not in every cell.

## Don't
- Don't turn it into stacked cards on mobile; let it scroll.
- Don't use the dark-accent colour for the header (it is a line colour on mint only).

## Related
`SummaryTable`, `StatTile`

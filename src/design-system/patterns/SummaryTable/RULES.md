---
name: SummaryTable
layer: patterns
status: stable
element: <table> with <th scope="row">
tokens: [--space-3, --space-4, --border-strong, --font-size-body, --line-height-tight, --weight-semibold, --weight-regular, --color-surface-structure, --color-text]
a11y: [real table with caption and row headers, ink on yellow, no layout tables]
---

# SummaryTable

Yellow key/value rows at the top of a case study: Project / Client, My role, Methods, Tools.

## Use when
- Facts that readers look up, in key/value form. It is tabular data, so it is a table.

## Don't use when
- For multi-column data (use `DataTable`) or for layout.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `caption` | string | required | Names the table for assistive tech; visually hidden. |
| `rows` | `{ key, value }[]` | required | `value` can contain inline elements such as `ArrowTag`. |

## Accessibility contract
- `<table>` with a caption and `<th scope="row">` keys, so a screen reader announces "My role, UX researcher".
- Ink on yellow passes contrast. Rows are separated by a 2px gap, not by colour alone.
- It scales with the page; do not turn it into stacked divs on mobile (that would lose the semantics).

## Do
- Keep keys to 1 or 2 words.

## Don't
- No more than 6 rows; no nested tables.

## Related
`DataTable`, `StatTile`, `ArrowTag`

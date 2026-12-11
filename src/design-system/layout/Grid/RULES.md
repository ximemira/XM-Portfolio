---
name: Grid
layer: layout
status: beta
element: <div>
tokens: [--grid-cols, --grid-gutter, --space-4]
a11y: [source order equals reading order, items stack in one column under 720px, no content depends on column position]
---

# Grid and GridItem

The 12-column Swiss grid (4 columns under 720px). `Grid` is the container; `GridItem` covers a number of columns.

## Use when
- Placing two or more blocks side by side on a page or band.
- Leaving a deliberate empty column (`start`).

## Don't use when
- Equal 6/6 mirrored splits. Make it 7/5 or 8/4: the heavier element is the type.
- Lists of cards that should reflow by width. Use a pattern that does that itself.

## Variants and props
`Grid`
| Prop | Type | Default | Notes |
|---|---|---|---|
| `align` | `start` \| `center` \| `end` | `start` | Cross-axis alignment of items. |
| `children` | ReactNode | required | `GridItem`s only. |

`GridItem`
| Prop | Type | Default | Notes |
|---|---|---|---|
| `span` | 1 to 12 | required | Columns covered. |
| `start` | 1 to 12 | auto | Column to start on. |
| `children` | ReactNode | required | |

## Accessibility contract
- Items are plain `div`s in DOM order; visual order never differs from reading order.
- Under 720px every item is full width and stacks, so nothing is lost at 400% zoom.

## Do
- Put a `Grid` inside a `Container` so the outer edge sits on the page margin.
- Make spans in one row add up to 12 or less.

## Don't
- Don't change the order of items with CSS; reorder them in the source.
- Don't nest a Grid inside a GridItem of narrower than 6 columns.

## Related
`Container`, `RailSection`, `Footer`

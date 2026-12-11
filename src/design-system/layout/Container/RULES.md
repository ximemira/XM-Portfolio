---
name: Container
layer: layout
status: beta
element: <div>
tokens: [--grid-margin, --grid-max]
a11y: [no semantics of its own, text stays flush-left, margins scale with the viewport so reflow at 400% zoom works]
---

# Container

The page margin. It makes text, images and bands start on the same left edge.

## Use when
- Wrapping any page-width content: a Grid, a NavBar row, a band's inner content.

## Don't use when
- Inside a `RailSection`'s content area for ordinary blocks that already sit on the rail's inner edge. Use `Grid` directly.
- To centre text. Only the box is centred on `content`; the text inside is always flush-left.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | `page` \| `content` | `page` | `content` caps at `--grid-max` (1200px) plus margins, centred. Vertical case-study pages use it. |
| `children` | ReactNode | required | |

## Accessibility contract
- Renders a plain `div`; it adds no landmark or role.
- Margins use `--grid-margin` (`clamp(40px, 7vw, 120px)`), so content reflows instead of scrolling sideways.

## Do
- One Container per band or screen, as the outermost layer.

## Don't
- Don't nest Containers: the margin would double.

## Related
`Grid`, `RailSection`, `NavBar`, `Footer`

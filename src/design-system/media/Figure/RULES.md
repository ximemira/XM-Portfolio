---
name: Figure
layer: media
status: beta
element: <figure> with <img>
tokens: [--color-surface-mint, --gray-100, --space-1, --duration-fast, --ease-standard]
a11y: [image has alt text, animated image is decorative and hidden under reduced motion, caption sits in the figcaption, no information lives only in the colour treatment]
---

# Figure

Any image in the portfolio: a screenshot, a photo, a mint duotone working document, or the full-bleed image of a card. One component, two treatments.

## Use when
- A screenshot or photo (`treatment="none"`, the default).
- A sketch, wireframe, paper prototype or research board (`treatment="duotone"`).
- The image of a card (`ratio="fill"`).

## Don't use when
- Charts and tables: use `DataTable` or the data patterns.
- Final UI screens in duotone: they stay in true colour so the product looks like itself.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `src` | string | required | |
| `alt` | string | required | Say what it shows and what it proved. `""` only for decoration. |
| `ratio` | 16/10 \| 16/9 \| 3/2 \| 4/3 \| 1/1 \| fill | 16/10 | Cropped to fit. `fill` covers the nearest positioned parent. |
| `treatment` | none \| duotone | none | duotone = greyscale image multiplied over mint. |
| `motion` | string | none | A GIF that fades in over the still on hover or focus of a hover group. |
| `caption` | string | none | One line, in the `figcaption`. |

### Hover group
An ancestor with the attribute `data-hover-group` (a linked card sets it) makes every `Figure` inside it zoom 4% and fade in its `motion` image while the ancestor is hovered or something inside it has keyboard focus. Outside a hover group a `Figure` is static. `ArrowTag` with `arrow` joins the same group.

## Accessibility contract
- The still has `alt`; the animated image is `alt=""` and `aria-hidden`, and is hidden under `prefers-reduced-motion`.
- The treatment changes colour only: if text inside a document is small, say what it says in `alt` or the caption.
- Images load lazily.

## Do
- Pair one `HighlightFrame` with a figure when a single detail is the point.
- Use `fill` only inside a parent with `position: relative`.

## Don't
- Don't put text over a figure; put it in a card beside or below.
- Don't use duotone on photos of people without permission.

## Related
`HighlightFrame`, `ProjectCard`, `ChamferCard`

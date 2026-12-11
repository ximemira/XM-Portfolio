---
name: DuotoneImage
layer: media
status: beta
element: <figure> with <img>
tokens: [--color-surface-mint, --space-1, --font-size-small]
a11y: [image has alt text, caption sits in the figcaption of the figure, no information lives only in the colour treatment]
---

# DuotoneImage

A mint two-colour treatment (greyscale image multiplied over a mint ground) for working documents.

## Use when
- Sketches, wireframes, paper prototypes, research boards, photos of the process.

## Don't use when
- Final UI screens: they stay in true colour so the product looks like itself.
- Charts and tables: build them with `DataTable` or the data patterns.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `src` | string | required | |
| `alt` | string | required | Say what the document shows and what it proved. |
| `ratio` | 16/10 \| 16/9 \| 3/2 \| 4/3 \| 1/1 | 16/10 | The image is cropped to fit. |
| `caption` | string | none | One line, rendered in the figure's `figcaption`. |

## Accessibility contract
- The treatment changes colour only, so text inside a document stays as legible as the original greyscale. If the original text is small, say what it says in `alt` or the caption.
- Lazy-loaded; no animation.

## Do
- Pair with one `HighlightFrame` when a single detail is the point.

## Don't
- Don't use it on photos of people unless they gave permission.
- Don't put text over it.

## Related
`HighlightFrame`, `ChamferCard`

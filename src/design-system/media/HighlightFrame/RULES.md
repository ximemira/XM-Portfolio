---
name: HighlightFrame
layer: media
status: beta
element: <div>
tokens: [--color-surface-structure, --border-strong]
a11y: [decorative unless labelled, never intercepts pointer events, yellow outline marks a region and is not the only way the detail is described, one per image]
---

# HighlightFrame

A tilted yellow outline that points at one detail of a screenshot.

## Use when
- One detail of an image is the point: a timeline, a button, an error message.

## Don't use when
- More than one per image. Two frames means the image is doing two jobs: crop it or split it.
- To mark a state or an error. Yellow is structure here, not a signal.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `top`, `left`, `width`, `height` | number | required | Percent (0 to 100) of the wrapper that holds the image. |
| `rotate` | number | -8 | Degrees. |
| `label` | string | none | Names what the frame points at. Omit it when the caption or nearby text already does. |

## Accessibility contract
- Without `label` the frame is `aria-hidden`; with `label` it is an `img` with that name.
- `pointer-events: none`: it never blocks clicks on the image underneath.
- The yellow outline is a pointer, not content. The text beside the image must say what is highlighted.
- This is the one library component that sets inline `style`: only the five `--hf-*` CSS variables, because the geometry is a runtime value. They are read by `HighlightFrame.module.css` and nothing else.

## Do
- Put the image and the frame in a wrapper with `position: relative` (a `figure` that you control).

## Don't
- Don't use it on a `DuotoneImage` with a mint ground: yellow on mint has no contrast.

## Related
`DuotoneImage`, `ArrowTag`

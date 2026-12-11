---
name: IconBadge
layer: primitives
status: stable
element: <div> with a decorative icon
tokens: [--space-1, --space-6, --space-8, --color-surface-mint, --color-surface-structure, --color-text, --font-size-small, --weight-semibold]
a11y: [icon is aria-hidden, meaning carried by the caption or adjacent text, ink on mint and yellow]
---

# IconBadge

An icon in a solid mint or yellow circle. Icons come from `lucide-react` (installed, bundled; nothing loads from a CDN).

## Use when
- An icon adds meaning next to a short caption: methods, tools, contact channels.

## Don't use when
- The icon would be the only carrier of meaning. A badge with no caption must sit beside text that names it.
- As decoration (`style.md`: no decorative icons without meaning).

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `icon` | ReactNode | required | e.g. `<Search strokeWidth={2} />`. Use 2px strokes. |
| `label` | string | none | Visible caption, ink, 15px. |
| `tone` | `mint` \| `yellow` \| `none` | `mint` | On a mint ground use `yellow`. `none` shows the icon or logo alone, with no circle (tool logos). |
| `size` | `xs` \| `sm` \| `md` | `md` | 32 / 48 / 64 px. |

## Accessibility contract
- The icon is `aria-hidden`; the caption (or neighbouring text) is the accessible name.
- Ink icon on mint or yellow passes contrast; the badge is not interactive.

## Do
- Keep captions to 1 or 2 words.

## Don't
- No gradients or shadows on the badge; no icon colours other than ink.

## Related
`ArrowTag`, `ChamferCard`

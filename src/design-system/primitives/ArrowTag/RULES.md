---
name: ArrowTag
layer: primitives
status: stable
element: <span>
tokens: [--space-1, --space-2, --space-3, --arrow-tag-tip, --color-text, --color-surface-structure, --color-surface-mint, --font-size-small, --weight-bold]
a11y: [non-interactive text label, ink on yellow or mint, meaning carried by the words]
---

# ArrowTag

Yellow pentagon pointing right. A tag, not a button.

## Use when
- Tools, team size, credentials, the case-study index ("Case study 1/3"), swimlane row labels.

## Don't use when
- For anything clickable (use `Button` or `Link`).
- As decoration with no words.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `arrow` | boolean | false | Adds a → that nudges right while a hover group (a card with `data-hover-group`) is hovered or has keyboard focus inside. Decorative (`aria-hidden`). |
| `tone` | `yellow` \| `mint` | `yellow` | Yellow is structure. Use mint on a yellow ground so the tag stays visible. |
| `children` | ReactNode | required | Short text, 1 to 4 words. |

## Accessibility contract
- Plain inline text; it is not focusable and has no role.
- Ink on yellow and ink on mint both pass contrast.
- The arrow is decorative (a clip-path); the words carry the meaning.

## Do
- Keep the tag the top layer when stacked with a swimlane bar (see `style.md` §3).

## Don't
- No icons inside (the `arrow` glyph is the one exception); no second tone on the same row.

## Related
`StatTile`, `FeatureSwimlane` (planned)

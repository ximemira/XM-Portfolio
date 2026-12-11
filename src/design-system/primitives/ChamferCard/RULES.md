---
name: ChamferCard
layer: primitives
status: stable
element: <div>, <article> or <li>
tokens: [--chamfer-sm, --chamfer-md, --chamfer-lg, --space-2, --space-3, --space-4, --color-surface-tint, --color-surface-mint, --color-surface-page, --color-surface-structure, --color-text]
a11y: [non-interactive container, ink text on every tone, padding keeps child focus rings inside the clip]
---

# ChamferCard

The card of this system: a box with 45 degree cut corners. It replaces rounded cards and drop shadows.

## Use when
- Grouping a short block: an insight, a persona, a comparison panel, a node.

## Don't use when
- You need a clickable card (compose a `Link` or `Button` inside; do not make the whole card a link without a pattern for it).
- You want elevation: there is no shadow. Layer with tint on mint instead.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `tone` | `tint` \| `mint` \| `white` \| `yellow` | `tint` | `white` is meant for mint or tint grounds; on a white page it has no visible edge. |
| `hover` | `none` \| `yellow` | `none` | Decorative colour change while the pointer is over the card. Never the only cue. |
| `cut` | `sm` \| `md` \| `lg` | `md` | 8 / 12 / 20 px, scale with the card's size. |
| `padding` | `sm` \| `md` \| `lg` | `md` | 16 / 24 / 32 px. |
| `as` | `div` \| `article` \| `li` | `div` | Use `li` inside a list you render. |
| `children` | ReactNode | required | |

## Recipes (built from this card, not new components)
- **Tool tile** (landing page tools): `ChamferCard as="li" tone="tint" cut="sm" padding="sm" hover="yellow"` holding `Stack direction="row" align="center"` > `IconBadge tone="none" size="xs"` (the logo) + `Stack` > `Text strong` (name) and `Text variant="small"` (category). Put the tiles in `Stack as="ul"`. See the `ToolTileRecipe` story.
- **Project caption**: `ChamferCard tone="white" cut="lg" padding="lg"` inside `ProjectCard`.

## Accessibility contract
- The corner cut is a `clip-path`, so it also clips anything outside the shape, including a child's focus ring. Padding is at least 16px; the global ring is 5px (3px + 2px offset), so it stays visible.
- No role and no tab stop of its own.
- Ink on tint, mint, white and yellow passes contrast.

## Do
- One cut size per row of cards.
- Use tint for a card on mint, yellow for a key/value emphasis.

## Don't
- No border or box-shadow (the clip would cut a border unevenly).
- Don't put a child with a focus ring flush against the edge.

## Related
`StatTile`, `Button`

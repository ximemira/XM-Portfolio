---
name: DiamondList
layer: patterns
status: stable
element: <ul> or <ol> with role="list"
tokens: [--space-1, --space-4, --marker-size, --font-size-body, --line-height-body, --measure, --weight-heavy, --color-text]
a11y: [real list semantics kept with role=list, bullet is decorative CSS, ink text on white mint and yellow]
---

# DiamondList

A list with the diamond bullet (◆) from the deck.

## Use when
- Short lists of parallel items: methods, what I did, scope, key points. Maximum 4 items.

## Don't use when
- For pros and cons (use `ProCon`) or lessons (use `InsightList`).
- For more than 4 items: split the content.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | `string` or `{ lead, text }`, array | required | `lead` is bold. Parallel grammar across items. |
| `ordered` | boolean | false | Numbered steps instead of diamonds. |

## Accessibility contract
- Renders a real `<ul>`/`<ol>`; `role="list"` is set because Safari with VoiceOver removes list semantics when `list-style: none`.
- The diamond is a CSS shape, never read aloud; it never carries meaning by colour.
- Text is ink, 18px, 65ch.

## Do
- Start every item with the same part of speech (verbs).

## Don't
- No nested lists; no emoji or custom glyph bullets.

## Related
`ProCon`, `InsightList`

---
name: Text
layer: primitives
status: stable
element: <p>, <span> or <div>
tokens: [--font-size-body, --font-size-lead, --font-size-small, --weight-regular, --weight-medium, --weight-bold, --line-height-body, --line-height-tight, --measure, --color-text, --color-text-muted]
a11y: [body text never below 16px, max 65 characters per line, flush-left, muted gray only on white]
---

# Text

Running text: paragraphs, intro lines, captions and eyebrows.

## Use when
- Any paragraph or short line of copy.

## Don't use when
- For titles (use `Heading`) or bold caps data labels such as IMPACT or FINDINGS (use `Label`).

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `strong` | boolean | false | Heavy weight, for the name in a name + description pair (a tool tile). |
| `variant` | `body` \| `lead` \| `small` \| `eyebrow` | `body` | body 18px, lead italic 20px, small 15px captions, eyebrow muted bold 15px |
| `as` | `p` \| `span` \| `div` | `p` | Use `span` inside other text. |
| `lang` | string | none | French and Spanish passages. |
| `children` | ReactNode | required | |

## Accessibility contract
- Reading text is 18px (never below 16px) with a 1.65 line height and a 65ch measure.
- `eyebrow` uses muted gray (5.3:1 on white). It must **not** sit on mint or yellow; use `small` or `body` (ink) there.
- Left-aligned, ragged-right; hyphenation is manual.

## Do
- Bold 2 or 3 key phrases per paragraph with `<strong>`; paragraph shape is problem, insight, action, measured outcome.

## Don't
- Don't centre or justify; don't use `small` for body copy.

## Related
`Heading`, `Label`

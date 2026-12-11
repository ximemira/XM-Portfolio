---
name: Label
layer: primitives
status: stable
element: <span>, <p> or <div>
tokens: [--font-size-label, --weight-heavy, --tracking-label, --color-text]
a11y: [ink text, caps by CSS so screen readers read words not letters]
---

# Label

The small bold caps data label that mirrors the deck's slide labels: BACKGROUND, AIM, IMPACT, FINDINGS, DATA SOURCES.

## Use when
- Naming a short block of content or a data field.

## Don't use when
- For titles (`Heading`) or sentences. Never all-caps for sentences.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `as` | `span` \| `p` \| `div` | `span` | |
| `children` | ReactNode | required | Write "Impact", not "IMPACT". |

## Accessibility contract
- Capitals come from CSS `text-transform`, so assistive tech reads "impact", not "I M P A C T".
- It is a visual label, not a heading. If it introduces a section, use `Heading` instead.

## Do
- Use the fixed vocabulary from `docs/rules/content.md` §3.

## Don't
- No labels under 12px; don't colour them.

## Related
`Heading`, `Text`

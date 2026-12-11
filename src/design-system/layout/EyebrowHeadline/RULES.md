---
name: EyebrowHeadline
layer: layout
status: beta
element: <header>
tokens: [--font-size-small, --weight-bold, --weight-medium, --space-1, --color-text]
a11y: [one real heading, h1 only for the page opener, lang for French and Spanish, ink text on every surface]
---

# EyebrowHeadline

A small eyebrow line ("Case study 1/3 – Topic") above a headline that states the conclusion.

## Use when
- Opening a case-study page (`level={1}`, the opening question) or a major section (`level={2}`).

## Don't use when
- A heading with no eyebrow: use `Heading`.
- Labelling a data block (CRITICAL INSIGHTS): use `Heading size="label"` or `Label`.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `caseLabel` | string | none | "Case study N/3". Generate it per project; never copy it from another case. |
| `topic` | string | required | A few words. |
| `headline` | string | required | States the conclusion, not the topic. Max 22 characters per line. |
| `level` | 1 \| 2 | 2 | 1 appears once per page. |
| `lang` | string | none | For `fr` or `es` headlines. |

## Accessibility contract
- The headline is a real heading; the eyebrow is a paragraph, so the outline is unaffected by it.
- Ink on every surface. Muted grey is not used because it fails on mint and yellow.

## Do
- Write the headline as a result ("Scaffolding cut completion time by half").

## Don't
- Don't use it twice with `level={1}` on one page.
- Don't write a topic as the headline ("Onboarding").

## Related
`Heading`, `RailSection`, `ArrowTag`

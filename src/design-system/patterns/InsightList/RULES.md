---
name: InsightList
layer: patterns
status: stable
element: <section> with a heading and <ul>
tokens: [--space-1, --space-2, --marker-size, --font-size-body, --line-height-body, --measure, --color-text]
a11y: [labelled region named by its heading, arrow is decorative, hidden colon separates concept and lesson, ink text]
---

# InsightList

"**Bold concept** ▶ one-sentence lesson". Used for CRITICAL INSIGHTS and BUILD INSIGHTS at the end of a case study.

## Use when
- Four lessons, first person, one sentence each.

## Don't use when
- For plain bullet lists (`DiamondList`) or pros and cons (`ProCon`).

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | required | The block name; rendered as a `label`-size heading. |
| `headingLevel` | 2 \| 3 \| 4 | 3 | Choose it from the page outline. |
| `items` | `{ lead, text }[]` | required | `lead` is the bold concept. First person: "I overestimated...". |

## Accessibility contract
- A `<section>` named by its heading (`aria-labelledby`), so it appears as a landmark region.
- The ▶ arrow is a decorative shape; screen readers get a hidden ": " between concept and lesson.
- Ink on white, mint or yellow.

## Do
- Own the misses as well as the wins (voice rule, `content.md` §3).

## Don't
- More than 4 items; don't start the lesson with a hype word.

## Related
`DiamondList`, `Heading`

---
name: ProjectCard
layer: patterns
status: beta
element: <article> with one <a>
tokens: [--color-surface-page, --chamfer-lg, --font-size-stat, --weight-heavy, --duration-fast, --ease-standard, --focus-ring-width, --focus-ring-offset, --space-2, --space-3, --measure]
a11y: [one link named by the title, stretched over the card, title is a real heading, still image has alt, animated image is decorative and hidden under reduced motion, focus ring drawn inside the card, ink on white caption]
---

# ProjectCard

A project on the landing page: a full-bleed image with a flat white chamfered caption (index tag, title, problem, the number that came out of it) and a "View case study →" tag. The look comes from the landing page: image zoom and the arrow nudge happen on hover or focus only, in 150ms.

## Use when
- Listing the 4 selected projects on the landing page, one card per screen of the horizontal rail.

## Don't use when
- Anywhere that is not a link to a case study.
- Without a number: the card exists to pair a problem with its result. If there is no result yet, don't list the project.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `href` | string | required | The case-study page. |
| `index` | string | required | "01". Generate from list order. |
| `title` | string | required | Project and what was done. |
| `problem` | string | required | One or two sentences. |
| `impact` | string | required | Number with unit: "40%", "<24 hrs". |
| `impactLabel` | string | required | What the number measures. |
| `image` | string | required | Still image URL. |
| `alt` | string | required | Describes the image. |
| `motion` | string | none | Animated GIF shown on hover and focus. |
| `cta` | string | "View case study" | Visual call to action. |
| `level` | 2 \| 3 | 3 | Heading level of the title. |
| `lang` | string | none | For French or Spanish titles. |

The card fills its parent. Give the parent the size (the landing page gives each card a screen-wide section).

## Accessibility contract
- One link per card. Its `::after` covers the whole card, so the entire card is clickable while the accessible name stays the title.
- The "View case study" tag is visual only (`aria-hidden`): the title link already says where it goes.
- The still image has `alt`. The GIF is decorative (`alt=""`, `aria-hidden`), is hidden under `prefers-reduced-motion`, and loads lazily.
- Hover and keyboard focus show the same thing. The focus ring is a 3px ink ring drawn inside the card edge.
- Caption text is ink on white at all sizes; it never sits on the image directly.

## Do
- Use an image where the subject is readable under the caption in the lower left.
- Write the title as "Client — what you did".

## Don't
- Don't put a second link or button in the caption: it would sit under the stretched link.
- Don't add a shadow or overlay tint to the image.

## Related
`ChamferCard`, `ArrowTag`, `StatTile`, `Heading`

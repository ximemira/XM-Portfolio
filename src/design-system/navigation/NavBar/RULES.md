---
name: NavBar
layer: navigation
status: beta
element: <header> with <nav>
tokens: [--grid-margin, --space-8, --size-target-min, --border-hairline, --color-border-subtle, --font-size-lead, --weight-black]
a11y: [banner and nav landmarks, aria-current="page" via NavLink, 44px targets, no hidden menu, links wrap instead of collapsing]
---

# NavBar

The site header: the name at the left, 3 to 5 page links at the right, on the page margins.

## Use when
- Once per page, directly after the `SkipLink`, before `main`.

## Don't use when
- Moving between sections of one case study: use `Stepper`.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `brand` | `{ label, href }` | required | Name or logo link. |
| `links` | `{ label, href }[]` | required | 3 to 5 links. |
| `currentHref` | string | none | Exact match gets `aria-current="page"`. |
| `label` | string | "Main" | Accessible name of the nav landmark. |

## Accessibility contract
- `header` (banner) containing a `nav` with a name. Links are in a list.
- 64px minimum height; every target is at least 44px.
- There is no hamburger. With 5 links or fewer they wrap onto a second line on narrow screens, so nothing is hidden behind a control and no focus management is needed.
- The current page is shown by a thick underline and `aria-current`, not by colour.

## Do
- Keep link text short and identical to each page's `h1` topic.

## Don't
- Don't put buttons or search in the bar; it is for pages.
- Don't add a dropdown.

## Related
`NavLink`, `SkipLink`, `Footer`, `Stepper`

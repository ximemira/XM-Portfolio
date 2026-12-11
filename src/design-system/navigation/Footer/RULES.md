---
name: Footer
layer: navigation
status: beta
element: <footer>
tokens: [--color-surface-mint, --color-surface-page, --space-6, --font-size-h3, --font-size-small, --border-strong, --border-hairline]
a11y: [contentinfo landmark, each column is a named nav, column titles are h2 so the outline stays ordered, ink on mint, 44px link targets via NavLink]
---

# Footer

The site footer. It repeats the 12-column grid: name at the left (6 columns), up to three link columns (2 each), and an optional note across the full width.

## Use when
- Once per page, after `main`.

## Don't use when
- A "next case" teaser. That is page content: build it with `ChamferCard` and `Button` above the footer.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | string | required | |
| `tagline` | string | none | Role and place, one line. |
| `columns` | `{ title, links[] }[]` | required | 1 to 3 columns. Each is a named `nav`. |
| `note` | string | none | Small print: NDA note, accessibility statement. |
| `tone` | mint \| white | mint | Flat mint, or white with a hairline above. |

## Accessibility contract
- `footer` is the `contentinfo` landmark when it is a direct child of `body`.
- Each column is a `nav` named by its title, so screen reader users can list landmarks. Titles are level 2 headings.
- Links use `NavLink`: 44px targets, underline on hover and focus, ink text.
- Text is flush-left. Nothing is centred.

## Do
- Put the NDA note here once instead of repeating it on every page.
- Keep links to 5 per column or fewer.

## Don't
- Don't use more than three columns, and don't add social icons without text.
- Don't put the footer's heading order out of sequence: if the page has no h2 before it, the page needs fixing, not the footer.

## Related
`NavBar`, `NavLink`, `Container`, `Grid`

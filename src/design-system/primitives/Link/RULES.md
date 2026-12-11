---
name: Link
layer: primitives
status: stable
element: <a>
tokens: [--color-text, --weight-semibold]
a11y: [ink and underlined so it is not identified by colour alone, external links announced, visible focus]
---

# Link

An inline text link.

## Use when
- A link inside or beside running text.

## Don't use when
- For a call to action (use `Button` with `href`) or navigation menus (use `NavLink`).

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `href` | string | required | |
| `external` | boolean | false | New tab, `rel="noopener noreferrer"`, hidden ", opens in a new tab". |
| `children` | ReactNode | required | Say where it goes: "Read the case study", never "click here". |

## Accessibility contract
- Ink and underlined; hover thickens the underline. Mint or yellow link text fails contrast on white and is not allowed.
- The global 3px ink focus ring applies.

## Do
- Make the link text meaningful out of context.

## Don't
- Don't colour links; don't remove the underline.

## Related
`Button`, `NavLink`

# Component spec template

Every component folder has a `RULES.md` that follows this shape. `npm run ds:new -- <layer> <Name>` creates it for you; `npm run ds:index` validates it.

## Frontmatter (machine-read)

```yaml
---
name: Button                 # must equal the folder name
layer: primitives            # primitives | patterns | layout | navigation | media | motion | security
status: stable               # stable | beta | deprecated
element: <button>            # the semantic element(s) it renders
tokens: [--ink, --space-4]   # every custom property it uses; each must exist in src/styles/tokens/
a11y: [44px target, visible focus]   # the accessibility contract in short phrases
---
```

## Body (human-read), in this order

1. **Title and one sentence**: what it is for.
2. **Use when / Don't use when**: bullets, concrete.
3. **Variants and props**: a table. State defaults. Say what is *not* supported (there is never `className` or `style`).
4. **Accessibility contract**: element, keyboard behaviour, focus, contrast pairings, announcements.
5. **Do / Don't**: three or fewer each, specific to this component.
6. **Related**: neighbouring components and when to prefer them.

## The five files plus the entry

| File | Purpose |
|---|---|
| `Name.tsx` | Typed props, semantic element, no inline styles, no `className` / `style` props |
| `Name.module.css` | Tokens only; hover, `:focus-visible`, disabled and reduced-motion states |
| `Name.stories.tsx` | Every variant and state, plus each background it is meant for. The visual spec; runs the a11y check |
| `Name.test.tsx` | Renders, keyboard works, `axe` has no violations |
| `RULES.md` | This document |
| `index.ts` | Re-exports; the layer exports it from `src/design-system/index.ts` |

## Changing a component

1. `npm run ds:usages -- Name` to see everything that renders it.
2. Visual change: edit the CSS Module, check the stories and the a11y panel.
3. API change: update the types, the stories, the tests and `RULES.md`; `npm run typecheck` lists every call site to fix. To migrate gradually, set `status: deprecated` on the old prop's section and keep it for one release.

---
name: new-component
description: Add a new design-system component (or a new variant of an existing one) to this repo, with stories, tests and rules. Use for "add a component", "I need a X", "port the legacy X", or when a page needs something the library lacks.
user-invocable: true
---

1. Check `src/design-system/INDEX.md`. **Compose, don't multiply.** In this order, prefer: (a) an existing component as it is; (b) a new typed variant of an existing component (for example `ChamferCard hover`, `StatTile layout="inline"`, `Figure treatment`); (c) a composition of existing ones, documented as a recipe in the parent's `RULES.md` and shown as a story (the tool tile is `ChamferCard` + `IconBadge` + `Text` + `Stack`); (d) only then a new component, and say which of a to c you ruled out and why. Compose bigger pieces with `Stack`, `Grid` and the primitives instead of writing layout CSS.
2. Agree with the user: name (PascalCase), layer (`primitives | patterns | layout | navigation | media | motion | security`), purpose, props, states, and which surfaces it sits on (white, mint, yellow, tint).
3. Read `docs/component-spec-template.md`, the nearest sibling's folder (copy its shape), and `docs/rules/style.md` + `accessibility.md`. If porting a legacy `.jsx`, find it with `git show legacy-v0:design-system/components/...` or the old Drive folder.
4. Scaffold: `npm run ds:new -- <layer> <Name>`. It creates six files and exports from `@ds`.
5. Build it, following these practices (all enforced or demonstrated by existing components):

   **Component (`Name.tsx`)**
   - Typed props with JSDoc on each (Storybook's props table is generated from them). No `className` or `style` props; variation is by typed props only.
   - Semantic element first (`button` for actions, `a` for navigation, `table` for data, `ul` for lists; add `role="list"` on a list with `list-style: none`). Decouple semantic level from visual size when relevant (see `Heading`).
   - Names and text for assistive tech: hidden text for non-colour cues (`visually-hidden` class), `aria-hidden` on decorative shapes, `lang` pass-through for French and Spanish.
   - Use `useId` for label relationships. Compose other library parts with relative imports (`../../primitives/Heading`), never from `@ds`.

   **Styles (`Name.module.css`)**
   - Tokens only. Component-local custom properties for variants (`--button-bg`). States: hover, `:focus-visible` (global ring; don't remove it), disabled, reduced motion (durations are tokens, already zeroed).
   - `clip-path` shapes clip child focus rings: keep padding at least 16px next to focusable children.

   **Stories (`Name.stories.tsx`)** (CSF3, `satisfies Meta<typeof Name>`)
   - Title `<Layer>/<Name>`; `tags: ['autodocs']` is set globally in `.storybook/preview.ts`.
   - One story per variant and state, and one per **surface** it is meant for (`globals: { backgrounds: { value: 'mint' } }`). Every story is a browser test with axe, so a surface story proves contrast there.
   - Interactive behaviour gets a `play` story with `storybook/test` (`userEvent`, `within`, `expect`, `fn`). Define spies at module scope and reset them in `beforeEach`. Test what a user does, not implementation details.
   - Only use `a11y: { test: 'todo' }` for a known exception, with a comment saying why and what fixes it.

   **Unit test (`Name.test.tsx`)**
   - Behaviour in jsdom with Testing Library: roles, names, keyboard, props. Do not test accessibility rules or contrast here; the story tests do that in a real browser.

   **`RULES.md`**
   - Complete frontmatter (every token you use must exist) and every section of the template: when to use, when not, props, accessibility contract, do and don't, related.
6. Run `npm run check` (index, lint, types, unit tests, browser story tests). Fix until green. Never weaken a lint rule or set an a11y story to `todo` to get through.
7. Report what was added, which surfaces were verified, and where it will be used. If you ported a legacy component, say what changed (for example hard-coded values mapped to tokens, a failing contrast pairing fixed).

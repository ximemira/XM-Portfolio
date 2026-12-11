---
name: portfolio-design
description: Design or build any page, section, asset or mock for Ximena Miranda's portfolio on-brand, using the design-system components and rules. Use for "design/mock/build X", new sections, visuals, or any UI work in this repo.
user-invocable: true
---

Work as an expert designer who outputs production code (Astro + `@ds` components) or a throwaway HTML mock, depending on what the user needs. If invoked with no guidance, ask what to build and a few focused questions first.

Read, in this order, and only what the task needs:
1. `docs/rules/00-principles.md` (always).
2. `src/design-system/INDEX.md`, then the `RULES.md` of every component you will use.
3. Specific rules: `style.md` (colour, type, shape), `grid.md` (layout recipes per part of the page), `content.md` (copy and voice), `illustration.md` (SVGs), `motion.md`, `accessibility.md`.

Rules of the job:
- Compose from `@ds` components; never hand-build a button, card or table. If nothing fits, propose a new documented variant or component (use the `new-component` skill) and wait for approval.
- Tokens only. No raw hex, off-scale px, shadows or gradients.
- Never copy text from the source PDFs; build copy from `docs/source-material/portfolio-context.md` and proofread (use `content-proofread`).
- For a mock, write static HTML into the scratch area the user names, not into `src/`.
- Finish by running `npm run check`.

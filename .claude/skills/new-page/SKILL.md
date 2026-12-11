---
name: new-page
description: Build a new page or layout for the portfolio from design-system components and content data. Use for "build the X page", landing sections, about, contact.
user-invocable: true
---

1. Read `docs/rules/00-principles.md`, `grid.md` (find the recipe for each part of the page), `content.md` and `src/design-system/INDEX.md`.
2. Propose the page as an ordered list of sections, each with: purpose, the `@ds` components used, and the copy source. Get approval before writing code. List any missing components and offer `new-component`.
3. Put copy in `src/content/` as data; pages pass it to components as props.
4. Build in `src/pages/` using `BaseLayout`. Import components from `@ds` only (lint enforces it). One `h1`, headings in order, landmarks, skip link comes from the layout.
5. Check: `npm run check`, then `npm run dev` (http://localhost:4321/XM-Portfolio/) and look at 1280, 1024 and 720 widths and with reduced motion on.
6. Suggest running the `review-page` skill.

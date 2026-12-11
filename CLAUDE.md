# XM-Portfolio

Ximena Miranda's UX portfolio. Astro + React + TypeScript, deployed to GitHub Pages at `https://ximemira.github.io/XM-Portfolio/`. Storybook (the component catalogue) is published at `/design-system/` behind a soft password gate (`scripts/gate-storybook.mjs`, secret `STORYBOOK_PASSWORD`).

## Read first
- `docs/rules/00-principles.md` (one page), then the specific rule: `style.md`, `grid.md`, `content.md`, `illustration.md`, `motion.md`, `accessibility.md`.
- `src/design-system/INDEX.md` is generated: the list of components, status and tokens. Read a component's `RULES.md` before using or changing it.
- Never copy text from the source PDFs (they contain typos). Build copy from `docs/source-material/portfolio-context.md` and proofread.

## Where things live
- `src/styles/tokens/`: the only place raw colours and values are defined.
- `src/design-system/<layer>/<Name>/`: components, six files each. Import from `@ds` only.
- `src/layouts/`, `src/pages/`: compose components. No styling of their own beyond layout tokens.
- `src/content/`: copy and case studies as data. `_private/`: NDA plaintext (gitignored).
- `scripts/`: `new-component`, `build-ds-index`, `check-tokens`, `publish`.

## Commands
- `npm run dev` / `build` / `preview`
- `npm run check` = ds:index + lint + typecheck + unit tests + browser story tests incl. accessibility (what CI runs)
- `npm run storybook`
- `npm run ds:new -- <layer> <Name>` scaffold a component; `npm run ds:usages -- <Name>` where it is used
- `npm run publish` ships an update safely (`-- --dry-run` first)

## Hard rules
1. Tokens only: no raw hex, off-scale px, shadows or gradients in CSS.
2. No inline `style`, and no `className`/`style` props on library components. New look = new documented variant.
3. Pages and layouts import components from `@ds` only.
4. Compose, don't multiply. Build bigger pieces from the small ones (`Stack`, `ChamferCard`, `Figure`, `Heading`, `Text`, `StatTile`, `ArrowTag`, `IconBadge`) and add a typed variant before adding a component. A look that is one component's variant lives as a story or a recipe in its `RULES.md`, not a new folder.
5. Every component has `RULES.md`, stories (all variants and surfaces, `play` for interactions) and a unit test. Accessibility is checked by the story tests. Use `npm run ds:new`.
6. Ink text on mint, yellow and white; visible focus; 44px targets; respect `prefers-reduced-motion`.
7. Never commit `_private/`, `inbox/`, `brief.md`, zips or source PDFs. Never put NDA plaintext in public files.
8. Do not push or commit unless asked.

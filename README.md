# XM-Portfolio

Source code for **Ximena Miranda's UX portfolio**. It is built like a small product: a design system made of tokens, a documented component library with a live catalogue (Storybook), and static pages composed from those components.

## Where to see it

| What | Live (after the first deploy) | On your computer |
|---|---|---|
| **The portfolio** | https://ximemira.github.io/XM-Portfolio/ | `npm run dev`, then open http://localhost:4321/XM-Portfolio/ |
| **The component catalogue (Storybook)** | https://ximemira.github.io/XM-Portfolio/design-system/ (password, given on request) | `npm run storybook`, then open http://localhost:6006 |

> The portfolio address includes `/XM-Portfolio/`; opening `localhost:4321` without it shows a 404. Until the new version is merged to `main` and deployed, the live address still serves the previous version of the site.

### First time on a new computer

```sh
git clone https://github.com/ximemira/XM-Portfolio.git
cd XM-Portfolio
npm install
npx playwright install chromium   # one time; the story tests run in a real browser
npm run dev                       # the portfolio
npm run storybook                 # the component catalogue
```

Needs Node 20 or newer. Keep this folder **outside** cloud-synced drives (such as Synology Drive): `node_modules` has tens of thousands of files.

## What is in this repository

```
src/
  styles/tokens/       Design tokens: colour, type, spacing, shape, grid, motion, pattern
  design-system/       The component library (one folder per component) + Foundations docs
  layouts/, pages/     Pages built from library components
  content/             Copy and case studies as data
docs/
  rules/               Design and content rules (start with 00-principles.md)
  decisions/           Short records of why things are the way they are
scripts/               Scaffolding, validation, publishing
.storybook/            Storybook configuration
.github/workflows/     CI and deployment
.claude/skills/        Skills that apply these rules (see below)
```

### The design system

- **Tokens** (`src/styles/tokens/`) are the only place colours and sizes are defined. Change one and every component follows.
- **Components** live in `src/design-system/<layer>/<Name>/`, layers being `primitives`, `patterns`, `layout`, `navigation`, `media`, `motion`, `security`. Every component has the same six files: the component, its CSS Module, stories, a test, a `RULES.md` (when to use it, props, accessibility contract) and an `index.ts`.
- **The catalogue**: [`src/design-system/INDEX.md`](src/design-system/INDEX.md) is generated and lists every component with its status and tokens. Storybook shows each one with all variants, on white, mint and yellow, with an accessibility check.
- Pages import components from `@ds` only. Components take typed props and no `className` or `style`, so a change to one component updates every place it is used. See [`docs/rules/00-principles.md`](docs/rules/00-principles.md).

Currently in the library: Button, Heading, Text, Label, Link, ArrowTag, ChamferCard, IconBadge, NavLink, SkipLink, DiamondList, ProCon, StatTile, InsightList, SummaryTable, DataTable, plus Foundations pages for colours (with live contrast ratios), typography, spacing and grid, and shape and focus. More are being ported from the earlier version.

## Everyday commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the portfolio locally |
| `npm run storybook` | Start the component catalogue locally |
| `npm run check` | Everything CI runs: index, lint, types, unit tests, browser story tests |
| `npm run test:unit` / `npm run test:stories` | Only the fast unit tests / only the browser story tests |
| `npm run ds:new -- primitives Tag` | Create a new component with all six files |
| `npm run ds:usages -- Button` | List every place a component is used |
| `npm run ds:index` | Validate the library and regenerate `INDEX.md` |
| `npm run build` | Build the portfolio into `dist/` |
| `npm run gate-storybook` | Encrypt the built Storybook entry page (needs `STORYBOOK_PASSWORD`; soft gate, not security) |
| `npm run build-storybook` | Build the catalogue into `storybook-static/` |
| `npm run publish -- --dry-run` | Check and preview an update without changing anything |
| `npm run publish` | Check, commit and push an update (asks first) |

## Quality gates

A change must pass all of these, locally and in CI:

- **Lint**: ESLint (including accessibility rules), Stylelint, and a token check. No raw hex colours, off-scale spacing, shadows, gradients or inline styles.
- **Types**: `astro check` with TypeScript.
- **Unit tests** (jsdom): behaviour such as keyboard use and props.
- **Story tests** (real Chromium): every story renders, `play` interactions run, and **accessibility is enforced**, including colour contrast on white, mint and yellow.

## Publishing an update

`npm run publish` is the one command for shipping. It runs a leak guard (blocks private files, secrets and oversize images), the same checks as CI and a build, shows you what will change with a suggested commit message, and only commits and pushes after you confirm. Use `--dry-run` first if unsure. Details are in `scripts/publish.mjs`.

## This repository is public

Anything committed is readable by everyone. Private material is gitignored and must never be committed: `_private/` (NDA plaintext), `inbox/` folders and `brief.md` files in case studies, `docs/source-material/` and `docs/reviews/`, `.env*`, and `.zip` files. Gated case-study content is committed only encrypted. See [`docs/decisions/0003-three-content-tiers.md`](docs/decisions/0003-three-content-tiers.md).

## Skills

Skills in `.claude/skills/` let Claude Code apply these rules to a task: `portfolio-design`, `new-component`, `new-page`, `new-case-study`, `review-page`, `a11y-review`, `content-proofread` and `publish-update`. Each one points to the rules instead of repeating them.

## More documentation

- [`docs/rules/00-principles.md`](docs/rules/00-principles.md): the one-page summary of the look, grid, words, motion and accessibility rules.
- [`docs/component-spec-template.md`](docs/component-spec-template.md): what every component's `RULES.md` contains.
- [`docs/decisions/`](docs/decisions/): why Astro, why CSS Modules and tokens, why three content tiers.
- [`CLAUDE.md`](CLAUDE.md): the short entry point for Claude Code.

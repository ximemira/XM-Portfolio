---
name: new-case-study
description: Create or revise a case study for Ximena Miranda's portfolio. Use when the user says "create a case study", "work on the <slug> case study", "brief ready", or asks to review/outline/proofread a case-study brief. Covers the brief, review gate, outline, assets and proofread stages.
user-invocable: true
---

# new-case-study

A case study is built from one file, `src/content/case-studies/<slug>/brief.md`, copied from `src/content/case-studies/_template/brief.md`. Every entry mode produces or reads that file. Then the same gated pipeline runs. Stop at every gate and wait for the user's approval.

## Read first
1. `docs/rules/content.md`: skeleton (§2), voice (§3), formatting (§4), proofreading checklist (§5), known slips (§6).
2. `docs/source-material/portfolio-context.md`: the ground truth for copy. Never copy text from the PDFs; they contain typos.
3. `docs/rules/illustration.md` and `docs/rules/style.md` when proposing visuals.
4. The existing `brief.md` for the slug, if any.

## Entry mode (ask which, unless the user already said)
- **D. Fill-in template.** Copy `_template/brief.md` to `<slug>/brief.md`. The user fills it in and says "brief ready". Run the review gate.
- **A. Guided interview.** Ask questions block by block following the skeleton. Write the answers into `brief.md`. Ask for evidence (number, unit, method, N) on every claim.
- **B. From a work session.** Read git history, changed files and the conversation. Propose a brief from what happened.
- **C. From a PDF.** Extract with `pdftotext` (text) and `pdfimages` or a page render (images). If extraction fails or is incomplete, say exactly what failed and ask the user to upload the missing text or images. Extracted copy is a draft and is always proofread.

Pre-filling the brief from `portfolio-context.md` counts as mode A/C. Mark every pre-filled line that needs the user's confirmation.

## Review gate (runs before any outline)
Audit `brief.md` and return a checklist per block, each item marked **ok / needs info / conflicts with a rule**:
- **Completeness:** every ✔ block is filled; optional blocks are consciously skipped.
- **Evidence:** each claim has a number with a unit, a method or a sample size. List unsupported claims. Never invent evidence.
- **Consistency:** the same number must match everywhere it appears (for example completion rates quoted in two blocks).
- **Voice:** first person, active, owns misses, no banned words, headlines state conclusions not topics.
- **Labels and facts:** "Case study N/3", summary-table fields and dates belong to this project. Check the known-slips list.
- **Visuals:** each block has a visual idea that fits `illustration.md` (duotone for working docs, true colour for final UI, one highlight per image).
- **Assets:** every filename listed exists in `inbox/`; list the missing ones.
- **Visibility / NDA:** `gated` and `private` blocks are not mixed into public copy. Block title, headline and one outcome sentence of a gated block may stay public.

Then ask only the targeted follow-up questions for what is missing. Do not re-interview what the user already answered. Show a **diff** of any proposed change to the user's wording. Never rewrite silently. Update `brief.md` after the user confirms.

## Pipeline (approval gate between each stage)
0. **Brief ready** and past the review gate.
1. **Titles-and-purpose outline.** No copy yet. For each block propose: a conclusion-style headline, the rail name (Overview → Exploration → Definition → Brand identity → Testing → Impact), what information it holds, and the visual or illustration it uses. Save the approved version as `<slug>/outline.md`.
2. **Assets.** Ask the user to paste screenshots into `<slug>/inbox/`. Sort and name them, assign each to a block, flag missing ones, then move optimised files into `<slug>/assets/`. Draft alt text for every image.
3. **Content draft.** Write block copy from the brief and `portfolio-context.md`, then run the `content-proofread` skill (`content.md` §3–§5). Flag anything the evidence does not support.
4. **Presentation plan.** Say how each block would use the available components (see `src/design-system/INDEX.md`). List any new components needed (name, purpose, rules). Build nothing.
5. **Approval, then v1.** Only after approval. Create any approved new components first with the `new-component` skill (RULES.md, stories, test), then write `index.mdx` and run `npm run check`. If a needed component is not built yet and not approved, stop after stage 4 and say so.
6. **Handoff.** List open placeholders (missing images, unverified numbers, NDA decisions) and suggest the `review-page` skill.

## Guardrails
- Never publish NDA material outside `NdaGate`.
- Labels and summary-table fields are generated per project, never copied from another case.
- Credit collaborators by role, not by name, unless public.
- `brief.md` and `inbox/` are gitignored; keep it that way. `outline.md` drafts may also contain NDA detail: do not commit one without the user's say. `gated` plaintext lives in `_private/`. Do not quote them in external requests.
- Keep copy as short as possible.
- Never repeat information in multiple places.

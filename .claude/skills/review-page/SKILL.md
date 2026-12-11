---
name: review-page
description: Review a finished page section by section, one section per turn, collecting the user's feedback before changing anything. Use after a page is built, or for "review the X page", "give me feedback on this page".
user-invocable: true
---

**Do not edit any file until the wrap-up is approved.** This skill is a conversation loop.

1. **Map the page.** Read the page source and render it if possible. List its sections in order (for example Hero, About, Proof band, Projects, Contact). Ask which to start with; default to the first.
2. **For the current section, in one message:**
   - *Describe it*: what it is, which `@ds` components it uses, what it is trying to say, what a first-time reader sees.
   - *Observations* against the rules (`grid.md` edges and columns, `accessibility.md` contrast, headings, targets, `content.md` voice and evidence). Mark them as observations, not decisions.
   - *One focused question* for the user.
   Do not move on and do not start the next section in the same message.
3. **When the user answers:** rephrase their answer back in one or two lines to confirm. If it is vague, or conflicts with a rule, ask one follow-up before logging it. Then log it and present the next section.
4. **Wrap-up** after the last section: show all feedback grouped by section and by type (copy / layout / visual / accessibility / new component needed), ranked by impact. Ask which items to apply.
5. **Record** the log in `docs/reviews/<page>-<YYYY-MM-DD>.md` (gitignored). Only after approval, apply the chosen items using `new-component` or `new-page` as needed.

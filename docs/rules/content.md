# Content Structure & Voice — Ximena Miranda Portfolio

Information architecture and tone, taken from the clean portfolio deck (`uploads/ximena-portfolio.pdf`, 37 pages). Visual treatment is in `style.md`.

## 1. Site architecture
1. **Cover** — name, one-line field ("Design & Digital humanities"), role, CTA *View my work*.
2. **About me** — ONE paragraph: who + years, the two modes (researcher who proves / maker who shapes), ownership examples with numbers (80+ component design system, multilingual form architecture, first agentic-AI initiative), domains + languages. **Last sentence bold = thesis** ("design that earns its place by being measurable, humane, and built to scale").
3. **Skills & experience**
   - 3 key areas (UX Strategy & Research · UX/UI Design · User Testing), 2-3 lines each, verbs first.
   - **Timeline of roles**: dates · role · org · one outcome line with a number.
   - Client types ("B2B and B2C clients in finance, academia & other industries").
   - **Tools**: name + 2-3 word role (Figma — Design tool).
4. **Projects** — cards: CAPS title + org; tagline "Where intention meets execution".
5. **Case studies** (see §2).
6. **Professional activities** — Talks & workshops, Articles; grouped by theme; each item = title (language, year) + venue.
7. **Contact** — "Currently contracting, ready to contribute to something larger." → "Want to talk through a problem, see more work, or just compare notes on what makes products fail?" → *Let's talk* → email · LinkedIn · phone.

## 2. Case-study skeleton (same order every project)
Map to the deck rail names: **Overview → Exploration → Definition → Brand identity → Testing → Impact**.

| # | Block | Required | Content |
|---|---|---|---|
| 1 | Opening question | ✔ | "How to / How might we …?" as the page H1 |
| 2 | Summary table | ✔ | Project/Client · My role · Methods & tools (`methods \| tools`) |
| 3 | Background · Aim · Impact | ✔ | 3 short blocks; Impact = numbers first |
| 4 | Research key insights | ✔ | Lead sentence "Through [method] I found…" + FINDINGS + DATA SOURCES |
| 5 | Benchmark | ✔ | Matrix or scoring table + scale legend; two-part narrative: *what exists* → *the gap / UX strategy* |
| 6 | Prioritization | opt | Value × Effort grid + MVP hypothesis |
| 7 | Scenario & IA | opt | Epic / stories / quality criteria, engagement process, sitemap, flow |
| 8 | Design | ✔ | Low-fi + expert test insights → brand/design system (before/after, counts) → hi-fi UI |
| 9 | Testing & indicators | ✔ | Method table (Scenario · Method · Sample · Metrics · Analysis) + interpretation + stat tiles |
| 10 | Impact & key learnings | ✔ | CRITICAL INSIGHTS (4) · STRATEGIC CONTRIBUTION · ACTIONABLE FRAMEWORKS (+ next step) · BOTTOM-LINE |

NDA-gated blocks (detailed research, IA, system slides) sit behind the NdaGate; the block title, headline and one outcome sentence stay public.

### Block recipes
- **Headline = the conclusion**, eyebrow = the topic. ✔ "Design choices aligned with available resources for best impact" (eyebrow: *Feature prioritization*). ✘ "Feature prioritization".
- **Two-column text** under the headline: left = observation/problem, right = what I did (with a short ◆ list of ≤3 items).
- **Method table** rows: Scenario · Research method · Sample · Metrics · Analysis. Right side: interpretation in 2–3 sentences.
- **Stat tiles**: big number + 3-word label (+0.8 Aesthetic appeal · 3.2/5 vs 2.6/5 overall engagement · 85% completion). Group "A: vs benchmark", "B: learning effect".
- **Insight list** (4): *Bold concept ▶ one sentence lesson, first person*.
- **Frameworks**: name the artifact + what it does + how it repeats ("Swap the CSV, change the event — same logic, new vendors").
- **Bottom-line**: one paragraph, ≤ 60 words, the transferable principle.

## 3. Voice
- **Landing-page About / bio: third person** ("Ximena Miranda is a UX designer and researcher…"). **Case studies: first person** (below).
- **First person, active, owns the work and the misses** (case studies): "I built…", "I designed a triangular testing method…", "I overestimated visual relationships and underestimated users' need for verbal contextualization." "We" only for team/lab decisions.
- **Evidence in every claim**: N, %, r, α, counts, named method or standard (Nielsen heuristics, ISO 9241-12, paired t-tests in RStudio). If a number is missing, say what was observed instead.
- **Short declaratives for results.** "Built in 2-3 hours. Shipped next day." "One source of truth."
- **Shape of a paragraph:** problem → insight → action → measured outcome. Bold only 2–3 key phrases.
- **Plain nouns, no hype.** Banned: passionate, rockstar, seamless (unless quoted), leverage, cutting-edge, world-class, delighted, emoji.
- **Labels in caps**: BACKGROUND · AIM · IMPACT · FINDINGS · DATA SOURCES · USER SCENARIO · CRITICAL INSIGHTS · STRATEGIC CONTRIBUTION · ACTIONABLE FRAMEWORKS · BOTTOM-LINE.
- **Lists:** parallel grammar, ≤ 4 items, verbs or noun phrases consistently.
- **Humane framing:** name the user's situation ("With 20 minutes left in your lunch break…").

### Rewrites
| Instead of | Write |
|---|---|
| "We leveraged cutting-edge AI to supercharge the workflow." | "I framed the problem first, then used Claude for research and Cursor for code; I stepped in for prioritization and validation." |
| "Users loved it." | "100% tried the audio features; the timeline was praised as the most usable element (N=5)." |
| "The project was a great success." | "Delivered 40% faster client onboarding and a 15% reduction in form completion time." |
| "Design System" (headline) | "From document branding to an applied modular design system" |

## 4. Formatting conventions
- Numbers: `80%`, `+0.8`, `3.2/5`, `N=25`, `r = 0.72`, `α = 0.05`, `~3.5 hours`, `$13 billion`. Decimal **points**.
- Dates: `Jul 2023 – Jan 2026` (web), not `7.23-1.26`.
- Counts shown next to a list (e.g. talks & publications) must equal the number of entries listed; if the list is partial, label it "Selected".
- Titles of French/Spanish works in italics with `lang` attribute: *Entre parcelles et portraits*.
- Case labels: "Case study 1/3" must match the project (never reuse Case 1 on Case 2/3).
- Credit collaborators by role, not by name, unless public.

## 5. Proofreading checklist (run before publish)
1. Spell-check in English and French/Spanish fragments.
2. Every case-study label, headline, and summary table matches **its** project (no copied text from another case).
3. Every number has a unit and appears the same everywhere it is repeated.
4. Known slips: *Resercher, portrais, Explortation, referece, answere, informatinos, COLLACTIONS, harrassers, fonction, Stem conflictive*, plural/singular ("Event Program Fail"), duplicate headings.
5. Read the headline column alone: it should tell the whole story.

## 6. Known problems in the source deck to fix when porting
- Cover role misspelled ("Resercher"); "COLLACTIONS" in project card.
- Scriven pages labelled "Case study 1"; DropTheBit page reuses Case 1's opening question and summary table fields.
- Spelling in problem slide: "answere", "informatinos", "Event Program Fail".
- Decimal commas in the heuristic table (2,25 / 4,25 / 3,75 / 2,75).
- "Francophone … and or", "Cross referece".

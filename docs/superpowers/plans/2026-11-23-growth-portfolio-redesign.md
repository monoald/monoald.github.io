# Growth Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the home page so it reads as a growth / experimentation engineer's portfolio, keeping the current look.

**Architecture:** Static Astro page. Data for experiments and toolkit lives in `src/consts.ts`; markup and scoped styles in `src/pages/index.astro`.

**Tech Stack:** Astro 3, TypeScript, plain CSS.

**Spec:** `docs/superpowers/specs/2026-11-23-growth-portfolio-redesign-design.md`

## Global Constraints

- Keep dark background, orange→yellow gradient (`#f76927` → `#fdfa29`), accent `#FAA628`, avatar, glowing bordered cards.
- No new dependencies, no changes to Blog / Linux pages.
- Numbers exactly as in the LinkedIn doc's test results table.

## Review Focus

- Phone width (~400px): no horizontal scroll; experiment cards stack in one column.
- Bars: variant bar is 100% width, control bar scaled as control/variant, so small values (0.26 vs 0.37) still read correctly.
- "See my experiments" anchor scrolls to `#experiments`.
- Tags and buttons wrap on narrow screens.
- `astro check` passes (typed `experiments` array).

There is no test suite; verification for each task is `npm run build` (0 errors) plus desktop (1280px) and phone (400px) screenshots.

---

### Task 1: Data

**Files:** Modify `src/consts.ts`

**Interfaces — Produces:**
- `experiments: { name: string; area: string; metric: string; control: number; variant: number; unit: '%' | '$'; lift: string; detail: string }[]`
- `toolkit: string[]`

Values:
| name | area | metric | control | variant | unit | lift |
| --- | --- | --- | --- | --- | --- | --- |
| Subscription widget | Checkout | Subscription take rate | 1.85 | 5.30 | % | 2.9x |
| Product section redesign | Product page | Average order value | 76.69 | 92.41 | $ | +20.5% |
| Lab results widget | Product page | Conversion rate | 3.69 | 4.26 | % | +15.3% |
| Subscription upgrade | Side cart | Subscription revenue / visitor | 0.26 | 0.37 | $ | +40.5% |

`toolkit`: A/B Testing, CRO, Intelligems, GA4, Server-side tracking, heatmap.com, Cohort analysis, Liquid.

- [ ] Add both exports; run `npm run build`, expect 0 errors.

### Task 2: Hero tags and buttons

**Files:** Modify `src/pages/index.astro` (hero `section.home`)

- [ ] Add `ul.hero-tags` (A/B Testing, CRO, Shopify, Next.js) and `div.hero-actions` with `a.btn.btn--primary href="#experiments"` "See my experiments" and `a.btn` to LinkedIn. Increase `.home` height to fit.
- [ ] Build + screenshots.

### Task 3: Experiments section

**Files:** Modify `src/pages/index.astro`

- [ ] Replace `ul.highlights` with `section#experiments.experiments`: title "Experiments that shipped", subtitle "30+ A/B tests run · 4 big winners, all shipped", grid of `article.experiment` cards rendered from `experiments` (area label, WINNER badge, name, Control/Variant bars, lift, metric). Move it out of the Experience section to sit right after About.
- [ ] Build + screenshots.

### Task 4: Experience timeline and Toolkit

**Files:** Modify `src/pages/index.astro`

- [ ] Wrap experience cards in `div.timeline` with a vertical gradient line and a dot per card (hidden under 574px).
- [ ] Rename "Stack" to "Toolkit"; add `h3` "Experimentation & Analytics" + `ul.tool-tags` from `toolkit`, then `h3` "Engineering" above the icon list.
- [ ] Build + screenshots.

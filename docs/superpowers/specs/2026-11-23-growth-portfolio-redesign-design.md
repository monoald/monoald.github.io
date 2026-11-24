# Growth portfolio redesign (short design)

**Intent:** The portfolio becomes Carlos's link from his new LinkedIn profile (Growth Engineer & Frontend Team Lead). It should read as a growth / experimentation engineer's portfolio to recruiters and hiring managers at DTC brands and CRO agencies.

**Goals:** Show test results the way a testing dashboard would. Make the role obvious from the hero. Group tools by experimentation vs engineering.

**Non-goals:** No new pages, no change to Blog / Linux pages, no new dependencies.

**Anti-goals:** Losing the current look (dark background, orange→yellow gradient, avatar, glowing bordered cards).

**Approaches considered:**
1. Light redesign inside the existing page (picked): add tags, buttons, experiment cards, a timeline and a toolkit section, reusing the current styles.
2. A full new layout or theme: rejected, it drops the look Carlos wants to keep.
3. Content-only changes: rejected, the page would still look like a generic developer portfolio.

**Design (approved):**
- Hero: skill tags (A/B Testing, CRO, Shopify, Next.js) and two buttons: "See my experiments" (anchor to the experiments section) and LinkedIn.
- "Experiments that shipped" replaces the 4 result tiles: 4 cards (checkout widget, product page, lab results widget, side cart), each with a WINNER badge, Control vs Variant bars, the lift and the metric. Numbers come from the test results table in the LinkedIn doc.
- Experience: a vertical timeline line connecting the roles.
- Projects: unchanged.
- Toolkit: an "Experimentation & Analytics" row of text tags (Intelligems, GA4, heatmap.com, A/B testing, server-side tracking) above the existing icon stack ("Engineering").

**Left to the builder:** exact spacing, bar scaling (bars scaled within each card), mobile layout (cards stack in one column).

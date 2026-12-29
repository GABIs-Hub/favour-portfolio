# Baseline audit report

- **Date:** 29 December 2026
- **Audited:** commit `4729e12` and https://favour-ogabi.vercel.app/. A local build of that commit produces the same asset hashes as production, so the repository and the live site match.
- **Scope:** this report describes the site *before* the revamp. See `IMPLEMENTATION_REPORT.md` for what changed and `QA_REPORT.md` for the results.

## Executive summary

The site has a sound visual idea (Cormorant Garamond and Outfit, warm off-white, one gold accent, a blueprint grid) and a small, readable codebase. It was not ready for its main job, which is getting an architect contacted:

- The email link pointed to an address that looked like an unfinished placeholder (since confirmed correct).
- The largest section on the page is three "Images coming soon" tiles.
- Link previews in WhatsApp, LinkedIn and similar apps have no image, because the file does not exist.
- Much of the text is under 12px, and 21 elements fail WCAG AA contrast.
- Without JavaScript the page is blank.

## Severity

| Level | Meaning |
|---|---|
| P0 | Defeats the purpose of the site, or loses enquiries |
| P1 | Serious user-facing, accessibility or production defect |
| P2 | Noticeable quality or maintainability problem |
| P3 | Minor polish or hygiene |

## Verified defects

| ID | Sev | Area | Finding | Evidence |
|---|---|---|---|---|
| D1 | P0 | Contact | The email link is `ogabifavour11@email.com`. The original template address was `favour@email.com`; commit `e403e35` changed only the part before the `@`. The README still lists "Replace placeholder email" as not done. **Resolved after the audit:** the site owner confirmed the address is correct, so this was not a defect. | `Contact.tsx`, git history |
| D2 | P1 | SEO | Structured data publishes a different address, the template's `favour@email.com`. | `index.html` |
| D3 | P1 | SEO / sharing | `og:image` and `twitter:image` point to `/og-image.jpg`, which returns 404. | HTTP check |
| D4 | P1 | Accessibility | 21 elements fail AA contrast, as low as 1.53:1 (footer) and 1.93:1 (gold on beige). | axe, all 8 viewports |
| D5 | P1 | Readability | Text goes down to 9.28px. 46 of 99 text elements on mobile are under 12px. | Computed styles |
| D6 | P1 | Accessibility | Links in the *closed* mobile menu still take keyboard focus while invisible. | Tab-order script |
| D7 | P1 | Accessibility | The menu button has no `aria-expanded`, and Escape does not close the menu. | Interaction script |
| D8 | P1 | Resilience | The served HTML body is empty. With JavaScript off, the page shows 0 characters. | No-JS test |
| D9 | P1 | Content / UX | Project cards are unfinished placeholders. They lift on hover and show a pointer cursor but do nothing when clicked. | Live site |
| D10 | P2 | Layout | Timeline dots float between the rule and centred text, attached to neither. Entries run together because `last:pb-0` matches every item inside its wrapper. | Screenshots |
| D11 | P2 | Layout | The project grid leaves two empty columns beside the third card on desktop. | Screenshots |
| D12 | P2 | Interaction | Software chips replace their name with a percentage on hover, shrinking from 94px to 57px and shifting their neighbours. The number has no label. | Measured |
| D13 | P2 | Accessibility | No `<main>` landmark or skip link. The About section has no heading. | axe, source |
| D14 | P2 | Accessibility | `prefers-reduced-motion` is ignored; the scroll indicator loops forever. | Emulated |
| D15 | P2 | Accessibility | Navigation and LinkedIn links are 16–17px tall, below the 24px AA minimum target size. | Measured |
| D16 | P2 | Navigation | Active state is only set by clicking in the mobile menu. It never follows scrolling, and desktop has none. | Source |
| D17 | P2 | Performance | Google Fonts blocks rendering from a third party, and the same stylesheet is injected again at runtime. | Source, Lighthouse |
| D18 | P2 | Performance | Hashed assets are served with `max-age=0, must-revalidate`, so repeat visits re-check every file. | Response headers |
| D19 | P2 | Security | 20 vulnerable packages: 2 critical, 6 high, 11 moderate, 1 low. The ones reviewed are build tooling (Vite, PostCSS and similar), not code shipped to visitors. | `npm audit` |
| D20 | P2 | Security | No CSP, `X-Content-Type-Options`, `Referrer-Policy` or frame protection. HSTS is present. | Response headers |
| D21 | P2 | Quality gate | `npm run lint` fails with 1 error (`react-refresh/only-export-components` in `Reveal.tsx`). | Command output |
| D22 | P2 | Browser | The favicon link points to `/favicon.ico`, which returns 404 and logs a console error. The unused `favicon.svg` is the stock Vite logo. | HTTP check, Lighthouse |
| D23 | P3 | Navigation | Section links jump abruptly. `scroll-smooth` is on a `div` that does not scroll. | Measured |
| D24 | P3 | Hygiene | Unused files: `App.css`, `hero.png`, `react.svg`, `vite.svg`, `icons.svg`. Unused dependencies: `autoprefixer`, `postcss`. Stray `'use client'`. | Search |
| D25 | P3 | Content | Copyright year hard-coded to 2025. Sitemap `lastmod` predates the site. | Source |
| D26 | P3 | Docs | The README describes skill rings and a two-part Skills layout that do not exist. | README vs source |

## Content that needs the owner's confirmation

These cannot be settled from the repository. Nothing here was guessed.

1. ~~The correct email address (D1).~~ Confirmed correct by the site owner.
2. Whether the three project names are real. The README still lists "Update project names" as not done.
3. "WW2BAA3 · International", the issuer shown for Young Architects Day, reads like a typo or code.
4. "3 certifications" counts national service (NYSC), a competition and an event, none of which is normally called a certification.
5. "Nearly a decade" of experience: the earliest role listed is May 2015, now over 11 years ago.
6. "Lumion" and the company names are kept as written.

## Audits by area

### Existing architecture
Single-page React 19 and Vite 8 app in strict-mode TypeScript 6 with Tailwind 4, deployed on Vercel. No router, API, environment variables, state library or tests. `strict` is not set explicitly; TypeScript 6 enables it by default. Content is sensibly separated in `data.ts`. The weak points are:

- Colours, sizes and font families repeated as raw values in every component, with no design tokens.
- Section and heading markup copied six times.
- Contact details duplicated between components and metadata.
- Keyframes injected through a `<style>` tag in JSX.

### Design
**Worth keeping:** the typeface pairing, the roman/italic name, the restrained palette, and the blueprint grid.
**Problems:** everything is centred regardless of content, including lists that need a left edge to scan. Every section has the same tiny gold label. The tiles that carry the most visual weight carry no information. The recognition and contact sections merge into one dark block.

### UX
The path from landing to contact depends on one unverified email link, placed after five sections. There is no call to action in the hero. Skill percentages are hidden behind a hover.

### Accessibility
Automated: contrast, landmark and region violations at every viewport. Manual: D6, D7, D12, D14 and D15.

### Performance (live site, Lighthouse 13)

| Run | Perf | A11y | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Mobile 1 | 32 | 93 | 96 | 100 | 6.1s | 1,800ms | 0 |
| Mobile 2 | 73 | 93 | 96 | 100 | 4.1s | 270ms | 0 |
| Mobile 3 | 56 | 93 | 96 | 100 | 3.8s | 2,520ms | 0.001 |
| Desktop 1 | 89 | 90 | 96 | 100 | 1.6s | 0ms | 0.009 |
| Desktop 2 | 82 | 90 | 96 | 100 | 2.0s | 20ms | 0.006 |
| Desktop 3 | 77 | 90 | 96 | 100 | 2.4s | 10ms | 0.006 |

**These performance scores are unreliable in absolute terms.** The test machine was almost out of memory from unrelated work, and its CPU benchmark index was only 383–491. `QA_REPORT.md` compares old and new builds side by side under equal conditions. INP needs real visitor data and was not measured.

Page weight is about 180 KiB: 66 KB of JavaScript, 6 KB of CSS, and the rest mostly fonts. No images are loaded.

### SEO
Title, description, canonical, robots and sitemap are present, and Lighthouse scores 100. That score does not catch D2, D3 or D8.

### Security
No secrets, unsafe HTML, forms or third-party scripts. External links use `rel="noreferrer"`. See D19 and D20.

### QA
No horizontal overflow at 360, 390, 430, 768, 1024, 1280, 1440 or 1920px. The production build passes. There are no automated tests.

## Recommended improvements, in priority order

1. Owner confirms the email address. Until then, remove the conflicting address from structured data and offer LinkedIn with equal prominence.
2. Replace placeholder tiles with an honest text presentation of the same three projects.
3. Prerender the page at build time so content does not depend on JavaScript.
4. Introduce design tokens and shared section components; fix contrast, type size and target size there.
5. Show the four navigation links at every width and remove the menu along with its defects.
6. Self-host fonts; supply a real share image and icons.
7. Add security and cache headers, patch dependencies, remove dead files.
8. Add end-to-end and accessibility tests that would have caught the above.

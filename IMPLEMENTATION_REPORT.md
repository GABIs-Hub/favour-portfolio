# Implementation report

IDs such as D4 refer to `AUDIT_REPORT.md`.

## What changed and why

### Design
The existing identity stays: both typefaces, the roman/italic name, the off-white, charcoal and gold palette, and the blueprint grid. It is now developed into one idea, an architectural drawing sheet.

- **Hero:** the name fills the content width and is underlined by dimension lines reading "Architect" and "Lagos, Nigeria". The grid used 0.5px lines that did not show on standard screens; it now does. The hero also gains two actions, "Get in touch" and "View projects".
- **Experience:** a time axis drawn to scale from the real dates, above a left-aligned list (D10).
- **Projects:** a text index of the same three projects replaces the "Images coming soon" tiles (D9, D11). Adding an `image` in `data.ts` shows a photo.
- **Skills:** software and professional strengths are separate lists, with percentages always visible (D12).
- **Layout:** left-aligned, with headings beside content on wide screens.

### Navigation
The hamburger menu is gone. Four short links fit at 360px, so hiding them only cost a tap and caused D6 and D7. The current section is now highlighted while scrolling (D16).

### Architecture
- **Prerendering (D8):** `npm run build` renders the app to HTML and React hydrates it in the browser. Same framework, no new runtime dependency.
- **Design tokens** in `src/index.css` replace raw colour, size and font values repeated in components.
- **Content model:** contact details live in one place. Dates are stored as data and formatted by one helper.

## Files

| | |
|---|---|
| **Created** | `Section.tsx`, `ExperienceScale.tsx`, `lib/useActiveSection.ts`, `lib/yearMonth.ts`, `entry-server.tsx`, `vite-env.d.ts`, `scripts/prerender.mjs`, `404.html`, `vercel.json`, `playwright.config.ts`, `tests/site.spec.ts`, `og-image.jpg`, `apple-touch-icon.png`, three reports |
| **Refactored** | Every section component, `Navbar.tsx`, `Footer.tsx`, `App.tsx`, `main.tsx`, `data.ts`, `index.css`, `index.html`, `vite.config.ts`, `tsconfig.node.json`, `sitemap.xml`, `favicon.svg`, `README.md`, `.gitignore`, `package.json`, `package-lock.json` |
| **Deleted** | `Reveal.tsx`, `FavourPortfolio.tsx` (merged into `App.tsx`), and unused `App.css`, `hero.png`, `react.svg`, `vite.svg`, `icons.svg` |

## Dependencies

- **Removed:** `autoprefixer`, `postcss` (unused directly).
- **Added, development only:** `@playwright/test`, `@axe-core/playwright`, `@fontsource-variable/cormorant-garamond`, `@fontsource-variable/outfit`.
- **Updated** within existing version ranges by `npm audit fix`: 20 advisories to 0 (D19).

## Performance
- Text is in the HTML, so it no longer waits for JavaScript.
- Fonts are self-hosted, preloaded and Latin-only; the duplicate Google Fonts request is gone (D17).
- Hashed assets are set to cache for a year (D18).
- Section fade-ins are removed. The only automatic motion is the hero dimension line being drawn once.

## Accessibility
- All text meets AA contrast (D4); the smallest text is 14px (D5).
- Main landmark, skip link and a heading for every section (D13); visible focus.
- Reduced motion is respected (D14), and targets are at least 44px tall (D15).
- Headings reflow when text is enlarged to 200%.

## SEO and security
- Real share image, icons and 404 page (D3, D22). Structured data now carries the confirmed email instead of the template's (D2). The obsolete `keywords` tag is removed.
- Content security policy, `nosniff`, referrer, permissions and anti-framing headers (D20).

## Content removed or reworded
Listed so the owner can object:

- "1 Vision — Excellence" (a slogan presented as a statistic), "Est. 2015" (the timeline now shows 2015), the "Scroll" cue, the pin emoji and the "Images coming soon" labels.
- Section labels such as "01 — About". "The Journey in Architecture" is now "Experience", matching the navigation.
- The "Featured" tag on Urban Dwelling Series, the "Current" badge (the dates already say "Present"), and the 01–03 numbers on certifications. The "F · O" monogram is now the full name, hidden on phones.
- The degree moved from Contact to About. "Send a mail" is now "Send an email".

No achievement, project detail or claim was added.

## Known limitations
- Apart from the email address, now confirmed, the items under "Content that needs the owner's confirmation" in the audit are unresolved.
- React still ships about 64 KB (compressed) mainly to highlight the current section. Dropping hydration would remove it but would surprise anyone adding an interactive component later, so the conventional setup was kept.
- The content security policy may block Vercel's comment toolbar on preview deployments. Visitors are unaffected.
- `og-image.jpg` is a static picture and must be replaced by hand if the name or title changes.

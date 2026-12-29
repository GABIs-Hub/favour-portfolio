# QA report

Tested on 29 December 2026 against the production build, on Windows 11. **Nothing has been deployed**, so these results describe the local build, not the live site.

## Checks

| Check | Before | After |
|---|---|---|
| Type-check and production build | Pass | Pass |
| Lint | **1 error** | Pass |
| `npm audit` | **20 vulnerabilities** | 0 |
| Automated browser tests | None existed | 30 of 30 pass |

The tests cover the eight viewports, axe rules, navigation, history, direct links, keyboard use, no-JavaScript, reduced motion, 200% text, metadata files, third-party requests, console errors and the 404 page. They run with the headers from `vercel.json` applied, except asset caching.

## Responsive and accessibility results

Automated axe scan, WCAG 2.2 AA plus best-practice rules:

| Width | Overflow | Violating elements before | After |
|---|---|---|---|
| 360, 390, 430 | None | 50 | 0 |
| 768, 1024, 1280, 1440, 1920 | None | 49 | 0 |

| Measure | Before | After |
|---|---|---|
| Smallest text | 9.28px | 14px |
| Links under 24px tall | Up to 5 | 0 |
| Text available without JavaScript | None | All |

Screenshots were reviewed by eye at 360, 390, 768, 1024, 1440 and 1920px, plus a 740 × 360 landscape phone.

**Not done:** testing with a real screen reader. Automated tools find only some accessibility problems, so this is not a full WCAG 2.2 AA conformance claim.

## Lighthouse

Old and new builds were served by the same local server with runs interleaved. Three runs each; timings are medians.

| | Mobile before | Mobile after | Desktop before | Desktop after |
|---|---|---|---|---|
| Performance (3 runs) | 53, 65, 58 | **94, 94, 94** | 89, 93, 86 | **100, 100, 100** |
| Accessibility | 93 | **100** | 90 | **100** |
| Best practices | 96 | **100** | 96 | **100** |
| SEO | 100 | **100** | 100 | **100** |
| Largest Contentful Paint | 3.8s | **0.8s** | 1.4s | **0.3s** |
| Total Blocking Time | 1,847ms | **285ms** | 0ms | 0ms |
| Cumulative Layout Shift | 0.002 | **0** | 0.006 | **0** |

Limits of these numbers:

- They were taken just before the last two fixes (focus ring and navigation highlight, items 4 and 5 below) and were not repeated. The full test suite, including axe, was.
- The machine was short of memory and slow (benchmark index 460–646), which inflates blocking time for both builds.
- Localhost has no network distance, so absolute load times on the live site will be higher.
- INP needs real visitor data and was not measured.
- Page weight is unchanged at about 181 KiB. The gain comes from order and delivery, not size.

## Browsers

| Browser | Result |
|---|---|
| Chromium 161 (Playwright) | Full suite passes |
| Chrome 159 | Load, navigation, overflow and console checks pass at 360 and 1440px |
| Edge 160 | Same checks pass |
| Firefox | **Not tested**, not installed |
| Safari / WebKit | **Not tested**, not installed |

## Defects found and fixed during QA

1. The page overflowed sideways by 47px at 200% text size on mobile.
2. The hero dimension line broke between words and crossed the "g".
3. The hero button label wrapped onto two lines at 768px.
4. The keyboard focus ring was invisible on the filled buttons. The first version of the test missed it by checking only that a style was set; it now compares pixels.
5. "Contact" was never highlighted in the navigation on tall screens (1920 × 1080 and up), because the page ends before the section reaches the tracking line.

6. After the first production deployment, the served HTML was empty again: Vercel ran a plain `vite build`, skipping the prerender step. The build command is now set in `vercel.json`. Local tests could not catch this because they run `npm run build` themselves.

## Outstanding

| Sev | Item |
|---|---|
| P1 | Confirm the three project names are real, and add photographs. |
| P2 | Confirm the wording listed in the audit, including "WW2BAA3" and "3 certifications". |
| P2 | Test in Firefox and Safari. |
| P2 | After deployment, check response headers, the 404 page and a link preview on the live address. |

## Readiness

The code is ready to deploy. The site owner has confirmed the contact email address; no test message was sent. No P0 items remain.

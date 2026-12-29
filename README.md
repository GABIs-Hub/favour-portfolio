# Favour Ogabi, architect portfolio

Single-page portfolio for Favour Ogabi, an architect in Lagos, Nigeria.

Live site: https://favour-ogabi.vercel.app/

Built with React 19, TypeScript, Tailwind CSS 4 and Vite 8. The page is rendered to HTML at build time, so all content is readable before (or without) JavaScript.

## Getting started

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server at http://localhost:5173 |
| `npm run build` | Type-check, build, and prerender into `dist/` |
| `npm run preview` | Serve `dist/` with the production security headers |
| `npm run typecheck` | Type-check only |
| `npm run lint` | ESLint |
| `npm test` | Build, then run browser and accessibility tests |

The first test run on a new machine needs a browser: `npx playwright install chromium`. To include Firefox and WebKit, install them the same way and set `ALL_BROWSERS=1`.

## Editing content

Almost everything is in [`src/components/portfolio/data.ts`](src/components/portfolio/data.ts): contact details, facts, experience, projects, skills and certifications. The biography is in `About.tsx` and the introduction in `Hero.tsx`.

- **Email address:** change `PROFILE.email`, and the `email` in the structured data in `index.html`.
- **Experience:** dates are written `YYYY-MM`. Leave out `end` for the current role. The scale drawing updates itself.
- **Project photos:** put the file in `public/images/` and add an `image` to the project. The size attributes stop the page jumping while the photo loads.

  ```ts
  {
    type: 'Residential',
    name: 'Urban Dwelling Series',
    location: 'Lagos, Nigeria',
    image: { src: '/images/urban-dwelling.jpg', alt: 'Street view of the finished house', width: 1600, height: 1000 },
  }
  ```

If the name, job title or city changes, also update the metadata in `index.html` and replace `public/og-image.jpg` (1200 × 630), the picture shown when the link is shared.

## Structure

```
index.html              Metadata, structured data, font preloads
404.html                Not-found page
vercel.json             Security and cache headers
scripts/prerender.mjs   Writes the rendered app into dist/index.html
src/
  index.css             Design tokens, base styles, dimension-line motif
  main.tsx              Browser entry
  entry-server.tsx      Build-time rendering entry
  App.tsx               Page composition
  lib/                  Date helpers, active-section hook
  components/portfolio/ Sections and content data
tests/site.spec.ts      Browser and accessibility tests
```

## Design

An architectural drawing sheet: a drafting grid, dimension lines under the name, and a career timeline drawn to scale. Tokens are defined once in the `@theme` block of `src/index.css`.

| Token | Value | Use |
|---|---|---|
| `paper` / `stone` | `#FAFAFA` / `#F0EEE9` | Light surfaces |
| `charcoal` / `ink` | `#1A1A1A` / `#0D0D0D` | Dark surfaces / headings |
| `body` / `quiet` | `#4A4A4A` / `#5F5F5F` | Text on light surfaces |
| `mist` | `#C4C1BA` | Text on dark surfaces |
| `gold` | `#C8A96E` | Lines and marks; text on dark only |
| `bronze` | `#7A5A20` | Accent text on light, where gold is too pale to read |

Headings use Cormorant Garamond and text uses Outfit, both self-hosted.

## Deployment

Vercel runs `npm run build` and serves `dist/`. The command is set in `vercel.json` because Vercel's default for Vite is a plain `vite build`, which skips prerendering. The content security policy in `vercel.json` only allows files from the site itself, so any analytics, embed or third-party font must be added there first.

## Credits

Developed by Gabi ([@GABIs-Hub](https://github.com/GABIs-Hub)). Licensed under the [MIT License](./LICENSE); fonts under the SIL Open Font License.

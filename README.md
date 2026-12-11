# mehdinazari.dev

Portfolio site for Mehdi Nazari — web designer and developer in Ottawa, Ontario.

**Live:** https://mehdinazari.dev

Built from scratch: no template, no page builder, no UI library.

---

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, React Server Components) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, via `@tailwindcss/postcss` |
| UI | React 19 |
| Hosting | Vercel |

No client-side state library and no component library — the pages are server
components by default, and only the few pieces that need the browser
(`ThemeToggle`, `Reveal`, `Email`) ship JavaScript.

## What is in here

```
app/
  page.tsx              home
  work/page.tsx         project index
  work/[slug]/page.tsx  one case study per project, generated from lib/projects.ts
  about/  contact/
  sitemap.ts            generated from the project data
  robots.ts
  opengraph-image.tsx   social card, rendered at build time
  not-found.tsx
components/             seven components, all hand-written
lib/
  projects.ts           typed project data — the single source for cards,
                        case-study pages, sitemap and metadata
  site.ts               site-wide constants
```

## A few decisions worth explaining

**One typed source of truth.** Every case study, the project index, the sitemap
and the page metadata are generated from the `Project[]` array in
`lib/projects.ts`. Adding a project means adding one object; nothing else has to
be touched, and nothing can fall out of sync.

**Email address assembled in the browser.** `lib/site.ts` stores the local part
and the domain separately, and `components/Email.tsx` joins them at runtime, so
the rendered HTML contains no harvestable address.

**Light and dark handled without a flash.** `ThemeToggle` reads the stored
preference before paint rather than after hydration.

**SEO is part of the build, not a plugin.** `sitemap.ts` and `robots.ts` are
route handlers, metadata is per-page, and the Open Graph image is generated at
build time from the same data.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Requires Node 20 or newer.

---

Written by Mehdi Nazari. Project screenshots in `public/img` are of client work
and are included to illustrate the case studies.

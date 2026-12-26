# The Cute Dragons X website

A small static site made with [Astro](https://astro.build), for Vercel. Big, cute, full width, few words.

```
pnpm install
pnpm dev       # http://localhost:4321
pnpm check     # types
pnpm build     # dist/, then tools/check.mjs looks at every page
```

Needs Node 22 or newer and pnpm.

## Add or change something

| To | Do |
|---|---|
| Write news | One file in `src/content/news/`: title, line, date, picture, alt, and the words. The news page, the feed and the site map follow |
| Add a place | One file in `src/content/places/` and one picture. `star: true` puts it on the front page |
| Add something to do | One file in `src/content/play/` and one picture |
| Bring in a new dragon or animal | One picture in `src/assets/dragons` or `src/assets/animals`, and one entry in `src/data`. Names, homes and food come from the game |
| Change the name, the description, the menu | `src/data/site.ts` |
| Change a colour or a letter | `src/styles/site.css` |

## Pictures and films

All of them come from the game, which lives in its own repository. The site does not need the game to build. `sh tools/encode.sh <folder> <name>` makes a film from a folder of pictures. `pnpm share` makes the picture for shared links.

## Vercel

The project is `cute-dragons-x`. A push to `main` updates the site, and other branches get a preview.

## Search engines

Each dragon and each place has its own page, title, description, sharing picture and structured data. `sitemap-index.xml`, `robots.txt`, `news.xml` and `llms.txt` are made by the build. The address of the site is in `astro.config.mjs`; `SITE_URL` wins over it. An AI agent that asks for Markdown (`Accept: text/markdown`) gets `llms.txt` at `/` (`middleware.ts`) and a short Markdown 404 anywhere else (`api/agent-404.js`); browsers and real pages are untouched.

## Rules

- Few words, easy words. A child who cannot read understands the page.
- Nothing about price or where to get it until the family says so. No child's name. `tools/check.mjs` stops the build on a price, and on any name in `PRIVATE_NAMES`.
- No cookies, no fonts from others. The one outside script is Stats (Antonio's Umami, `STATS` in `src/data/site.ts`), on the live site only: it counts visits without cookies and respects Do Not Track. The Grown-ups page says so; change both together.
- Sound only after a press. Films stop with "Stop moving" and for people who ask their computer for less movement.

## Whose it is

The pictures, films, sounds, names and words are © Strong Hands, Soft Heart. All rights reserved. The fonts keep their own licences.

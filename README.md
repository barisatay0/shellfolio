# Shellfolio

A bilingual portfolio for developers, built with [Astro](https://astro.build) and Tailwind CSS. Fill in one folder of
typed content; the pages, sitemap, structured data and link previews come from it.

In use at [barisatay.com](https://www.barisatay.com).

- **Static HTML.** Every page reads fine without JavaScript. One small script adds search (`Ctrl K`), the theme switch
  and the copy button.
- **A page per project**, with facts, highlights, screenshots or a video.
- **Skills with proof.** A skill links to every project and job that lists it.
- **Ready for search engines.** Titles, descriptions, canonical and language links, JSON-LD, `sitemap.xml`,
  `robots.txt`, `llms.txt` and a preview image for each page and language.
- **Light and dark**, following the system until the visitor chooses.
- **Checked output.** `npm run verify` fails on a broken link, a missing translation, a title that is too long and more.

## Start

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

## Make it yours

| What | Where |
| --- | --- |
| Name, texts, links, address | `src/config/site.ts` |
| Projects, in the order they are shown | `src/content/projects.ts` |
| Jobs and schools | `src/content/experience.ts` |
| Skills | `src/content/skills.ts` |
| Your photo | `src/assets/profile.jpg` |
| Pictures and logos | `src/assets/<project>/` |
| Résumé | a PDF in `public/`, named in `site.ts` |
| Colors and fonts | the `@theme` block in `src/styles/global.css` |
| Buttons, headings and labels | `src/i18n/ui.ts` |

Every text has an `en` and a `tr` value, and the type check fails when one is missing. English lives at `/`, Turkish at
`/tr`. To use another language, change the list in `src/i18n/index.ts` and follow the type errors, then the `tr` rules
in `vercel.json`.

The first project is the featured one. A project without a `logo` or `cover` gets a plain placeholder; `icon` picks
its symbol. `status` says how far a project is, `source` whether its code is open, and `commercial` and `updates` complete the
picture. A project without links explains why and offers your email instead.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 4321 |
| `npm run build` | Writes the site to `dist/` |
| `npm run preview` | Serves `dist/` |
| `npm run verify` | Formatting, types, build and a check of the built pages. Also runs on GitHub |
| `npm run check:links` | After a build: opens every external link too |
| `npm run format` | Formats the code |

## How it fits together

`src/lib/routes.ts` holds the one list of pages. The router (`src/pages/[...path].astro`), menu, search, sitemap,
language links, preview images and `llms.txt` all read it, so a new page or project appears everywhere at once.
`src/views/` has one file per kind of page, `src/components/` the parts they share.

## Publish

Import the repository in [Vercel](https://vercel.com); no settings are needed. `vercel.json` adds the redirects and
headers, and sends first-time visitors with a Turkish browser from `/` to `/tr`. Other static hosts work too, without
those rules.

### Google Search Console

1. Open [Search Console](https://search.google.com/search-console) and add a property.
   - **Domain** (covers every address): copy the TXT record to your domain's DNS settings. No code change is needed.
   - **URL prefix**: choose *HTML tag*, put the value of `content` in `verification.google` in `src/config/site.ts`, and
     publish.
2. Under **Sitemaps**, submit `sitemap.xml`.
3. Under **URL inspection**, enter the home page and choose *Request indexing*.

Bing Webmaster Tools can import all of this from Search Console, or use `verification.bing`.

## Branches

`main` is the template with example content. `production` is the same code with my own, and is what barisatay.com shows.

## License

[MIT](LICENSE). The icons are from [Lucide](https://lucide.dev) (ISC). The logos and pictures in `src/assets/` belong to
their projects.

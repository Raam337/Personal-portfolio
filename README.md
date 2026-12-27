# Personal portfolio

Source of [rf-dev.site](https://rf-dev.site), being rebuilt with Next.js, TypeScript and Tailwind CSS as a static site.
Progress is tracked in [issue #9](https://github.com/Raam337/Personal-portfolio/issues/9).
The live site is still the Angular version, served from the `gh-pages` branch.

## Run it

1. `npm install`
2. `npm run dev`, then open http://localhost:3000

`npm run build` writes the finished site to `out/`.

## Languages

Every page lives under `/en` or `/lv`, in `src/app/[lang]/`. The bare domain opens English.
Give each new page its own `generateMetadata` with `getAlternates(lang, "/its-path")`, so search engines can pair the two versions.

## Edit the content

This repo is public, including its history: never add a CV, private notes or keys.

- **A project:** `content/projects/<name>/`
  - `en.md` and `lv.md`: title, summary and description. While `lv.md` is missing, `npm run dev` shows English and `npm run build` fails.
  - `project.json`: order (a different number for each project), skills, links and image names
  - images, as `.webp` files. The folder name becomes the page address.
- **Skills:** `content/skills.json`, with icons in `public/skills/`
- **Buttons, titles and other labels:** `src/lib/i18n/en.ts` and `lv.ts`

`npm run check:content` lists mistakes and missing translations.

## Checks

`npm run lint`, `npm run typecheck`, `npm run test` and `npm run build` also run on every pull request. The build includes the content check.

## Publishing

GitHub publishes to Cloudflare after all checks pass, using `.github/workflows/ci.yml` and `wrangler.jsonc`.

- **A pull request** gets its own preview link, shown on its page under "View deployment". The link is deleted when the pull request closes.
- **`master`** goes to the site itself. Until launch (issue #20) that is a `workers.dev` address, not rf-dev.site.
- **By hand:** Actions > CI > Run workflow, on `master`.

Anyone with a preview link can open it. `public/_headers` keeps them out of search results.

It needs two repository secrets: `CLOUDFLARE_API_TOKEN` (permission template "Edit Cloudflare Workers") and `CLOUDFLARE_ACCOUNT_ID`.

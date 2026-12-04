# seneralkan.github.io

Personal site: CV, projects and writing. Built with [Astro](https://astro.build), deployed to GitHub Pages on every push to `main`.

Live: https://seneralkan.github.io

## Editing content

| What | Where | Notes |
|---|---|---|
| CV | `src/data/cv.yaml` | Feeds both `/cv/` and `/cv.pdf`. Empty sections are hidden. |
| Projects | `src/content/projects/*.md` | `featured: true` shows it on the home page and in the CV. `order` sorts. |
| Posts | `src/content/posts/*.md` | Copy `_template.md`. `draft: true` hides it from the live site. |

The file name becomes the URL: `src/content/posts/kafka-lag.md` → `/writing/kafka-lag/`.

## Local development

```sh
npm install
npm run dev          # http://localhost:4321, drafts visible
npm run build        # static site in dist/
npx playwright install chromium   # once
npm run cv:pdf       # dist/cv.pdf from the built /cv/ page
```

## Deploy

`.github/workflows/deploy.yml` builds the site, renders `cv.pdf` and publishes `dist/` to GitHub Pages.
Repository settings → Pages → Source must be **GitHub Actions**.

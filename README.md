# rohan-bali-portfolio

Source for [rohanbalixz.github.io/rohan-bali-portfolio](https://rohanbalixz.github.io/rohan-bali-portfolio/).

A research portfolio on reliable machine learning for Earth observation: evaluation confounds, the identifiability of cross-region explanations, and uncertainty under distribution shift.

## Stack

- Next.js 14 App Router (static export)
- Tailwind CSS (paper palette, Lato)
- TypeScript strict
- Deployed to GitHub Pages via Actions on every push to `main`

## Local development

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Deployment

Push to `main` triggers `.github/workflows/deploy.yml`, which builds the static export and publishes it to GitHub Pages.

First-time setup: in repo Settings → Pages → Source, select **GitHub Actions**.

## Repository layout

```
app/                  Next.js App Router pages
  page.tsx              Home
  archive/              Engineering archive
  code/                 Code & reproducibility portal
  contact/              Contact
  cv/                   Web CV (mirrors PDF)
  publications/         Paper cards
  research/             Research themes
    channel-count-confound/   Project page: the channel-count study
    confident-but-unidentifiable/   Project page: the positivity study
  research-statement/   Research statement
components/           Shared UI: FlagshipHero, MetricCard, ResultsTable, ClaimStack, ReproChecklist, PipelineDiagram, CopyableBibtex, ...
data/                 Content JSON: cv, papers, projects, studies, social_links
lib/                  site.ts (basePath helper + siteMeta)
public/               Static assets: CV PDF, paper figures, headshot, og.png
```

## License

Content (writing, figures, CV) © Rohan Bali. Code released under MIT — see [LICENSE](LICENSE).

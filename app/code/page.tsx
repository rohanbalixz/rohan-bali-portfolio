import type { Metadata } from 'next';
import Link from 'next/link';
import CopyableBibtex from '@/components/CopyableBibtex';
import { geoaiPaperUrl } from '@/lib/site';
import { channelCountBibtex, tgisBibtex } from '@/lib/citations';
import studies from '@/data/studies.json';

export const metadata: Metadata = {
  title: 'Code & data',
  description:
    'Open code and data for the benchmarks behind the papers and for eight short studies, seven of them pre-registered, with reproduction instructions and citations.',
};

const repos = [
  {
    title: 'Multi-Horizon Urban Growth Prediction',
    href: 'https://github.com/rohanbalixz/Multi-Horizon-Urban-Growth-Prediction',
    body:
      'The benchmark behind the channel-count audit, with trained weights. CONUS at 250 m, 45 years of GHSL inputs, 5,698 tiles with an 821-tile spatial holdout, a sealed 2020 temporal holdout, a cold transfer from CONUS to Lagos, and MC Dropout calibration over 8.69 M validation pixels.',
    links: [
      { label: 'GitHub', href: 'https://github.com/rohanbalixz/Multi-Horizon-Urban-Growth-Prediction', external: true },
      { label: 'GeoAI paper (PDF)', href: geoaiPaperUrl, external: true },
      { label: 'Project page', href: '/research/channel-count-confound', external: false },
      { label: 'Reproduce', href: 'https://github.com/rohanbalixz/Multi-Horizon-Urban-Growth-Prediction#reproducing-all-experiments', external: true },
    ],
  },
  {
    title: 'Confident but Unidentifiable',
    href: 'https://github.com/rohanbalixz/Confident-but-Unidentifiable-Positivity-Limits-on-Cross-Region-Attribution-in-Geospatial-Models',
    body:
      'The positivity diagnostic, the partial-identification bound, and every result file and figure for the Transactions in GIS paper: transfer from the contiguous US to 44 cities in four world regions. One command, bash reproduce.sh, regenerates its result files and figures from the processed per-tile covariates, with no GPU or network access needed.',
    links: [
      { label: 'GitHub', href: 'https://github.com/rohanbalixz/Confident-but-Unidentifiable-Positivity-Limits-on-Cross-Region-Attribution-in-Geospatial-Models', external: true },
      { label: 'Project page', href: '/research/confident-but-unidentifiable', external: false },
    ],
  },
  {
    title: 'Cross-Region Source-Invariance in Earth Observation',
    href: 'https://github.com/rohanbalixz/Cross-Region-Source-Invariance-in-Earth-Observation',
    body:
      'The source-by-target transfer matrices, evaluation scripts, holdout definitions, and figure-generation code for the cross-region study spanning twenty world regions and several input representations. Ongoing, not yet peer-reviewed.',
    links: [
      { label: 'GitHub', href: 'https://github.com/rohanbalixz/Cross-Region-Source-Invariance-in-Earth-Observation', external: true },
      { label: 'Summary', href: '/research#ongoing', external: false },
    ],
  },
];

export default function CodePage() {
  return (
    <div className="max-w-3xl mx-auto px-5 pt-8">
      <div>
        <header className="mb-8">
          <h1 className="text-[32px] leading-tight mb-4">
            Code &amp; data
          </h1>
          <p className="prose-research">
            The benchmarks and analysis behind the papers are openly available.
            Each repository is organized so that every figure and table can be
            redrawn from committed result files: experiments run as
            self-contained scripts, results are written as JSON, and the
            figure-generation scripts read those files back. Evaluation runs on
            one shared protocol, the same held-out tile indices across every
            script, and the neural models are trained with two seeds (0 and 42).
          </p>
        </header>

        <section className="mb-8">
          <h2 className="section-title">Repositories</h2>
          <ol className="space-y-6">
            {repos.map((r) => (
              <li key={r.title}>
                <h3 className="font-bold leading-snug">
                  {r.title}
                </h3>
                <p className="leading-relaxed mt-1 text-pretty">
                  {r.body}
                </p>
                <p className="mt-1">
                  {r.links.map((l, i) => (
                    <span key={l.label}>
                      {i > 0 && ' / '}
                      {l.external ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-inline"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className="link-inline">
                          {l.label}
                        </Link>
                      )}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-8">
          <h2 className="section-title">Short studies</h2>
          <p className="prose-research mb-5">
            Eight smaller repositories, each testing one claim about a
            published model, product or benchmark. Each carries its analysis
            code and the result files behind every number in its README. The
            seven pre-registered ones also carry the plan, committed before any
            result existed.
          </p>
          <ul className="space-y-3">
            {studies.map((s) => (
              <li key={s.id} className="leading-relaxed">
                <a
                  href={`https://github.com/rohanbalixz/${s.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[14px]"
                >
                  {s.repo}
                </a>
                <span className="text-muted">
                  {' '}
                  · {s.title}
                  {s.title.endsWith('?') ? ' ' : '. '}
                  <span className="whitespace-nowrap">
                    {s.prereg ? 'Pre-registered' : 'Measurement study'}.
                  </span>{' '}
                </span>
                <Link href={`/research#study-${s.id}`} className="link-inline">
                  Summary
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="section-title">Reproducibility</h2>
          <p className="prose-research">
            The Multi-Horizon repository ships under an MIT license with unit
            tests for the models, the per-experiment results files,
            data-download instructions for GHSL R2023A, and notes on runtime
            (about five GPU-days on a single A100). The trained checkpoints for
            all ten reported neural models are in its{' '}
            <a
              href="https://github.com/rohanbalixz/Multi-Horizon-Urban-Growth-Prediction#pre-trained-weights"
              target="_blank"
              rel="noopener noreferrer"
              className="link-inline"
            >
              models/ folder
            </a>
            , with checksums and a loading example. The GeoAI
            paper has a Zenodo DOI. A container image is still to come, and the
            SpatialDI paper will get its DOI from Springer.
          </p>
        </section>

        <section>
          <h2 className="section-title">Citation</h2>
          <CopyableBibtex
            bibtex={`${channelCountBibtex}\n\n${tgisBibtex}`}
          />
        </section>
      </div>
    </div>
  );
}

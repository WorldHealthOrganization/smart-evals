# smart-evals

The evaluation framework for WHO SMART Guidelines work: how agents, content and the machinery that checks
them are evaluated.

This repository holds the framework's content:
- the evaluation knowledge graph (eval KG) schema, built up one reviewed change at a time;
- the change records that justify each part of it;
- the calibration content (gold records) and seeded defects it is tested on.

The tools that check and draw it are in [tools/](tools/). They read the content and never write it; they may
move to a repository of their own later ([#18](https://github.com/WorldHealthOrganization/smart-evals/issues/18)).

Start with [proposals/0001-evaluation-framework.md](proposals/0001-evaluation-framework.md). Nothing in it is
agreed yet.

## Layout

| Path | Holds |
|---|---|
| [schema/](schema/) | The schema, and its format |
| [changes/](changes/) | One record per change: why, without, alternatives, the human decision |
| [calibration/](calibration/) | Gold records and seeded defects |
| [backlog.md](backlog.md) | Candidate changes |
| [proposals/](proposals/) | Proposals for the framework |
| [glossary/](glossary/) | The framework's own terms; the eval KG's concepts are defined in the schema |
| [tools/](tools/) | The checks, the review page and the site builder (Node 24, no dependencies) |
| [site-src/](site-src/) | The site's own settings, laid over folio-assistant's site chrome |

## Checking a change

From the repository root:

```
node tools/bin/evals.mjs check --repo . --base main
node tools/bin/evals.mjs page  --repo . --base main --out review.html
```

## The site

The site shows the eval KG and the smart-kg layers as graphs and as tables, what a change adds to them, the
glossary, and the review page. GitHub Actions builds it on every push and publishes it to GitHub Pages: `main` at
the root, every other branch under `branches/<branch>/`, so a change can be seen before it is merged
([list of branch previews](https://worldhealthorganization.github.io/smart-evals/branches/)). The smart-kg layers are read from smart-kg itself, never copied here.

```
node tools/bin/build-site.mjs --base main                       # smart-kg main, compared with main
node tools/bin/build-site.mjs --base main --kg-head-dir ../smart-kg --kg-head-label "smart-kg working copy"
cd site && bundle exec jekyll serve --config _config.chrome.yml,_config.yml --baseurl /smart-evals
```

The template is folio-assistant's: its site chrome (just-the-docs v0.12.0 with its includes, styles and scripts),
from [litlfred/cat-harness](https://github.com/litlfred/cat-harness/tree/main/site-chrome) at the commit folio-assistant
pins, recorded in [tools/site-chrome.json](tools/site-chrome.json). `build-site.mjs` fetches it once into `.cache/` and
lays this site's pages over it; the gems are folio-assistant's (`site-src/Gemfile`).

The tables are always written as Markdown too: `site/assets/md/eval-kg.md`, `content-kg.md` and `glossary.md`.

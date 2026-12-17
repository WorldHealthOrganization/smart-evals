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
| [tools/](tools/) | The checks and the review page (Node 24, no dependencies) |

## Checking a change

From the repository root:

```
node tools/bin/evals.mjs check --repo . --base main
node tools/bin/evals.mjs page  --repo . --base main --out review.html
```

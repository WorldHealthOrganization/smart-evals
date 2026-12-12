# smart-evals

The evaluation framework for WHO SMART Guidelines work: how agents, content and the machinery that checks
them are evaluated.

This repository holds content, not code:
- the evaluation knowledge graph (eval KG) schema, built up one reviewed change at a time;
- the change records that justify each part of it;
- the calibration content (gold records) and seeded defects it is tested on.

The tools that check and draw it are in a separate repository, `smart-evals-tools`.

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

## Checking a change

With `smart-evals-tools` checked out beside this repository:

```
node ../smart-evals-tools/bin/evals.mjs check --repo . --base main
node ../smart-evals-tools/bin/evals.mjs page  --repo . --base main --out review.html
```

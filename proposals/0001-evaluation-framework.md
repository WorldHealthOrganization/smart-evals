# Proposal 0001: build the eval KG test-first, with a human deciding each change

**Status:** draft for review, 2026-12-12. Nothing here is agreed; every decision below is open.
**Asks for:**
- an experiment: build the evaluation knowledge graph (eval KG) schema up from empty, one change at a time,
  each change driven by a failing test and decided by a human;
- calibration content (gold records) that the schema is instantiated with, and that the tests run on;
- review views that let a human decide a change without reading JSON;
- content and code kept apart: this repository holds no code; the tools are a separate repository
  (`smart-evals-tools`, local for now).

**Background:** the harness design and its eval KG schema v0.8.0, and the three proposals drafted in
[WorldHealthOrganization/smart-kg](https://github.com/WorldHealthOrganization/smart-kg) for the HIV PrEP and
measles slices (content KG, eval KG, tooling). Those drafts showed that a schema change is easiest to judge
against real content, and that many classes of v0.8.0 have never been shown in an example. This proposal
tests a way of growing a schema so that every part of it has been.

**Later, not here:** the glossary (SKOS terms mapped to schema elements), the adoption tiers, how a pipeline
adopts the framework, and alignment with folio-assistant's evaluation model. Each can come as a change
reviewed the same way, once there is something to review.

## 1. Why start from empty

v0.8.0 has 59 classes, 133 associations and 44 invariants. Proposal 2 in smart-kg adds 10 classes and 10
invariants. When the proposed additions were given an example each, four content-side edges turned out to
have no use and were withdrawn. The v0.8.0 base itself was never put to that test.

Starting from an empty schema puts every element to it. v0.8.0 and the smart-kg proposals become a
**backlog of candidate changes**: a candidate enters the schema only when calibration content needs it.
What never enters is a finding too.

### What is evaluated: artifacts first, then the process that makes them

The schema starts with the process essentials, the things evaluation acts on: a specification, its
artifacts and their types, and the humans and agents who act. Evaluation then builds on them. At first an
artifact is evaluated as a black box: its content and its origin are seen, but not how it was made.

As the work goes on, the box is opened. The process that produces an artifact is described as nodes (steps
or components). Each node has its own schema, its own tests and the artifacts it takes in and puts out. The
same schema then documents how the evaluation applies to an existing process, such as the SMART guidelines'
L1 to L3 pipeline: which nodes are tested, by what, and which are still black boxes.

## 2. The cycle

Each change is one pull request, on top of the previous one.

1. **Red: the test first.** Either:
   - a piece of calibration content that uses something the schema lacks, so the check fails and names
     what is missing; or
   - a seeded defect the schema should reject (for a rule), so the check fails because nothing rejects it.
2. **Green: the smallest schema change that passes,** with its change record (section 3).
3. **Review:** the review page (section 5) shows the change; a human decides: accept, reject or amend.
   A rejected change leaves with its test; its record stays, as rejected.
4. **Refactor:** rename, merge or split while every gold record still passes and every seeded defect
   still fails. A refactor needs a record but no new example: the existing tests are its proof.

Nothing is merged without a recorded human decision. The tools never write a decision.

## 3. The change record

Every addition, change or removal in the schema is claimed by exactly one record:

| Field | Holds |
|---|---|
| `elements` | The schema elements it adds, changes or removes |
| `why` | The need |
| `without` | What the calibration content loses, or what goes unchecked, without the change |
| `alternatives` | What else was considered |
| `decision` | Open, or the human's outcome, who, when, and where (the pull request) |

**The example is not written in the record; it is found.** An added class, attribute, value or link is
shown when a gold record uses it. An added rule is shown when a seeded defect is caught by it and by
nothing else. The check fails if an addition is used nowhere.

## 4. Calibration content

Gold records: small, hand-checked graphs typed by the schema, drawn from the HIV PrEP and measles slices.
They are the schema's tests, and they change when needed: a corrected record is a change reviewed like a
schema change, with its diff shown.

**Public, so never hold-out.** Calibration content is in a public repository. It is illustrative, and may
serve as a development set; it is never used to score an agent on hold-out. Items for that are drawn
separately and kept by a custodian.

**Seeded defects:** each is a patch on a gold record (remove a link, change a value, …) and the findings the
checks must produce. A defect that goes uncaught fails the build.

## 5. Review views

What a human needs to decide a change. Each answers a different question:

| View | Answers |
|---|---|
| **Change list** | What changes, why, what is lost without it, what else was considered, what is decided |
| **Schema overlay** | What does the schema look like now, and where did it change? Added, changed and removed elements marked on one diagram |
| **Before / after** | The same layout, base or head, so nothing moves between the two |
| **Without the change** | A gold record as it would be without one change: what it loses, or which seeded defect goes uncaught |
| **Gold record diff** | What changed in the calibration content itself |
| **Findings** | Each gold record (expected: no findings) and each seeded defect (expected: its findings), as expected or not |

The page is generated by the tools from two states of this repository (two git refs), and is never edited.

## 6. Content and code

| Repository | Holds |
|---|---|
| **smart-evals** (this one) | The schema, change records, calibration content and seeded defects, proposals. No code |
| **smart-evals-tools** | Loader, validator, diff, record check, review page. Plain Node, no dependencies. Local for now; its own checks are tested first (an unlicensed link, an unused addition and a record without `without` must each fail) |

## 7. The stack of pull requests

| # | Branch | For review |
|---|---|---|
| 1 | `proposal/evaluation-framework` | This proposal |
| 2 | `empty-schema` | The empty schema, the formats, the backlog. Tools reviewed alongside, on their own demo |
| 3 | `change/E-0001-…` | The first change: probably the core of measure-and-gate (Sensor, FailureMode, Fixture, Finding), driven by the PrEP precondition example and one seeded defect |
| … | one branch per change | |

Each branch starts from the previous one, so each pull request shows one step.

## 8. Questions

1. **Decider.** Who decides a change: the repository owner, or a named reviewer per area?
2. **Record of the decision.** Is an approving review on the pull request enough, copied into the record
   with its link, or must the decider write the record?
3. **Backlog order.** Follow the design's tiers (measure and gate first), or follow the calibration content
   (whatever PrEP needs first)?
4. **Tools.** When should smart-evals-tools be published, so that this repository's CI can run the checks?

## Decision

Open.

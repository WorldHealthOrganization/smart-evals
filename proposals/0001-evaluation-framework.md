# Proposal 0001: the SMART evaluation framework

**Status:** draft for review, 2026-12-12. Nothing here is agreed; every decision below is open.
**Asks for:**
- smart-evals to be the home of the evaluation framework: its knowledge graph (the eval KG), the glossary
  generated from it, the tiers in which it is adopted, and the tools that check and show changes to any
  graph;
- the rule that evals run inside the pipelines they test, with one stated exception (hold-out data);
- the rule that the framework is tested the way it asks others to be tested, and grows one justified
  change at a time;
- one visualisation for every graph and every schema (metagraph) in the SMART work.

**Drawn from** the work in [WorldHealthOrganization/smart-kg](https://github.com/WorldHealthOrganization/smart-kg)
(not yet merged there):
- the harness design and its eval KG schema v0.8.0;
- the three proposals that followed: content KG (Proposal 1), eval KG (Proposal 2), tooling (Proposal 3);
- the HIV PrEP and measles slices, used as worked examples.

The review page with both schemas, before and after their proposed changes, and the examples:
[class-diagram page](https://claude.ai/artifact/4BT9hWTEn8rmbWQ6mabvyV).

## 1. What "evaluation" covers

Evaluation here means more than scoring models. It covers three subjects, and the questions cross: a
model's score means nothing if the sensor behind it was never tested, or if the reference content has
since been superseded.

| Subject | The question |
|---|---|
| **Agents** | Does an agent extract L1 and draft L2 and L3 well, and does it game the checks? |
| **Content** | Does the content (the content KG, and the DAKs built on it) stay true to WHO's guidance as both change? |
| **Machinery** | Do the validators, sensors, judges, tripwires and skills catch what they should, and keep catching it? |

## 2. Principles

1. **Evals run where the work is.** A check is a test of the repository it checks, written first and run in
   that repository's own CI. There is no separate eval system to keep in step with the pipelines. A sensor is
   done when it has a good fixture, a bad fixture and a seeded defect, and passes on them (harness design §6).
2. **One exception: what the agent under test must not see.** Hold-out items, their reference answers and the
   records of human rulings can't sit in the repository of the agent they evaluate, or the hold-out is gone.
   They live with a custodian, out of the agents' reach. The same eval KG still describes them.
3. **smart-evals holds the definitions, not the instances.** It holds:
   - the schema;
   - the rules;
   - the adoption contract;
   - the tools;
   - its own worked examples.

   Sensors, fixtures, runs and findings belong to the host repositories.
4. **The framework is tested the way it asks others to be tested.** Its checks have fixtures and seeded
   defects, and its worked examples are its test data (section 6).
5. **It grows one justified change at a time.** Every change to the eval KG carries:
   - why it is needed;
   - an example that uses it;
   - what the example loses without it;
   - the alternatives considered;
   - a decision.

   The decision is taken by a human. The build fails if any of the others is missing.
6. **It is adopted in tiers.** A host adopts tier 1 before tier 2. Each tier is what you add when the
   previous one stops being enough (section 4).

## 3. The eval KG

The eval KG is the core. It is the schema (T-Box) for:
- sensors, findings, fixtures and policies;
- evals, datasets, items and results;
- roles, permissions and hold-out;
- runs, systems under test and traces;
- the links from all of these to content nodes, by IRI, without copying them.

**Starting point:** the harness schema v0.8.0:
- 59 classes;
- 133 associations;
- 44 invariants;
- 5 tiers.

**Proposed additions:** the 14 additions of smart-kg's Proposal 2 (P-01 to P-14, with invariants P-INV-1 to
P-INV-10):
- sources and their permissions;
- single eval items and their results;
- human rulings;
- clinical hazards;
- coverage of normative sentences;
- seeded-defect lineage and ownership;
- leak control (canary strings, hold-out inheritance);
- evaluations of the content itself.

Each addition is shown in the PrEP or the measles example: 61 of 61 proposed items have one today.

**Format:** v0.8.0 is YAML. smart-kg's tools have no dependencies and read JSON. The proposal is to move the
schema to JSON, so that one set of tools reads both schemas (Proposal 3, T-11).

## 4. Tiers, SMART levels and validation kinds: three different things

The material so far uses "tier" and "level" for three different ideas. The framework needs a separate word
for each.

| Term | What it orders | Values | Today |
|---|---|---|---|
| **Tier** | The order in which a host adopts the framework | 1 Measure and gate; 2 Resist gaming; 3 Hide, govern and evaluate; 4 Scale and extend; 5 Run and compare agents | `tiers` in the harness schema |
| **SMART level** | The layers of SMART content | L1 narrative, L2 operational (DAK, BPMN, DMN), L3 computable, L4 executable | The SMART Guidelines |
| **Validation kind** | What a check looks at | shape, conformance, goal, coverage, fidelity | smart-kg calls them T1 to T3 "tiers"; the eval KG proposes `Sensor.validation_tier` |

**Proposed:**
- "tier" means only the adoption tiers;
- the attribute is renamed `Sensor.validation_kind`, and smart-kg's documentation says "validation kind";
- "level" is kept for SMART levels.

**The tiers, with what a host has at each:**

| Tier | A host has | Classes it starts using |
|---|---|---|
| 1 Measure and gate | Sensors for named failure modes, each with fixtures; a policy that decides what blocks | Sensor, Finding, Fixture, FailureMode, Policy, Verdict |
| 2 Resist gaming | What each check stands in for, tripwires on shortcuts, baselines and expiring suppressions | Outcome, GamingMode, Tripwire, Judge, Baseline, Suppression |
| 3 Hide, govern and evaluate | Roles and permissions, hold-out by reach, evals of the sensors and the agents | Role, PermissionRule, Environment, Eval, EvalDataset, EvalRun |
| 4 Scale and extend | Shared step vocabularies, plug-in sensors, change proposals and approvals, the L1-to-L3 trace | Dialect, SensorPlugin, ChangeProposal, Approval, ContentGraph |
| 5 Run and compare agents | Pinned runs across models, with run profiles, context snapshots and traces | SystemUnderTest, RunProfile, ContextSnapshot, RunTrace |

Proposal 2's additions each fall in one of these tiers. For example:
- seeded-defect lineage (P-10) is tier 1;
- eval items and hold-out inheritance (P-04, P-11) are tier 3.

## 5. The glossary is generated from the KG

The workstreams need shared terms. The proposal is that the glossary is not a separate document but a view of
the eval KG:
- each term points to a class, an attribute or a value;
- a definition is kept once, on the schema element;
- the glossary is regenerated with the schema.

For example:

| Term | Points to |
|---|---|
| Seeded defect | `Fixture.kind = seeded-defect`, `MUTATED_FROM` a good fixture |
| Canary string | `EvalDataset.canary_string` |
| Regression set, capability set | `EvalDataset.purpose = regression`, `= capability` |
| Hold-out | The exposure class `holdout`, inherited by anything derived from it |
| Adjudication | A human ruling on one disagreement, for one item version |
| Tier, SMART level, validation kind | Section 4 |

**Two checks come with it:**
- **A term with nothing to point to is a finding.** Either the KG lacks a concept, or the term isn't needed.
- **A word used in two senses is recorded as a clash.** Each clash is resolved once. "Canary" was the first:
  - WG3's "canary set" is a regression set;
  - "canary string" keeps its meaning, a leak marker.

  The harness's "Profile" against FHIR's "profile" is still open.

**What the schema needs for this:** a `definition` on every class, attribute and value. Today most carry a
comment, not a definition.

## 6. Self-validation

The framework's own checks are sensors in its own KG, and they need seeded defects like any other sensor.
They exist today in the review-page builder. They run on the real examples, but no seeded defect proves them
yet.

| The framework's check | Seeded defect it must catch |
|---|---|
| An example uses only what the schema or a proposal licenses | An example link the schema doesn't allow |
| Every proposed class, link, attribute and invariant has an example | A proposal with no example |
| A widened value set is shown with a new value | A widened enum used only with its old values |
| Every change has a why, a without and alternatives | A change with no `without` |
| Each glossary term points to the KG (section 5) | A term with no target |

**The worked examples are the framework's test data:**
- **HIV PrEP:** the reference corpus and its evaluation.
- **Measles:** two real agent runs over the same catch-up guide, and their disagreements.

A change to the schema that breaks an example fails the build, just as a change in a host fails that host's
tests.

So smart-evals adopts its own tier 1 first: sensors (its checks), fixtures (the examples and seeded
defects), and a policy (what fails its CI).

## 7. The adoption contract

"Pouring the framework into" smart-kg, smart-base or a DAK pipeline has to be checkable. For each tier, the
contract states:
- **What the host keeps:** for tier 1, each sensor with its fixtures in the host's own test suite, and the
  failure modes they cover.
- **What the host declares:** which tier it meets, and where its sensors and fixtures are. The declaration is
  a small file in the host repository, in the eval KG's terms.
- **What smart-evals ships:** a check the host runs in CI. It reads the declaration and confirms that the
  tier's requirements are there, for example that every failure mode of a gating sensor has a seeded defect (P-INV-10).

**First host:** smart-kg.
- It already has:
  - a validator;
  - negative tests (68);
  - goal tests.
- Proposal 3 adds sensors and seeded-defect tests (T-01 to T-08).
- Declaring tier 1 there would be the first test of the contract.

## 8. One visualisation for every graph and schema

**The need:** a reviewer should see:
- the content ontology;
- the eval KG;
- the instance graphs drawn with them (the examples, or an agent's L1 graph);
- a proposed change to any of them.

All of these should be in one visual language, with the same symbols for "added", "changed", "lost without
the change" and "checked by a rule".

**What exists today:**

| | Shows | Diffs and proposals | Instance graphs |
|---|---|---|---|
| smart-kg site (`build-site.mjs`, on GitHub Pages) | Per layer: a class-diagram page (PlantUML, zoom and pan), a schema page, an explorer with a SPARQL console | No | No |
| Review-page prototype (`build_classdiagram.mjs`, in smart-kg's working tree) | Content ontology and eval KG as class diagrams; the PrEP and measles examples; filters by SMART level and area | Added parts dashed; changed attributes marked; a *Without* view per change; a change list for adjudication | Yes |

**Proposed:**
- **One renderer, in smart-evals.** It takes a common input:
  - a schema, or an instance graph typed by a schema;
  - optionally a base version, to diff against;
  - optionally the change records.

  The prototype is the starting point, because it already handles changes and instances.
- **A schema is a graph like any other.** It is drawn with the same component and the same marks. The eval
  KG's schema, the content ontology and an example graph differ only in their input.
- **smart-kg's site uses the component** for its class diagrams. The explorer and SPARQL console stay as they
  are: querying is a different job from reviewing.
- **Views** (from Proposal 3, T-09):
  - overlay;
  - before and after;
  - change list;
  - without the change;
  - per-class diff;
  - impact on instances;
  - filtered;
  - a change report for the pull request.

**To change in the prototype:**
- read JSON without dependencies;
- handle removals as well as additions;
- take any schema and any number of graphs, instead of the two fixed schemas of today.

## 9. What moves from smart-kg, and what stays

| Item | Goes to smart-evals | Stays in smart-kg |
|---|---|---|
| Harness design and eval KG schema v0.8.0 | Yes, as `schema/` | |
| Proposal 2 (eval KG additions) and its examples | Yes, as the first schema change and `examples/` | |
| Review-page builder and run-through renderer (T-09, T-10) | Yes, as `tools/` | Uses them for its site |
| Justification check | Yes | Runs it on Proposal 1 |
| Proposal 1 (content KG changes) | | Yes |
| Validators and sensors for content (T-01 to T-08) | | Yes: smart-kg is their host |
| Skills (T-12) | The `seeded-defect` and review skills | `kg-validate` |

smart-kg's Proposal 2 says the eval KG lives in smart-kg. If this proposal is accepted, that section changes
to point here.

**Proposed layout:**

```
README.md
proposals/           framework proposals, this one first
schema/              the eval KG (JSON), its tiers and invariants
schema/changes/      change records: why, example, without, alternatives, decision
examples/prep/       worked examples; the framework's test data
examples/measles/
fixtures/            seeded defects of the framework's own checks
tools/               review views, justification check, glossary, adoption check
```

The generated pages (reference, glossary, review views) are built in CI and not committed, as in smart-kg.

## 10. Order of work

1. This proposal.
2. **Move the schema, the examples and the builder.** CI runs the justification and licensing checks. That
   is smart-evals at its own tier 1.
3. **The seeded defects of section 6,** so that the framework's checks are proven, not only run.
4. **Definitions on the schema, and the generated glossary.**
5. **One renderer, applied to smart-kg's site** (section 8).
6. **The adoption contract for tier 1,** with smart-kg as first host.
7. **Higher tiers** when a host needs them, each as a justified change.

## 11. Questions

1. **Owner.** Who owns smart-evals, and who decides on changes to the eval KG?
2. **Content ontology owner.** The eval KG points at the content ontology by version. smart-base keeps its
   own L1 schema, which no longer matches smart-kg's. Which one does the framework pin?
3. **Hold-out.** Who is the custodian of the hold-out, and where do adjudication records live?
4. **Names.** Are "tier", "SMART level" and "validation kind" acceptable, with `Sensor.validation_tier`
   renamed?
5. **Dependencies.** Does smart-evals keep smart-kg's rule of plain Node with no dependencies, so that its
   tools run in any host?
6. **The declaration file.** What should a host's tier declaration look like, and where does it go?

## Decision

Open.

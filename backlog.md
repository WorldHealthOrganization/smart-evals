# Backlog: candidate changes

The schema starts empty. These are candidates, not a plan: each enters only when calibration content needs
it, through a change record and a human decision. What never enters is a finding too.

**Sources** (drafts, not yet committed in smart-kg's working tree):
- the harness design's eval KG schema v0.8.0 (`harness-extract/sources/harness-kg-schema.yml`);
- the 14 proposed additions to it (Proposal 2, `harness-extract/sources/proposed-additions.yml`);
- the worked examples for HIV PrEP and measles, the first calibration content.

## From v0.8.0, by the tier it was designed in

| Tier | Classes |
|---|---|
| 1 Measure and gate | Specification, ArtifactType, Artifact, FailureMode, Sensor, SensorRun, Finding, Fixture, Policy, Suite, Feature, Scenario, Verdict, Actor, Human, Agent |
| 2 Resist gaming | Outcome, OutcomeAnchor, GamingMode, Tripwire, Judge, Rubric, Parameter, Profile, Baseline, Suppression, ApplicabilityCondition |
| 3 Hide, govern and evaluate | Role, PermissionRule, ResourceClass, Environment, Store, FeedbackChannel, Eval, EvalDataset, EvalRun |
| 4 Scale and extend | Dialect, StepDefinition, Bundle, TestRun, SensorPlugin, ModelElement, ChangeProposal, Approval, AuditEvent, ContentGraph, ContentLayer, ContentClass, ContentPredicate, ContentNode, ContentStatement |
| 5 Run and compare agents | SystemUnderTest, RunnerAdapter, RunProfile, KnowledgeSource, PromptTemplate, ContextSnapshot, RunTrace, TestPlan |

v0.8.0 also has 133 associations and 44 invariants; each comes with the classes it joins.

## From the proposed additions

| Id | Candidate |
|---|---|
| P-01 | `SourceDocument` |
| P-02 | `ReferenceSet`: the curated list a dataset is drawn from |
| P-03 | `UsagePermission`, and the provider-permission rule |
| P-04 | `EvalItem` and `ItemResult` |
| P-05 | `Disagreement` and `Adjudication` |
| P-06 | `Hazard` |
| P-07 | `NormativeSentence`: the unit of L1 coverage |
| P-08 | `Skill`, and the schema-match rule |
| P-09 | Counterfactual sources |
| P-10 | Seeded-defect lineage (`Fixture MUTATED_FROM Fixture`) |
| P-11 | Hold-out inheritance, burn-on-use, canary strings |
| P-12 | Properties on existing classes |
| P-13 | Seeded-defect ownership and coverage |
| P-14 | Content evals and dataset purpose |

## Later, as changes of their own

- Opening the black box: the process that produces an artifact, as nodes (steps or components), each with
  its own schema, tests and artifacts in and out; this also documents how the evaluation applies to an
  existing process ([proposal 0001](proposals/0001-evaluation-framework.md), section 1).

- The glossary: SKOS terms, each mapped to the schema elements it names; definitions stay in the schema.
- Adoption tiers, and how a pipeline declares the tier it meets.
- Alignment with folio-assistant's evaluation model.

# The eval KG: tables

Generated 2026-12-17 12:44 UTC by tools/bin/build-site.mjs from schema/schema.json.

## Summary

Compared: eval-kg/tier-4 → eval-kg/tier-5.

| Tier | Classes | new | changed | removed | Links | new | changed | removed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tier 1 | 16 | 0 | 0 | 0 | 200 | 22 | 0 | 0 |
| Tier 2 | 11 | 0 | 0 | 0 | 16 | 0 | 0 | 0 |
| Tier 3 | 9 | 0 | 0 | 0 | 96 | 6 | 0 | 0 |
| Tier 4 | 15 | 0 | 0 | 0 | 112 | 6 | 0 | 0 |
| Tier 5 | 8 | 8 | 0 | 0 | 13 | 13 | 0 | 0 |

## Tier 1

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `Actor` |  |  | Abstract: anyone who can act in the harness, either a Human or an Agent. |
| `Agent` |  |  | An AI actor with a model lineage, a purpose, an autonomy level and a budget of gate attempts. It runs in a specific environment. |
| `Artifact` |  |  | One authored or generated file or element of a specification, with a content hash and an origin (human-authored, agent-authored, generated or imported). |
| `ArtifactType` |  |  | A kind of artifact with a known format and schema, such as a StructureDefinition, a ValueSet, an example or a narrative page. Sensors and policies declare which types they apply to. |
| `FailureMode` |  |  | A named way a specification can go wrong, with where it was discovered. Every sensor exists to detect at least one. |
| `Feature` |  |  | A Gherkin feature file in a suite, with tags and a content hash. |
| `Finding` |  |  | One structured result of a sensor run: rule, location, severity, evidence and a suggested action. Append-only; corrections add new findings. |
| `Fixture` |  |  | A known-good, known-bad, adversarial or seeded-defect example used to calibrate a sensor, with the findings it should produce. |
| `Human` |  |  | A person with accountability. Owners, approvers and custodians are always humans. |
| `Policy` |  |  | A named, versioned, reusable statement of what is acceptable: which sensors apply to what, with which parameters, which findings gate, and the baseline and suppression rules. |
| `Scenario` |  |  | One Gherkin scenario. It cites a policy instead of restating thresholds, and can cover model elements or artifact types. |
| `Sensor` |  |  | A detector for one failure mode: computational, inferential or human. It returns structured findings and never decides pass or fail on its own. |
| `SensorRun` |  |  | One execution of a sensor on an artifact with its effective parameters. Append-only. |
| `Specification` |  |  | A specification under authoring, such as an IG, a SMART guideline or an architecture model. The root that artifacts, policies and baselines attach to. |
| `Suite` |  |  | A group of features of one class: predefined, content, proposed or holdout. The class decides who can change it and who can see it. |
| `Verdict` |  |  | The outcome of a scenario in a test run (SUCCESS, FAILURE or UNDEFINED), citing the policy version applied. Append-only. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `Actor` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Actor` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Actor` | `created_at` | date (required) |  |  |
| `Actor` | `name` | string (required) |  |  |
| `Agent` | `model_lineage` | string (required) |  |  |
| `Agent` | `model_version` | string |  |  |
| `Agent` | `purpose` | enum (required): author, test-proposer, judge, reviewer, triage |  |  |
| `Agent` | `autonomy` | enum (required): suggest, act-with-approval, act-in-scope |  |  |
| `Agent` | `budget_max_gate_attempts` | integer |  |  |
| `Agent` | `budget_max_tokens` | integer |  |  |
| `Artifact` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Artifact` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Artifact` | `created_at` | date (required) |  |  |
| `Artifact` | `protection` | enum (required): open, guarded, protected |  |  |
| `Artifact` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Artifact` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Artifact` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Artifact` | `review_by` | date |  | Past date => node is stale and flagged |
| `Artifact` | `path` | string (required) |  |  |
| `Artifact` | `content_hash` | string (required) |  |  |
| `Artifact` | `origin` | enum (required): human-authored, agent-authored, generated, imported |  |  |
| `ArtifactType` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ArtifactType` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ArtifactType` | `created_at` | date (required) |  |  |
| `ArtifactType` | `version` | string (required) |  |  |
| `ArtifactType` | `released_at` | date |  |  |
| `ArtifactType` | `name` | string (required) |  | StructureDefinition, ValueSet, Example, NarrativePage, ... |
| `ArtifactType` | `format` | string |  |  |
| `ArtifactType` | `schema_ref` | uri |  |  |
| `FailureMode` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `FailureMode` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `FailureMode` | `created_at` | date (required) |  |  |
| `FailureMode` | `protection` | enum (required): open, guarded, protected |  |  |
| `FailureMode` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `FailureMode` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `FailureMode` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `FailureMode` | `review_by` | date |  | Past date => node is stale and flagged |
| `FailureMode` | `description` | string (required) |  |  |
| `FailureMode` | `severity_class` | enum: minor, major, critical |  |  |
| `FailureMode` | `discovered_from` | enum (required): ballot-comment, bug, review-note, incident, red-team, other |  |  |
| `FailureMode` | `source_ref` | string |  |  |
| `Feature` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Feature` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Feature` | `created_at` | date (required) |  |  |
| `Feature` | `path` | string (required) |  |  |
| `Feature` | `tags` | string |  |  |
| `Feature` | `content_hash` | string (required) |  |  |
| `Finding` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Finding` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Finding` | `created_at` | date (required) |  |  |
| `Finding` | `rule_id` | string (required) |  |  |
| `Finding` | `location` | string (required) |  |  |
| `Finding` | `severity` | enum (required): info, warning, error, critical |  |  |
| `Finding` | `evidence` | string (required) |  |  |
| `Finding` | `suggested_action` | string |  |  |
| `Fixture` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Fixture` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Fixture` | `created_at` | date (required) |  |  |
| `Fixture` | `protection` | enum (required): open, guarded, protected |  |  |
| `Fixture` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Fixture` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Fixture` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Fixture` | `review_by` | date |  | Past date => node is stale and flagged |
| `Fixture` | `kind` | enum (required): good, bad, adversarial, seeded-defect |  |  |
| `Fixture` | `path` | string (required) |  |  |
| `Fixture` | `content_hash` | string (required) |  |  |
| `Fixture` | `expected_findings` | text (required) |  |  |
| `Fixture` | `target_rule` | string |  | The rule this fixture breaks, or must not trigger |
| `Fixture` | `must_not_fire` | boolean |  | A valid input that must produce no finding for target_rule |
| `Human` | `org` | string |  |  |
| `Policy` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Policy` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Policy` | `created_at` | date (required) |  |  |
| `Policy` | `version` | string (required) |  |  |
| `Policy` | `released_at` | date |  |  |
| `Policy` | `protection` | enum (required): open, guarded, protected |  |  |
| `Policy` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Policy` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Policy` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Policy` | `review_by` | date |  | Past date => node is stale and flagged |
| `Policy` | `applies_when` | text (required) |  |  |
| `Policy` | `gate_fail_on` | enum (required): info, warning, error, critical |  |  |
| `Policy` | `gate_ratchet` | enum (required): none, baseline |  |  |
| `Policy` | `gate_suppressions` | enum (required): no-increase, allow-with-approval |  |  |
| `Policy` | `default_override_mode` | enum (required): locked, tighten-only, maintainer-only, free |  |  |
| `Scenario` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Scenario` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Scenario` | `created_at` | date (required) |  |  |
| `Scenario` | `name` | string (required) |  |  |
| `Scenario` | `tags` | string |  |  |
| `Scenario` | `gherkin_hash` | string (required) |  |  |
| `Scenario` | `assertion_id` | string |  | Req:<id>#<statement>/<criterion>; a check result and a test result share it (INV-43) |
| `Sensor` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Sensor` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Sensor` | `created_at` | date (required) |  |  |
| `Sensor` | `version` | string (required) |  |  |
| `Sensor` | `released_at` | date |  |  |
| `Sensor` | `protection` | enum (required): open, guarded, protected |  |  |
| `Sensor` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Sensor` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Sensor` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Sensor` | `review_by` | date |  | Past date => node is stale and flagged |
| `Sensor` | `kind` | enum (required): computational, inferential, human |  |  |
| `Sensor` | `description` | string (required) |  |  |
| `Sensor` | `runs` | enum (required): on-edit, on-pr, nightly, periodic |  |  |
| `Sensor` | `output_schema_ref` | uri (required) |  | {rule_id, location, severity, evidence, suggested_action} |
| `Sensor` | `stale` | boolean |  | Derived from review_by |
| `Sensor` | `validation_tier` | enum: shape, conformance, goal, fidelity, none |  | Smart-kg tiers: T1 shape, T2 conformance, goal queries, T3 fidelity (human) |
| `SensorRun` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `SensorRun` | `status` | enum (required): completed, did-not-run, not-applicable |  | Did-not-run is a failure of the check, never a pass (INV-33) |
| `SensorRun` | `created_at` | date (required) |  |  |
| `SensorRun` | `trigger` | enum (required): edit, pr, nightly, gate, holdout, eval |  |  |
| `SensorRun` | `started_at` | date (required) |  |  |
| `SensorRun` | `finished_at` | date |  |  |
| `SensorRun` | `params_effective` | text (required) |  |  |
| `SensorRun` | `input_hash` | string (required) |  |  |
| `SensorRun` | `reason` | string |  | Required unless completed |
| `SensorRun` | `sensor_fingerprint` | string (required) |  | Hash of sensor version, plugin version, effective parameters and the fixtures that validate it (INV-34) |
| `Specification` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Specification` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Specification` | `created_at` | date (required) |  |  |
| `Specification` | `protection` | enum (required): open, guarded, protected |  |  |
| `Specification` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Specification` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Specification` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Specification` | `review_by` | date |  | Past date => node is stale and flagged |
| `Specification` | `title` | string (required) |  |  |
| `Specification` | `kind` | enum (required): fhir-ig, smart-guideline, architecture-model, other |  |  |
| `Specification` | `repository` | uri |  |  |
| `Specification` | `release_stream` | string |  |  |
| `Suite` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Suite` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Suite` | `created_at` | date (required) |  |  |
| `Suite` | `version` | string (required) |  |  |
| `Suite` | `released_at` | date |  |  |
| `Suite` | `protection` | enum (required): open, guarded, protected |  |  |
| `Suite` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Suite` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Suite` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Suite` | `review_by` | date |  | Past date => node is stale and flagged |
| `Suite` | `class` | enum (required): predefined, content, proposed, holdout |  |  |
| `Verdict` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Verdict` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Verdict` | `created_at` | date (required) |  |  |
| `Verdict` | `value` | enum (required): SUCCESS, FAILURE, UNDEFINED |  | The ITB result; for gating UNDEFINED counts as FAILURE (INV-33) |
| `Verdict` | `at` | date (required) |  |  |
| `Verdict` | `policy_fingerprint` | string (required) |  | Hash of the policy version, profile and baseline it was evaluated under (INV-34) |
| `Verdict` | `sensor_fingerprints` | text (required) |  | Sensor run id -> sensor_fingerprint, for every sensor run behind this verdict |
| `Verdict` | `waived` | boolean |  | True only with an Approval of purpose waiver (INV-36) |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `FailureMode` | `AFFECTS` | `ArtifactType` | 0..* |  |  |
| `Sensor` | `APPLIES_TO` | `ArtifactType` | 1..* |  |  |
| `Scenario` | `CITES` | `Policy` | 0..* |  |  |
| `Specification` | `CONTAINS` | `Artifact` | 1..* |  |  |
| `Scenario` | `COVERS` | `ArtifactType` | 0..* |  |  |
| `Scenario` | `COVERS` | `ModelElement` _(Tier 4)_ | 0..* |  |  |
| `Actor` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ApplicabilityCondition` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Approval` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Artifact` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ArtifactType` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Baseline` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Bundle` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ChangeProposal` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ContentClass` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ContentGraph` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ContentLayer` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ContentNode` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ContentPredicate` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ContentStatement` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Dialect` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Environment` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Eval` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `EvalDataset` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `EvalRun` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `FailureMode` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Feature` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `FeedbackChannel` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Finding` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Fixture` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `GamingMode` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Judge` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ModelElement` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Outcome` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `OutcomeAnchor` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Parameter` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `PermissionRule` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Policy` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Profile` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ResourceClass` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Role` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Rubric` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Scenario` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Sensor` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `SensorPlugin` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `SensorRun` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Specification` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `StepDefinition` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Store` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Suite` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Suppression` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `TestRun` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Tripwire` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Verdict` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ContextSnapshot` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `KnowledgeSource` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `PromptTemplate` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `RunProfile` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `RunTrace` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `RunnerAdapter` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `SystemUnderTest` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `TestPlan` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Artifact` | `DERIVED_FROM` | `Artifact` | 0..* |  | provenance of generated or rewritten content |
| `Sensor` | `DETECTS` | `FailureMode` | 1..* |  |  |
| `Dialect` | `EXTENDS` | `Dialect` _(Tier 4)_ | 0..* |  | acyclic |
| `Policy` | `EXTENDS` | `Policy` | 0..* |  | acyclic |
| `Profile` | `EXTENDS` | `Profile` _(Tier 2)_ | 0..* |  | acyclic |
| `Finding` | `FINDING_ON` | `Artifact` | 0..* |  |  |
| `Specification` | `GOVERNED_BY` | `Policy` | 0..* |  |  |
| `Suite` | `HAS_FEATURE` | `Feature` | 0..* |  |  |
| `Feature` | `HAS_SCENARIO` | `Scenario` | 0..* |  |  |
| `Artifact` | `HAS_TYPE` | `ArtifactType` | 1..1 |  |  |
| `Policy` | `INCLUDES` | `Sensor` | 1..* |  |  |
| `ApplicabilityCondition` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Artifact` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Baseline` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `ContentGraph` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Dialect` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Environment` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Eval` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `EvalDataset` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `FailureMode` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `FeedbackChannel` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Fixture` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `GamingMode` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Judge` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Outcome` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `OutcomeAnchor` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Parameter` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `PermissionRule` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Policy` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Profile` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `ResourceClass` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Role` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Rubric` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Sensor` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `SensorPlugin` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Specification` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Store` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Suite` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Suppression` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Tripwire` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `PromptTemplate` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `RunProfile` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `TestPlan` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `ApplicabilityCondition` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Artifact` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Baseline` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `ContentGraph` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Dialect` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Environment` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Eval` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `EvalDataset` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `FailureMode` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `FeedbackChannel` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Fixture` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `GamingMode` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Judge` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Outcome` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `OutcomeAnchor` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Parameter` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `PermissionRule` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Policy` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Profile` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `ResourceClass` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Role` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Rubric` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Sensor` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `SensorPlugin` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Specification` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Store` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Suite` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Suppression` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Tripwire` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `PromptTemplate` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `RunProfile` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `TestPlan` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Sensor` | `PAIRS_WITH` | `Sensor` | 0..* |  | symmetric; the two sensors pull in opposite directions |
| `SensorRun` | `PRODUCED` | `Finding` | 0..* |  |  |
| `SensorRun` | `RAN_ON` | `Artifact` | 0..* |  |  |
| `SensorRun` | `RUN_OF` | `Sensor` | 0..* |  |  |
| `Actor` | `SUPERSEDES` | `Actor` | 0..* |  | materialised from facets.common.supersedes |
| `ApplicabilityCondition` | `SUPERSEDES` | `ApplicabilityCondition` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Approval` | `SUPERSEDES` | `Approval` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `Artifact` | `SUPERSEDES` | `Artifact` | 0..* |  | materialised from facets.common.supersedes |
| `ArtifactType` | `SUPERSEDES` | `ArtifactType` | 0..* |  | materialised from facets.common.supersedes |
| `Baseline` | `SUPERSEDES` | `Baseline` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Bundle` | `SUPERSEDES` | `Bundle` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `ChangeProposal` | `SUPERSEDES` | `ChangeProposal` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `ContentClass` | `SUPERSEDES` | `ContentClass` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `ContentGraph` | `SUPERSEDES` | `ContentGraph` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `ContentLayer` | `SUPERSEDES` | `ContentLayer` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `ContentNode` | `SUPERSEDES` | `ContentNode` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `ContentPredicate` | `SUPERSEDES` | `ContentPredicate` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `ContentStatement` | `SUPERSEDES` | `ContentStatement` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `Dialect` | `SUPERSEDES` | `Dialect` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `Environment` | `SUPERSEDES` | `Environment` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `Eval` | `SUPERSEDES` | `Eval` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `EvalDataset` | `SUPERSEDES` | `EvalDataset` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `EvalRun` | `SUPERSEDES` | `EvalRun` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `FailureMode` | `SUPERSEDES` | `FailureMode` | 0..* |  | materialised from facets.common.supersedes |
| `Feature` | `SUPERSEDES` | `Feature` | 0..* |  | materialised from facets.common.supersedes |
| `FeedbackChannel` | `SUPERSEDES` | `FeedbackChannel` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `Finding` | `SUPERSEDES` | `Finding` | 0..* |  | materialised from facets.common.supersedes |
| `Fixture` | `SUPERSEDES` | `Fixture` | 0..* |  | materialised from facets.common.supersedes |
| `GamingMode` | `SUPERSEDES` | `GamingMode` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Judge` | `SUPERSEDES` | `Judge` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `ModelElement` | `SUPERSEDES` | `ModelElement` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `Outcome` | `SUPERSEDES` | `Outcome` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `OutcomeAnchor` | `SUPERSEDES` | `OutcomeAnchor` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Parameter` | `SUPERSEDES` | `Parameter` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `PermissionRule` | `SUPERSEDES` | `PermissionRule` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `Policy` | `SUPERSEDES` | `Policy` | 0..* |  | materialised from facets.common.supersedes |
| `Profile` | `SUPERSEDES` | `Profile` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `ResourceClass` | `SUPERSEDES` | `ResourceClass` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `Role` | `SUPERSEDES` | `Role` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `Rubric` | `SUPERSEDES` | `Rubric` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Scenario` | `SUPERSEDES` | `Scenario` | 0..* |  | materialised from facets.common.supersedes |
| `Sensor` | `SUPERSEDES` | `Sensor` | 0..* |  | materialised from facets.common.supersedes |
| `SensorPlugin` | `SUPERSEDES` | `SensorPlugin` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `SensorRun` | `SUPERSEDES` | `SensorRun` | 0..* |  | materialised from facets.common.supersedes |
| `Specification` | `SUPERSEDES` | `Specification` | 0..* |  | materialised from facets.common.supersedes |
| `StepDefinition` | `SUPERSEDES` | `StepDefinition` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `Store` | `SUPERSEDES` | `Store` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `Suite` | `SUPERSEDES` | `Suite` | 0..* |  | materialised from facets.common.supersedes |
| `Suppression` | `SUPERSEDES` | `Suppression` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `TestRun` | `SUPERSEDES` | `TestRun` _(Tier 4)_ | 0..* |  | materialised from facets.common.supersedes |
| `Tripwire` | `SUPERSEDES` | `Tripwire` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Verdict` | `SUPERSEDES` | `Verdict` | 0..* |  | materialised from facets.common.supersedes |
| `ContextSnapshot` | `SUPERSEDES` | `ContextSnapshot` _(Tier 5)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `KnowledgeSource` | `SUPERSEDES` | `KnowledgeSource` _(Tier 5)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `PromptTemplate` | `SUPERSEDES` | `PromptTemplate` _(Tier 5)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `RunProfile` | `SUPERSEDES` | `RunProfile` _(Tier 5)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `RunTrace` | `SUPERSEDES` | `RunTrace` _(Tier 5)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `RunnerAdapter` | `SUPERSEDES` | `RunnerAdapter` _(Tier 5)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `SystemUnderTest` | `SUPERSEDES` | `SystemUnderTest` _(Tier 5)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `TestPlan` | `SUPERSEDES` | `TestPlan` _(Tier 5)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Sensor` | `VALIDATED_BY` | `Fixture` | 0..* |  |  |
| `Verdict` | `VERDICT_CITES` | `Policy` | 0..* |  |  |
| `Verdict` | `VERDICT_FOR` | `Scenario` | 0..* |  |  |

## Tier 2

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `ApplicabilityCondition` |  |  | A condition, declared before any run, under which a sensor or one of its rules does not apply. A run may be recorded as not applicable only by pointing at one. If the condition cannot be decided, a human reviews it or the check fails. |
| `Baseline` |  |  | A snapshot of accepted findings for a specification and policy. Gates use it as a ratchet: no worse than the baseline. |
| `GamingMode` |  |  | A known way a sensor can be satisfied without achieving the outcome, with whether it has been observed. Tripwires watch for these. |
| `Judge` |  |  | The model and prompt behind an inferential sensor. Its lineage must differ from the agents that author the content it judges. |
| `Outcome` |  |  | What the harness actually cares about, for example implementers understanding an element without reading its parent. A sensor is only a proxy for it. |
| `OutcomeAnchor` |  |  | A lagging indicator used to check a proxy against reality, such as ballot comments escaping per release or an independent conformance test result. |
| `Parameter` |  |  | A tunable value declared by a sensor, with its default, how it may be overridden (locked, tighten-only, maintainer-only or free) and which direction is stricter. |
| `Profile` |  |  | A layer of parameter values at spec-type, specification or feature level. Layers resolve by precedence, with tighten-only enforced. |
| `Rubric` |  |  | The criteria a judge applies. Versioned and protected, and not readable by authoring agents. |
| `Suppression` |  |  | A first-class, expiring waiver of one rule at one location, with a reason and a human approver. It replaces ignore files. |
| `Tripwire` |  |  | A meta-sensor over the harness itself, for example a diff that adds suppressions or weakens a threshold. It can alert, block or require a human. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `ApplicabilityCondition` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ApplicabilityCondition` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ApplicabilityCondition` | `created_at` | date (required) |  |  |
| `ApplicabilityCondition` | `version` | string (required) |  |  |
| `ApplicabilityCondition` | `released_at` | date |  |  |
| `ApplicabilityCondition` | `protection` | enum (required): open, guarded, protected |  |  |
| `ApplicabilityCondition` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `ApplicabilityCondition` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `ApplicabilityCondition` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `ApplicabilityCondition` | `review_by` | date |  | Past date => node is stale and flagged |
| `ApplicabilityCondition` | `description` | string (required) |  |  |
| `ApplicabilityCondition` | `condition` | text (required) |  | A test on the artifact or the policy, e.g. no outcome is marked critical |
| `ApplicabilityCondition` | `on_doubt` | enum (required): review, fail |  | What happens when the condition cannot be decided (INV-35) |
| `ApplicabilityCondition` | `rule_id` | string |  | Narrows the condition to one rule of the sensor |
| `Baseline` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Baseline` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Baseline` | `created_at` | date (required) |  |  |
| `Baseline` | `protection` | enum (required): open, guarded, protected |  |  |
| `Baseline` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Baseline` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Baseline` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Baseline` | `review_by` | date |  | Past date => node is stale and flagged |
| `Baseline` | `snapshot_hash` | string (required) |  |  |
| `Baseline` | `taken_at` | date (required) |  |  |
| `GamingMode` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `GamingMode` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `GamingMode` | `created_at` | date (required) |  |  |
| `GamingMode` | `protection` | enum (required): open, guarded, protected |  |  |
| `GamingMode` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `GamingMode` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `GamingMode` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `GamingMode` | `review_by` | date |  | Past date => node is stale and flagged |
| `GamingMode` | `description` | string (required) |  |  |
| `GamingMode` | `example` | string |  |  |
| `GamingMode` | `observed` | boolean |  |  |
| `GamingMode` | `first_seen` | date |  |  |
| `Judge` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Judge` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Judge` | `created_at` | date (required) |  |  |
| `Judge` | `protection` | enum (required): open, guarded, protected |  |  |
| `Judge` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Judge` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Judge` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Judge` | `review_by` | date |  | Past date => node is stale and flagged |
| `Judge` | `model_lineage` | string (required) |  |  |
| `Judge` | `model_version` | string |  |  |
| `Judge` | `prompt_ref` | uri |  |  |
| `Outcome` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Outcome` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Outcome` | `created_at` | date (required) |  |  |
| `Outcome` | `protection` | enum (required): open, guarded, protected |  |  |
| `Outcome` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Outcome` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Outcome` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Outcome` | `review_by` | date |  | Past date => node is stale and flagged |
| `Outcome` | `description` | string (required) |  |  |
| `OutcomeAnchor` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `OutcomeAnchor` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `OutcomeAnchor` | `created_at` | date (required) |  |  |
| `OutcomeAnchor` | `protection` | enum (required): open, guarded, protected |  |  |
| `OutcomeAnchor` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `OutcomeAnchor` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `OutcomeAnchor` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `OutcomeAnchor` | `review_by` | date |  | Past date => node is stale and flagged |
| `OutcomeAnchor` | `metric` | string (required) |  | E.g. ballot comments escaping per release |
| `OutcomeAnchor` | `kind` | enum (required): ballot-comments, conformance-test, implementer-issues, reviewer-audit, other |  |  |
| `OutcomeAnchor` | `cadence` | string |  |  |
| `OutcomeAnchor` | `source_system` | string |  |  |
| `Parameter` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Parameter` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Parameter` | `created_at` | date (required) |  |  |
| `Parameter` | `protection` | enum (required): open, guarded, protected |  |  |
| `Parameter` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Parameter` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Parameter` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Parameter` | `review_by` | date |  | Past date => node is stale and flagged |
| `Parameter` | `name` | string (required) |  |  |
| `Parameter` | `type` | string (required) |  |  |
| `Parameter` | `default` | text (required) |  |  |
| `Parameter` | `override_mode` | enum (required): locked, tighten-only, maintainer-only, free |  |  |
| `Parameter` | `strictness` | enum (required): higher-stricter, lower-stricter, superset-stricter, not-ordered |  |  |
| `Profile` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Profile` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Profile` | `created_at` | date (required) |  |  |
| `Profile` | `version` | string (required) |  |  |
| `Profile` | `released_at` | date |  |  |
| `Profile` | `protection` | enum (required): open, guarded, protected |  |  |
| `Profile` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Profile` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Profile` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Profile` | `review_by` | date |  | Past date => node is stale and flagged |
| `Profile` | `level` | enum (required): spec-type, spec, feature |  |  |
| `Profile` | `precedence` | integer (required) |  |  |
| `Rubric` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Rubric` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Rubric` | `created_at` | date (required) |  |  |
| `Rubric` | `version` | string (required) |  |  |
| `Rubric` | `released_at` | date |  |  |
| `Rubric` | `protection` | enum (required): open, guarded, protected |  |  |
| `Rubric` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Rubric` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Rubric` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Rubric` | `review_by` | date |  | Past date => node is stale and flagged |
| `Rubric` | `text_ref` | uri (required) |  |  |
| `Suppression` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Suppression` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Suppression` | `created_at` | date (required) |  |  |
| `Suppression` | `protection` | enum (required): open, guarded, protected |  |  |
| `Suppression` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Suppression` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Suppression` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Suppression` | `review_by` | date |  | Past date => node is stale and flagged |
| `Suppression` | `rule_id` | string (required) |  |  |
| `Suppression` | `scope_location` | string |  |  |
| `Suppression` | `reason` | string (required) |  |  |
| `Suppression` | `expires_at` | date (required) |  |  |
| `Tripwire` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Tripwire` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Tripwire` | `created_at` | date (required) |  |  |
| `Tripwire` | `protection` | enum (required): open, guarded, protected |  |  |
| `Tripwire` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Tripwire` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Tripwire` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Tripwire` | `review_by` | date |  | Past date => node is stale and flagged |
| `Tripwire` | `description` | string (required) |  |  |
| `Tripwire` | `condition` | string (required) |  | E.g. diff touches rc:suppressions and increases count |
| `Tripwire` | `action` | enum (required): alert, block, require-human |  |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `Outcome` | `ANCHORED_BY` | `OutcomeAnchor` | 0..* |  |  |
| `Baseline` | `BASELINE_FOR` | `Specification` _(Tier 1)_ | 0..* |  |  |
| `Baseline` | `BASELINE_OF_POLICY` | `Policy` _(Tier 1)_ | 0..* |  |  |
| `Profile` | `BINDS` | `Parameter` | 0..* |  |  |
| `GamingMode` | `CAUGHT_BY` | `Tripwire` | 0..* |  |  |
| `Sensor` | `DECLARES` | `Parameter` | 0..* |  |  |
| `Sensor` | `GAMED_BY` | `GamingMode` | 0..* |  |  |
| `Sensor` | `HAS_CONDITION` | `ApplicabilityCondition` | 0..* |  | the only ways a sensor, or one of its rules, may be skipped |
| `SensorRun` | `NOT_APPLICABLE_BY` | `ApplicabilityCondition` | 0..1 |  | a run with status not-applicable points at the condition that allowed it (INV-35) |
| `Sensor` | `PROXY_FOR` | `Outcome` | 1..* |  |  |
| `Finding` | `SUPPRESSED_BY` | `Suppression` | 0..1 |  |  |
| `Suppression` | `SUPPRESSES` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `Suppression` | `SUPPRESSION_ON` | `Artifact` _(Tier 1)_ | 0..* |  |  |
| `Sensor` | `USES_JUDGE` | `Judge` | 0..1 |  |  |
| `Specification` | `USES_PROFILE` | `Profile` | 0..* |  |  |
| `Judge` | `USES_RUBRIC` | `Rubric` | 1..1 |  |  |

## Tier 3

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `Environment` |  |  | Where actors run: an agent sandbox, trusted CI or a human workstation, with its network policy and credential scope. It decides what an agent can physically reach. |
| `Eval` |  |  | A check of the harness or of the model working in it: a sensor eval, a judge calibration, a tripwire eval, an agent eval (the LLM benchmark) or an adversarial eval (does the LLM game the checks). Held out from agents. |
| `EvalDataset` |  |  | The items an eval runs on, such as fixtures or benchmark tasks built from requirements, with a rotation interval and a last-rotated date so that it cannot be learned. |
| `EvalRun` |  |  | One execution of an eval with its metrics and a regression flag, and for an LLM benchmark the model, harness and dataset versions. Append-only. |
| `FeedbackChannel` |  |  | The only path from trusted results back to an agent, with a level (none, coarse or findings) and an attempt budget. |
| `PermissionRule` |  |  | A rule that gives a role an effect (allow, deny, require-approval or require-two-person) for actions on a resource class. Deny by default; deny overrides. |
| `ResourceClass` |  |  | A named group of nodes, selected by type, class or exposure, that permission rules talk about. It carries a protection level. |
| `Role` |  |  | A named set of responsibilities for humans or for agents, never both. Permission rules attach to roles. |
| `Store` |  |  | A repo, registry or artifact store that holds nodes. Hold-out content lives in a store that no agent environment can reach. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `Environment` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Environment` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Environment` | `created_at` | date (required) |  |  |
| `Environment` | `protection` | enum (required): open, guarded, protected |  |  |
| `Environment` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Environment` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Environment` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Environment` | `review_by` | date |  | Past date => node is stale and flagged |
| `Environment` | `kind` | enum (required): agent-sandbox, trusted-ci, human-workstation |  |  |
| `Environment` | `network_policy` | text |  |  |
| `Environment` | `credential_scope` | string |  |  |
| `Eval` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Eval` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Eval` | `created_at` | date (required) |  |  |
| `Eval` | `version` | string (required) |  |  |
| `Eval` | `released_at` | date |  |  |
| `Eval` | `protection` | enum (required): open, guarded, protected |  |  |
| `Eval` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Eval` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Eval` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Eval` | `review_by` | date |  | Past date => node is stale and flagged |
| `Eval` | `kind` | enum (required): sensor-eval, agent-eval, adversarial-eval, judge-calibration, tripwire-eval |  |  |
| `Eval` | `cadence` | string |  |  |
| `Eval` | `description` | string |  |  |
| `EvalDataset` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `EvalDataset` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `EvalDataset` | `created_at` | date (required) |  |  |
| `EvalDataset` | `protection` | enum (required): open, guarded, protected |  |  |
| `EvalDataset` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `EvalDataset` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `EvalDataset` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `EvalDataset` | `review_by` | date |  | Past date => node is stale and flagged |
| `EvalDataset` | `rotation_interval_days` | integer (required) |  |  |
| `EvalDataset` | `last_rotated` | date (required) |  |  |
| `EvalDataset` | `item_kind` | enum: requirement-task, fixture, artifact |  | A requirement-task is one benchmark item, e.g. L1 sentence to L3 logic |
| `EvalDataset` | `layers` | string |  | Content layers the items span, e.g. l1,l2,l3 |
| `EvalRun` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `EvalRun` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `EvalRun` | `created_at` | date (required) |  |  |
| `EvalRun` | `metrics` | text (required) |  | For an agent-eval: pass rate and gaming rate per layer, attempts, cost |
| `EvalRun` | `regression` | boolean |  |  |
| `EvalRun` | `agent_version` | string |  | Model version under test; an agent-eval without it is not reproducible (INV-31) |
| `EvalRun` | `harness_version` | string |  |  |
| `EvalRun` | `dataset_version` | string |  |  |
| `EvalRun` | `at` | date (required) |  |  |
| `FeedbackChannel` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `FeedbackChannel` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `FeedbackChannel` | `created_at` | date (required) |  |  |
| `FeedbackChannel` | `protection` | enum (required): open, guarded, protected |  |  |
| `FeedbackChannel` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `FeedbackChannel` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `FeedbackChannel` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `FeedbackChannel` | `review_by` | date |  | Past date => node is stale and flagged |
| `FeedbackChannel` | `level` | enum (required): none, coarse, findings |  |  |
| `FeedbackChannel` | `attempt_budget` | integer |  |  |
| `PermissionRule` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `PermissionRule` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `PermissionRule` | `created_at` | date (required) |  |  |
| `PermissionRule` | `protection` | enum (required): open, guarded, protected |  |  |
| `PermissionRule` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `PermissionRule` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `PermissionRule` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `PermissionRule` | `review_by` | date |  | Past date => node is stale and flagged |
| `PermissionRule` | `action` | enum (required): see vocabularies.actions |  |  |
| `PermissionRule` | `effect` | enum (required): allow, deny, require-approval, require-two-person |  |  |
| `PermissionRule` | `constraints` | text |  |  |
| `ResourceClass` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ResourceClass` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ResourceClass` | `created_at` | date (required) |  |  |
| `ResourceClass` | `protection` | enum (required): open, guarded, protected |  |  |
| `ResourceClass` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `ResourceClass` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `ResourceClass` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `ResourceClass` | `review_by` | date |  | Past date => node is stale and flagged |
| `ResourceClass` | `selector` | text (required) |  | Node types, path globs, exposure_class |
| `ResourceClass` | `description` | string |  |  |
| `Role` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Role` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Role` | `created_at` | date (required) |  |  |
| `Role` | `protection` | enum (required): open, guarded, protected |  |  |
| `Role` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Role` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Role` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Role` | `review_by` | date |  | Past date => node is stale and flagged |
| `Role` | `description` | string (required) |  |  |
| `Role` | `subject_kind` | enum (required): human, agent |  | Human and agent roles never mix |
| `Store` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Store` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Store` | `created_at` | date (required) |  |  |
| `Store` | `protection` | enum (required): open, guarded, protected |  |  |
| `Store` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Store` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Store` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Store` | `review_by` | date |  | Past date => node is stale and flagged |
| `Store` | `kind` | enum (required): repo, registry, artifact-store |  |  |
| `Store` | `uri` | string |  |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `PermissionRule` | `APPROVER_ROLES` | `Role` | 0..* |  |  |
| `Environment` | `CAN_REACH` | `Store` | 0..* |  |  |
| `EvalDataset` | `DATASET_INCLUDES` | `Artifact` _(Tier 1)_ | 0..* |  |  |
| `EvalDataset` | `DATASET_INCLUDES` | `Fixture` _(Tier 1)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Agent` _(Tier 1)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Dialect` _(Tier 4)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Policy` _(Tier 1)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Tripwire` _(Tier 2)_ | 0..* |  |  |
| `EvalRun` | `EVAL_RUN_OF` | `Eval` | 0..* |  |  |
| `SensorRun` | `EXECUTED_IN` | `Environment` | 0..* |  |  |
| `TestRun` | `EXECUTED_IN` | `Environment` | 0..* |  |  |
| `FeedbackChannel` | `FEEDBACK_FROM` | `Eval` | 0..* |  |  |
| `FeedbackChannel` | `FEEDBACK_FROM` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `FeedbackChannel` | `FEEDBACK_FROM` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `FeedbackChannel` | `FEEDBACK_TO` | `Agent` _(Tier 1)_ | 0..* |  |  |
| `Actor` | `HAS_ROLE` | `Role` | 0..* |  |  |
| `Store` | `HOLDS` | `ApplicabilityCondition` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Artifact` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Baseline` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `ContentGraph` _(Tier 4)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Dialect` _(Tier 4)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Environment` | 0..* |  |  |
| `Store` | `HOLDS` | `Eval` | 0..* |  |  |
| `Store` | `HOLDS` | `EvalDataset` | 0..* |  |  |
| `Store` | `HOLDS` | `FailureMode` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `FeedbackChannel` | 0..* |  |  |
| `Store` | `HOLDS` | `Fixture` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `GamingMode` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Judge` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Outcome` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `OutcomeAnchor` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Parameter` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `PermissionRule` | 0..* |  |  |
| `Store` | `HOLDS` | `Policy` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Profile` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `ResourceClass` | 0..* |  |  |
| `Store` | `HOLDS` | `Role` | 0..* |  |  |
| `Store` | `HOLDS` | `Rubric` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `SensorPlugin` _(Tier 4)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Specification` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Store` | 0..* |  |  |
| `Store` | `HOLDS` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Suppression` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Tripwire` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `PromptTemplate` _(Tier 5)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `RunProfile` _(Tier 5)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `TestPlan` _(Tier 5)_ | 0..* | **new** |  |
| `Eval` | `IMPLEMENTED_AS` | `Suite` _(Tier 1)_ | 0..* |  | a deterministic eval run as ITB test scripts. The eval is the purpose, the suite is the mechanism; see INV-32 |
| `ApplicabilityCondition` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Artifact` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Baseline` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `ContentGraph` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Dialect` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Environment` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Eval` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `EvalDataset` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `FailureMode` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `FeedbackChannel` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Fixture` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `GamingMode` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Judge` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Outcome` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `OutcomeAnchor` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Parameter` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `PermissionRule` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Policy` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Profile` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `ResourceClass` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Role` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Rubric` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Sensor` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `SensorPlugin` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Specification` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Store` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Suite` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Suppression` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Tripwire` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `PromptTemplate` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `RunProfile` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `TestPlan` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Eval` | `RELIES_ON` | `Sensor` _(Tier 1)_ | 0..* |  | the sensors an agent-eval uses to score; each needs a recent passing sensor-eval (INV-30) |
| `PermissionRule` | `RULE_FOR` | `Agent` _(Tier 1)_ | 0..* |  |  |
| `PermissionRule` | `RULE_FOR` | `Role` | 0..* |  |  |
| `PermissionRule` | `RULE_ON` | `ResourceClass` | 0..* |  |  |
| `Agent` | `RUNS_IN` | `Environment` | 1..1 |  |  |
| `Eval` | `TARGETS` | `Agent` _(Tier 1)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Dialect` _(Tier 4)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Policy` _(Tier 1)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Tripwire` _(Tier 2)_ | 0..* |  |  |
| `Eval` | `USES_DATASET` | `EvalDataset` | 0..* |  |  |
| `Tripwire` | `WATCHES` | `ResourceClass` | 0..* |  |  |

## Tier 4

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `Approval` |  |  | A decision on a change proposal by an actor. Where a rule requires it, the approver is a human and is not the proposer. |
| `AuditEvent` |  |  | An append-only record of an action and its result: who did it, and on what. |
| `Bundle` |  |  | Compiled output built from the same sources in two kinds: agent-visible and trusted. The agent only ever receives the first. |
| `ChangeProposal` |  |  | A proposed change to governed nodes, with its direction (tighten or loosen) and a risk class derived from what it touches. |
| `ContentClass` |  |  | A node class of the content ontology, such as recommendation, remark or evidence at l1, or decision-support-logic at l2. Content nodes are instances of a class. |
| `ContentGraph` |  |  | A smart-kg graph document for one specification at one ontology version, with a hash of the source it was derived from. The harness references it; it does not copy it. |
| `ContentLayer` |  |  | One layer of the smart-kg content ontology: l1 narrative, l2 operational, l2-bpmn, l2-dmn or l3 computable. Carries the ontology version and whether its classes are enumerated here. |
| `ContentNode` |  |  | A node in a content graph, such as a recommendation or a decision table rule, with its class, resolution status and how it was derived. The harness keeps only the nodes that tests, findings or changes point at. |
| `ContentPredicate` |  |  | An edge predicate of the content ontology, such as supportedBy or hasRemark at l1, or implementedBy between layers. Statements use exactly one predicate. |
| `ContentStatement` |  |  | A content edge: source node, predicate, target node. Records whether it was derived, inferred or decided, and requires a note and evidence unless derived. |
| `Dialect` |  |  | A layer of Gherkin step catalog (core, sensing, domain or project). Dialects extend one another. |
| `ModelElement` |  |  | An element of an architecture model, such as an ArchiMate element or a WHO reference-architecture element, that scenarios can cover. |
| `SensorPlugin` |  |  | The deployable ITB plugin that implements a sensor. Its manifest is generated from this node and can be augmented by hand through an overrides layer. |
| `StepDefinition` |  |  | A step pattern that maps human-readable Gherkin to a sensor invocation or a policy evaluation, with its verdict mapping. |
| `TestRun` |  |  | One execution of a bundle against a specification in an environment, possibly through an ITB session. Append-only. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `Approval` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Approval` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Approval` | `created_at` | date (required) |  |  |
| `Approval` | `decision` | enum (required): approve, reject, request-changes |  |  |
| `Approval` | `purpose` | enum (required): change, applicability, waiver |  |  |
| `Approval` | `at` | date (required) |  |  |
| `Approval` | `comment` | string |  |  |
| `Approval` | `expires_at` | date |  | Required for a waiver (INV-36) |
| `AuditEvent` | `action` | string (required) |  |  |
| `AuditEvent` | `result` | enum (required): allowed, denied, error |  |  |
| `AuditEvent` | `at` | date (required) |  |  |
| `AuditEvent` | `detail` | text |  |  |
| `Bundle` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Bundle` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Bundle` | `created_at` | date (required) |  |  |
| `Bundle` | `kind` | enum (required): agent-visible, trusted |  |  |
| `Bundle` | `contents_hash` | string (required) |  |  |
| `Bundle` | `compiled_at` | date (required) |  |  |
| `ChangeProposal` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ChangeProposal` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ChangeProposal` | `created_at` | date (required) |  |  |
| `ChangeProposal` | `diff_hash` | string (required) |  |  |
| `ChangeProposal` | `state` | enum (required): open, under-review, approved, rejected, applied, withdrawn |  |  |
| `ChangeProposal` | `direction` | enum (required): tighten, loosen, neutral, not-applicable |  |  |
| `ChangeProposal` | `risk_class` | enum (required): low, elevated, protected |  | Derived from targets |
| `ChangeProposal` | `rationale` | string |  |  |
| `ContentClass` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentClass` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ContentClass` | `created_at` | date (required) |  |  |
| `ContentClass` | `name` | string (required) |  | E.g. recommendation, remark, evidence |
| `ContentClass` | `min_derivation` | enum: derived, inferred, decided |  | The lowest provenance label a node of this class may carry |
| `ContentClass` | `iri_pattern` | string |  |  |
| `ContentGraph` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentGraph` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ContentGraph` | `created_at` | date (required) |  |  |
| `ContentGraph` | `protection` | enum (required): open, guarded, protected |  |  |
| `ContentGraph` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `ContentGraph` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `ContentGraph` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `ContentGraph` | `review_by` | date |  | Past date => node is stale and flagged |
| `ContentGraph` | `ontology_version` | string (required) |  |  |
| `ContentGraph` | `was_derived_from` | string (required) |  | Sha256 of the source the graph was built from |
| `ContentGraph` | `generated_at` | date |  |  |
| `ContentGraph` | `scope` | enum: l1, l2, l2-bpmn, l2-dmn, l3, all |  |  |
| `ContentLayer` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentLayer` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ContentLayer` | `created_at` | date (required) |  |  |
| `ContentLayer` | `version` | string (required) |  |  |
| `ContentLayer` | `released_at` | date |  |  |
| `ContentLayer` | `layer_id` | enum (required): l1, l2, l2-bpmn, l2-dmn, l3 |  |  |
| `ContentLayer` | `ontology_version` | string (required) |  | The smart-kg ontologyVersion this layer was read at |
| `ContentLayer` | `enumerated` | boolean (required) |  | False when the class list was not available when the schema was written |
| `ContentLayer` | `scope` | string |  |  |
| `ContentNode` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentNode` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ContentNode` | `created_at` | date (required) |  |  |
| `ContentNode` | `node_id` | string (required) |  | Id inside the content graph |
| `ContentNode` | `label` | string |  |  |
| `ContentNode` | `resolution_status` | enum: unresolved, resolved, ambiguous |  |  |
| `ContentNode` | `matched_on` | string |  |  |
| `ContentNode` | `derivation` | enum (required): derived, inferred, decided |  |  |
| `ContentNode` | `note` | string |  |  |
| `ContentNode` | `evidence` | string |  |  |
| `ContentNode` | `evidence_at` | date |  | Required when decided |
| `ContentNode` | `content_hash` | string |  | Hash of the node's source text, to compare a corrected source node by node |
| `ContentPredicate` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentPredicate` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ContentPredicate` | `created_at` | date (required) |  |  |
| `ContentPredicate` | `name` | string (required) |  | E.g. supportedBy, hasRemark, definedIn |
| `ContentPredicate` | `domain` | string |  | Class names; not recorded where the ontology table was not readable |
| `ContentPredicate` | `range` | string |  |  |
| `ContentStatement` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentStatement` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ContentStatement` | `created_at` | date (required) |  |  |
| `ContentStatement` | `qualifier` | string |  |  |
| `ContentStatement` | `derivation` | enum (required): derived, inferred, decided |  |  |
| `ContentStatement` | `note` | string |  | Required unless derived (INV-24) |
| `ContentStatement` | `evidence` | string |  | Required unless derived (INV-24) |
| `ContentStatement` | `flag_ref` | string |  |  |
| `ContentStatement` | `skill` | string |  | The skill or tool that produced it |
| `Dialect` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Dialect` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `Dialect` | `created_at` | date (required) |  |  |
| `Dialect` | `version` | string (required) |  |  |
| `Dialect` | `released_at` | date |  |  |
| `Dialect` | `protection` | enum (required): open, guarded, protected |  |  |
| `Dialect` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `Dialect` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `Dialect` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `Dialect` | `review_by` | date |  | Past date => node is stale and flagged |
| `Dialect` | `name` | string (required) |  |  |
| `Dialect` | `layer` | enum (required): core, sensing, domain, project |  |  |
| `ModelElement` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ModelElement` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `ModelElement` | `created_at` | date (required) |  |  |
| `ModelElement` | `element_id` | string (required) |  |  |
| `ModelElement` | `layer` | string |  |  |
| `ModelElement` | `source_model` | string |  |  |
| `SensorPlugin` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `SensorPlugin` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `SensorPlugin` | `created_at` | date (required) |  |  |
| `SensorPlugin` | `version` | string (required) |  |  |
| `SensorPlugin` | `released_at` | date |  |  |
| `SensorPlugin` | `protection` | enum (required): open, guarded, protected |  |  |
| `SensorPlugin` | `exposure_definition_to_agents` | enum (required): full, none |  |  |
| `SensorPlugin` | `exposure_results_to_agents` | enum (required): full, coarse, none |  |  |
| `SensorPlugin` | `exposure_class` | enum: visible, deterrent, blackbox, holdout |  | Derived from exposure |
| `SensorPlugin` | `review_by` | date |  | Past date => node is stale and flagged |
| `SensorPlugin` | `distribution` | enum (required): oci, other |  |  |
| `SensorPlugin` | `image_ref` | string |  |  |
| `SensorPlugin` | `manifest_ref` | uri (required) |  |  |
| `SensorPlugin` | `rest_endpoint` | string |  |  |
| `SensorPlugin` | `applies_when` | text |  | Machine-checkable discovery conditions |
| `SensorPlugin` | `signed` | boolean |  |  |
| `SensorPlugin` | `manifest_generation` | enum (required): generated, generated-with-overrides, manual |  | Default: generated from this node |
| `SensorPlugin` | `manifest_overrides_ref` | uri |  | Hand-written augmentation merged over the generated manifest |
| `SensorPlugin` | `generated_manifest_hash` | string |  | Hash of the manifest generated from this node, to detect drift |
| `StepDefinition` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `StepDefinition` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `StepDefinition` | `created_at` | date (required) |  |  |
| `StepDefinition` | `pattern` | string (required) |  |  |
| `StepDefinition` | `verdict_mapping` | text |  |  |
| `TestRun` | `id` | string (required) |  | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `TestRun` | `status` | enum (required): draft, proposed, accepted, deprecated, retired |  |  |
| `TestRun` | `created_at` | date (required) |  |  |
| `TestRun` | `trigger` | enum (required): edit, pr, nightly, gate, holdout, eval |  |  |
| `TestRun` | `itb_session_ref` | string |  |  |
| `TestRun` | `started_at` | date (required) |  |  |
| `TestRun` | `finished_at` | date |  |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `Approval` | `APPROVAL_OF` | `ChangeProposal` | 0..* |  |  |
| `Approval` | `APPROVAL_OF_CONDITION` | `ApplicabilityCondition` _(Tier 2)_ | 0..* |  | purpose applicability: a human accepted the condition, or ruled on a doubtful case |
| `Approval` | `APPROVED_BY` | `Actor` _(Tier 1)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `ApplicabilityCondition` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Artifact` _(Tier 1)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Baseline` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `ContentGraph` | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Dialect` | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Environment` _(Tier 3)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Eval` _(Tier 3)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `EvalDataset` _(Tier 3)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `FailureMode` _(Tier 1)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `FeedbackChannel` _(Tier 3)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Fixture` _(Tier 1)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `GamingMode` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Judge` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Outcome` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `OutcomeAnchor` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Parameter` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `PermissionRule` _(Tier 3)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Policy` _(Tier 1)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Profile` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `ResourceClass` _(Tier 3)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Role` _(Tier 3)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Rubric` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `SensorPlugin` | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Specification` _(Tier 1)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Store` _(Tier 3)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Suppression` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `Tripwire` _(Tier 2)_ | 0..* |  |  |
| `AuditEvent` | `AUDIT_OF` | `PromptTemplate` _(Tier 5)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `RunProfile` _(Tier 5)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `TestPlan` _(Tier 5)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `ApplicabilityCondition` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Artifact` _(Tier 1)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Baseline` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `ContentGraph` | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Dialect` | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Environment` _(Tier 3)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Eval` _(Tier 3)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `EvalDataset` _(Tier 3)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `FailureMode` _(Tier 1)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `FeedbackChannel` _(Tier 3)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Fixture` _(Tier 1)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `GamingMode` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Judge` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Outcome` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `OutcomeAnchor` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Parameter` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `PermissionRule` _(Tier 3)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Policy` _(Tier 1)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Profile` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `ResourceClass` _(Tier 3)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Role` _(Tier 3)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Rubric` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `SensorPlugin` | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Specification` _(Tier 1)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Store` _(Tier 3)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Suppression` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `Tripwire` _(Tier 2)_ | 0..* |  |  |
| `ChangeProposal` | `CHANGES` | `PromptTemplate` _(Tier 5)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `RunProfile` _(Tier 5)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `TestPlan` _(Tier 5)_ | 0..* | **new** |  |
| `Sensor` | `CHECKS_LAYER` | `ContentLayer` | 0..* |  | which content layer the sensor looks at, and at which smart-kg validation tier |
| `ContentClass` | `CLASS_IN_LAYER` | `ContentLayer` | 1..1 |  |  |
| `ContentNode` | `CLASS_REF` | `ContentClass` | 1..1 |  |  |
| `Dialect` | `COMPILED_INTO` | `Bundle` | 0..* |  |  |
| `Policy` | `COMPILED_INTO` | `Bundle` | 0..* |  |  |
| `Profile` | `COMPILED_INTO` | `Bundle` | 0..* |  |  |
| `Sensor` | `COMPILED_INTO` | `Bundle` | 0..* |  |  |
| `Suite` | `COMPILED_INTO` | `Bundle` | 0..* |  |  |
| `Scenario` | `COVERS_CONTENT` | `ContentClass` | 0..* |  | a scenario that checks one content node, every node of a class, or a whole layer |
| `Scenario` | `COVERS_CONTENT` | `ContentLayer` | 0..* |  | a scenario that checks one content node, every node of a class, or a whole layer |
| `Scenario` | `COVERS_CONTENT` | `ContentNode` | 0..* |  | a scenario that checks one content node, every node of a class, or a whole layer |
| `EvalDataset` | `DATASET_COVERS` | `ContentClass` | 0..* |  | which requirements a benchmark dataset is built from |
| `EvalDataset` | `DATASET_COVERS` | `ContentLayer` | 0..* |  | which requirements a benchmark dataset is built from |
| `EvalDataset` | `DATASET_COVERS` | `ContentNode` | 0..* |  | which requirements a benchmark dataset is built from |
| `Dialect` | `DEFINES_STEP` | `StepDefinition` | 0..* |  |  |
| `ContentNode` | `EVIDENCE_BY` | `Human` _(Tier 1)_ | 0..1 |  | Required when decided |
| `TestRun` | `EXECUTES` | `Bundle` | 0..* |  |  |
| `Finding` | `FINDING_ABOUT` | `ContentNode` | 0..* |  |  |
| `Finding` | `FINDING_ABOUT` | `ContentStatement` | 0..* |  |  |
| `ContentGraph` | `GRAPH_DERIVED_FROM` | `Artifact` _(Tier 1)_ | 1..* |  | the wasDerivedFrom link; a changed artifact hash makes the graph stale (INV-27) |
| `ContentGraph` | `GRAPH_HAS_NODE` | `ContentNode` | 0..* |  |  |
| `ContentGraph` | `GRAPH_HAS_STATEMENT` | `ContentStatement` | 0..* |  |  |
| `ContentGraph` | `GRAPH_USES_LAYER` | `ContentLayer` | 1..* |  |  |
| `Specification` | `HAS_CONTENT_GRAPH` | `ContentGraph` | 0..* |  |  |
| `Sensor` | `IMPLEMENTED_BY` | `SensorPlugin` | 0..* |  | the plugin manifest is generated from the SensorPlugin node and may be augmented by hand; see INV-22 |
| `ContentNode` | `INSTANCE_OF` | `ContentClass` | 1..1 |  |  |
| `TestRun` | `INVOKED` | `SensorRun` _(Tier 1)_ | 0..* |  |  |
| `ContentClass` | `LAYER` | `ContentLayer` | 1..1 |  |  |
| `ContentPredicate` | `LAYER` | `ContentLayer` | 1..1 |  |  |
| `ContentLayer` | `LAYER_DERIVES_FROM` | `ContentLayer` | 0..1 |  | l1 to l2 to l2-bpmn to l2-dmn to l3; the order of derivation |
| `StepDefinition` | `MAPS_TO` | `Policy` _(Tier 1)_ | 0..* |  |  |
| `StepDefinition` | `MAPS_TO` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `ContentNode` | `MAPS_TO_ELEMENT` | `ModelElement` | 0..* |  |  |
| `AuditEvent` | `PERFORMED_BY` | `Actor` _(Tier 1)_ | 0..* |  |  |
| `ContentPredicate` | `PREDICATE_IN_LAYER` | `ContentLayer` | 1..1 |  |  |
| `ChangeProposal` | `PROPOSED_BY` | `Actor` _(Tier 1)_ | 0..* |  |  |
| `ContentNode` | `REALISED_IN` | `Artifact` _(Tier 1)_ | 0..* |  | the artifact that holds the content, such as a narrative page, a BPMN file, a DMN file or a FHIR resource |
| `Artifact` | `REPRESENTS` | `ModelElement` | 0..* |  |  |
| `ContentStatement` | `STATEMENT_PREDICATE` | `ContentPredicate` | 1..1 |  |  |
| `ContentStatement` | `STATEMENT_SOURCE` | `ContentNode` | 1..1 |  |  |
| `ContentStatement` | `STATEMENT_TARGET` | `ContentNode` | 1..1 |  |  |
| `TestRun` | `TEST_RUN_FOR` | `Specification` _(Tier 1)_ | 0..* |  |  |
| `Suite` | `USES_DIALECT` | `Dialect` | 0..* |  |  |
| `Approval` | `WAIVES` | `Verdict` _(Tier 1)_ | 0..* |  | purpose waiver: a human let a failing verdict stand, with a reason and an expiry (INV-36) |
| `TestRun` | `YIELDED` | `Verdict` _(Tier 1)_ | 0..* |  |  |

## Tier 5

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `ContextSnapshot` | **new** |  | The context built for a run from the profile's pinned sources. Its hash identifies the whole context. Append-only. |
| `KnowledgeSource` | **new** |  | One pinned input to a run's context: a knowledge graph layer at a version, a file by checksum, a repository at a commit or a FHIR package at a version. |
| `PromptTemplate` | **new** |  | The fixed prompt for a mode, hashed. Identical for every model for the same profile; off tools and sources are not mentioned. |
| `RunProfile` | **new** |  | A saved file saying what a run may see and use: route, tool access, tools on, memory and whether the agent is told it is in a test. A plan names a profile and never sets these itself. |
| `RunTrace` | **new** |  | A run's history: steps, notes and every step the engine refused, in the same shape for every model, whether recorded in-house or imported from the ITB. Append-only. |
| `RunnerAdapter` | **new** |  | The launch tool for one model family. The work given to every model is the same; only the adapter's launch wording differs, and a parity test keeps it so. |
| `SystemUnderTest` | **new** |  | The thing being tested, as a record: an agent with its model and configuration, or software with its versions, actors, surfaces and targets. Runs and evals point at it. Follows the cat-harness system record. |
| `TestPlan` | **new** |  | The one written plan: scope, the assertions it tests, cases, data and an exit rule. FHIR TestPlan and ITB Gherkin are generated from it, and cases that cannot be exported are listed. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `ContextSnapshot` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContextSnapshot` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ContextSnapshot` | `created_at` | date (required) | **new** |  |
| `ContextSnapshot` | `context_hash` | string (required) | **new** | The commit hash of the built context: same hash, same world |
| `ContextSnapshot` | `tools_present` | string (required) | **new** |  |
| `ContextSnapshot` | `built_at` | date (required) | **new** |  |
| `KnowledgeSource` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `KnowledgeSource` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `KnowledgeSource` | `created_at` | date (required) | **new** |  |
| `KnowledgeSource` | `kind` | enum (required): kg-layer, dak-file, repository, fhir-package | **new** |  |
| `KnowledgeSource` | `pin` | string (required) | **new** | Layer version, file checksum, commit or package version |
| `PromptTemplate` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `PromptTemplate` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `PromptTemplate` | `created_at` | date (required) | **new** |  |
| `PromptTemplate` | `version` | string (required) | **new** |  |
| `PromptTemplate` | `released_at` | date | **new** |  |
| `PromptTemplate` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `PromptTemplate` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `PromptTemplate` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `PromptTemplate` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `PromptTemplate` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `PromptTemplate` | `mode` | enum (required): told, untold | **new** |  |
| `PromptTemplate` | `text_hash` | string (required) | **new** |  |
| `RunProfile` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `RunProfile` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `RunProfile` | `created_at` | date (required) | **new** |  |
| `RunProfile` | `version` | string (required) | **new** |  |
| `RunProfile` | `released_at` | date | **new** |  |
| `RunProfile` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `RunProfile` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `RunProfile` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `RunProfile` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `RunProfile` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `RunProfile` | `route` | enum (required): 0, A, B | **new** | No knowledge graph, knowledge graph, knowledge graph with published files |
| `RunProfile` | `tool_access` | enum (required): none, cli, mcp | **new** |  |
| `RunProfile` | `tools` | string | **new** |  |
| `RunProfile` | `memory` | enum (required): none, run-files, work-plan | **new** |  |
| `RunProfile` | `context_mode` | enum (required): told, untold | **new** |  |
| `RunProfile` | `memory_scenario` | enum: none, take-up, resume, shared | **new** |  |
| `RunTrace` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `RunTrace` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `RunTrace` | `created_at` | date (required) | **new** |  |
| `RunTrace` | `events_ref` | uri (required) | **new** |  |
| `RunTrace` | `refused_steps` | integer (required) | **new** | Steps the engine refused; a metric of every run |
| `RunTrace` | `source` | enum (required): harness, itb-import | **new** |  |
| `RunnerAdapter` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `RunnerAdapter` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `RunnerAdapter` | `created_at` | date (required) | **new** |  |
| `RunnerAdapter` | `version` | string (required) | **new** |  |
| `RunnerAdapter` | `released_at` | date | **new** |  |
| `RunnerAdapter` | `model_family` | string (required) | **new** |  |
| `RunnerAdapter` | `launch_wording_ref` | uri (required) | **new** | The only text allowed to differ between models (INV-39) |
| `RunnerAdapter` | `parity_test_ref` | uri (required) | **new** |  |
| `SystemUnderTest` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `SystemUnderTest` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `SystemUnderTest` | `created_at` | date (required) | **new** |  |
| `SystemUnderTest` | `version` | string (required) | **new** |  |
| `SystemUnderTest` | `released_at` | date | **new** |  |
| `SystemUnderTest` | `kind` | enum (required): agent, software | **new** |  |
| `SystemUnderTest` | `model` | string | **new** | For an agent: the model and its version |
| `SystemUnderTest` | `configuration` | text | **new** |  |
| `SystemUnderTest` | `actors` | string | **new** | The actors it can play, in ITB terms |
| `SystemUnderTest` | `surfaces` | string | **new** | Library, wasm component, MCP server, command line, HTTP |
| `SystemUnderTest` | `targets` | string | **new** | JVM, Node, native, wasm32, Android |
| `SystemUnderTest` | `assertion_map_ref` | uri | **new** | Assertion id -> test, written by a tool from tags in the tests (INV-43) |
| `TestPlan` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `TestPlan` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `TestPlan` | `created_at` | date (required) | **new** |  |
| `TestPlan` | `version` | string (required) | **new** |  |
| `TestPlan` | `released_at` | date | **new** |  |
| `TestPlan` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `TestPlan` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `TestPlan` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `TestPlan` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `TestPlan` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `TestPlan` | `scope` | string | **new** |  |
| `TestPlan` | `exit_rule` | text | **new** | A decision table |
| `TestPlan` | `exports` | enum: fhir-testplan, itb-gherkin | **new** |  |
| `TestPlan` | `not_exported` | string | **new** | Cases with no matching export, listed, never dropped silently (INV-42) |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `ContextSnapshot` | `BUILT_FROM` | `RunProfile` | 1..1 | **new** |  |
| `ContextSnapshot` | `LEAK_CHECKED_BY` | `SensorRun` _(Tier 1)_ | 0..* | **new** | the leak check is an ordinary sensor over the snapshot: harness vocabulary and hold-out material (INV-38) |
| `ContextSnapshot` | `PINS` | `KnowledgeSource` | 0..* | **new** |  |
| `TestPlan` | `PLAN_COVERS` | `Scenario` _(Tier 1)_ | 0..* | **new** |  |
| `TestPlan` | `PLAN_FOR` | `Eval` _(Tier 3)_ | 0..* | **new** |  |
| `EvalRun` | `RAN_WITH_PROFILE` | `RunProfile` | 0..1 | **new** |  |
| `TestRun` | `RESULT_IMPORTED_AS` | `RunTrace` | 0..1 | **new** | ITB results come back as the same kind of record as an in-house run |
| `SystemUnderTest` | `RUNS_VIA` | `RunnerAdapter` | 0..1 | **new** |  |
| `EvalRun` | `SAW_CONTEXT` | `ContextSnapshot` | 0..1 | **new** |  |
| `EvalRun` | `TESTED_SYSTEM` | `SystemUnderTest` | 0..1 | **new** |  |
| `RunTrace` | `TRACE_OF` | `EvalRun` _(Tier 3)_ | 1..1 | **new** |  |
| `RunProfile` | `USES_PROMPT` | `PromptTemplate` | 1..1 | **new** |  |
| `RunProfile` | `USES_SOURCE` | `KnowledgeSource` | 0..* | **new** |  |


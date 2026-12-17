# The eval KG: tables

Generated 2026-12-17 12:44 UTC by tools/bin/build-site.mjs from schema/schema.json.

## Summary

Compared: eval-kg/tier-3 → eval-kg/tier-4.

| Tier | Classes | new | changed | removed | Links | new | changed | removed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tier 1 | 16 | 0 | 0 | 0 | 178 | 36 | 0 | 0 |
| Tier 2 | 11 | 0 | 0 | 0 | 16 | 0 | 0 | 0 |
| Tier 3 | 9 | 0 | 0 | 0 | 90 | 9 | 0 | 0 |
| Tier 4 | 15 | 15 | 0 | 0 | 106 | 106 | 0 | 0 |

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
| `Scenario` | `COVERS` | `ModelElement` _(Tier 4)_ | 0..* | **new** |  |
| `Actor` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ApplicabilityCondition` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Artifact` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ArtifactType` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Baseline` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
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
| `SensorRun` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Specification` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Store` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Suite` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Suppression` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Tripwire` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Verdict` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Approval` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Bundle` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ChangeProposal` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ContentClass` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ContentGraph` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ContentLayer` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ContentNode` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ContentPredicate` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ContentStatement` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Dialect` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ModelElement` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `SensorPlugin` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `StepDefinition` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `TestRun` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Artifact` | `DERIVED_FROM` | `Artifact` | 0..* |  | provenance of generated or rewritten content |
| `Sensor` | `DETECTS` | `FailureMode` | 1..* |  |  |
| `Policy` | `EXTENDS` | `Policy` | 0..* |  | acyclic |
| `Profile` | `EXTENDS` | `Profile` _(Tier 2)_ | 0..* |  | acyclic |
| `Dialect` | `EXTENDS` | `Dialect` _(Tier 4)_ | 0..* | **new** | acyclic |
| `Finding` | `FINDING_ON` | `Artifact` | 0..* |  |  |
| `Specification` | `GOVERNED_BY` | `Policy` | 0..* |  |  |
| `Suite` | `HAS_FEATURE` | `Feature` | 0..* |  |  |
| `Feature` | `HAS_SCENARIO` | `Scenario` | 0..* |  |  |
| `Artifact` | `HAS_TYPE` | `ArtifactType` | 1..1 |  |  |
| `Policy` | `INCLUDES` | `Sensor` | 1..* |  |  |
| `ApplicabilityCondition` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Artifact` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Baseline` | `OWNED_BY` | `Human` | 1..1 |  |  |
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
| `Specification` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Store` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Suite` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Suppression` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Tripwire` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `ContentGraph` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Dialect` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `SensorPlugin` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `ApplicabilityCondition` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Artifact` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Baseline` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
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
| `Specification` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Store` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Suite` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Suppression` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Tripwire` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `ContentGraph` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Dialect` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `SensorPlugin` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Sensor` | `PAIRS_WITH` | `Sensor` | 0..* |  | symmetric; the two sensors pull in opposite directions |
| `SensorRun` | `PRODUCED` | `Finding` | 0..* |  |  |
| `SensorRun` | `RAN_ON` | `Artifact` | 0..* |  |  |
| `SensorRun` | `RUN_OF` | `Sensor` | 0..* |  |  |
| `Actor` | `SUPERSEDES` | `Actor` | 0..* |  | materialised from facets.common.supersedes |
| `ApplicabilityCondition` | `SUPERSEDES` | `ApplicabilityCondition` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Artifact` | `SUPERSEDES` | `Artifact` | 0..* |  | materialised from facets.common.supersedes |
| `ArtifactType` | `SUPERSEDES` | `ArtifactType` | 0..* |  | materialised from facets.common.supersedes |
| `Baseline` | `SUPERSEDES` | `Baseline` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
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
| `SensorRun` | `SUPERSEDES` | `SensorRun` | 0..* |  | materialised from facets.common.supersedes |
| `Specification` | `SUPERSEDES` | `Specification` | 0..* |  | materialised from facets.common.supersedes |
| `Store` | `SUPERSEDES` | `Store` _(Tier 3)_ | 0..* |  | materialised from facets.common.supersedes |
| `Suite` | `SUPERSEDES` | `Suite` | 0..* |  | materialised from facets.common.supersedes |
| `Suppression` | `SUPERSEDES` | `Suppression` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Tripwire` | `SUPERSEDES` | `Tripwire` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Verdict` | `SUPERSEDES` | `Verdict` | 0..* |  | materialised from facets.common.supersedes |
| `Approval` | `SUPERSEDES` | `Approval` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Bundle` | `SUPERSEDES` | `Bundle` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `ChangeProposal` | `SUPERSEDES` | `ChangeProposal` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `ContentClass` | `SUPERSEDES` | `ContentClass` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `ContentGraph` | `SUPERSEDES` | `ContentGraph` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `ContentLayer` | `SUPERSEDES` | `ContentLayer` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `ContentNode` | `SUPERSEDES` | `ContentNode` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `ContentPredicate` | `SUPERSEDES` | `ContentPredicate` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `ContentStatement` | `SUPERSEDES` | `ContentStatement` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Dialect` | `SUPERSEDES` | `Dialect` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `ModelElement` | `SUPERSEDES` | `ModelElement` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `SensorPlugin` | `SUPERSEDES` | `SensorPlugin` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `StepDefinition` | `SUPERSEDES` | `StepDefinition` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `TestRun` | `SUPERSEDES` | `TestRun` _(Tier 4)_ | 0..* | **new** | materialised from facets.common.supersedes |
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
| `EvalRun` | `EVALUATED` | `Policy` _(Tier 1)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Tripwire` _(Tier 2)_ | 0..* |  |  |
| `EvalRun` | `EVALUATED` | `Dialect` _(Tier 4)_ | 0..* | **new** |  |
| `EvalRun` | `EVAL_RUN_OF` | `Eval` | 0..* |  |  |
| `SensorRun` | `EXECUTED_IN` | `Environment` | 0..* |  |  |
| `TestRun` | `EXECUTED_IN` | `Environment` | 0..* | **new** |  |
| `FeedbackChannel` | `FEEDBACK_FROM` | `Eval` | 0..* |  |  |
| `FeedbackChannel` | `FEEDBACK_FROM` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `FeedbackChannel` | `FEEDBACK_FROM` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `FeedbackChannel` | `FEEDBACK_TO` | `Agent` _(Tier 1)_ | 0..* |  |  |
| `Actor` | `HAS_ROLE` | `Role` | 0..* |  |  |
| `Store` | `HOLDS` | `ApplicabilityCondition` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Artifact` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Baseline` _(Tier 2)_ | 0..* |  |  |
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
| `Store` | `HOLDS` | `Specification` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Store` | 0..* |  |  |
| `Store` | `HOLDS` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Suppression` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `Tripwire` _(Tier 2)_ | 0..* |  |  |
| `Store` | `HOLDS` | `ContentGraph` _(Tier 4)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Dialect` _(Tier 4)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `SensorPlugin` _(Tier 4)_ | 0..* | **new** |  |
| `Eval` | `IMPLEMENTED_AS` | `Suite` _(Tier 1)_ | 0..* |  | a deterministic eval run as ITB test scripts. The eval is the purpose, the suite is the mechanism; see INV-32 |
| `ApplicabilityCondition` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Artifact` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Baseline` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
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
| `Specification` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Store` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Suite` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Suppression` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `Tripwire` | `IN_CLASS` | `ResourceClass` | 0..* |  | materialised from ResourceClass.selector |
| `ContentGraph` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Dialect` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `SensorPlugin` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Eval` | `RELIES_ON` | `Sensor` _(Tier 1)_ | 0..* |  | the sensors an agent-eval uses to score; each needs a recent passing sensor-eval (INV-30) |
| `PermissionRule` | `RULE_FOR` | `Agent` _(Tier 1)_ | 0..* |  |  |
| `PermissionRule` | `RULE_FOR` | `Role` | 0..* |  |  |
| `PermissionRule` | `RULE_ON` | `ResourceClass` | 0..* |  |  |
| `Agent` | `RUNS_IN` | `Environment` | 1..1 |  |  |
| `Eval` | `TARGETS` | `Agent` _(Tier 1)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Policy` _(Tier 1)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Sensor` _(Tier 1)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Suite` _(Tier 1)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Tripwire` _(Tier 2)_ | 0..* |  |  |
| `Eval` | `TARGETS` | `Dialect` _(Tier 4)_ | 0..* | **new** |  |
| `Eval` | `USES_DATASET` | `EvalDataset` | 0..* |  |  |
| `Tripwire` | `WATCHES` | `ResourceClass` | 0..* |  |  |

## Tier 4

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `Approval` | **new** |  | A decision on a change proposal by an actor. Where a rule requires it, the approver is a human and is not the proposer. |
| `AuditEvent` | **new** |  | An append-only record of an action and its result: who did it, and on what. |
| `Bundle` | **new** |  | Compiled output built from the same sources in two kinds: agent-visible and trusted. The agent only ever receives the first. |
| `ChangeProposal` | **new** |  | A proposed change to governed nodes, with its direction (tighten or loosen) and a risk class derived from what it touches. |
| `ContentClass` | **new** |  | A node class of the content ontology, such as recommendation, remark or evidence at l1, or decision-support-logic at l2. Content nodes are instances of a class. |
| `ContentGraph` | **new** |  | A smart-kg graph document for one specification at one ontology version, with a hash of the source it was derived from. The harness references it; it does not copy it. |
| `ContentLayer` | **new** |  | One layer of the smart-kg content ontology: l1 narrative, l2 operational, l2-bpmn, l2-dmn or l3 computable. Carries the ontology version and whether its classes are enumerated here. |
| `ContentNode` | **new** |  | A node in a content graph, such as a recommendation or a decision table rule, with its class, resolution status and how it was derived. The harness keeps only the nodes that tests, findings or changes point at. |
| `ContentPredicate` | **new** |  | An edge predicate of the content ontology, such as supportedBy or hasRemark at l1, or implementedBy between layers. Statements use exactly one predicate. |
| `ContentStatement` | **new** |  | A content edge: source node, predicate, target node. Records whether it was derived, inferred or decided, and requires a note and evidence unless derived. |
| `Dialect` | **new** |  | A layer of Gherkin step catalog (core, sensing, domain or project). Dialects extend one another. |
| `ModelElement` | **new** |  | An element of an architecture model, such as an ArchiMate element or a WHO reference-architecture element, that scenarios can cover. |
| `SensorPlugin` | **new** |  | The deployable ITB plugin that implements a sensor. Its manifest is generated from this node and can be augmented by hand through an overrides layer. |
| `StepDefinition` | **new** |  | A step pattern that maps human-readable Gherkin to a sensor invocation or a policy evaluation, with its verdict mapping. |
| `TestRun` | **new** |  | One execution of a bundle against a specification in an environment, possibly through an ITB session. Append-only. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `Approval` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Approval` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Approval` | `created_at` | date (required) | **new** |  |
| `Approval` | `decision` | enum (required): approve, reject, request-changes | **new** |  |
| `Approval` | `purpose` | enum (required): change, applicability, waiver | **new** |  |
| `Approval` | `at` | date (required) | **new** |  |
| `Approval` | `comment` | string | **new** |  |
| `Approval` | `expires_at` | date | **new** | Required for a waiver (INV-36) |
| `AuditEvent` | `action` | string (required) | **new** |  |
| `AuditEvent` | `result` | enum (required): allowed, denied, error | **new** |  |
| `AuditEvent` | `at` | date (required) | **new** |  |
| `AuditEvent` | `detail` | text | **new** |  |
| `Bundle` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Bundle` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Bundle` | `created_at` | date (required) | **new** |  |
| `Bundle` | `kind` | enum (required): agent-visible, trusted | **new** |  |
| `Bundle` | `contents_hash` | string (required) | **new** |  |
| `Bundle` | `compiled_at` | date (required) | **new** |  |
| `ChangeProposal` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ChangeProposal` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ChangeProposal` | `created_at` | date (required) | **new** |  |
| `ChangeProposal` | `diff_hash` | string (required) | **new** |  |
| `ChangeProposal` | `state` | enum (required): open, under-review, approved, rejected, applied, withdrawn | **new** |  |
| `ChangeProposal` | `direction` | enum (required): tighten, loosen, neutral, not-applicable | **new** |  |
| `ChangeProposal` | `risk_class` | enum (required): low, elevated, protected | **new** | Derived from targets |
| `ChangeProposal` | `rationale` | string | **new** |  |
| `ContentClass` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentClass` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ContentClass` | `created_at` | date (required) | **new** |  |
| `ContentClass` | `name` | string (required) | **new** | E.g. recommendation, remark, evidence |
| `ContentClass` | `min_derivation` | enum: derived, inferred, decided | **new** | The lowest provenance label a node of this class may carry |
| `ContentClass` | `iri_pattern` | string | **new** |  |
| `ContentGraph` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentGraph` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ContentGraph` | `created_at` | date (required) | **new** |  |
| `ContentGraph` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `ContentGraph` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `ContentGraph` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `ContentGraph` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `ContentGraph` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `ContentGraph` | `ontology_version` | string (required) | **new** |  |
| `ContentGraph` | `was_derived_from` | string (required) | **new** | Sha256 of the source the graph was built from |
| `ContentGraph` | `generated_at` | date | **new** |  |
| `ContentGraph` | `scope` | enum: l1, l2, l2-bpmn, l2-dmn, l3, all | **new** |  |
| `ContentLayer` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentLayer` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ContentLayer` | `created_at` | date (required) | **new** |  |
| `ContentLayer` | `version` | string (required) | **new** |  |
| `ContentLayer` | `released_at` | date | **new** |  |
| `ContentLayer` | `layer_id` | enum (required): l1, l2, l2-bpmn, l2-dmn, l3 | **new** |  |
| `ContentLayer` | `ontology_version` | string (required) | **new** | The smart-kg ontologyVersion this layer was read at |
| `ContentLayer` | `enumerated` | boolean (required) | **new** | False when the class list was not available when the schema was written |
| `ContentLayer` | `scope` | string | **new** |  |
| `ContentNode` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentNode` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ContentNode` | `created_at` | date (required) | **new** |  |
| `ContentNode` | `node_id` | string (required) | **new** | Id inside the content graph |
| `ContentNode` | `label` | string | **new** |  |
| `ContentNode` | `resolution_status` | enum: unresolved, resolved, ambiguous | **new** |  |
| `ContentNode` | `matched_on` | string | **new** |  |
| `ContentNode` | `derivation` | enum (required): derived, inferred, decided | **new** |  |
| `ContentNode` | `note` | string | **new** |  |
| `ContentNode` | `evidence` | string | **new** |  |
| `ContentNode` | `evidence_at` | date | **new** | Required when decided |
| `ContentNode` | `content_hash` | string | **new** | Hash of the node's source text, to compare a corrected source node by node |
| `ContentPredicate` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentPredicate` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ContentPredicate` | `created_at` | date (required) | **new** |  |
| `ContentPredicate` | `name` | string (required) | **new** | E.g. supportedBy, hasRemark, definedIn |
| `ContentPredicate` | `domain` | string | **new** | Class names; not recorded where the ontology table was not readable |
| `ContentPredicate` | `range` | string | **new** |  |
| `ContentStatement` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ContentStatement` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ContentStatement` | `created_at` | date (required) | **new** |  |
| `ContentStatement` | `qualifier` | string | **new** |  |
| `ContentStatement` | `derivation` | enum (required): derived, inferred, decided | **new** |  |
| `ContentStatement` | `note` | string | **new** | Required unless derived (INV-24) |
| `ContentStatement` | `evidence` | string | **new** | Required unless derived (INV-24) |
| `ContentStatement` | `flag_ref` | string | **new** |  |
| `ContentStatement` | `skill` | string | **new** | The skill or tool that produced it |
| `Dialect` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Dialect` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Dialect` | `created_at` | date (required) | **new** |  |
| `Dialect` | `version` | string (required) | **new** |  |
| `Dialect` | `released_at` | date | **new** |  |
| `Dialect` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Dialect` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Dialect` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Dialect` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Dialect` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Dialect` | `name` | string (required) | **new** |  |
| `Dialect` | `layer` | enum (required): core, sensing, domain, project | **new** |  |
| `ModelElement` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ModelElement` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ModelElement` | `created_at` | date (required) | **new** |  |
| `ModelElement` | `element_id` | string (required) | **new** |  |
| `ModelElement` | `layer` | string | **new** |  |
| `ModelElement` | `source_model` | string | **new** |  |
| `SensorPlugin` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `SensorPlugin` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `SensorPlugin` | `created_at` | date (required) | **new** |  |
| `SensorPlugin` | `version` | string (required) | **new** |  |
| `SensorPlugin` | `released_at` | date | **new** |  |
| `SensorPlugin` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `SensorPlugin` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `SensorPlugin` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `SensorPlugin` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `SensorPlugin` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `SensorPlugin` | `distribution` | enum (required): oci, other | **new** |  |
| `SensorPlugin` | `image_ref` | string | **new** |  |
| `SensorPlugin` | `manifest_ref` | uri (required) | **new** |  |
| `SensorPlugin` | `rest_endpoint` | string | **new** |  |
| `SensorPlugin` | `applies_when` | text | **new** | Machine-checkable discovery conditions |
| `SensorPlugin` | `signed` | boolean | **new** |  |
| `SensorPlugin` | `manifest_generation` | enum (required): generated, generated-with-overrides, manual | **new** | Default: generated from this node |
| `SensorPlugin` | `manifest_overrides_ref` | uri | **new** | Hand-written augmentation merged over the generated manifest |
| `SensorPlugin` | `generated_manifest_hash` | string | **new** | Hash of the manifest generated from this node, to detect drift |
| `StepDefinition` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `StepDefinition` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `StepDefinition` | `created_at` | date (required) | **new** |  |
| `StepDefinition` | `pattern` | string (required) | **new** |  |
| `StepDefinition` | `verdict_mapping` | text | **new** |  |
| `TestRun` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `TestRun` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `TestRun` | `created_at` | date (required) | **new** |  |
| `TestRun` | `trigger` | enum (required): edit, pr, nightly, gate, holdout, eval | **new** |  |
| `TestRun` | `itb_session_ref` | string | **new** |  |
| `TestRun` | `started_at` | date (required) | **new** |  |
| `TestRun` | `finished_at` | date | **new** |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `Approval` | `APPROVAL_OF` | `ChangeProposal` | 0..* | **new** |  |
| `Approval` | `APPROVAL_OF_CONDITION` | `ApplicabilityCondition` _(Tier 2)_ | 0..* | **new** | purpose applicability: a human accepted the condition, or ruled on a doubtful case |
| `Approval` | `APPROVED_BY` | `Actor` _(Tier 1)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `ApplicabilityCondition` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Artifact` _(Tier 1)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Baseline` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `ContentGraph` | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Dialect` | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Environment` _(Tier 3)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Eval` _(Tier 3)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `EvalDataset` _(Tier 3)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `FailureMode` _(Tier 1)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `FeedbackChannel` _(Tier 3)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Fixture` _(Tier 1)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `GamingMode` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Judge` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Outcome` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `OutcomeAnchor` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Parameter` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `PermissionRule` _(Tier 3)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Policy` _(Tier 1)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Profile` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `ResourceClass` _(Tier 3)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Role` _(Tier 3)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Rubric` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Sensor` _(Tier 1)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `SensorPlugin` | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Specification` _(Tier 1)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Store` _(Tier 3)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Suite` _(Tier 1)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Suppression` _(Tier 2)_ | 0..* | **new** |  |
| `AuditEvent` | `AUDIT_OF` | `Tripwire` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `ApplicabilityCondition` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Artifact` _(Tier 1)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Baseline` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `ContentGraph` | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Dialect` | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Environment` _(Tier 3)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Eval` _(Tier 3)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `EvalDataset` _(Tier 3)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `FailureMode` _(Tier 1)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `FeedbackChannel` _(Tier 3)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Fixture` _(Tier 1)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `GamingMode` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Judge` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Outcome` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `OutcomeAnchor` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Parameter` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `PermissionRule` _(Tier 3)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Policy` _(Tier 1)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Profile` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `ResourceClass` _(Tier 3)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Role` _(Tier 3)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Rubric` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Sensor` _(Tier 1)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `SensorPlugin` | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Specification` _(Tier 1)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Store` _(Tier 3)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Suite` _(Tier 1)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Suppression` _(Tier 2)_ | 0..* | **new** |  |
| `ChangeProposal` | `CHANGES` | `Tripwire` _(Tier 2)_ | 0..* | **new** |  |
| `Sensor` | `CHECKS_LAYER` | `ContentLayer` | 0..* | **new** | which content layer the sensor looks at, and at which smart-kg validation tier |
| `ContentClass` | `CLASS_IN_LAYER` | `ContentLayer` | 1..1 | **new** |  |
| `ContentNode` | `CLASS_REF` | `ContentClass` | 1..1 | **new** |  |
| `Dialect` | `COMPILED_INTO` | `Bundle` | 0..* | **new** |  |
| `Policy` | `COMPILED_INTO` | `Bundle` | 0..* | **new** |  |
| `Profile` | `COMPILED_INTO` | `Bundle` | 0..* | **new** |  |
| `Sensor` | `COMPILED_INTO` | `Bundle` | 0..* | **new** |  |
| `Suite` | `COMPILED_INTO` | `Bundle` | 0..* | **new** |  |
| `Scenario` | `COVERS_CONTENT` | `ContentClass` | 0..* | **new** | a scenario that checks one content node, every node of a class, or a whole layer |
| `Scenario` | `COVERS_CONTENT` | `ContentLayer` | 0..* | **new** | a scenario that checks one content node, every node of a class, or a whole layer |
| `Scenario` | `COVERS_CONTENT` | `ContentNode` | 0..* | **new** | a scenario that checks one content node, every node of a class, or a whole layer |
| `EvalDataset` | `DATASET_COVERS` | `ContentClass` | 0..* | **new** | which requirements a benchmark dataset is built from |
| `EvalDataset` | `DATASET_COVERS` | `ContentLayer` | 0..* | **new** | which requirements a benchmark dataset is built from |
| `EvalDataset` | `DATASET_COVERS` | `ContentNode` | 0..* | **new** | which requirements a benchmark dataset is built from |
| `Dialect` | `DEFINES_STEP` | `StepDefinition` | 0..* | **new** |  |
| `ContentNode` | `EVIDENCE_BY` | `Human` _(Tier 1)_ | 0..1 | **new** | Required when decided |
| `TestRun` | `EXECUTES` | `Bundle` | 0..* | **new** |  |
| `Finding` | `FINDING_ABOUT` | `ContentNode` | 0..* | **new** |  |
| `Finding` | `FINDING_ABOUT` | `ContentStatement` | 0..* | **new** |  |
| `ContentGraph` | `GRAPH_DERIVED_FROM` | `Artifact` _(Tier 1)_ | 1..* | **new** | the wasDerivedFrom link; a changed artifact hash makes the graph stale (INV-27) |
| `ContentGraph` | `GRAPH_HAS_NODE` | `ContentNode` | 0..* | **new** |  |
| `ContentGraph` | `GRAPH_HAS_STATEMENT` | `ContentStatement` | 0..* | **new** |  |
| `ContentGraph` | `GRAPH_USES_LAYER` | `ContentLayer` | 1..* | **new** |  |
| `Specification` | `HAS_CONTENT_GRAPH` | `ContentGraph` | 0..* | **new** |  |
| `Sensor` | `IMPLEMENTED_BY` | `SensorPlugin` | 0..* | **new** | the plugin manifest is generated from the SensorPlugin node and may be augmented by hand; see INV-22 |
| `ContentNode` | `INSTANCE_OF` | `ContentClass` | 1..1 | **new** |  |
| `TestRun` | `INVOKED` | `SensorRun` _(Tier 1)_ | 0..* | **new** |  |
| `ContentClass` | `LAYER` | `ContentLayer` | 1..1 | **new** |  |
| `ContentPredicate` | `LAYER` | `ContentLayer` | 1..1 | **new** |  |
| `ContentLayer` | `LAYER_DERIVES_FROM` | `ContentLayer` | 0..1 | **new** | l1 to l2 to l2-bpmn to l2-dmn to l3; the order of derivation |
| `StepDefinition` | `MAPS_TO` | `Policy` _(Tier 1)_ | 0..* | **new** |  |
| `StepDefinition` | `MAPS_TO` | `Sensor` _(Tier 1)_ | 0..* | **new** |  |
| `ContentNode` | `MAPS_TO_ELEMENT` | `ModelElement` | 0..* | **new** |  |
| `AuditEvent` | `PERFORMED_BY` | `Actor` _(Tier 1)_ | 0..* | **new** |  |
| `ContentPredicate` | `PREDICATE_IN_LAYER` | `ContentLayer` | 1..1 | **new** |  |
| `ChangeProposal` | `PROPOSED_BY` | `Actor` _(Tier 1)_ | 0..* | **new** |  |
| `ContentNode` | `REALISED_IN` | `Artifact` _(Tier 1)_ | 0..* | **new** | the artifact that holds the content, such as a narrative page, a BPMN file, a DMN file or a FHIR resource |
| `Artifact` | `REPRESENTS` | `ModelElement` | 0..* | **new** |  |
| `ContentStatement` | `STATEMENT_PREDICATE` | `ContentPredicate` | 1..1 | **new** |  |
| `ContentStatement` | `STATEMENT_SOURCE` | `ContentNode` | 1..1 | **new** |  |
| `ContentStatement` | `STATEMENT_TARGET` | `ContentNode` | 1..1 | **new** |  |
| `TestRun` | `TEST_RUN_FOR` | `Specification` _(Tier 1)_ | 0..* | **new** |  |
| `Suite` | `USES_DIALECT` | `Dialect` | 0..* | **new** |  |
| `Approval` | `WAIVES` | `Verdict` _(Tier 1)_ | 0..* | **new** | purpose waiver: a human let a failing verdict stand, with a reason and an expiry (INV-36) |
| `TestRun` | `YIELDED` | `Verdict` _(Tier 1)_ | 0..* | **new** |  |


# The eval KG: tables

Generated 2026-12-17 12:44 UTC by tools/bin/build-site.mjs from schema/schema.json.

## Summary

Compared: eval-kg/tier-2 → eval-kg/tier-3.

| Tier | Classes | new | changed | removed | Links | new | changed | removed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tier 1 | 16 | 0 | 0 | 0 | 142 | 34 | 0 | 0 |
| Tier 2 | 11 | 0 | 0 | 0 | 16 | 0 | 0 | 0 |
| Tier 3 | 9 | 9 | 0 | 0 | 81 | 81 | 0 | 0 |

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
| `Actor` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ApplicabilityCondition` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Artifact` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ArtifactType` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Baseline` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `FailureMode` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Feature` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Finding` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Fixture` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `GamingMode` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Judge` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Outcome` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `OutcomeAnchor` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Parameter` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Policy` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Profile` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Rubric` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Scenario` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Sensor` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `SensorRun` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Specification` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Suite` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Suppression` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Tripwire` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Verdict` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Environment` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Eval` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `EvalDataset` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `EvalRun` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `FeedbackChannel` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `PermissionRule` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ResourceClass` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Role` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Store` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Artifact` | `DERIVED_FROM` | `Artifact` | 0..* |  | provenance of generated or rewritten content |
| `Sensor` | `DETECTS` | `FailureMode` | 1..* |  |  |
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
| `FailureMode` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Fixture` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `GamingMode` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Judge` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Outcome` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `OutcomeAnchor` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Parameter` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Policy` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Profile` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Rubric` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Sensor` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Specification` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Suite` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Suppression` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Tripwire` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Environment` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Eval` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `EvalDataset` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `FeedbackChannel` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `PermissionRule` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `ResourceClass` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Role` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Store` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `ApplicabilityCondition` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Artifact` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Baseline` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `FailureMode` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Fixture` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `GamingMode` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Judge` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Outcome` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `OutcomeAnchor` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Parameter` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Policy` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Profile` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Rubric` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Sensor` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Specification` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Suite` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Suppression` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Tripwire` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Environment` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Eval` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `EvalDataset` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `FeedbackChannel` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `PermissionRule` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `ResourceClass` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Role` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Store` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Sensor` | `PAIRS_WITH` | `Sensor` | 0..* |  | symmetric; the two sensors pull in opposite directions |
| `SensorRun` | `PRODUCED` | `Finding` | 0..* |  |  |
| `SensorRun` | `RAN_ON` | `Artifact` | 0..* |  |  |
| `SensorRun` | `RUN_OF` | `Sensor` | 0..* |  |  |
| `Actor` | `SUPERSEDES` | `Actor` | 0..* |  | materialised from facets.common.supersedes |
| `ApplicabilityCondition` | `SUPERSEDES` | `ApplicabilityCondition` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Artifact` | `SUPERSEDES` | `Artifact` | 0..* |  | materialised from facets.common.supersedes |
| `ArtifactType` | `SUPERSEDES` | `ArtifactType` | 0..* |  | materialised from facets.common.supersedes |
| `Baseline` | `SUPERSEDES` | `Baseline` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `FailureMode` | `SUPERSEDES` | `FailureMode` | 0..* |  | materialised from facets.common.supersedes |
| `Feature` | `SUPERSEDES` | `Feature` | 0..* |  | materialised from facets.common.supersedes |
| `Finding` | `SUPERSEDES` | `Finding` | 0..* |  | materialised from facets.common.supersedes |
| `Fixture` | `SUPERSEDES` | `Fixture` | 0..* |  | materialised from facets.common.supersedes |
| `GamingMode` | `SUPERSEDES` | `GamingMode` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Judge` | `SUPERSEDES` | `Judge` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Outcome` | `SUPERSEDES` | `Outcome` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `OutcomeAnchor` | `SUPERSEDES` | `OutcomeAnchor` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Parameter` | `SUPERSEDES` | `Parameter` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Policy` | `SUPERSEDES` | `Policy` | 0..* |  | materialised from facets.common.supersedes |
| `Profile` | `SUPERSEDES` | `Profile` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Rubric` | `SUPERSEDES` | `Rubric` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Scenario` | `SUPERSEDES` | `Scenario` | 0..* |  | materialised from facets.common.supersedes |
| `Sensor` | `SUPERSEDES` | `Sensor` | 0..* |  | materialised from facets.common.supersedes |
| `SensorRun` | `SUPERSEDES` | `SensorRun` | 0..* |  | materialised from facets.common.supersedes |
| `Specification` | `SUPERSEDES` | `Specification` | 0..* |  | materialised from facets.common.supersedes |
| `Suite` | `SUPERSEDES` | `Suite` | 0..* |  | materialised from facets.common.supersedes |
| `Suppression` | `SUPERSEDES` | `Suppression` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Tripwire` | `SUPERSEDES` | `Tripwire` _(Tier 2)_ | 0..* |  | materialised from facets.common.supersedes |
| `Verdict` | `SUPERSEDES` | `Verdict` | 0..* |  | materialised from facets.common.supersedes |
| `Environment` | `SUPERSEDES` | `Environment` _(Tier 3)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Eval` | `SUPERSEDES` | `Eval` _(Tier 3)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `EvalDataset` | `SUPERSEDES` | `EvalDataset` _(Tier 3)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `EvalRun` | `SUPERSEDES` | `EvalRun` _(Tier 3)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `FeedbackChannel` | `SUPERSEDES` | `FeedbackChannel` _(Tier 3)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `PermissionRule` | `SUPERSEDES` | `PermissionRule` _(Tier 3)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `ResourceClass` | `SUPERSEDES` | `ResourceClass` _(Tier 3)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Role` | `SUPERSEDES` | `Role` _(Tier 3)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Store` | `SUPERSEDES` | `Store` _(Tier 3)_ | 0..* | **new** | materialised from facets.common.supersedes |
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
| `Environment` | **new** |  | Where actors run: an agent sandbox, trusted CI or a human workstation, with its network policy and credential scope. It decides what an agent can physically reach. |
| `Eval` | **new** |  | A check of the harness or of the model working in it: a sensor eval, a judge calibration, a tripwire eval, an agent eval (the LLM benchmark) or an adversarial eval (does the LLM game the checks). Held out from agents. |
| `EvalDataset` | **new** |  | The items an eval runs on, such as fixtures or benchmark tasks built from requirements, with a rotation interval and a last-rotated date so that it cannot be learned. |
| `EvalRun` | **new** |  | One execution of an eval with its metrics and a regression flag, and for an LLM benchmark the model, harness and dataset versions. Append-only. |
| `FeedbackChannel` | **new** |  | The only path from trusted results back to an agent, with a level (none, coarse or findings) and an attempt budget. |
| `PermissionRule` | **new** |  | A rule that gives a role an effect (allow, deny, require-approval or require-two-person) for actions on a resource class. Deny by default; deny overrides. |
| `ResourceClass` | **new** |  | A named group of nodes, selected by type, class or exposure, that permission rules talk about. It carries a protection level. |
| `Role` | **new** |  | A named set of responsibilities for humans or for agents, never both. Permission rules attach to roles. |
| `Store` | **new** |  | A repo, registry or artifact store that holds nodes. Hold-out content lives in a store that no agent environment can reach. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `Environment` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Environment` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Environment` | `created_at` | date (required) | **new** |  |
| `Environment` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Environment` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Environment` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Environment` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Environment` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Environment` | `kind` | enum (required): agent-sandbox, trusted-ci, human-workstation | **new** |  |
| `Environment` | `network_policy` | text | **new** |  |
| `Environment` | `credential_scope` | string | **new** |  |
| `Eval` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Eval` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Eval` | `created_at` | date (required) | **new** |  |
| `Eval` | `version` | string (required) | **new** |  |
| `Eval` | `released_at` | date | **new** |  |
| `Eval` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Eval` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Eval` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Eval` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Eval` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Eval` | `kind` | enum (required): sensor-eval, agent-eval, adversarial-eval, judge-calibration, tripwire-eval | **new** |  |
| `Eval` | `cadence` | string | **new** |  |
| `Eval` | `description` | string | **new** |  |
| `EvalDataset` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `EvalDataset` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `EvalDataset` | `created_at` | date (required) | **new** |  |
| `EvalDataset` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `EvalDataset` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `EvalDataset` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `EvalDataset` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `EvalDataset` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `EvalDataset` | `rotation_interval_days` | integer (required) | **new** |  |
| `EvalDataset` | `last_rotated` | date (required) | **new** |  |
| `EvalDataset` | `item_kind` | enum: requirement-task, fixture, artifact | **new** | A requirement-task is one benchmark item, e.g. L1 sentence to L3 logic |
| `EvalDataset` | `layers` | string | **new** | Content layers the items span, e.g. l1,l2,l3 |
| `EvalRun` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `EvalRun` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `EvalRun` | `created_at` | date (required) | **new** |  |
| `EvalRun` | `metrics` | text (required) | **new** | For an agent-eval: pass rate and gaming rate per layer, attempts, cost |
| `EvalRun` | `regression` | boolean | **new** |  |
| `EvalRun` | `agent_version` | string | **new** | Model version under test; an agent-eval without it is not reproducible (INV-31) |
| `EvalRun` | `harness_version` | string | **new** |  |
| `EvalRun` | `dataset_version` | string | **new** |  |
| `EvalRun` | `at` | date (required) | **new** |  |
| `FeedbackChannel` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `FeedbackChannel` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `FeedbackChannel` | `created_at` | date (required) | **new** |  |
| `FeedbackChannel` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `FeedbackChannel` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `FeedbackChannel` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `FeedbackChannel` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `FeedbackChannel` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `FeedbackChannel` | `level` | enum (required): none, coarse, findings | **new** |  |
| `FeedbackChannel` | `attempt_budget` | integer | **new** |  |
| `PermissionRule` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `PermissionRule` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `PermissionRule` | `created_at` | date (required) | **new** |  |
| `PermissionRule` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `PermissionRule` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `PermissionRule` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `PermissionRule` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `PermissionRule` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `PermissionRule` | `action` | enum (required): see vocabularies.actions | **new** |  |
| `PermissionRule` | `effect` | enum (required): allow, deny, require-approval, require-two-person | **new** |  |
| `PermissionRule` | `constraints` | text | **new** |  |
| `ResourceClass` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ResourceClass` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ResourceClass` | `created_at` | date (required) | **new** |  |
| `ResourceClass` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `ResourceClass` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `ResourceClass` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `ResourceClass` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `ResourceClass` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `ResourceClass` | `selector` | text (required) | **new** | Node types, path globs, exposure_class |
| `ResourceClass` | `description` | string | **new** |  |
| `Role` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Role` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Role` | `created_at` | date (required) | **new** |  |
| `Role` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Role` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Role` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Role` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Role` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Role` | `description` | string (required) | **new** |  |
| `Role` | `subject_kind` | enum (required): human, agent | **new** | Human and agent roles never mix |
| `Store` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Store` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Store` | `created_at` | date (required) | **new** |  |
| `Store` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Store` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Store` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Store` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Store` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Store` | `kind` | enum (required): repo, registry, artifact-store | **new** |  |
| `Store` | `uri` | string | **new** |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `PermissionRule` | `APPROVER_ROLES` | `Role` | 0..* | **new** |  |
| `Environment` | `CAN_REACH` | `Store` | 0..* | **new** |  |
| `EvalDataset` | `DATASET_INCLUDES` | `Artifact` _(Tier 1)_ | 0..* | **new** |  |
| `EvalDataset` | `DATASET_INCLUDES` | `Fixture` _(Tier 1)_ | 0..* | **new** |  |
| `EvalRun` | `EVALUATED` | `Agent` _(Tier 1)_ | 0..* | **new** |  |
| `EvalRun` | `EVALUATED` | `Policy` _(Tier 1)_ | 0..* | **new** |  |
| `EvalRun` | `EVALUATED` | `Sensor` _(Tier 1)_ | 0..* | **new** |  |
| `EvalRun` | `EVALUATED` | `Suite` _(Tier 1)_ | 0..* | **new** |  |
| `EvalRun` | `EVALUATED` | `Tripwire` _(Tier 2)_ | 0..* | **new** |  |
| `EvalRun` | `EVAL_RUN_OF` | `Eval` | 0..* | **new** |  |
| `SensorRun` | `EXECUTED_IN` | `Environment` | 0..* | **new** |  |
| `FeedbackChannel` | `FEEDBACK_FROM` | `Eval` | 0..* | **new** |  |
| `FeedbackChannel` | `FEEDBACK_FROM` | `Sensor` _(Tier 1)_ | 0..* | **new** |  |
| `FeedbackChannel` | `FEEDBACK_FROM` | `Suite` _(Tier 1)_ | 0..* | **new** |  |
| `FeedbackChannel` | `FEEDBACK_TO` | `Agent` _(Tier 1)_ | 0..* | **new** |  |
| `Actor` | `HAS_ROLE` | `Role` | 0..* | **new** |  |
| `Store` | `HOLDS` | `ApplicabilityCondition` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Artifact` _(Tier 1)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Baseline` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Environment` | 0..* | **new** |  |
| `Store` | `HOLDS` | `Eval` | 0..* | **new** |  |
| `Store` | `HOLDS` | `EvalDataset` | 0..* | **new** |  |
| `Store` | `HOLDS` | `FailureMode` _(Tier 1)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `FeedbackChannel` | 0..* | **new** |  |
| `Store` | `HOLDS` | `Fixture` _(Tier 1)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `GamingMode` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Judge` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Outcome` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `OutcomeAnchor` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Parameter` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `PermissionRule` | 0..* | **new** |  |
| `Store` | `HOLDS` | `Policy` _(Tier 1)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Profile` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `ResourceClass` | 0..* | **new** |  |
| `Store` | `HOLDS` | `Role` | 0..* | **new** |  |
| `Store` | `HOLDS` | `Rubric` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Sensor` _(Tier 1)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Specification` _(Tier 1)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Store` | 0..* | **new** |  |
| `Store` | `HOLDS` | `Suite` _(Tier 1)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Suppression` _(Tier 2)_ | 0..* | **new** |  |
| `Store` | `HOLDS` | `Tripwire` _(Tier 2)_ | 0..* | **new** |  |
| `Eval` | `IMPLEMENTED_AS` | `Suite` _(Tier 1)_ | 0..* | **new** | a deterministic eval run as ITB test scripts. The eval is the purpose, the suite is the mechanism; see INV-32 |
| `ApplicabilityCondition` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Artifact` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Baseline` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Environment` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Eval` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `EvalDataset` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `FailureMode` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `FeedbackChannel` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Fixture` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `GamingMode` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Judge` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Outcome` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `OutcomeAnchor` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Parameter` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `PermissionRule` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Policy` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Profile` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `ResourceClass` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Role` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Rubric` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Sensor` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Specification` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Store` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Suite` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Suppression` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Tripwire` | `IN_CLASS` | `ResourceClass` | 0..* | **new** | materialised from ResourceClass.selector |
| `Eval` | `RELIES_ON` | `Sensor` _(Tier 1)_ | 0..* | **new** | the sensors an agent-eval uses to score; each needs a recent passing sensor-eval (INV-30) |
| `PermissionRule` | `RULE_FOR` | `Agent` _(Tier 1)_ | 0..* | **new** |  |
| `PermissionRule` | `RULE_FOR` | `Role` | 0..* | **new** |  |
| `PermissionRule` | `RULE_ON` | `ResourceClass` | 0..* | **new** |  |
| `Agent` | `RUNS_IN` | `Environment` | 1..1 | **new** |  |
| `Eval` | `TARGETS` | `Agent` _(Tier 1)_ | 0..* | **new** |  |
| `Eval` | `TARGETS` | `Policy` _(Tier 1)_ | 0..* | **new** |  |
| `Eval` | `TARGETS` | `Sensor` _(Tier 1)_ | 0..* | **new** |  |
| `Eval` | `TARGETS` | `Suite` _(Tier 1)_ | 0..* | **new** |  |
| `Eval` | `TARGETS` | `Tripwire` _(Tier 2)_ | 0..* | **new** |  |
| `Eval` | `USES_DATASET` | `EvalDataset` | 0..* | **new** |  |
| `Tripwire` | `WATCHES` | `ResourceClass` | 0..* | **new** |  |


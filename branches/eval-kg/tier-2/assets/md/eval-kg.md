# The eval KG: tables

Generated 2026-12-17 12:44 UTC by tools/bin/build-site.mjs from schema/schema.json.

## Summary

Compared: eval-kg/tier-1 → eval-kg/tier-2.

| Tier | Classes | new | changed | removed | Links | new | changed | removed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tier 1 | 16 | 0 | 0 | 0 | 108 | 45 | 0 | 0 |
| Tier 2 | 11 | 11 | 0 | 0 | 16 | 16 | 0 | 0 |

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
| `Artifact` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ArtifactType` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `FailureMode` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Feature` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Finding` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Fixture` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Policy` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Scenario` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Sensor` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `SensorRun` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Specification` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Suite` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `Verdict` | `CREATED_BY` | `Actor` | 0..* |  | materialised from facets.common.created_by |
| `ApplicabilityCondition` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Baseline` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `GamingMode` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Judge` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Outcome` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `OutcomeAnchor` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Parameter` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Profile` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Rubric` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Suppression` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Tripwire` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Artifact` | `DERIVED_FROM` | `Artifact` | 0..* |  | provenance of generated or rewritten content |
| `Sensor` | `DETECTS` | `FailureMode` | 1..* |  |  |
| `Policy` | `EXTENDS` | `Policy` | 0..* |  | acyclic |
| `Profile` | `EXTENDS` | `Profile` _(Tier 2)_ | 0..* | **new** | acyclic |
| `Finding` | `FINDING_ON` | `Artifact` | 0..* |  |  |
| `Specification` | `GOVERNED_BY` | `Policy` | 0..* |  |  |
| `Suite` | `HAS_FEATURE` | `Feature` | 0..* |  |  |
| `Feature` | `HAS_SCENARIO` | `Scenario` | 0..* |  |  |
| `Artifact` | `HAS_TYPE` | `ArtifactType` | 1..1 |  |  |
| `Policy` | `INCLUDES` | `Sensor` | 1..* |  |  |
| `Artifact` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `FailureMode` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Fixture` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Policy` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Sensor` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Specification` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `Suite` | `OWNED_BY` | `Human` | 1..1 |  |  |
| `ApplicabilityCondition` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Baseline` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `GamingMode` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Judge` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Outcome` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `OutcomeAnchor` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Parameter` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Profile` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Rubric` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Suppression` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Tripwire` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Artifact` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `FailureMode` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Fixture` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Policy` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Sensor` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Specification` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `Suite` | `OWNER` | `Human` | 1..1 |  | Accountable human, never an agent |
| `ApplicabilityCondition` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Baseline` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `GamingMode` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Judge` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Outcome` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `OutcomeAnchor` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Parameter` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Profile` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Rubric` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Suppression` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Tripwire` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Sensor` | `PAIRS_WITH` | `Sensor` | 0..* |  | symmetric; the two sensors pull in opposite directions |
| `SensorRun` | `PRODUCED` | `Finding` | 0..* |  |  |
| `SensorRun` | `RAN_ON` | `Artifact` | 0..* |  |  |
| `SensorRun` | `RUN_OF` | `Sensor` | 0..* |  |  |
| `Actor` | `SUPERSEDES` | `Actor` | 0..* |  | materialised from facets.common.supersedes |
| `Artifact` | `SUPERSEDES` | `Artifact` | 0..* |  | materialised from facets.common.supersedes |
| `ArtifactType` | `SUPERSEDES` | `ArtifactType` | 0..* |  | materialised from facets.common.supersedes |
| `FailureMode` | `SUPERSEDES` | `FailureMode` | 0..* |  | materialised from facets.common.supersedes |
| `Feature` | `SUPERSEDES` | `Feature` | 0..* |  | materialised from facets.common.supersedes |
| `Finding` | `SUPERSEDES` | `Finding` | 0..* |  | materialised from facets.common.supersedes |
| `Fixture` | `SUPERSEDES` | `Fixture` | 0..* |  | materialised from facets.common.supersedes |
| `Policy` | `SUPERSEDES` | `Policy` | 0..* |  | materialised from facets.common.supersedes |
| `Scenario` | `SUPERSEDES` | `Scenario` | 0..* |  | materialised from facets.common.supersedes |
| `Sensor` | `SUPERSEDES` | `Sensor` | 0..* |  | materialised from facets.common.supersedes |
| `SensorRun` | `SUPERSEDES` | `SensorRun` | 0..* |  | materialised from facets.common.supersedes |
| `Specification` | `SUPERSEDES` | `Specification` | 0..* |  | materialised from facets.common.supersedes |
| `Suite` | `SUPERSEDES` | `Suite` | 0..* |  | materialised from facets.common.supersedes |
| `Verdict` | `SUPERSEDES` | `Verdict` | 0..* |  | materialised from facets.common.supersedes |
| `ApplicabilityCondition` | `SUPERSEDES` | `ApplicabilityCondition` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Baseline` | `SUPERSEDES` | `Baseline` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `GamingMode` | `SUPERSEDES` | `GamingMode` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Judge` | `SUPERSEDES` | `Judge` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Outcome` | `SUPERSEDES` | `Outcome` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `OutcomeAnchor` | `SUPERSEDES` | `OutcomeAnchor` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Parameter` | `SUPERSEDES` | `Parameter` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Profile` | `SUPERSEDES` | `Profile` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Rubric` | `SUPERSEDES` | `Rubric` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Suppression` | `SUPERSEDES` | `Suppression` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Tripwire` | `SUPERSEDES` | `Tripwire` _(Tier 2)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Sensor` | `VALIDATED_BY` | `Fixture` | 0..* |  |  |
| `Verdict` | `VERDICT_CITES` | `Policy` | 0..* |  |  |
| `Verdict` | `VERDICT_FOR` | `Scenario` | 0..* |  |  |

## Tier 2

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `ApplicabilityCondition` | **new** |  | A condition, declared before any run, under which a sensor or one of its rules does not apply. A run may be recorded as not applicable only by pointing at one. If the condition cannot be decided, a human reviews it or the check fails. |
| `Baseline` | **new** |  | A snapshot of accepted findings for a specification and policy. Gates use it as a ratchet: no worse than the baseline. |
| `GamingMode` | **new** |  | A known way a sensor can be satisfied without achieving the outcome, with whether it has been observed. Tripwires watch for these. |
| `Judge` | **new** |  | The model and prompt behind an inferential sensor. Its lineage must differ from the agents that author the content it judges. |
| `Outcome` | **new** |  | What the harness actually cares about, for example implementers understanding an element without reading its parent. A sensor is only a proxy for it. |
| `OutcomeAnchor` | **new** |  | A lagging indicator used to check a proxy against reality, such as ballot comments escaping per release or an independent conformance test result. |
| `Parameter` | **new** |  | A tunable value declared by a sensor, with its default, how it may be overridden (locked, tighten-only, maintainer-only or free) and which direction is stricter. |
| `Profile` | **new** |  | A layer of parameter values at spec-type, specification or feature level. Layers resolve by precedence, with tighten-only enforced. |
| `Rubric` | **new** |  | The criteria a judge applies. Versioned and protected, and not readable by authoring agents. |
| `Suppression` | **new** |  | A first-class, expiring waiver of one rule at one location, with a reason and a human approver. It replaces ignore files. |
| `Tripwire` | **new** |  | A meta-sensor over the harness itself, for example a diff that adds suppressions or weakens a threshold. It can alert, block or require a human. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `ApplicabilityCondition` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ApplicabilityCondition` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ApplicabilityCondition` | `created_at` | date (required) | **new** |  |
| `ApplicabilityCondition` | `version` | string (required) | **new** |  |
| `ApplicabilityCondition` | `released_at` | date | **new** |  |
| `ApplicabilityCondition` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `ApplicabilityCondition` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `ApplicabilityCondition` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `ApplicabilityCondition` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `ApplicabilityCondition` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `ApplicabilityCondition` | `description` | string (required) | **new** |  |
| `ApplicabilityCondition` | `condition` | text (required) | **new** | A test on the artifact or the policy, e.g. no outcome is marked critical |
| `ApplicabilityCondition` | `on_doubt` | enum (required): review, fail | **new** | What happens when the condition cannot be decided (INV-35) |
| `ApplicabilityCondition` | `rule_id` | string | **new** | Narrows the condition to one rule of the sensor |
| `Baseline` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Baseline` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Baseline` | `created_at` | date (required) | **new** |  |
| `Baseline` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Baseline` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Baseline` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Baseline` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Baseline` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Baseline` | `snapshot_hash` | string (required) | **new** |  |
| `Baseline` | `taken_at` | date (required) | **new** |  |
| `GamingMode` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `GamingMode` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `GamingMode` | `created_at` | date (required) | **new** |  |
| `GamingMode` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `GamingMode` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `GamingMode` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `GamingMode` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `GamingMode` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `GamingMode` | `description` | string (required) | **new** |  |
| `GamingMode` | `example` | string | **new** |  |
| `GamingMode` | `observed` | boolean | **new** |  |
| `GamingMode` | `first_seen` | date | **new** |  |
| `Judge` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Judge` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Judge` | `created_at` | date (required) | **new** |  |
| `Judge` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Judge` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Judge` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Judge` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Judge` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Judge` | `model_lineage` | string (required) | **new** |  |
| `Judge` | `model_version` | string | **new** |  |
| `Judge` | `prompt_ref` | uri | **new** |  |
| `Outcome` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Outcome` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Outcome` | `created_at` | date (required) | **new** |  |
| `Outcome` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Outcome` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Outcome` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Outcome` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Outcome` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Outcome` | `description` | string (required) | **new** |  |
| `OutcomeAnchor` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `OutcomeAnchor` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `OutcomeAnchor` | `created_at` | date (required) | **new** |  |
| `OutcomeAnchor` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `OutcomeAnchor` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `OutcomeAnchor` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `OutcomeAnchor` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `OutcomeAnchor` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `OutcomeAnchor` | `metric` | string (required) | **new** | E.g. ballot comments escaping per release |
| `OutcomeAnchor` | `kind` | enum (required): ballot-comments, conformance-test, implementer-issues, reviewer-audit, other | **new** |  |
| `OutcomeAnchor` | `cadence` | string | **new** |  |
| `OutcomeAnchor` | `source_system` | string | **new** |  |
| `Parameter` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Parameter` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Parameter` | `created_at` | date (required) | **new** |  |
| `Parameter` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Parameter` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Parameter` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Parameter` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Parameter` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Parameter` | `name` | string (required) | **new** |  |
| `Parameter` | `type` | string (required) | **new** |  |
| `Parameter` | `default` | text (required) | **new** |  |
| `Parameter` | `override_mode` | enum (required): locked, tighten-only, maintainer-only, free | **new** |  |
| `Parameter` | `strictness` | enum (required): higher-stricter, lower-stricter, superset-stricter, not-ordered | **new** |  |
| `Profile` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Profile` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Profile` | `created_at` | date (required) | **new** |  |
| `Profile` | `version` | string (required) | **new** |  |
| `Profile` | `released_at` | date | **new** |  |
| `Profile` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Profile` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Profile` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Profile` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Profile` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Profile` | `level` | enum (required): spec-type, spec, feature | **new** |  |
| `Profile` | `precedence` | integer (required) | **new** |  |
| `Rubric` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Rubric` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Rubric` | `created_at` | date (required) | **new** |  |
| `Rubric` | `version` | string (required) | **new** |  |
| `Rubric` | `released_at` | date | **new** |  |
| `Rubric` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Rubric` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Rubric` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Rubric` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Rubric` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Rubric` | `text_ref` | uri (required) | **new** |  |
| `Suppression` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Suppression` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Suppression` | `created_at` | date (required) | **new** |  |
| `Suppression` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Suppression` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Suppression` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Suppression` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Suppression` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Suppression` | `rule_id` | string (required) | **new** |  |
| `Suppression` | `scope_location` | string | **new** |  |
| `Suppression` | `reason` | string (required) | **new** |  |
| `Suppression` | `expires_at` | date (required) | **new** |  |
| `Tripwire` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Tripwire` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Tripwire` | `created_at` | date (required) | **new** |  |
| `Tripwire` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Tripwire` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Tripwire` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Tripwire` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Tripwire` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Tripwire` | `description` | string (required) | **new** |  |
| `Tripwire` | `condition` | string (required) | **new** | E.g. diff touches rc:suppressions and increases count |
| `Tripwire` | `action` | enum (required): alert, block, require-human | **new** |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `Outcome` | `ANCHORED_BY` | `OutcomeAnchor` | 0..* | **new** |  |
| `Baseline` | `BASELINE_FOR` | `Specification` _(Tier 1)_ | 0..* | **new** |  |
| `Baseline` | `BASELINE_OF_POLICY` | `Policy` _(Tier 1)_ | 0..* | **new** |  |
| `Profile` | `BINDS` | `Parameter` | 0..* | **new** |  |
| `GamingMode` | `CAUGHT_BY` | `Tripwire` | 0..* | **new** |  |
| `Sensor` | `DECLARES` | `Parameter` | 0..* | **new** |  |
| `Sensor` | `GAMED_BY` | `GamingMode` | 0..* | **new** |  |
| `Sensor` | `HAS_CONDITION` | `ApplicabilityCondition` | 0..* | **new** | the only ways a sensor, or one of its rules, may be skipped |
| `SensorRun` | `NOT_APPLICABLE_BY` | `ApplicabilityCondition` | 0..1 | **new** | a run with status not-applicable points at the condition that allowed it (INV-35) |
| `Sensor` | `PROXY_FOR` | `Outcome` | 1..* | **new** |  |
| `Finding` | `SUPPRESSED_BY` | `Suppression` | 0..1 | **new** |  |
| `Suppression` | `SUPPRESSES` | `Sensor` _(Tier 1)_ | 0..* | **new** |  |
| `Suppression` | `SUPPRESSION_ON` | `Artifact` _(Tier 1)_ | 0..* | **new** |  |
| `Sensor` | `USES_JUDGE` | `Judge` | 0..1 | **new** |  |
| `Specification` | `USES_PROFILE` | `Profile` | 0..* | **new** |  |
| `Judge` | `USES_RUBRIC` | `Rubric` | 1..1 | **new** |  |


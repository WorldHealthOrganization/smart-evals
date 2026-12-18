# The eval KG: tables

Generated 2026-12-18 07:27 UTC by tools/bin/build-site.mjs from schema/schema.json.

## Summary

Compared: main → eval-kg/tier-1.

| Tier | Classes | new | changed | removed | Links | new | changed | removed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tier 0 | 6 | 6 | 0 | 0 | 45 | 45 | 0 | 0 |
| Tier 1 | 10 | 10 | 0 | 0 | 18 | 18 | 0 | 0 |

## Tier 0

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `Actor` | **new** |  | Abstract: anyone who can act in the harness, either a Human or an Agent. |
| `Agent` | **new** |  | An AI actor with a model lineage, a purpose, an autonomy level and a budget of gate attempts. It runs in a specific environment. |
| `Artifact` | **new** |  | One authored or generated file or element of a specification, with a content hash and an origin (human-authored, agent-authored, generated or imported). |
| `ArtifactType` | **new** |  | A kind of artifact with a known format and schema, such as a StructureDefinition, a ValueSet, an example or a narrative page. Sensors and policies declare which types they apply to. |
| `Human` | **new** |  | A person with accountability. Owners, approvers and custodians are always humans. |
| `Specification` | **new** |  | A specification under authoring, such as an IG, a SMART guideline or an architecture model. The root that artifacts, policies and baselines attach to. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `Actor` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Actor` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Actor` | `created_at` | date (required) | **new** |  |
| `Actor` | `name` | string (required) | **new** |  |
| `Agent` | `model_lineage` | string (required) | **new** |  |
| `Agent` | `model_version` | string | **new** |  |
| `Agent` | `purpose` | enum (required): author, test-proposer, judge, reviewer, triage | **new** |  |
| `Agent` | `autonomy` | enum (required): suggest, act-with-approval, act-in-scope | **new** |  |
| `Agent` | `budget_max_gate_attempts` | integer | **new** |  |
| `Agent` | `budget_max_tokens` | integer | **new** |  |
| `Artifact` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Artifact` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Artifact` | `created_at` | date (required) | **new** |  |
| `Artifact` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Artifact` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Artifact` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Artifact` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Artifact` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Artifact` | `path` | string (required) | **new** |  |
| `Artifact` | `content_hash` | string (required) | **new** |  |
| `Artifact` | `origin` | enum (required): human-authored, agent-authored, generated, imported | **new** |  |
| `ArtifactType` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `ArtifactType` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `ArtifactType` | `created_at` | date (required) | **new** |  |
| `ArtifactType` | `version` | string (required) | **new** |  |
| `ArtifactType` | `released_at` | date | **new** |  |
| `ArtifactType` | `name` | string (required) | **new** | StructureDefinition, ValueSet, Example, NarrativePage, ... |
| `ArtifactType` | `format` | string | **new** |  |
| `ArtifactType` | `schema_ref` | uri | **new** |  |
| `Human` | `org` | string | **new** |  |
| `Specification` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Specification` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Specification` | `created_at` | date (required) | **new** |  |
| `Specification` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Specification` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Specification` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Specification` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Specification` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Specification` | `title` | string (required) | **new** |  |
| `Specification` | `kind` | enum (required): fhir-ig, smart-guideline, architecture-model, other | **new** |  |
| `Specification` | `repository` | uri | **new** |  |
| `Specification` | `release_stream` | string | **new** |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `Specification` | `CONTAINS` | `Artifact` | 1..* | **new** |  |
| `Actor` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Artifact` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `ArtifactType` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `FailureMode` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Feature` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Finding` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Fixture` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Policy` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Scenario` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Sensor` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `SensorRun` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Specification` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Suite` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Verdict` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Artifact` | `DERIVED_FROM` | `Artifact` | 0..* | **new** | provenance of generated or rewritten content |
| `Artifact` | `HAS_TYPE` | `ArtifactType` | 1..1 | **new** |  |
| `Artifact` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `FailureMode` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Fixture` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Policy` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Sensor` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Specification` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Suite` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Artifact` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `FailureMode` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Fixture` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Policy` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Sensor` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Specification` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Suite` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Actor` | `SUPERSEDES` | `Actor` | 0..* | **new** | materialised from facets.common.supersedes |
| `Artifact` | `SUPERSEDES` | `Artifact` | 0..* | **new** | materialised from facets.common.supersedes |
| `ArtifactType` | `SUPERSEDES` | `ArtifactType` | 0..* | **new** | materialised from facets.common.supersedes |
| `FailureMode` | `SUPERSEDES` | `FailureMode` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Feature` | `SUPERSEDES` | `Feature` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Finding` | `SUPERSEDES` | `Finding` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Fixture` | `SUPERSEDES` | `Fixture` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Policy` | `SUPERSEDES` | `Policy` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Scenario` | `SUPERSEDES` | `Scenario` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Sensor` | `SUPERSEDES` | `Sensor` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `SensorRun` | `SUPERSEDES` | `SensorRun` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Specification` | `SUPERSEDES` | `Specification` | 0..* | **new** | materialised from facets.common.supersedes |
| `Suite` | `SUPERSEDES` | `Suite` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |
| `Verdict` | `SUPERSEDES` | `Verdict` _(Tier 1)_ | 0..* | **new** | materialised from facets.common.supersedes |

## Tier 1

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `FailureMode` | **new** |  | A named way a specification can go wrong, with where it was discovered. Every sensor exists to detect at least one. |
| `Feature` | **new** |  | A Gherkin feature file in a suite, with tags and a content hash. |
| `Finding` | **new** |  | One structured result of a sensor run: rule, location, severity, evidence and a suggested action. Append-only; corrections add new findings. |
| `Fixture` | **new** |  | A known-good, known-bad, adversarial or seeded-defect example used to calibrate a sensor, with the findings it should produce. |
| `Policy` | **new** |  | A named, versioned, reusable statement of what is acceptable: which sensors apply to what, with which parameters, which findings gate, and the baseline and suppression rules. |
| `Scenario` | **new** |  | One Gherkin scenario. It cites a policy instead of restating thresholds, and can cover model elements or artifact types. |
| `Sensor` | **new** |  | A detector for one failure mode: computational, inferential or human. It returns structured findings and never decides pass or fail on its own. |
| `SensorRun` | **new** |  | One execution of a sensor on an artifact with its effective parameters. Append-only. |
| `Suite` | **new** |  | A group of features of one class: predefined, content, proposed or holdout. The class decides who can change it and who can see it. |
| `Verdict` | **new** |  | The outcome of a scenario in a test run (SUCCESS, FAILURE or UNDEFINED), citing the policy version applied. Append-only. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| `FailureMode` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `FailureMode` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `FailureMode` | `created_at` | date (required) | **new** |  |
| `FailureMode` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `FailureMode` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `FailureMode` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `FailureMode` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `FailureMode` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `FailureMode` | `description` | string (required) | **new** |  |
| `FailureMode` | `severity_class` | enum: minor, major, critical | **new** |  |
| `FailureMode` | `discovered_from` | enum (required): ballot-comment, bug, review-note, incident, red-team, other | **new** |  |
| `FailureMode` | `source_ref` | string | **new** |  |
| `Feature` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Feature` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Feature` | `created_at` | date (required) | **new** |  |
| `Feature` | `path` | string (required) | **new** |  |
| `Feature` | `tags` | string | **new** |  |
| `Feature` | `content_hash` | string (required) | **new** |  |
| `Finding` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Finding` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Finding` | `created_at` | date (required) | **new** |  |
| `Finding` | `rule_id` | string (required) | **new** |  |
| `Finding` | `location` | string (required) | **new** |  |
| `Finding` | `severity` | enum (required): info, warning, error, critical | **new** |  |
| `Finding` | `evidence` | string (required) | **new** |  |
| `Finding` | `suggested_action` | string | **new** |  |
| `Fixture` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Fixture` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Fixture` | `created_at` | date (required) | **new** |  |
| `Fixture` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Fixture` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Fixture` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Fixture` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Fixture` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Fixture` | `kind` | enum (required): good, bad, adversarial, seeded-defect | **new** |  |
| `Fixture` | `path` | string (required) | **new** |  |
| `Fixture` | `content_hash` | string (required) | **new** |  |
| `Fixture` | `expected_findings` | text (required) | **new** |  |
| `Fixture` | `target_rule` | string | **new** | The rule this fixture breaks, or must not trigger |
| `Fixture` | `must_not_fire` | boolean | **new** | A valid input that must produce no finding for target_rule |
| `Policy` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Policy` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Policy` | `created_at` | date (required) | **new** |  |
| `Policy` | `version` | string (required) | **new** |  |
| `Policy` | `released_at` | date | **new** |  |
| `Policy` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Policy` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Policy` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Policy` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Policy` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Policy` | `applies_when` | text (required) | **new** |  |
| `Policy` | `gate_fail_on` | enum (required): info, warning, error, critical | **new** |  |
| `Policy` | `gate_ratchet` | enum (required): none, baseline | **new** |  |
| `Policy` | `gate_suppressions` | enum (required): no-increase, allow-with-approval | **new** |  |
| `Policy` | `default_override_mode` | enum (required): locked, tighten-only, maintainer-only, free | **new** |  |
| `Scenario` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Scenario` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Scenario` | `created_at` | date (required) | **new** |  |
| `Scenario` | `name` | string (required) | **new** |  |
| `Scenario` | `tags` | string | **new** |  |
| `Scenario` | `gherkin_hash` | string (required) | **new** |  |
| `Scenario` | `assertion_id` | string | **new** | Req:<id>#<statement>/<criterion>; a check result and a test result share it (INV-43) |
| `Sensor` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Sensor` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Sensor` | `created_at` | date (required) | **new** |  |
| `Sensor` | `version` | string (required) | **new** |  |
| `Sensor` | `released_at` | date | **new** |  |
| `Sensor` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Sensor` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Sensor` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Sensor` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Sensor` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Sensor` | `kind` | enum (required): computational, inferential, human | **new** |  |
| `Sensor` | `description` | string (required) | **new** |  |
| `Sensor` | `runs` | enum (required): on-edit, on-pr, nightly, periodic | **new** |  |
| `Sensor` | `output_schema_ref` | uri (required) | **new** | {rule_id, location, severity, evidence, suggested_action} |
| `Sensor` | `stale` | boolean | **new** | Derived from review_by |
| `Sensor` | `validation_tier` | enum: shape, conformance, goal, fidelity, none | **new** | Smart-kg tiers: T1 shape, T2 conformance, goal queries, T3 fidelity (human) |
| `SensorRun` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `SensorRun` | `status` | enum (required): completed, did-not-run, not-applicable | **new** | Did-not-run is a failure of the check, never a pass (INV-33) |
| `SensorRun` | `created_at` | date (required) | **new** |  |
| `SensorRun` | `trigger` | enum (required): edit, pr, nightly, gate, holdout, eval | **new** |  |
| `SensorRun` | `started_at` | date (required) | **new** |  |
| `SensorRun` | `finished_at` | date | **new** |  |
| `SensorRun` | `params_effective` | text (required) | **new** |  |
| `SensorRun` | `input_hash` | string (required) | **new** |  |
| `SensorRun` | `reason` | string | **new** | Required unless completed |
| `SensorRun` | `sensor_fingerprint` | string (required) | **new** | Hash of sensor version, plugin version, effective parameters and the fixtures that validate it (INV-34) |
| `Suite` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Suite` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Suite` | `created_at` | date (required) | **new** |  |
| `Suite` | `version` | string (required) | **new** |  |
| `Suite` | `released_at` | date | **new** |  |
| `Suite` | `protection` | enum (required): open, guarded, protected | **new** |  |
| `Suite` | `exposure_definition_to_agents` | enum (required): full, none | **new** |  |
| `Suite` | `exposure_results_to_agents` | enum (required): full, coarse, none | **new** |  |
| `Suite` | `exposure_class` | enum: visible, deterrent, blackbox, holdout | **new** | Derived from exposure |
| `Suite` | `review_by` | date | **new** | Past date => node is stale and flagged |
| `Suite` | `class` | enum (required): predefined, content, proposed, holdout | **new** |  |
| `Verdict` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Verdict` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Verdict` | `created_at` | date (required) | **new** |  |
| `Verdict` | `value` | enum (required): SUCCESS, FAILURE, UNDEFINED | **new** | The ITB result; for gating UNDEFINED counts as FAILURE (INV-33) |
| `Verdict` | `at` | date (required) | **new** |  |
| `Verdict` | `policy_fingerprint` | string (required) | **new** | Hash of the policy version, profile and baseline it was evaluated under (INV-34) |
| `Verdict` | `sensor_fingerprints` | text (required) | **new** | Sensor run id -> sensor_fingerprint, for every sensor run behind this verdict |
| `Verdict` | `waived` | boolean | **new** | True only with an Approval of purpose waiver (INV-36) |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| `FailureMode` | `AFFECTS` | `ArtifactType` _(Tier 0)_ | 0..* | **new** |  |
| `Sensor` | `APPLIES_TO` | `ArtifactType` _(Tier 0)_ | 1..* | **new** |  |
| `Scenario` | `CITES` | `Policy` | 0..* | **new** |  |
| `Scenario` | `COVERS` | `ArtifactType` _(Tier 0)_ | 0..* | **new** |  |
| `Sensor` | `DETECTS` | `FailureMode` | 1..* | **new** |  |
| `Policy` | `EXTENDS` | `Policy` | 0..* | **new** | acyclic |
| `Finding` | `FINDING_ON` | `Artifact` _(Tier 0)_ | 0..* | **new** |  |
| `Specification` | `GOVERNED_BY` | `Policy` | 0..* | **new** |  |
| `Suite` | `HAS_FEATURE` | `Feature` | 0..* | **new** |  |
| `Feature` | `HAS_SCENARIO` | `Scenario` | 0..* | **new** |  |
| `Policy` | `INCLUDES` | `Sensor` | 1..* | **new** |  |
| `Sensor` | `PAIRS_WITH` | `Sensor` | 0..* | **new** | symmetric; the two sensors pull in opposite directions |
| `SensorRun` | `PRODUCED` | `Finding` | 0..* | **new** |  |
| `SensorRun` | `RAN_ON` | `Artifact` _(Tier 0)_ | 0..* | **new** |  |
| `SensorRun` | `RUN_OF` | `Sensor` | 0..* | **new** |  |
| `Sensor` | `VALIDATED_BY` | `Fixture` | 0..* | **new** |  |
| `Verdict` | `VERDICT_CITES` | `Policy` | 0..* | **new** |  |
| `Verdict` | `VERDICT_FOR` | `Scenario` | 0..* | **new** |  |


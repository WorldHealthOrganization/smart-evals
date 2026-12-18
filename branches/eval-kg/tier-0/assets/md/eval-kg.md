# The eval KG: tables

Generated 2026-12-18 07:27 UTC by tools/bin/build-site.mjs from schema/schema.json.

## Summary

Compared: main → eval-kg/tier-0.

| Tier | Classes | new | changed | removed | Links | new | changed | removed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tier 0 | 6 | 6 | 0 | 0 | 15 | 15 | 0 | 0 |

## Tier 0

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| `Actor` | **new** |  | Abstract: anyone who can act in the harness, either a Human or an Agent. |
| `Agent` | **new** |  | An AI actor with a model lineage, a purpose and an autonomy level. |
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
| `Agent` | `purpose` | enum (required): author, reviewer | **new** |  |
| `Agent` | `autonomy` | enum (required): suggest, act-with-approval, act-in-scope | **new** |  |
| `Artifact` | `id` | string (required) | **new** | "<prefix>:<slug>", e.g. sensor:definition-quality |
| `Artifact` | `status` | enum (required): draft, proposed, accepted, deprecated, retired | **new** |  |
| `Artifact` | `created_at` | date (required) | **new** |  |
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
| `Specification` | `CREATED_BY` | `Actor` | 0..* | **new** | materialised from facets.common.created_by |
| `Artifact` | `DERIVED_FROM` | `Artifact` | 0..* | **new** | provenance of generated or rewritten content |
| `Artifact` | `HAS_TYPE` | `ArtifactType` | 1..1 | **new** |  |
| `Artifact` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Specification` | `OWNED_BY` | `Human` | 1..1 | **new** |  |
| `Artifact` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Specification` | `OWNER` | `Human` | 1..1 | **new** | Accountable human, never an agent |
| `Actor` | `SUPERSEDES` | `Actor` | 0..* | **new** | materialised from facets.common.supersedes |
| `Artifact` | `SUPERSEDES` | `Artifact` | 0..* | **new** | materialised from facets.common.supersedes |
| `ArtifactType` | `SUPERSEDES` | `ArtifactType` | 0..* | **new** | materialised from facets.common.supersedes |
| `Specification` | `SUPERSEDES` | `Specification` | 0..* | **new** | materialised from facets.common.supersedes |


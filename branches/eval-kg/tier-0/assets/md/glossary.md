# Glossary

Generated 2026-12-18 07:27 UTC.

## Terms of the framework

| Term | Also called | Definition |
| --- | --- | --- |
| **Change** |  | One step in building the schema: the smallest addition, change or removal that makes a failing test pass. |
| **Change record** | E-nnnn | The file that justifies a change: which elements it touches, why, what the gold records lose without it, the alternatives, and the human decision once taken. |
| **Decision** |  | Accept, reject or amend a change, written by the human who decides, with a link to where it was taken. The tools never write one. |
| **Element** |  | One part of the schema, named the same way everywhere: class:C, attr:C.a, value:C.a=v, link:L, end:L:from=C, inv:I. |
| **Eval KG** | evaluation knowledge graph | The graph that describes how specifications, content and agents are evaluated: what is measured, by what, against which examples, and who decides. Its schema is schema/schema.json. |
| **Gold record** | calibration content, fixture | A small piece of hand-checked content, drawn from a guideline with a source on each node, that the schema must accept. Public, and never used as hold-out. |
| **Hold-out** |  | Test content kept from the agents being evaluated, so a result cannot be reached by having seen the answer. Gold records are never hold-out. |
| **Schema** |  | The classes, attributes, links and rules the eval KG may contain. It starts empty and grows one reviewed change at a time. |
| **Seeded defect** |  | A deliberate mistake made in a copy of a gold record, with the findings it must produce. It is how a rule is tested: an added rule must catch at least one. |
| **SMART level** | L1, L2, L3, L4 | The layer of a SMART guideline that content belongs to: L1 narrative, L2 operational (with BPMN and DMN), L3 machine-readable, L4 executable. Not the same as a tier. |
| **Tier** |  | A stage of adoption of the eval KG, from 1 (measure and gate) to 5 (run and compare agents). Each tier is a set of changes built on the one before. |

## Concepts of the eval KG

| Concept | Kind | Tier | Status | Definition |
| --- | --- | --- | --- | --- |
| **Actor** | class | Tier 0 | **new** | Abstract: anyone who can act in the harness, either a Human or an Agent. |
| **Agent** | class | Tier 0 | **new** | An AI actor with a model lineage, a purpose and an autonomy level. |
| **Artifact** | class | Tier 0 | **new** | One authored or generated file or element of a specification, with a content hash and an origin (human-authored, agent-authored, generated or imported). |
| **ArtifactType** | class | Tier 0 | **new** | A kind of artifact with a known format and schema, such as a StructureDefinition, a ValueSet, an example or a narrative page. Sensors and policies declare which types they apply to. |
| **CONTAINS** | link | Tier 0 | **new** | _no definition yet_ |
| **CREATED_BY** | link | Tier 0 | **new** | materialised from facets.common.created_by |
| **DERIVED_FROM** | link | Tier 0 | **new** | provenance of generated or rewritten content |
| **HAS_TYPE** | link | Tier 0 | **new** | _no definition yet_ |
| **Human** | class | Tier 0 | **new** | A person with accountability. Owners, approvers and custodians are always humans. |
| **OWNED_BY** | link | Tier 0 | **new** | _no definition yet_ |
| **OWNER** | link | Tier 0 | **new** | Accountable human, never an agent |
| **Specification** | class | Tier 0 | **new** | A specification under authoring, such as an IG, a SMART guideline or an architecture model. The root that artifacts, policies and baselines attach to. |
| **SUPERSEDES** | link | Tier 0 | **new** | materialised from facets.common.supersedes |


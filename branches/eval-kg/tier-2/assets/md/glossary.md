# Glossary

Generated 2026-12-17 13:46 UTC.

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
| **Actor** | class | Tier 1 | **new** | Abstract: anyone who can act in the harness, either a Human or an Agent. |
| **AFFECTS** | link | Tier 1 | **new** | _no definition yet_ |
| **Agent** | class | Tier 1 | **new** | An AI actor with a model lineage, a purpose, an autonomy level and a budget of gate attempts. It runs in a specific environment. |
| **ANCHORED_BY** | link | Tier 2 | **new** | _no definition yet_ |
| **ApplicabilityCondition** | class | Tier 2 | **new** | A condition, declared before any run, under which a sensor or one of its rules does not apply. A run may be recorded as not applicable only by pointing at one. If the condition cannot be decided, a human reviews it or the check fails. |
| **APPLIES_TO** | link | Tier 1 | **new** | _no definition yet_ |
| **Artifact** | class | Tier 1 | **new** | One authored or generated file or element of a specification, with a content hash and an origin (human-authored, agent-authored, generated or imported). |
| **ArtifactType** | class | Tier 1 | **new** | A kind of artifact with a known format and schema, such as a StructureDefinition, a ValueSet, an example or a narrative page. Sensors and policies declare which types they apply to. |
| **Baseline** | class | Tier 2 | **new** | A snapshot of accepted findings for a specification and policy. Gates use it as a ratchet: no worse than the baseline. |
| **BASELINE_FOR** | link | Tier 2 | **new** | _no definition yet_ |
| **BASELINE_OF_POLICY** | link | Tier 2 | **new** | _no definition yet_ |
| **BINDS** | link | Tier 2 | **new** | _no definition yet_ |
| **CAUGHT_BY** | link | Tier 2 | **new** | _no definition yet_ |
| **CITES** | link | Tier 1 | **new** | _no definition yet_ |
| **CONTAINS** | link | Tier 1 | **new** | _no definition yet_ |
| **COVERS** | link | Tier 1 | **new** | _no definition yet_ |
| **CREATED_BY** | link | Tier 1 | **new** | materialised from facets.common.created_by |
| **DECLARES** | link | Tier 2 | **new** | _no definition yet_ |
| **DERIVED_FROM** | link | Tier 1 | **new** | provenance of generated or rewritten content |
| **DETECTS** | link | Tier 1 | **new** | _no definition yet_ |
| **EXTENDS** | link | Tier 1 | **new** | acyclic |
| **FailureMode** | class | Tier 1 | **new** | A named way a specification can go wrong, with where it was discovered. Every sensor exists to detect at least one. |
| **Feature** | class | Tier 1 | **new** | A Gherkin feature file in a suite, with tags and a content hash. |
| **Finding** | class | Tier 1 | **new** | One structured result of a sensor run: rule, location, severity, evidence and a suggested action. Append-only; corrections add new findings. |
| **FINDING_ON** | link | Tier 1 | **new** | _no definition yet_ |
| **Fixture** | class | Tier 1 | **new** | A known-good, known-bad, adversarial or seeded-defect example used to calibrate a sensor, with the findings it should produce. |
| **GAMED_BY** | link | Tier 2 | **new** | _no definition yet_ |
| **GamingMode** | class | Tier 2 | **new** | A known way a sensor can be satisfied without achieving the outcome, with whether it has been observed. Tripwires watch for these. |
| **GOVERNED_BY** | link | Tier 1 | **new** | _no definition yet_ |
| **HAS_CONDITION** | link | Tier 2 | **new** | the only ways a sensor, or one of its rules, may be skipped |
| **HAS_FEATURE** | link | Tier 1 | **new** | _no definition yet_ |
| **HAS_SCENARIO** | link | Tier 1 | **new** | _no definition yet_ |
| **HAS_TYPE** | link | Tier 1 | **new** | _no definition yet_ |
| **Human** | class | Tier 1 | **new** | A person with accountability. Owners, approvers and custodians are always humans. |
| **INCLUDES** | link | Tier 1 | **new** | _no definition yet_ |
| **Judge** | class | Tier 2 | **new** | The model and prompt behind an inferential sensor. Its lineage must differ from the agents that author the content it judges. |
| **NOT_APPLICABLE_BY** | link | Tier 2 | **new** | a run with status not-applicable points at the condition that allowed it (INV-35) |
| **Outcome** | class | Tier 2 | **new** | What the harness actually cares about, for example implementers understanding an element without reading its parent. A sensor is only a proxy for it. |
| **OutcomeAnchor** | class | Tier 2 | **new** | A lagging indicator used to check a proxy against reality, such as ballot comments escaping per release or an independent conformance test result. |
| **OWNED_BY** | link | Tier 1 | **new** | _no definition yet_ |
| **OWNER** | link | Tier 1 | **new** | Accountable human, never an agent |
| **PAIRS_WITH** | link | Tier 1 | **new** | symmetric; the two sensors pull in opposite directions |
| **Parameter** | class | Tier 2 | **new** | A tunable value declared by a sensor, with its default, how it may be overridden (locked, tighten-only, maintainer-only or free) and which direction is stricter. |
| **Policy** | class | Tier 1 | **new** | A named, versioned, reusable statement of what is acceptable: which sensors apply to what, with which parameters, which findings gate, and the baseline and suppression rules. |
| **PRODUCED** | link | Tier 1 | **new** | _no definition yet_ |
| **Profile** | class | Tier 2 | **new** | A layer of parameter values at spec-type, specification or feature level. Layers resolve by precedence, with tighten-only enforced. |
| **PROXY_FOR** | link | Tier 2 | **new** | _no definition yet_ |
| **RAN_ON** | link | Tier 1 | **new** | _no definition yet_ |
| **Rubric** | class | Tier 2 | **new** | The criteria a judge applies. Versioned and protected, and not readable by authoring agents. |
| **RUN_OF** | link | Tier 1 | **new** | _no definition yet_ |
| **Scenario** | class | Tier 1 | **new** | One Gherkin scenario. It cites a policy instead of restating thresholds, and can cover model elements or artifact types. |
| **Sensor** | class | Tier 1 | **new** | A detector for one failure mode: computational, inferential or human. It returns structured findings and never decides pass or fail on its own. |
| **SensorRun** | class | Tier 1 | **new** | One execution of a sensor on an artifact with its effective parameters. Append-only. |
| **Specification** | class | Tier 1 | **new** | A specification under authoring, such as an IG, a SMART guideline or an architecture model. The root that artifacts, policies and baselines attach to. |
| **Suite** | class | Tier 1 | **new** | A group of features of one class: predefined, content, proposed or holdout. The class decides who can change it and who can see it. |
| **SUPERSEDES** | link | Tier 1 | **new** | materialised from facets.common.supersedes |
| **SUPPRESSED_BY** | link | Tier 2 | **new** | _no definition yet_ |
| **SUPPRESSES** | link | Tier 2 | **new** | _no definition yet_ |
| **Suppression** | class | Tier 2 | **new** | A first-class, expiring waiver of one rule at one location, with a reason and a human approver. It replaces ignore files. |
| **SUPPRESSION_ON** | link | Tier 2 | **new** | _no definition yet_ |
| **Tripwire** | class | Tier 2 | **new** | A meta-sensor over the harness itself, for example a diff that adds suppressions or weakens a threshold. It can alert, block or require a human. |
| **USES_JUDGE** | link | Tier 2 | **new** | _no definition yet_ |
| **USES_PROFILE** | link | Tier 2 | **new** | _no definition yet_ |
| **USES_RUBRIC** | link | Tier 2 | **new** | _no definition yet_ |
| **VALIDATED_BY** | link | Tier 1 | **new** | _no definition yet_ |
| **Verdict** | class | Tier 1 | **new** | The outcome of a scenario in a test run (SUCCESS, FAILURE or UNDEFINED), citing the policy version applied. Append-only. |
| **VERDICT_CITES** | link | Tier 1 | **new** | _no definition yet_ |
| **VERDICT_FOR** | link | Tier 1 | **new** | _no definition yet_ |


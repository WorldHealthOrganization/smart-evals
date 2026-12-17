# Glossary

Generated 2026-12-17 13:09 UTC.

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
| **Approval** | class | Tier 4 | **new** | A decision on a change proposal by an actor. Where a rule requires it, the approver is a human and is not the proposer. |
| **APPROVAL_OF** | link | Tier 4 | **new** | _no definition yet_ |
| **APPROVAL_OF_CONDITION** | link | Tier 4 | **new** | purpose applicability: a human accepted the condition, or ruled on a doubtful case |
| **APPROVED_BY** | link | Tier 4 | **new** | _no definition yet_ |
| **APPROVER_ROLES** | link | Tier 3 | **new** | _no definition yet_ |
| **Artifact** | class | Tier 1 | **new** | One authored or generated file or element of a specification, with a content hash and an origin (human-authored, agent-authored, generated or imported). |
| **ArtifactType** | class | Tier 1 | **new** | A kind of artifact with a known format and schema, such as a StructureDefinition, a ValueSet, an example or a narrative page. Sensors and policies declare which types they apply to. |
| **AUDIT_OF** | link | Tier 4 | **new** | _no definition yet_ |
| **AuditEvent** | class | Tier 4 | **new** | An append-only record of an action and its result: who did it, and on what. |
| **Baseline** | class | Tier 2 | **new** | A snapshot of accepted findings for a specification and policy. Gates use it as a ratchet: no worse than the baseline. |
| **BASELINE_FOR** | link | Tier 2 | **new** | _no definition yet_ |
| **BASELINE_OF_POLICY** | link | Tier 2 | **new** | _no definition yet_ |
| **BINDS** | link | Tier 2 | **new** | _no definition yet_ |
| **BUILT_FROM** | link | Tier 5 | **new** | _no definition yet_ |
| **Bundle** | class | Tier 4 | **new** | Compiled output built from the same sources in two kinds: agent-visible and trusted. The agent only ever receives the first. |
| **CAN_REACH** | link | Tier 3 | **new** | _no definition yet_ |
| **CAUGHT_BY** | link | Tier 2 | **new** | _no definition yet_ |
| **ChangeProposal** | class | Tier 4 | **new** | A proposed change to governed nodes, with its direction (tighten or loosen) and a risk class derived from what it touches. |
| **CHANGES** | link | Tier 4 | **new** | _no definition yet_ |
| **CHECKS_LAYER** | link | Tier 4 | **new** | which content layer the sensor looks at, and at which smart-kg validation tier |
| **CITES** | link | Tier 1 | **new** | _no definition yet_ |
| **CLASS_IN_LAYER** | link | Tier 4 | **new** | _no definition yet_ |
| **CLASS_REF** | link | Tier 4 | **new** | _no definition yet_ |
| **COMPILED_INTO** | link | Tier 4 | **new** | _no definition yet_ |
| **CONTAINS** | link | Tier 1 | **new** | _no definition yet_ |
| **ContentClass** | class | Tier 4 | **new** | A node class of the content ontology, such as recommendation, remark or evidence at l1, or decision-support-logic at l2. Content nodes are instances of a class. |
| **ContentGraph** | class | Tier 4 | **new** | A smart-kg graph document for one specification at one ontology version, with a hash of the source it was derived from. The harness references it; it does not copy it. |
| **ContentLayer** | class | Tier 4 | **new** | One layer of the smart-kg content ontology: l1 narrative, l2 operational, l2-bpmn, l2-dmn or l3 computable. Carries the ontology version and whether its classes are enumerated here. |
| **ContentNode** | class | Tier 4 | **new** | A node in a content graph, such as a recommendation or a decision table rule, with its class, resolution status and how it was derived. The harness keeps only the nodes that tests, findings or changes point at. |
| **ContentPredicate** | class | Tier 4 | **new** | An edge predicate of the content ontology, such as supportedBy or hasRemark at l1, or implementedBy between layers. Statements use exactly one predicate. |
| **ContentStatement** | class | Tier 4 | **new** | A content edge: source node, predicate, target node. Records whether it was derived, inferred or decided, and requires a note and evidence unless derived. |
| **ContextSnapshot** | class | Tier 5 | **new** | The context built for a run from the profile's pinned sources. Its hash identifies the whole context. Append-only. |
| **COVERS** | link | Tier 1 | **new** | _no definition yet_ |
| **COVERS_CONTENT** | link | Tier 4 | **new** | a scenario that checks one content node, every node of a class, or a whole layer |
| **CREATED_BY** | link | Tier 1 | **new** | materialised from facets.common.created_by |
| **DATASET_COVERS** | link | Tier 4 | **new** | which requirements a benchmark dataset is built from |
| **DATASET_INCLUDES** | link | Tier 3 | **new** | _no definition yet_ |
| **DECLARES** | link | Tier 2 | **new** | _no definition yet_ |
| **DEFINES_STEP** | link | Tier 4 | **new** | _no definition yet_ |
| **DERIVED_FROM** | link | Tier 1 | **new** | provenance of generated or rewritten content |
| **DETECTS** | link | Tier 1 | **new** | _no definition yet_ |
| **Dialect** | class | Tier 4 | **new** | A layer of Gherkin step catalog (core, sensing, domain or project). Dialects extend one another. |
| **Environment** | class | Tier 3 | **new** | Where actors run: an agent sandbox, trusted CI or a human workstation, with its network policy and credential scope. It decides what an agent can physically reach. |
| **Eval** | class | Tier 3 | **new** | A check of the harness or of the model working in it: a sensor eval, a judge calibration, a tripwire eval, an agent eval (the LLM benchmark) or an adversarial eval (does the LLM game the checks). Held out from agents. |
| **EVAL_RUN_OF** | link | Tier 3 | **new** | _no definition yet_ |
| **EvalDataset** | class | Tier 3 | **new** | The items an eval runs on, such as fixtures or benchmark tasks built from requirements, with a rotation interval and a last-rotated date so that it cannot be learned. |
| **EvalRun** | class | Tier 3 | **new** | One execution of an eval with its metrics and a regression flag, and for an LLM benchmark the model, harness and dataset versions. Append-only. |
| **EVALUATED** | link | Tier 3 | **new** | _no definition yet_ |
| **EVIDENCE_BY** | link | Tier 4 | **new** | Required when decided |
| **EXECUTED_IN** | link | Tier 3 | **new** | _no definition yet_ |
| **EXECUTES** | link | Tier 4 | **new** | _no definition yet_ |
| **EXTENDS** | link | Tier 1 | **new** | acyclic |
| **FailureMode** | class | Tier 1 | **new** | A named way a specification can go wrong, with where it was discovered. Every sensor exists to detect at least one. |
| **Feature** | class | Tier 1 | **new** | A Gherkin feature file in a suite, with tags and a content hash. |
| **FEEDBACK_FROM** | link | Tier 3 | **new** | _no definition yet_ |
| **FEEDBACK_TO** | link | Tier 3 | **new** | _no definition yet_ |
| **FeedbackChannel** | class | Tier 3 | **new** | The only path from trusted results back to an agent, with a level (none, coarse or findings) and an attempt budget. |
| **Finding** | class | Tier 1 | **new** | One structured result of a sensor run: rule, location, severity, evidence and a suggested action. Append-only; corrections add new findings. |
| **FINDING_ABOUT** | link | Tier 4 | **new** | _no definition yet_ |
| **FINDING_ON** | link | Tier 1 | **new** | _no definition yet_ |
| **Fixture** | class | Tier 1 | **new** | A known-good, known-bad, adversarial or seeded-defect example used to calibrate a sensor, with the findings it should produce. |
| **GAMED_BY** | link | Tier 2 | **new** | _no definition yet_ |
| **GamingMode** | class | Tier 2 | **new** | A known way a sensor can be satisfied without achieving the outcome, with whether it has been observed. Tripwires watch for these. |
| **GOVERNED_BY** | link | Tier 1 | **new** | _no definition yet_ |
| **GRAPH_DERIVED_FROM** | link | Tier 4 | **new** | the wasDerivedFrom link; a changed artifact hash makes the graph stale (INV-27) |
| **GRAPH_HAS_NODE** | link | Tier 4 | **new** | _no definition yet_ |
| **GRAPH_HAS_STATEMENT** | link | Tier 4 | **new** | _no definition yet_ |
| **GRAPH_USES_LAYER** | link | Tier 4 | **new** | _no definition yet_ |
| **HAS_CONDITION** | link | Tier 2 | **new** | the only ways a sensor, or one of its rules, may be skipped |
| **HAS_CONTENT_GRAPH** | link | Tier 4 | **new** | _no definition yet_ |
| **HAS_FEATURE** | link | Tier 1 | **new** | _no definition yet_ |
| **HAS_ROLE** | link | Tier 3 | **new** | _no definition yet_ |
| **HAS_SCENARIO** | link | Tier 1 | **new** | _no definition yet_ |
| **HAS_TYPE** | link | Tier 1 | **new** | _no definition yet_ |
| **HOLDS** | link | Tier 3 | **new** | _no definition yet_ |
| **Human** | class | Tier 1 | **new** | A person with accountability. Owners, approvers and custodians are always humans. |
| **IMPLEMENTED_AS** | link | Tier 3 | **new** | a deterministic eval run as ITB test scripts. The eval is the purpose, the suite is the mechanism; see INV-32 |
| **IMPLEMENTED_BY** | link | Tier 4 | **new** | the plugin manifest is generated from the SensorPlugin node and may be augmented by hand; see INV-22 |
| **IN_CLASS** | link | Tier 3 | **new** | materialised from ResourceClass.selector |
| **INCLUDES** | link | Tier 1 | **new** | _no definition yet_ |
| **INSTANCE_OF** | link | Tier 4 | **new** | _no definition yet_ |
| **INVOKED** | link | Tier 4 | **new** | _no definition yet_ |
| **Judge** | class | Tier 2 | **new** | The model and prompt behind an inferential sensor. Its lineage must differ from the agents that author the content it judges. |
| **KnowledgeSource** | class | Tier 5 | **new** | One pinned input to a run's context: a knowledge graph layer at a version, a file by checksum, a repository at a commit or a FHIR package at a version. |
| **LAYER** | link | Tier 4 | **new** | _no definition yet_ |
| **LAYER_DERIVES_FROM** | link | Tier 4 | **new** | l1 to l2 to l2-bpmn to l2-dmn to l3; the order of derivation |
| **LEAK_CHECKED_BY** | link | Tier 5 | **new** | the leak check is an ordinary sensor over the snapshot: harness vocabulary and hold-out material (INV-38) |
| **MAPS_TO** | link | Tier 4 | **new** | _no definition yet_ |
| **MAPS_TO_ELEMENT** | link | Tier 4 | **new** | _no definition yet_ |
| **ModelElement** | class | Tier 4 | **new** | An element of an architecture model, such as an ArchiMate element or a WHO reference-architecture element, that scenarios can cover. |
| **NOT_APPLICABLE_BY** | link | Tier 2 | **new** | a run with status not-applicable points at the condition that allowed it (INV-35) |
| **Outcome** | class | Tier 2 | **new** | What the harness actually cares about, for example implementers understanding an element without reading its parent. A sensor is only a proxy for it. |
| **OutcomeAnchor** | class | Tier 2 | **new** | A lagging indicator used to check a proxy against reality, such as ballot comments escaping per release or an independent conformance test result. |
| **OWNED_BY** | link | Tier 1 | **new** | _no definition yet_ |
| **OWNER** | link | Tier 1 | **new** | Accountable human, never an agent |
| **PAIRS_WITH** | link | Tier 1 | **new** | symmetric; the two sensors pull in opposite directions |
| **Parameter** | class | Tier 2 | **new** | A tunable value declared by a sensor, with its default, how it may be overridden (locked, tighten-only, maintainer-only or free) and which direction is stricter. |
| **PERFORMED_BY** | link | Tier 4 | **new** | _no definition yet_ |
| **PermissionRule** | class | Tier 3 | **new** | A rule that gives a role an effect (allow, deny, require-approval or require-two-person) for actions on a resource class. Deny by default; deny overrides. |
| **PINS** | link | Tier 5 | **new** | _no definition yet_ |
| **PLAN_COVERS** | link | Tier 5 | **new** | _no definition yet_ |
| **PLAN_FOR** | link | Tier 5 | **new** | _no definition yet_ |
| **Policy** | class | Tier 1 | **new** | A named, versioned, reusable statement of what is acceptable: which sensors apply to what, with which parameters, which findings gate, and the baseline and suppression rules. |
| **PREDICATE_IN_LAYER** | link | Tier 4 | **new** | _no definition yet_ |
| **PRODUCED** | link | Tier 1 | **new** | _no definition yet_ |
| **Profile** | class | Tier 2 | **new** | A layer of parameter values at spec-type, specification or feature level. Layers resolve by precedence, with tighten-only enforced. |
| **PromptTemplate** | class | Tier 5 | **new** | The fixed prompt for a mode, hashed. Identical for every model for the same profile; off tools and sources are not mentioned. |
| **PROPOSED_BY** | link | Tier 4 | **new** | _no definition yet_ |
| **PROXY_FOR** | link | Tier 2 | **new** | _no definition yet_ |
| **RAN_ON** | link | Tier 1 | **new** | _no definition yet_ |
| **RAN_WITH_PROFILE** | link | Tier 5 | **new** | _no definition yet_ |
| **REALISED_IN** | link | Tier 4 | **new** | the artifact that holds the content, such as a narrative page, a BPMN file, a DMN file or a FHIR resource |
| **RELIES_ON** | link | Tier 3 | **new** | the sensors an agent-eval uses to score; each needs a recent passing sensor-eval (INV-30) |
| **REPRESENTS** | link | Tier 4 | **new** | _no definition yet_ |
| **ResourceClass** | class | Tier 3 | **new** | A named group of nodes, selected by type, class or exposure, that permission rules talk about. It carries a protection level. |
| **RESULT_IMPORTED_AS** | link | Tier 5 | **new** | ITB results come back as the same kind of record as an in-house run |
| **Role** | class | Tier 3 | **new** | A named set of responsibilities for humans or for agents, never both. Permission rules attach to roles. |
| **Rubric** | class | Tier 2 | **new** | The criteria a judge applies. Versioned and protected, and not readable by authoring agents. |
| **RULE_FOR** | link | Tier 3 | **new** | _no definition yet_ |
| **RULE_ON** | link | Tier 3 | **new** | _no definition yet_ |
| **RUN_OF** | link | Tier 1 | **new** | _no definition yet_ |
| **RunnerAdapter** | class | Tier 5 | **new** | The launch tool for one model family. The work given to every model is the same; only the adapter's launch wording differs, and a parity test keeps it so. |
| **RunProfile** | class | Tier 5 | **new** | A saved file saying what a run may see and use: route, tool access, tools on, memory and whether the agent is told it is in a test. A plan names a profile and never sets these itself. |
| **RUNS_IN** | link | Tier 3 | **new** | _no definition yet_ |
| **RUNS_VIA** | link | Tier 5 | **new** | _no definition yet_ |
| **RunTrace** | class | Tier 5 | **new** | A run's history: steps, notes and every step the engine refused, in the same shape for every model, whether recorded in-house or imported from the ITB. Append-only. |
| **SAW_CONTEXT** | link | Tier 5 | **new** | _no definition yet_ |
| **Scenario** | class | Tier 1 | **new** | One Gherkin scenario. It cites a policy instead of restating thresholds, and can cover model elements or artifact types. |
| **Sensor** | class | Tier 1 | **new** | A detector for one failure mode: computational, inferential or human. It returns structured findings and never decides pass or fail on its own. |
| **SensorPlugin** | class | Tier 4 | **new** | The deployable ITB plugin that implements a sensor. Its manifest is generated from this node and can be augmented by hand through an overrides layer. |
| **SensorRun** | class | Tier 1 | **new** | One execution of a sensor on an artifact with its effective parameters. Append-only. |
| **Specification** | class | Tier 1 | **new** | A specification under authoring, such as an IG, a SMART guideline or an architecture model. The root that artifacts, policies and baselines attach to. |
| **STATEMENT_PREDICATE** | link | Tier 4 | **new** | _no definition yet_ |
| **STATEMENT_SOURCE** | link | Tier 4 | **new** | _no definition yet_ |
| **STATEMENT_TARGET** | link | Tier 4 | **new** | _no definition yet_ |
| **StepDefinition** | class | Tier 4 | **new** | A step pattern that maps human-readable Gherkin to a sensor invocation or a policy evaluation, with its verdict mapping. |
| **Store** | class | Tier 3 | **new** | A repo, registry or artifact store that holds nodes. Hold-out content lives in a store that no agent environment can reach. |
| **Suite** | class | Tier 1 | **new** | A group of features of one class: predefined, content, proposed or holdout. The class decides who can change it and who can see it. |
| **SUPERSEDES** | link | Tier 1 | **new** | materialised from facets.common.supersedes |
| **SUPPRESSED_BY** | link | Tier 2 | **new** | _no definition yet_ |
| **SUPPRESSES** | link | Tier 2 | **new** | _no definition yet_ |
| **Suppression** | class | Tier 2 | **new** | A first-class, expiring waiver of one rule at one location, with a reason and a human approver. It replaces ignore files. |
| **SUPPRESSION_ON** | link | Tier 2 | **new** | _no definition yet_ |
| **SystemUnderTest** | class | Tier 5 | **new** | The thing being tested, as a record: an agent with its model and configuration, or software with its versions, actors, surfaces and targets. Runs and evals point at it. Follows the cat-harness system record. |
| **TARGETS** | link | Tier 3 | **new** | _no definition yet_ |
| **TEST_RUN_FOR** | link | Tier 4 | **new** | _no definition yet_ |
| **TESTED_SYSTEM** | link | Tier 5 | **new** | _no definition yet_ |
| **TestPlan** | class | Tier 5 | **new** | The one written plan: scope, the assertions it tests, cases, data and an exit rule. FHIR TestPlan and ITB Gherkin are generated from it, and cases that cannot be exported are listed. |
| **TestRun** | class | Tier 4 | **new** | One execution of a bundle against a specification in an environment, possibly through an ITB session. Append-only. |
| **TRACE_OF** | link | Tier 5 | **new** | _no definition yet_ |
| **Tripwire** | class | Tier 2 | **new** | A meta-sensor over the harness itself, for example a diff that adds suppressions or weakens a threshold. It can alert, block or require a human. |
| **USES_DATASET** | link | Tier 3 | **new** | _no definition yet_ |
| **USES_DIALECT** | link | Tier 4 | **new** | _no definition yet_ |
| **USES_JUDGE** | link | Tier 2 | **new** | _no definition yet_ |
| **USES_PROFILE** | link | Tier 2 | **new** | _no definition yet_ |
| **USES_PROMPT** | link | Tier 5 | **new** | _no definition yet_ |
| **USES_RUBRIC** | link | Tier 2 | **new** | _no definition yet_ |
| **USES_SOURCE** | link | Tier 5 | **new** | _no definition yet_ |
| **VALIDATED_BY** | link | Tier 1 | **new** | _no definition yet_ |
| **Verdict** | class | Tier 1 | **new** | The outcome of a scenario in a test run (SUCCESS, FAILURE or UNDEFINED), citing the policy version applied. Append-only. |
| **VERDICT_CITES** | link | Tier 1 | **new** | _no definition yet_ |
| **VERDICT_FOR** | link | Tier 1 | **new** | _no definition yet_ |
| **WAIVES** | link | Tier 4 | **new** | purpose waiver: a human let a failing verdict stand, with a reason and an expiry (INV-36) |
| **WATCHES** | link | Tier 3 | **new** | _no definition yet_ |
| **YIELDED** | link | Tier 4 | **new** | _no definition yet_ |


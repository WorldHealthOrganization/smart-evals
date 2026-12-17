# The SMART Guidelines KG: tables

Generated 2026-12-17 13:37 UTC from smart-kg: WorldHealthOrganization/smart-kg@main → WorldHealthOrganization/smart-kg@main.

## Summary

Compared: WorldHealthOrganization/smart-kg@main → WorldHealthOrganization/smart-kg@main.

| Layer | Classes | new | changed | removed | Links | new | changed | removed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [L1](l1.html) | 13 | 0 | 0 | 0 | 68 | 0 | 0 | 0 |
| [L2](l2.html) | 14 | 0 | 0 | 0 | 47 | 0 | 0 | 0 |
| [L2 BPMN](l2-bpmn.html) | 6 | 0 | 0 | 0 | 20 | 0 | 0 | 0 |
| [L2 DMN](l2-dmn.html) | 6 | 0 | 0 | 0 | 10 | 0 | 0 | 0 |
| [L3](l3.html) | 14 | 0 | 0 | 0 | 39 | 0 | 0 | 0 |

## L1

Authored, not generated. L1 holds what WHO says and where it is printed: layout (publication, section, element), content (recommendation, remark, key question, outcome, evidence, catalogued intervention, indicator) and the references a DAK uses to point at them (citation, reference entry, terminology code). Nothing in L1 points out of L1. Every class and edge is grounded in an artefact that exists today; groundedIn says which.

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| Citation (`citation`) |  | Reference | One citation string exactly as written in a DAK artefact. A cell holding several citations yields several nodes. Content-addressed in the DAK's namespace, so one string is one node across artefacts. |
| Evidence (`evidence`) |  | Concept | One row of an evidence profile: the evidence for one outcome of one key question, with its certainty (handbook §9.2). |
| Health intervention (`health-intervention`) |  | Concept | An intervention identified in a WHO catalogue or classification (UHC Compendium, ICHI, CDHI), digital interventions included. A peer of recommendation, not a recommendation. A DAK may draw on both. |
| Indicator (`indicator`) |  | Concept | A WHO indicator, identified by its published reference number. Printed in several places (HIV SI 2022: summary list, Table 2.3, reference sheet) and stored once. |
| Key question (`key-question`) |  | Concept | A question in PICO format, framed before the evidence search (handbook §7.1–7.4). P and C are verbatim text with codes through crossReferences; I is also joined to a catalogued intervention; O is the outcome node. |
| Outcome (`outcome`) |  | Concept | An outcome a guideline group chose to judge a key question by, with its importance in this guideline (handbook §7.6). A node because evidence attaches to it and one list is shared by several questions (ANC Web annex 1). Flat: one node per specific outcome. |
| Publication (`publication`) |  | Source | A WHO publication: a guideline of any of the handbook's types, a position paper, a summary table, a classification, implementation guidance, or a supplement. Metadata follows Dublin Core. |
| Publication element (`publication-element`) |  | Source | One printed block: a table, a table row, a footnote, a figure, a chart, an image, a flowchart, a box or a list. It records where something is printed and exactly what is printed that no content node holds. It carries no meaning of its own; meaning lives in content nodes, joined by presentedIn. |
| Publication section (`publication-section`) |  | Source | A chapter, annex or numbered section, at any depth. |
| Recommendation (`recommendation`) |  | Concept | A normative statement from a WHO guideline. Kinds other than a graded recommendation (context-specific, research-only, good practice statement, no-recommendation) are the same node with a different kind. |
| Reference entry (`reference-entry`) |  | Reference | One row of a DAK artefact's own reference list: '(1)' and the full bibliographic text and URL it stands for. Resolved once; every citation numbered to it shares the result. |
| Remark (`remark`) |  | Concept | A remark attached to a recommendation (handbook §10.6). May also be printed as a table footnote. |
| Terminology code (`terminology-code`) |  | Reference | A code in an external terminology — ICD-10, ICD-11, SNOMED CT, ATC, or a WHO classification such as CDHI. CROSS-REFERENCE ONLY. It records system, code and display, and asserts NOTHING about the terminology: no hierarchy, no subsumption, no synonyms, no post-coordination. The terminology has its own authority, its own release cycle and its own tooling, and a partial copy here would be wrong within one release. Resolve meaning against the terminology server, not against this graph. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| Citation (`citation`) | `text` | string |  |  |
| Citation (`citation`) | `numbering` | string |  |  |
| Citation (`citation`) | `citationKind` | enum: reference, placeholder |  | From the value set citation-kind. Whether a citation string names a source, or stands in for one that is missing. |
| Citation (`citation`) | `resolutionStatus` | enum: unresolved, resolved, ambiguous |  | From the value set resolution-status. Whether a citation string has been matched to what it cites. `ambiguous` is a legitimate terminal state — two publications with similar titles is a question for a person — and must not be collapsed to resolved. |
| Evidence (`evidence`) | `evidenceType` | enum: effect, qualitative, resource-use, other |  | From the value set evidence-type. Which kind of evidence a row is, and so which scale its certainty is on: GRADE for effects, GRADE-CERQual for qualitative findings. |
| Evidence (`evidence`) | `certainty` | enum: high, moderate, low, very-low |  | From the value set certainty. GRADE certainty of evidence. The 2014 handbook calls it quality of evidence and names certainty as a synonym (§9.1). Rated per outcome on evidence; the overall certainty on a recommendation is the lowest across its critical outcomes (§9.6). |
| Evidence (`evidence`) | `summary` | string |  |  |
| Evidence (`evidence`) | `studyCount` | string |  |  |
| Evidence (`evidence`) | `citation` | string |  |  |
| Evidence (`evidence`) | `contentHash` | string |  |  |
| Health intervention (`health-intervention`) | `identifier` | string |  |  |
| Health intervention (`health-intervention`) | `name` | string |  |  |
| Health intervention (`health-intervention`) | `description` | string |  |  |
| Health intervention (`health-intervention`) | `interventionType` | enum: medicine, vaccine, diagnostic, procedure, device-product, behavioural, public-health, health-system, health-information, digital |  | From the value set intervention-type. DRAFT. What kind of intervention a recommendation or catalogued intervention concerns. To be aligned with the UHC Compendium's categories once checked. |
| Indicator (`indicator`) | `refNo` | string |  |  |
| Indicator (`indicator`) | `shortName` | string |  |  |
| Indicator (`indicator`) | `definition` | string |  |  |
| Indicator (`indicator`) | `numerator` | string |  |  |
| Indicator (`indicator`) | `denominator` | string |  |  |
| Indicator (`indicator`) | `variants` | string |  |  |
| Indicator (`indicator`) | `whatItMeasures` | string |  |  |
| Indicator (`indicator`) | `rationale` | string |  |  |
| Indicator (`indicator`) | `methodOfMeasurement` | string |  |  |
| Indicator (`indicator`) | `disaggregation` | string |  |  |
| Indicator (`indicator`) | `programmeArea` | string |  |  |
| Indicator (`indicator`) | `isCore` | string |  |  |
| Indicator (`indicator`) | `isSurveyBased` | string |  |  |
| Indicator (`indicator`) | `changeStatus` | enum: new, updated, unchanged |  | From the value set change-status. Whether this edition of a consolidated guideline introduces, updates or carries a recommendation or indicator unchanged. Printed as NEW / UPDATE tags. |
| Indicator (`indicator`) | `contentHash` | string |  |  |
| Key question (`key-question`) | `identifier` | string |  |  |
| Key question (`key-question`) | `text` | string |  |  |
| Key question (`key-question`) | `population` | string |  |  |
| Key question (`key-question`) | `intervention` | string |  |  |
| Key question (`key-question`) | `comparator` | string |  |  |
| Key question (`key-question`) | `setting` | string |  |  |
| Key question (`key-question`) | `contentHash` | string |  |  |
| Outcome (`outcome`) | `name` | string |  |  |
| Outcome (`outcome`) | `importance` | enum: critical, important |  | From the value set outcome-importance. How the guideline development group rated an outcome on the 1–9 scale: 7–9 critical, 4–6 important. Unimportant outcomes are not carried into evidence profiles, so they have no code here. |
| Outcome (`outcome`) | `aliases` | string |  |  |
| Outcome (`outcome`) | `category` | string |  |  |
| Publication (`publication`) | `title` | string |  |  |
| Publication (`publication`) | `creator` | string |  |  |
| Publication (`publication`) | `publisher` | string |  |  |
| Publication (`publication`) | `issued` | string |  |  |
| Publication (`publication`) | `modified` | string |  |  |
| Publication (`publication`) | `version` | string |  |  |
| Publication (`publication`) | `identifiers` | string |  |  |
| Publication (`publication`) | `language` | string |  |  |
| Publication (`publication`) | `rights` | string |  |  |
| Publication (`publication`) | `url` | string |  |  |
| Publication (`publication`) | `sha256` | string |  |  |
| Publication (`publication`) | `publicationType` | enum: standard-guideline, consolidated-guideline, interim-guideline, rapid-advice-guideline, emergency-guideline, collaborative-guideline, external-guideline, adapted-guideline, position-paper, summary-table, classification, implementation-guidance, methodology, supplement |  | From the value set publication-type. What kind of publication this is. The distinction that matters most for provenance is guideline versus not: a summary table or position paper restates recommendations made elsewhere, and a §1.9 product makes none of its own. Conflating them makes a citation resolve to the wrong authority. |
| Publication (`publication`) | `grcStatus` | enum: approved, not-required, not-reviewed |  | From the value set grc-status. Whether the Guideline Review Committee approved the publication. All WHO publications containing recommendations must be approved (handbook §1.10.1); a consolidated guideline whose recommendations were all previously approved and unchanged does not require review (§1.7.2). Absent means not recorded — not the same as not reviewed. |
| Publication (`publication`) | `reviewBy` | string |  |  |
| Publication element (`publication-element`) | `elementType` | enum: table, table-row, footnote, figure, chart, image, flowchart, box, list |  | From the value set element-type. What kind of printed block a publication element is. |
| Publication element (`publication-element`) | `label` | string |  |  |
| Publication element (`publication-element`) | `caption` | string |  |  |
| Publication element (`publication-element`) | `pageRange` | string |  |  |
| Publication element (`publication-element`) | `ordinal` | string |  |  |
| Publication element (`publication-element`) | `rowType` | enum: header, group, data, note |  | From the value set row-type. The role of a row within a table. |
| Publication element (`publication-element`) | `columns` | string |  |  |
| Publication element (`publication-element`) | `columnMap` | string |  |  |
| Publication element (`publication-element`) | `cells` | string |  |  |
| Publication element (`publication-element`) | `text` | string |  |  |
| Publication element (`publication-element`) | `sha256` | string |  |  |
| Publication section (`publication-section`) | `heading` | string |  |  |
| Publication section (`publication-section`) | `number` | string |  |  |
| Publication section (`publication-section`) | `pageRange` | string |  |  |
| Publication section (`publication-section`) | `ordinal` | string |  |  |
| Recommendation (`recommendation`) | `identifier` | string |  |  |
| Recommendation (`recommendation`) | `statement` | string |  |  |
| Recommendation (`recommendation`) | `kind` | enum: recommendation, context-specific, research-context, good-practice-statement, no-recommendation |  | From the value set recommendation-kind. What sort of normative statement this is. Grading is optional: ANC 2016 prints a direction ('Recommended', 'Not recommended') and no GRADE strength. A strength always needs a direction. A good practice statement and a no-recommendation carry no strength or certainty, and a no-recommendation carries no direction. |
| Recommendation (`recommendation`) | `direction` | enum: for, against |  | From the value set recommendation-direction. For or against. The handbook prefers "we recommend against X" to "X is not recommended", which is ambiguous between against and no recommendation (§10.6). |
| Recommendation (`recommendation`) | `strength` | enum: strong, conditional |  | From the value set recommendation-strength. GRADE strength. Strength is not certainty: a strong recommendation can rest on low-certainty evidence and a conditional one on high. Record "weak" as conditional; the handbook treats them as synonyms (§10.4). |
| Recommendation (`recommendation`) | `overallCertainty` | enum: high, moderate, low, very-low |  | From the value set certainty. GRADE certainty of evidence. The 2014 handbook calls it quality of evidence and names certainty as a synonym (§9.1). Rated per outcome on evidence; the overall certainty on a recommendation is the lowest across its critical outcomes (§9.6). |
| Recommendation (`recommendation`) | `justification` | string |  |  |
| Recommendation (`recommendation`) | `status` | enum: current, under-review, superseded, withdrawn |  | From the value set recommendation-status. Whether a recommendation is still in force. Recommendations in one guideline go out of date at different times (§1.7.2), and a department that doubts a recommendation's validity should say so before the update is done (§12.5.4). This is what impact analysis filters on. |
| Recommendation (`recommendation`) | `changeStatus` | enum: new, updated, unchanged |  | From the value set change-status. Whether this edition of a consolidated guideline introduces, updates or carries a recommendation or indicator unchanged. Printed as NEW / UPDATE tags. |
| Recommendation (`recommendation`) | `intervention` | string |  |  |
| Recommendation (`recommendation`) | `interventionType` | enum: medicine, vaccine, diagnostic, procedure, device-product, behavioural, public-health, health-system, health-information, digital |  | From the value set intervention-type. DRAFT. What kind of intervention a recommendation or catalogued intervention concerns. To be aligned with the UHC Compendium's categories once checked. |
| Recommendation (`recommendation`) | `population` | string |  |  |
| Recommendation (`recommendation`) | `setting` | string |  |  |
| Recommendation (`recommendation`) | `provider` | string |  |  |
| Recommendation (`recommendation`) | `timing` | string |  |  |
| Recommendation (`recommendation`) | `contentHash` | string |  |  |
| Reference entry (`reference-entry`) | `number` | string |  |  |
| Reference entry (`reference-entry`) | `text` | string |  |  |
| Reference entry (`reference-entry`) | `url` | string |  |  |
| Reference entry (`reference-entry`) | `resolutionStatus` | enum: unresolved, resolved, ambiguous |  | From the value set resolution-status. Whether a citation string has been matched to what it cites. `ambiguous` is a legitimate terminal state — two publications with similar titles is a question for a person — and must not be collapsed to resolved. |
| Remark (`remark`) | `text` | string |  |  |
| Remark (`remark`) | `remarkType` | enum: definition, implementation, precaution, contraindication, subgroup, research-gap, training |  | From the value set remark-type. What a remark is for. Grounded in the six remarks attached to ANC recommendation A.1.1. |
| Remark (`remark`) | `ordinal` | string |  |  |
| Remark (`remark`) | `contentHash` | string |  |  |
| Terminology code (`terminology-code`) | `system` | string |  |  |
| Terminology code (`terminology-code`) | `code` | string |  |  |
| Terminology code (`terminology-code`) | `display` | string |  |  |
| Terminology code (`terminology-code`) | `version` | string |  |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| Citation (`citation`) | `numberedAs` | Reference entry (`reference-entry`) | 0..* |  | A citation's '(n)' to row n of the same artefact's reference list. Mechanical. |
| Citation (`citation`) | `resolvesTo` | Health intervention (`health-intervention`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Citation (`citation`) | `resolvesTo` | Indicator (`indicator`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Citation (`citation`) | `resolvesTo` | Publication (`publication`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Citation (`citation`) | `resolvesTo` | Publication element (`publication-element`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Citation (`citation`) | `resolvesTo` | Publication section (`publication-section`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Citation (`citation`) | `resolvesTo` | Recommendation (`recommendation`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Evidence (`evidence`) | `addresses` | Key question (`key-question`) | 0..* |  | A row of an evidence profile addresses a key question. |
| Evidence (`evidence`) | `definedIn` | Publication (`publication`) | 0..* |  | The one publication that issued this content: its authority. |
| Evidence (`evidence`) | `forOutcome` | Outcome (`outcome`) | 0..* |  | An evidence row grades one outcome. Optional: qualitative evidence may concern a criterion such as values. |
| Evidence (`evidence`) | `presentedIn` | Publication element (`publication-element`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Evidence (`evidence`) | `presentedIn` | Publication section (`publication-section`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Health intervention (`health-intervention`) | `classifiedAs (CDHI)` | Terminology code (`terminology-code`) | 0..* |  | Placement of a catalogued intervention in UHC, ICHI or CDHI. |
| Health intervention (`health-intervention`) | `classifiedAs (ICHI)` | Terminology code (`terminology-code`) | 0..* |  | Placement of a catalogued intervention in UHC, ICHI or CDHI. |
| Health intervention (`health-intervention`) | `classifiedAs (UHC)` | Terminology code (`terminology-code`) | 0..* |  | Placement of a catalogued intervention in UHC, ICHI or CDHI. |
| Health intervention (`health-intervention`) | `crossReferences` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Health intervention (`health-intervention`) | `definedIn` | Publication (`publication`) | 0..* |  | The one publication that issued this content: its authority. |
| Health intervention (`health-intervention`) | `presentedIn` | Publication element (`publication-element`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Health intervention (`health-intervention`) | `presentedIn` | Publication section (`publication-section`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Indicator (`indicator`) | `crossReferences` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Indicator (`indicator`) | `definedIn` | Publication (`publication`) | 0..* |  | The one publication that issued this content: its authority. |
| Indicator (`indicator`) | `justifiedBy` | Recommendation (`recommendation`) | 0..* |  | Why an indicator exists: the recommendation its rationale cites (HIV SI 2022, PRV.3). |
| Indicator (`indicator`) | `measures` | Health intervention (`health-intervention`) | 0..* |  | What an indicator counts: a catalogued intervention, or adherence to a recommendation (handbook Table 10.2). |
| Indicator (`indicator`) | `measures` | Recommendation (`recommendation`) | 0..* |  | What an indicator counts: a catalogued intervention, or adherence to a recommendation (handbook Table 10.2). |
| Indicator (`indicator`) | `presentedIn` | Publication element (`publication-element`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Indicator (`indicator`) | `presentedIn` | Publication section (`publication-section`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Key question (`key-question`) | `aboutIntervention` | Health intervention (`health-intervention`) | 0..* |  | The I of a key question, joined to a catalogued intervention. |
| Key question (`key-question`) | `crossReferences` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Key question (`key-question`) | `definedIn` | Publication (`publication`) | 0..* |  | The one publication that issued this content: its authority. |
| Key question (`key-question`) | `hasOutcome` | Outcome (`outcome`) | 0..* |  | A key question names an outcome. A list shared by several questions is one set of outcome nodes. |
| Key question (`key-question`) | `presentedIn` | Publication element (`publication-element`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Key question (`key-question`) | `presentedIn` | Publication section (`publication-section`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Outcome (`outcome`) | `crossReferences` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Outcome (`outcome`) | `definedIn` | Publication (`publication`) | 0..* |  | The one publication that issued this content: its authority. |
| Outcome (`outcome`) | `presentedIn` | Publication element (`publication-element`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Outcome (`outcome`) | `presentedIn` | Publication section (`publication-section`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Publication (`publication`) | `contains` | Publication section (`publication-section`) | 0..* |  | Layout containment only: publication, sections, elements. It never points at content. |
| Publication (`publication`) | `contains (unsectioned)` | Publication element (`publication-element`) | 0..* |  | Layout containment only: publication, sections, elements. It never points at content. |
| Publication (`publication`) | `hasSupplement` | Publication (`publication`) | 0..* |  | A guideline to its web annex or supplementary document (handbook §12.1). |
| Publication (`publication`) | `supersedes` | Publication (`publication`) | 0..* |  | This replaces that, between publications and between individual recommendations (handbook §1.7.2, §12.5; ANC Table 1 footnotes). |
| Publication element (`publication-element`) | `contains (part)` | Publication element (`publication-element`) | 0..* |  | table to row, row to footnote |
| Publication section (`publication-section`) | `contains` | Publication element (`publication-element`) | 0..* |  | Layout containment only: publication, sections, elements. It never points at content. |
| Publication section (`publication-section`) | `contains (subsection)` | Publication section (`publication-section`) | 0..* |  | Layout containment only: publication, sections, elements. It never points at content. |
| Recommendation (`recommendation`) | `answers` | Key question (`key-question`) | 0..* |  | A recommendation answers a key question. Many-to-many (handbook §7.4). |
| Recommendation (`recommendation`) | `crossReferences` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Recommendation (`recommendation`) | `crossReferences (intervention)` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Recommendation (`recommendation`) | `crossReferences (population)` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Recommendation (`recommendation`) | `crossReferences (provider)` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Recommendation (`recommendation`) | `crossReferences (setting)` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Recommendation (`recommendation`) | `crossReferences (timing)` | Terminology code (`terminology-code`) | 0..* |  | Names an external code. Records that a code was cited, never what it means. Terminology is a leaf. |
| Recommendation (`recommendation`) | `definedIn` | Publication (`publication`) | 0..* |  | The one publication that issued this content: its authority. |
| Recommendation (`recommendation`) | `hasRemark` | Remark (`remark`) | 0..* |  | A recommendation to a remark: definition, implementation, precaution, contraindication, subgroup, research gap or training. |
| Recommendation (`recommendation`) | `partOf` | Recommendation (`recommendation`) | 0..* |  | A sub-recommendation a), b) to its parent. Each part carries its own change status (HIV SI 2022). |
| Recommendation (`recommendation`) | `presentedIn` | Publication element (`publication-element`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Recommendation (`recommendation`) | `presentedIn` | Publication section (`publication-section`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Recommendation (`recommendation`) | `recommends` | Health intervention (`health-intervention`) | 0..* |  | A recommendation concerns a catalogued intervention. Optional: only when the mapping is known. |
| Recommendation (`recommendation`) | `refines` | Recommendation (`recommendation`) | 0..* |  | A recommendation narrows or conditions another. |
| Recommendation (`recommendation`) | `supersedes` | Recommendation (`recommendation`) | 0..* |  | This replaces that, between publications and between individual recommendations (handbook §1.7.2, §12.5; ANC Table 1 footnotes). |
| Recommendation (`recommendation`) | `supportedBy` | Evidence (`evidence`) | 0..* |  | A recommendation to the evidence it rests on. |
| Reference entry (`reference-entry`) | `resolvesTo` | Health intervention (`health-intervention`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Reference entry (`reference-entry`) | `resolvesTo` | Indicator (`indicator`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Reference entry (`reference-entry`) | `resolvesTo` | Publication (`publication`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Reference entry (`reference-entry`) | `resolvesTo` | Publication element (`publication-element`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Reference entry (`reference-entry`) | `resolvesTo` | Publication section (`publication-section`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Reference entry (`reference-entry`) | `resolvesTo` | Recommendation (`recommendation`) | 0..* |  | What a citation or reference entry refers to, as precisely as the string allows. Matching is a judgement: inferred, or decided when a person chose between candidates. |
| Remark (`remark`) | `definedIn` | Publication (`publication`) | 0..* |  | The one publication that issued this content: its authority. |
| Remark (`remark`) | `presentedIn` | Publication element (`publication-element`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |
| Remark (`remark`) | `presentedIn` | Publication section (`publication-section`) | 0..* |  | A place this content is printed, in any publication. Many per node. Restatement is presentedIn into a publication other than definedIn. The edge carries renderedText only when the printed wording differs from the stored text. |

## L2

The DAK component layer. DAK.fsh declares NINE components and this layer carries all of them -- eight as classes here, and healthInterventions as l1:health-intervention, which L1 already declares as its hinge to L2 -- plus a TENTH, scheduling-logic, which DAK.fsh omits and the published SOP treats as an active L2 input. The internals of BPMN and DMN files are NOT here: they are separate subgraphs, l2-bpmn and l2-dmn, because a DAK component points at a file by URI and what is inside that file is a different question with a different vocabulary, a different extractor and a different failure mode. This layer also carries the L1->L2 hop, because l1 cannot name an l2 class without a circular import.

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| Business Process Workflow (`business-process`) |  | Component | DAK component 4. NOT the BPMN file -- the component that points at one. `source 1..1 uri` is that pointer, and the BPMN's interior is the l2-bpmn subgraph, reached through the external-artifact this sourcedFrom targets. |
| Digital Adaptation Kit (`dak`) |  | Kit | The kit itself. Properties are exactly the metadata fields DAK.fsh declares and dak.json carries -- no more, so that a dak node can be produced from a real file without anything being invented. |
| Task Entry (`dak-task`) |  | Element | One entry of BusinessProcessWorkflow's `task 0..*` backbone: identifier, name, description. A node rather than a property because the same task is also drawn in the BPMN file, and the two lists have to be joinable to be checkable against each other. |
| Core Data Element (`data-element`) |  | Component | DAK component 5. CoreDataElement.fsh calls itself "the ONE EXCEPTION to allowing FHIR R4 models into the DAK LMs": `type` is one of valueset \| codesystem \| conceptmap \| logicalmodel and `canonical 1..1 uri` points at it. The canonical is recorded; nothing inside it is copied, because FHIR is its own query layer. |
| Decision-Support Logic (`decision-support-logic`) |  | Component | DAK component 6. The whole model is an id, an optional description and `source 1..1 uri` to a DMN file. Nothing about the decision itself -- which is the gap the l2-dmn subgraph fills. |
| External artefact (`external-artifact`) |  | Reference | A DAK file addressed by canonical URL: a BPMN process, a DMN decision table, a FHIR resource, a workbook. Deliberately opaque: it carries an IRI and a kind, and nothing about its interior. The L2-BPMN, L2-DMN and L3 classes that describe a file's interior elaborate this class at the same IRI. Moved here from L1 in 3.0 unchanged: a DAK file is the DAK's material, not WHO content. |
| Functional Requirement (`functional-requirement`) |  | Component | DAK component 8, first half. The as-a/I-want/so-that shape: `activity`, `capability[x]`, `benefit[x]`, and `actor 0..* Reference(SGActor)`. The 41 committed instances use the R5 SGRequirements profile rather than this logical model, so a real instance carries `statement` entries and a userstory extension; both shapes are accommodated and `profile` records which was read. |
| Non-Functional Requirement (`non-functional-requirement`) |  | Component | DAK component 8, second half. `requirement 1..1 markdown`, an optional category and classification codings. Kept separate from the functional half because the fields genuinely differ -- a non-functional requirement has no actor and no benefit. |
| Generic Persona (`persona`) |  | Component | DAK component 2. Grounded in GenericPersona.fsh -- title, id, description, otherNames, iscoCode bound to ISCO08ValueSet -- and in the 22 committed ActorDefinition instances that carry name, title, type and description. The two disagree about where ISCO lives, which the properties record rather than smooth over. |
| Program Indicator (`program-indicator`) |  | Component | DAK component 7. Named program-indicator and not `indicator` because L1 already declares an `indicator` -- one normatively defined in a publication. They are different things: this is the DAK's operational measure, and `derivedFrom` is how it points at the normative one. Collapsing them would silently merge a WHO definition with a country's implementation of it. |
| Requirement Statement (`requirement-statement`) |  | Element | One numbered, labelled statement inside a requirement, with a conformance verb. A node rather than a property because conformance is queried across a whole DAK -- 'every SHALL in this kit, and what fulfils it' is the question requirements exist to answer. It also carries its own success criteria, so 'what would show this SHALL is met' is answerable per statement rather than per requirement. |
| Scheduling Logic (`scheduling-logic`) |  | Component | When an intervention is due, as a DAK component. NOT declared by DAK.fsh -- it is added here because the published SOP lists Scheduling Logic as an active L2 input (spreadsheets under input/scheduling-logic), WHO's ArchiMate model declares it a BusinessObject realised by PlanDefinition, and L1's schedules needed an L2 component to reach (since L1 3.0, a recommendation's timing slot). Note that the SOP's own L3 row for scheduling is present but HTML-commented-out and there is no l3_schedulinglogic.md page, so WHO has drafted the mapping and not activated it; the L3 edge is licensed here as a deliberate departure, recorded rather than hidden. |
| Test Scenario (`test-scenario`) |  | Component | DAK component 9. `feature 1..1 uri` to a Gherkin feature file, plus an optional description. The feature file's interior is not modelled: no DAK in this estate ships one yet, so a subgraph for it would have no instance to check it against. |
| User Scenario (`user-scenario`) |  | Component | DAK component 3. A narrative describing how personas interact. Carries `personas 0..* id`, which is the only structured link between the narrative layer and the personas it names. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| Business Process Workflow (`business-process`) | `id` | string |  |  |
| Business Process Workflow (`business-process`) | `description` | string |  |  |
| Business Process Workflow (`business-process`) | `objectives` | string |  |  |
| Business Process Workflow (`business-process`) | `sourceKind` | string |  |  |
| Business Process Workflow (`business-process`) | `source` | string |  |  |
| Business Process Workflow (`business-process`) | `resolutionStatus` | string |  |  |
| Digital Adaptation Kit (`dak`) | `id` | string |  |  |
| Digital Adaptation Kit (`dak`) | `name` | string |  |  |
| Digital Adaptation Kit (`dak`) | `title` | string |  |  |
| Digital Adaptation Kit (`dak`) | `description` | string |  |  |
| Digital Adaptation Kit (`dak`) | `version` | string |  |  |
| Digital Adaptation Kit (`dak`) | `status` | string |  |  |
| Digital Adaptation Kit (`dak`) | `publicationUrl` | string |  |  |
| Digital Adaptation Kit (`dak`) | `previewUrl` | string |  |  |
| Digital Adaptation Kit (`dak`) | `canonicalUrl` | string |  |  |
| Digital Adaptation Kit (`dak`) | `license` | string |  |  |
| Digital Adaptation Kit (`dak`) | `copyrightYear` | string |  |  |
| Digital Adaptation Kit (`dak`) | `publisherName` | string |  |  |
| Digital Adaptation Kit (`dak`) | `publisherUrl` | string |  |  |
| Task Entry (`dak-task`) | `identifier` | string |  |  |
| Task Entry (`dak-task`) | `name` | string |  |  |
| Task Entry (`dak-task`) | `description` | string |  |  |
| Core Data Element (`data-element`) | `id` | string |  |  |
| Core Data Element (`data-element`) | `name` | string |  |  |
| Core Data Element (`data-element`) | `type` | string |  |  |
| Core Data Element (`data-element`) | `canonical` | string |  |  |
| Core Data Element (`data-element`) | `description` | string |  |  |
| Core Data Element (`data-element`) | `sourceKind` | string |  |  |
| Core Data Element (`data-element`) | `source` | string |  |  |
| Core Data Element (`data-element`) | `resolutionStatus` | string |  |  |
| Core Data Element (`data-element`) | `extractionRule` | string |  |  |
| Decision-Support Logic (`decision-support-logic`) | `id` | string |  |  |
| Decision-Support Logic (`decision-support-logic`) | `description` | string |  |  |
| Decision-Support Logic (`decision-support-logic`) | `sourceKind` | string |  |  |
| Decision-Support Logic (`decision-support-logic`) | `source` | string |  |  |
| Decision-Support Logic (`decision-support-logic`) | `resolutionStatus` | string |  |  |
| External artefact (`external-artifact`) | `iri` | string |  |  |
| External artefact (`external-artifact`) | `targetKind` | enum: dmn, bpmn, fhir-resource, spreadsheet, feature-file, document |  | From the value set artifact-kind. What kind of file an external artefact is. Moved with the class from L1, where it was free text. |
| External artefact (`external-artifact`) | `version` | string |  |  |
| Functional Requirement (`functional-requirement`) | `id` | string |  |  |
| Functional Requirement (`functional-requirement`) | `activity` | string |  |  |
| Functional Requirement (`functional-requirement`) | `capability` | string |  |  |
| Functional Requirement (`functional-requirement`) | `benefit` | string |  |  |
| Functional Requirement (`functional-requirement`) | `classification` | string |  |  |
| Functional Requirement (`functional-requirement`) | `title` | string |  |  |
| Functional Requirement (`functional-requirement`) | `description` | string |  |  |
| Functional Requirement (`functional-requirement`) | `profile` | string |  |  |
| Functional Requirement (`functional-requirement`) | `sourceKind` | string |  |  |
| Functional Requirement (`functional-requirement`) | `source` | string |  |  |
| Functional Requirement (`functional-requirement`) | `resolutionStatus` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `id` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `requirement` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `category` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `classification` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `title` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `description` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `profile` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `sourceKind` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `source` | string |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `resolutionStatus` | string |  |  |
| Generic Persona (`persona`) | `id` | string |  |  |
| Generic Persona (`persona`) | `title` | string |  |  |
| Generic Persona (`persona`) | `name` | string |  |  |
| Generic Persona (`persona`) | `description` | string |  |  |
| Generic Persona (`persona`) | `otherNames` | string |  |  |
| Generic Persona (`persona`) | `iscoCode` | string |  |  |
| Generic Persona (`persona`) | `personaType` | string |  |  |
| Generic Persona (`persona`) | `sourceKind` | string |  |  |
| Generic Persona (`persona`) | `source` | string |  |  |
| Generic Persona (`persona`) | `resolutionStatus` | string |  |  |
| Program Indicator (`program-indicator`) | `id` | string |  |  |
| Program Indicator (`program-indicator`) | `name` | string |  |  |
| Program Indicator (`program-indicator`) | `definition` | string |  |  |
| Program Indicator (`program-indicator`) | `numerator` | string |  |  |
| Program Indicator (`program-indicator`) | `denominator` | string |  |  |
| Program Indicator (`program-indicator`) | `disaggregation` | string |  |  |
| Program Indicator (`program-indicator`) | `description` | string |  |  |
| Program Indicator (`program-indicator`) | `sourceKind` | string |  |  |
| Program Indicator (`program-indicator`) | `source` | string |  |  |
| Program Indicator (`program-indicator`) | `resolutionStatus` | string |  |  |
| Requirement Statement (`requirement-statement`) | `key` | string |  |  |
| Requirement Statement (`requirement-statement`) | `label` | string |  |  |
| Requirement Statement (`requirement-statement`) | `requirement` | string |  |  |
| Requirement Statement (`requirement-statement`) | `conformance` | string |  |  |
| Requirement Statement (`requirement-statement`) | `successCriteria` | string |  |  |
| Scheduling Logic (`scheduling-logic`) | `id` | string |  |  |
| Scheduling Logic (`scheduling-logic`) | `description` | string |  |  |
| Scheduling Logic (`scheduling-logic`) | `sourceKind` | string |  |  |
| Scheduling Logic (`scheduling-logic`) | `source` | string |  |  |
| Scheduling Logic (`scheduling-logic`) | `resolutionStatus` | string |  |  |
| Test Scenario (`test-scenario`) | `id` | string |  |  |
| Test Scenario (`test-scenario`) | `feature` | string |  |  |
| Test Scenario (`test-scenario`) | `description` | string |  |  |
| Test Scenario (`test-scenario`) | `sourceKind` | string |  |  |
| Test Scenario (`test-scenario`) | `source` | string |  |  |
| Test Scenario (`test-scenario`) | `resolutionStatus` | string |  |  |
| User Scenario (`user-scenario`) | `id` | string |  |  |
| User Scenario (`user-scenario`) | `title` | string |  |  |
| User Scenario (`user-scenario`) | `description` | string |  |  |
| User Scenario (`user-scenario`) | `sourceKind` | string |  |  |
| User Scenario (`user-scenario`) | `source` | string |  |  |
| User Scenario (`user-scenario`) | `resolutionStatus` | string |  |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| Business Process Workflow (`business-process`) | `listsTask` | Task Entry (`dak-task`) | 0..* |  | BusinessProcessWorkflow declares `task 0..*` with identifier, name and description -- the same tasks the BPMN file draws. Two representations of one list, joined by identifier, which is why dak-task exists as a node rather than a property. |
| Business Process Workflow (`business-process`) | `realises` | User Scenario (`user-scenario`) | 0..* |  | A business process realises a user scenario. From `scenario 0..* id` on BusinessProcessWorkflow -- a bare id string, so an instance carries a resolutionStatus. |
| Business Process Workflow (`business-process`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |
| Citation (`citation`) | `appearsIn` | External artefact (`external-artifact`) | 0..* |  | A citation string appears in an L2 or L3 artefact at a stated location. |
| Digital Adaptation Kit (`dak`) | `hasComponent (businessProcesses)` | Business Process Workflow (`business-process`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (dataElements)` | Core Data Element (`data-element`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (decisionLogic)` | Decision-Support Logic (`decision-support-logic`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (healthInterventions)` | Health intervention (`health-intervention`) _(L1)_ | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (indicators)` | Program Indicator (`program-indicator`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (personas)` | Generic Persona (`persona`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (requirements)` | Functional Requirement (`functional-requirement`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (requirements)` | Non-Functional Requirement (`non-functional-requirement`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (schedulingLogic)` | Scheduling Logic (`scheduling-logic`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (testScenarios)` | Test Scenario (`test-scenario`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Digital Adaptation Kit (`dak`) | `hasComponent (userScenarios)` | User Scenario (`user-scenario`) | 0..* |  | A DAK contains one of its nine components. The qualifier carries the component name from DAK.fsh, so `dak hasComponent persona` and `dak hasComponent program-indicator` stay distinguishable when a query walks the kit. |
| Core Data Element (`data-element`) | `crossReferences` | Terminology code (`terminology-code`) _(L1)_ | 0..* |  |  |
| Core Data Element (`data-element`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |
| Decision-Support Logic (`decision-support-logic`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |
| Functional Requirement (`functional-requirement`) | `crossReferences` | Terminology code (`terminology-code`) _(L1)_ | 0..* |  |  |
| Functional Requirement (`functional-requirement`) | `derivedFrom` | Recommendation (`recommendation`) _(L1)_ | 0..* |  | Uses the derivedFrom predicate declared above (L1 3.0 points nothing out of L1, so the predicate lives here), as program-indicator derivedFrom indicator already does. Licensed here because l1 cannot name an l2 class. The requirement-level trace a reviewer asks for -- which recommendation this requirement comes from -- and a judgement: `inferred` or `decided`, with a note and evidence, never `derived`. |
| Functional Requirement (`functional-requirement`) | `fulfilledBy` | Generic Persona (`persona`) | 0..* |  | A functional requirement is fulfilled by a persona. THE ONE JOIN IN THIS LAYER THAT IS NOT STRING MATCHING: the committed instances write `actor[+] = Canonical(SGAuthoring.Persona.BusinessAnalyst)`, a canonical reference that resolves without guessing. It is the counter-example that shows the other joins are a choice, not a necessity. |
| Functional Requirement (`functional-requirement`) | `hasStatement` | Requirement Statement (`requirement-statement`) | 0..* |  | A requirement carries numbered, labelled statements with a conformance verb. 170 of them exist today. |
| Functional Requirement (`functional-requirement`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |
| Health intervention (`health-intervention`) | `implementedBy` | External artefact (`external-artifact`) | 0..* |  | Reused from l1, and licensed here for the L1->L2 hop that L1 could not declare itself: l1 cannot name an l2 class without a circular import, but l2 imports l1 and sees both ends. A recommendation is implemented by the DAK component that realises it. Always `inferred`, never `derived` -- deciding that a process realises a recommendation is adaptation, the judgement a DAK exists to record, and it carries a resolutionStatus like every other cross-artefact claim. Note health-intervention has NO implementedBy edge: the published SOP gives Health Interventions an L3 row of `n/a / n/a / n/a` and calls L1 recommendations inputs rather than outputs, so the trace runs through processes, decisions and indicators instead. |
| Indicator (`indicator`) | `implementedBy` | External artefact (`external-artifact`) | 0..* |  | Reused from l1, and licensed here for the L1->L2 hop that L1 could not declare itself: l1 cannot name an l2 class without a circular import, but l2 imports l1 and sees both ends. A recommendation is implemented by the DAK component that realises it. Always `inferred`, never `derived` -- deciding that a process realises a recommendation is adaptation, the judgement a DAK exists to record, and it carries a resolutionStatus like every other cross-artefact claim. Note health-intervention has NO implementedBy edge: the published SOP gives Health Interventions an L3 row of `n/a / n/a / n/a` and calls L1 recommendations inputs rather than outputs, so the trace runs through processes, decisions and indicators instead. |
| Indicator (`indicator`) | `implementedBy` | Program Indicator (`program-indicator`) | 0..* |  | Reused from l1, and licensed here for the L1->L2 hop that L1 could not declare itself: l1 cannot name an l2 class without a circular import, but l2 imports l1 and sees both ends. A recommendation is implemented by the DAK component that realises it. Always `inferred`, never `derived` -- deciding that a process realises a recommendation is adaptation, the judgement a DAK exists to record, and it carries a resolutionStatus like every other cross-artefact claim. Note health-intervention has NO implementedBy edge: the published SOP gives Health Interventions an L3 row of `n/a / n/a / n/a` and calls L1 recommendations inputs rather than outputs, so the trace runs through processes, decisions and indicators instead. |
| Non-Functional Requirement (`non-functional-requirement`) | `crossReferences` | Terminology code (`terminology-code`) _(L1)_ | 0..* |  |  |
| Non-Functional Requirement (`non-functional-requirement`) | `derivedFrom` | Recommendation (`recommendation`) _(L1)_ | 0..* |  | Uses the derivedFrom predicate declared above (L1 3.0 points nothing out of L1, so the predicate lives here), as program-indicator derivedFrom indicator already does. Licensed here because l1 cannot name an l2 class. The requirement-level trace a reviewer asks for -- which recommendation this requirement comes from -- and a judgement: `inferred` or `decided`, with a note and evidence, never `derived`. |
| Non-Functional Requirement (`non-functional-requirement`) | `hasStatement` | Requirement Statement (`requirement-statement`) | 0..* |  | A requirement carries numbered, labelled statements with a conformance verb. 170 of them exist today. |
| Non-Functional Requirement (`non-functional-requirement`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |
| Generic Persona (`persona`) | `crossReferences` | Terminology code (`terminology-code`) _(L1)_ | 0..* |  |  |
| Generic Persona (`persona`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |
| Program Indicator (`program-indicator`) | `crossReferences` | Terminology code (`terminology-code`) _(L1)_ | 0..* |  |  |
| Program Indicator (`program-indicator`) | `derivedFrom` | Indicator (`indicator`) _(L1)_ | 0..* |  | This normative content restates or operationalises that recommendation. |
| Program Indicator (`program-indicator`) | `references` | Health intervention (`health-intervention`) _(L1)_ | 0..* |  | A program indicator names the health interventions that give it context. From `references 0..* id` on ProgramIndicator -- bare id strings again, so an instance carries a resolutionStatus. Distinct from derivedFrom: referencing an intervention for context is not the same claim as restating a normative indicator. |
| Program Indicator (`program-indicator`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |
| Recommendation (`recommendation`) | `implementedBy` | Business Process Workflow (`business-process`) | 0..* |  | Reused from l1, and licensed here for the L1->L2 hop that L1 could not declare itself: l1 cannot name an l2 class without a circular import, but l2 imports l1 and sees both ends. A recommendation is implemented by the DAK component that realises it. Always `inferred`, never `derived` -- deciding that a process realises a recommendation is adaptation, the judgement a DAK exists to record, and it carries a resolutionStatus like every other cross-artefact claim. Note health-intervention has NO implementedBy edge: the published SOP gives Health Interventions an L3 row of `n/a / n/a / n/a` and calls L1 recommendations inputs rather than outputs, so the trace runs through processes, decisions and indicators instead. |
| Recommendation (`recommendation`) | `implementedBy` | Decision-Support Logic (`decision-support-logic`) | 0..* |  | Reused from l1, and licensed here for the L1->L2 hop that L1 could not declare itself: l1 cannot name an l2 class without a circular import, but l2 imports l1 and sees both ends. A recommendation is implemented by the DAK component that realises it. Always `inferred`, never `derived` -- deciding that a process realises a recommendation is adaptation, the judgement a DAK exists to record, and it carries a resolutionStatus like every other cross-artefact claim. Note health-intervention has NO implementedBy edge: the published SOP gives Health Interventions an L3 row of `n/a / n/a / n/a` and calls L1 recommendations inputs rather than outputs, so the trace runs through processes, decisions and indicators instead. |
| Recommendation (`recommendation`) | `implementedBy` | External artefact (`external-artifact`) | 0..* |  | Reused from l1, and licensed here for the L1->L2 hop that L1 could not declare itself: l1 cannot name an l2 class without a circular import, but l2 imports l1 and sees both ends. A recommendation is implemented by the DAK component that realises it. Always `inferred`, never `derived` -- deciding that a process realises a recommendation is adaptation, the judgement a DAK exists to record, and it carries a resolutionStatus like every other cross-artefact claim. Note health-intervention has NO implementedBy edge: the published SOP gives Health Interventions an L3 row of `n/a / n/a / n/a` and calls L1 recommendations inputs rather than outputs, so the trace runs through processes, decisions and indicators instead. |
| Recommendation (`recommendation`) | `implementedBy` | Generic Persona (`persona`) | 0..* |  | Reused from l1, and licensed here for the L1->L2 hop that L1 could not declare itself: l1 cannot name an l2 class without a circular import, but l2 imports l1 and sees both ends. A recommendation is implemented by the DAK component that realises it. Always `inferred`, never `derived` -- deciding that a process realises a recommendation is adaptation, the judgement a DAK exists to record, and it carries a resolutionStatus like every other cross-artefact claim. Note health-intervention has NO implementedBy edge: the published SOP gives Health Interventions an L3 row of `n/a / n/a / n/a` and calls L1 recommendations inputs rather than outputs, so the trace runs through processes, decisions and indicators instead. |
| Recommendation (`recommendation`) | `implementedBy` | Scheduling Logic (`scheduling-logic`) | 0..* |  | Replaces schedule and schedule-entry implementedBy scheduling-logic: L1 3.0 carries timing on the recommendation. |
| Recommendation (`recommendation`) | `implementedBy` | User Scenario (`user-scenario`) | 0..* |  | Reused from l1, and licensed here for the L1->L2 hop that L1 could not declare itself: l1 cannot name an l2 class without a circular import, but l2 imports l1 and sees both ends. A recommendation is implemented by the DAK component that realises it. Always `inferred`, never `derived` -- deciding that a process realises a recommendation is adaptation, the judgement a DAK exists to record, and it carries a resolutionStatus like every other cross-artefact claim. Note health-intervention has NO implementedBy edge: the published SOP gives Health Interventions an L3 row of `n/a / n/a / n/a` and calls L1 recommendations inputs rather than outputs, so the trace runs through processes, decisions and indicators instead. |
| Requirement Statement (`requirement-statement`) | `verifiedBy` | Test Scenario (`test-scenario`) | 0..* |  | A requirement statement is verified by a test scenario. The statement is the granularity at which conformance is asserted, so it is also the granularity at which a test is claimed to check it. The edge records the claim that a scenario exists for the statement; whether the scenario actually exercises each success criterion is a review question, recorded per criterion by `verification` on successCriteria, not by this edge. |
| Scheduling Logic (`scheduling-logic`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |
| Test Scenario (`test-scenario`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |
| User Scenario (`user-scenario`) | `involves` | Generic Persona (`persona`) | 0..* |  | A user scenario involves a persona. From `personas 0..* id` on UserScenario -- again bare ids, again a resolutionStatus. |
| User Scenario (`user-scenario`) | `sourcedFrom` | External artefact (`external-artifact`) | 0..* |  | A component points at the file that defines it. TWO TARGETS ARE LICENSED, and which one an instance uses says how much is known about the file. Where a subgraph models that file type, the target is the file itself -- `business-process sourcedFrom bpmn-definitions`, licensed in l2-bpmn -- and the graph walks straight on into the file's contents. Where none does (a Gherkin feature, a FHIR canonical, or a BPMN this graph simply does not hold), the target is an l1:external-artifact carrying a URI and nothing else. Prefer the first: routing through external-artifact when the file IS modelled adds a hop through a node that, at instance level, is the same node. |

## L2 BPMN

The interior of a BPMN file, as its own subgraph. Separate from the DAK component layer because the vocabulary here is OMG's rather than WHO's, the extractor reads XML rather than FSH, and the failure modes are different: a DAK component is wrong when it points at a file that does not exist, a BPMN subgraph is wrong when it misreads the file it did find. The edge that joins the two -- `business-process sourcedFrom bpmn-definitions` -- is declared HERE rather than in l2, because l2 must not import this layer (l2-bpmn already imports l2 for persona, and the reverse would be circular). Declaring an edge in the layer that can see both ends is the same thing `dak-task describes bpmn-task` does.

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| BPMN File (`bpmn-definitions`) |  | Artefact | One BPMN file as a unit -- the `bpmn:definitions` root. Shares its IRI with the l1:external-artifact for the same file, so the component that points at it and the subgraph that opens it name one resource. |
| BPMN Event (`bpmn-event`) |  | Structure | A start or end event. Same connectivity argument as gateway, plus one of its own: entry and exit points are what make 'is this task reachable' and 'does this path terminate' answerable at all. |
| BPMN Gateway (`bpmn-gateway`) |  | Structure | A branch or merge. Included for connectivity rather than for a cross-model edge: a flow through a gateway with no node would point at nothing, and every reachability question over the process would break at the first decision point. |
| BPMN Participant (`bpmn-participant`) |  | Structure | A pool: a role that owns part of the collaboration. The lifecycle BPMN has 8 and declares no laneSet at all, so the pool is the only unit of role assignment present and its @name is the sole link to a persona. |
| BPMN Process (`bpmn-process`) |  | Structure | One `bpmn:process`. Present as a node because a participant references it by processRef, and without it the pool-to-element attribution has nothing to travel through. |
| BPMN Task (`bpmn-task`) |  | Structure | A task or sub-process. It is what a DMN usingTask href points at, what sequence flows connect, and what a DAK-level task entry describes. Sub-processes carry isSubProcess rather than getting a class of their own -- the lifecycle BPMN has exactly one. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| BPMN File (`bpmn-definitions`) | `id` | string |  |  |
| BPMN File (`bpmn-definitions`) | `targetNamespace` | string |  |  |
| BPMN File (`bpmn-definitions`) | `exporter` | string |  |  |
| BPMN File (`bpmn-definitions`) | `exporterVersion` | string |  |  |
| BPMN File (`bpmn-definitions`) | `source` | string |  |  |
| BPMN File (`bpmn-definitions`) | `sha256` | string |  |  |
| BPMN Event (`bpmn-event`) | `id` | string |  |  |
| BPMN Event (`bpmn-event`) | `name` | string |  |  |
| BPMN Event (`bpmn-event`) | `eventType` | string |  |  |
| BPMN Gateway (`bpmn-gateway`) | `id` | string |  |  |
| BPMN Gateway (`bpmn-gateway`) | `name` | string |  |  |
| BPMN Gateway (`bpmn-gateway`) | `gatewayType` | string |  |  |
| BPMN Gateway (`bpmn-gateway`) | `direction` | string |  |  |
| BPMN Participant (`bpmn-participant`) | `id` | string |  |  |
| BPMN Participant (`bpmn-participant`) | `name` | string |  |  |
| BPMN Participant (`bpmn-participant`) | `processRef` | string |  |  |
| BPMN Process (`bpmn-process`) | `id` | string |  |  |
| BPMN Process (`bpmn-process`) | `name` | string |  |  |
| BPMN Process (`bpmn-process`) | `isExecutable` | string |  |  |
| BPMN Task (`bpmn-task`) | `id` | string |  |  |
| BPMN Task (`bpmn-task`) | `name` | string |  |  |
| BPMN Task (`bpmn-task`) | `taskType` | string |  |  |
| BPMN Task (`bpmn-task`) | `isSubProcess` | string |  |  |
| BPMN Task (`bpmn-task`) | `parent` | string |  |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| BPMN File (`bpmn-definitions`) | `contains` | BPMN Participant (`bpmn-participant`) | 0..* |  |  |
| BPMN File (`bpmn-definitions`) | `contains` | BPMN Process (`bpmn-process`) | 0..* |  |  |
| BPMN Event (`bpmn-event`) | `flowsTo` | BPMN Gateway (`bpmn-gateway`) | 0..* |  | A sequence flow, within one process. The qualifier carries the flow's name where it has one -- 6 of 70 in the lifecycle BPMN, all gateway branches such as "Yes - approved". No flow in that file carries a conditionExpression, so the label is the whole of the branch condition and nothing more is claimed. `openQualifier` says the value is free text authored in the diagram, not a term from a vocabulary, so an unseen label is not a finding. |
| BPMN Event (`bpmn-event`) | `flowsTo` | BPMN Task (`bpmn-task`) | 0..* |  | A sequence flow, within one process. The qualifier carries the flow's name where it has one -- 6 of 70 in the lifecycle BPMN, all gateway branches such as "Yes - approved". No flow in that file carries a conditionExpression, so the label is the whole of the branch condition and nothing more is claimed. `openQualifier` says the value is free text authored in the diagram, not a term from a vocabulary, so an unseen label is not a finding. |
| BPMN Event (`bpmn-event`) | `messageTo` | BPMN Task (`bpmn-task`) | 0..* |  | A message flow, which by definition crosses participants. Kept distinct from flowsTo because a handoff between two roles is what governance and country adaptation look for, and burying 10 of them among 70 intra-process flows loses them. |
| BPMN Gateway (`bpmn-gateway`) | `flowsTo` | BPMN Event (`bpmn-event`) | 0..* |  | A sequence flow, within one process. The qualifier carries the flow's name where it has one -- 6 of 70 in the lifecycle BPMN, all gateway branches such as "Yes - approved". No flow in that file carries a conditionExpression, so the label is the whole of the branch condition and nothing more is claimed. `openQualifier` says the value is free text authored in the diagram, not a term from a vocabulary, so an unseen label is not a finding. |
| BPMN Gateway (`bpmn-gateway`) | `flowsTo` | BPMN Gateway (`bpmn-gateway`) | 0..* |  | A sequence flow, within one process. The qualifier carries the flow's name where it has one -- 6 of 70 in the lifecycle BPMN, all gateway branches such as "Yes - approved". No flow in that file carries a conditionExpression, so the label is the whole of the branch condition and nothing more is claimed. `openQualifier` says the value is free text authored in the diagram, not a term from a vocabulary, so an unseen label is not a finding. |
| BPMN Gateway (`bpmn-gateway`) | `flowsTo` | BPMN Task (`bpmn-task`) | 0..* |  | A sequence flow, within one process. The qualifier carries the flow's name where it has one -- 6 of 70 in the lifecycle BPMN, all gateway branches such as "Yes - approved". No flow in that file carries a conditionExpression, so the label is the whole of the branch condition and nothing more is claimed. `openQualifier` says the value is free text authored in the diagram, not a term from a vocabulary, so an unseen label is not a finding. |
| BPMN Participant (`bpmn-participant`) | `performedBy` | Generic Persona (`persona`) _(L2)_ | 0..* |  | A participant pool is performed by a persona. STRING EQUALITY between the pool's @name and an ActorDefinition's title, across two file formats with no shared identifier. Compare l2:fulfilledBy, where a requirement names a persona by Canonical() and resolves without guessing -- the mechanism exists; BPMN does not use it. Every instance carries a resolutionStatus. |
| BPMN Process (`bpmn-process`) | `contains` | BPMN Event (`bpmn-event`) | 0..* |  |  |
| BPMN Process (`bpmn-process`) | `contains` | BPMN Gateway (`bpmn-gateway`) | 0..* |  |  |
| BPMN Process (`bpmn-process`) | `contains` | BPMN Task (`bpmn-task`) | 0..* |  |  |
| BPMN Task (`bpmn-task`) | `contains` | BPMN Task (`bpmn-task`) | 0..* |  |  |
| BPMN Task (`bpmn-task`) | `flowsTo` | BPMN Event (`bpmn-event`) | 0..* |  | A sequence flow, within one process. The qualifier carries the flow's name where it has one -- 6 of 70 in the lifecycle BPMN, all gateway branches such as "Yes - approved". No flow in that file carries a conditionExpression, so the label is the whole of the branch condition and nothing more is claimed. `openQualifier` says the value is free text authored in the diagram, not a term from a vocabulary, so an unseen label is not a finding. |
| BPMN Task (`bpmn-task`) | `flowsTo` | BPMN Gateway (`bpmn-gateway`) | 0..* |  | A sequence flow, within one process. The qualifier carries the flow's name where it has one -- 6 of 70 in the lifecycle BPMN, all gateway branches such as "Yes - approved". No flow in that file carries a conditionExpression, so the label is the whole of the branch condition and nothing more is claimed. `openQualifier` says the value is free text authored in the diagram, not a term from a vocabulary, so an unseen label is not a finding. |
| BPMN Task (`bpmn-task`) | `flowsTo` | BPMN Task (`bpmn-task`) | 0..* |  | A sequence flow, within one process. The qualifier carries the flow's name where it has one -- 6 of 70 in the lifecycle BPMN, all gateway branches such as "Yes - approved". No flow in that file carries a conditionExpression, so the label is the whole of the branch condition and nothing more is claimed. `openQualifier` says the value is free text authored in the diagram, not a term from a vocabulary, so an unseen label is not a finding. |
| BPMN Task (`bpmn-task`) | `messageTo` | BPMN Event (`bpmn-event`) | 0..* |  | A message flow, which by definition crosses participants. Kept distinct from flowsTo because a handoff between two roles is what governance and country adaptation look for, and burying 10 of them among 70 intra-process flows loses them. |
| BPMN Task (`bpmn-task`) | `messageTo` | BPMN Task (`bpmn-task`) | 0..* |  | A message flow, which by definition crosses participants. Kept distinct from flowsTo because a handoff between two roles is what governance and country adaptation look for, and burying 10 of them among 70 intra-process flows loses them. |
| Business Process Workflow (`business-process`) | `sourcedFrom` | BPMN File (`bpmn-definitions`) | 0..* |  |  |
| Task Entry (`dak-task`) | `describes` | BPMN Task (`bpmn-task`) | 0..* |  |  |

## L2 DMN

The interior of a DMN file, as its own subgraph. It imports l2-bpmn -- not for symmetry, but because a DMN genuinely references a BPMN: dmn:usingTask names the business-rule task that invokes the decision. The dependency runs one way, DMN to BPMN, and modelling them as one subgraph would have hidden that a DMN can be read without a BPMN while the reverse is not true of this edge.

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| DMN Decision (`dmn-decision`) |  | Structure | A `dmn:decision` -- the question being answered, and the node that carries the link back to the BPMN task invoking it. A file may hold several; the BCG file holds one. |
| DMN Decision Table (`dmn-decision-table`) |  | Structure | The table realising a decision. Separate from dmn-decision because DMN permits other expression kinds -- a literal expression, an invocation -- and collapsing the two would make the graph unable to say which was used. |
| DMN File (`dmn-definitions`) |  | Artefact | One DMN file as a unit -- the `dmn:definitions` root. Shares its IRI with the l1:external-artifact for the same file, so the l2:decision-support-logic component that points at it and this subgraph name one resource. |
| DMN Input Clause (`dmn-input-clause`) |  | Structure | An input column. Its expression text is where data element names are embedded, which is the only reason this is a node rather than a property of the table. |
| DMN Output Clause (`dmn-output-clause`) |  | Structure | An output column. The BCG table's four are Care Plan, Guidance displayed to health worker, Annotations and Reference(s). These are column DEFINITIONS in a decision table, not clinical records: no edge from this class reaches an execution artefact, and none may. |
| DMN Rule (`dmn-rule`) |  | Structure | One row. Its input and output cells are carried as properties, not nodes: 250 of them in the BCG table alone, none the target of a cross-model edge. What the rule needs a node for is its citation edge into L1. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| DMN Decision (`dmn-decision`) | `id` | string |  |  |
| DMN Decision (`dmn-decision`) | `label` | string |  |  |
| DMN Decision (`dmn-decision`) | `question` | string |  |  |
| DMN Decision (`dmn-decision`) | `allowedAnswers` | string |  |  |
| DMN Decision Table (`dmn-decision-table`) | `id` | string |  |  |
| DMN Decision Table (`dmn-decision-table`) | `hitPolicy` | string |  |  |
| DMN Decision Table (`dmn-decision-table`) | `aggregation` | string |  |  |
| DMN File (`dmn-definitions`) | `id` | string |  |  |
| DMN File (`dmn-definitions`) | `namespace` | string |  |  |
| DMN File (`dmn-definitions`) | `label` | string |  |  |
| DMN File (`dmn-definitions`) | `source` | string |  |  |
| DMN File (`dmn-definitions`) | `sha256` | string |  |  |
| DMN Input Clause (`dmn-input-clause`) | `id` | string |  |  |
| DMN Input Clause (`dmn-input-clause`) | `label` | string |  |  |
| DMN Input Clause (`dmn-input-clause`) | `expression` | string |  |  |
| DMN Input Clause (`dmn-input-clause`) | `typeRef` | string |  |  |
| DMN Input Clause (`dmn-input-clause`) | `ordinal` | string |  |  |
| DMN Output Clause (`dmn-output-clause`) | `id` | string |  |  |
| DMN Output Clause (`dmn-output-clause`) | `label` | string |  |  |
| DMN Output Clause (`dmn-output-clause`) | `description` | string |  |  |
| DMN Output Clause (`dmn-output-clause`) | `ordinal` | string |  |  |
| DMN Output Clause (`dmn-output-clause`) | `serialisedAs` | string |  |  |
| DMN Output Clause (`dmn-output-clause`) | `isReferenceColumn` | string |  |  |
| DMN Rule (`dmn-rule`) | `id` | string |  |  |
| DMN Rule (`dmn-rule`) | `ordinal` | string |  |  |
| DMN Rule (`dmn-rule`) | `conditions` | string |  |  |
| DMN Rule (`dmn-rule`) | `outputs` | string |  |  |
| DMN Rule (`dmn-rule`) | `annotations` | string |  |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| Decision-Support Logic (`decision-support-logic`) | `sourcedFrom` | DMN File (`dmn-definitions`) | 0..* |  |  |
| DMN Decision (`dmn-decision`) | `contains` | DMN Decision Table (`dmn-decision-table`) | 0..* |  |  |
| DMN Decision (`dmn-decision`) | `invokedBy` | BPMN Task (`bpmn-task`) _(L2 BPMN)_ | 0..* |  | A decision is invoked by a business-rule task. Read from dmn:usingTask/@href, whose fragment is the URL-encoded task NAME rather than its id -- so it resolves only while that prose stays byte-identical in the BPMN, punctuation and the en dash in "Calmette-Guerin" included. Carries a resolutionStatus; the target is a bpmn-task when the BPMN is present and an opaque l1:external-artifact when it is not. |
| DMN Decision (`dmn-decision`) | `invokedBy` | External artefact (`external-artifact`) _(L2)_ | 0..* |  | A decision is invoked by a business-rule task. Read from dmn:usingTask/@href, whose fragment is the URL-encoded task NAME rather than its id -- so it resolves only while that prose stays byte-identical in the BPMN, punctuation and the en dash in "Calmette-Guerin" included. Carries a resolutionStatus; the target is a bpmn-task when the BPMN is present and an opaque l1:external-artifact when it is not. |
| DMN Decision Table (`dmn-decision-table`) | `contains` | DMN Input Clause (`dmn-input-clause`) | 0..* |  |  |
| DMN Decision Table (`dmn-decision-table`) | `contains` | DMN Output Clause (`dmn-output-clause`) | 0..* |  |  |
| DMN Decision Table (`dmn-decision-table`) | `contains` | DMN Rule (`dmn-rule`) | 0..* |  |  |
| DMN File (`dmn-definitions`) | `contains` | DMN Decision (`dmn-decision`) | 0..* |  |  |
| DMN Input Clause (`dmn-input-clause`) | `reads` | Core Data Element (`data-element`) _(L2)_ | 0..* |  | An input clause reads a data element. Recovered heuristically from free text, so every instance carries the extraction rule that produced it and a resolutionStatus. The target is an l2:data-element -- the DAK component -- so a recovered name and a declared dictionary entry are the same class and can meet when a dictionary exists. |
| DMN Rule (`dmn-rule`) | `citesSource` | Citation (`citation`) _(L1)_ | 0..* |  | A decision rule cites an L1 source. The target is an l1:citation minted from the same string by the citation extractor, so the DMN subgraph and the L1 graph join without either knowing the other exists. Grounded but sparse: 1 of 25 BCG rules. The sparseness is the finding -- a rule with no citesSource edge is a rule with no stated source. |

## L3

The FHIR layer, as a THIN TYPED INDEX and nothing more. Each class carries a canonical URL, a resource type, the profile the artefact actually declares, and status metadata -- no action trees, no element definitions, no bindings, no CQL. That is docs/SCOPE.md's corollary applied: FHIR has canonical references, a validator and a publisher, so it is indexed by URL and never re-represented. What this layer adds that FHIR cannot answer is which L2 component an artefact implements, and therefore which L1 recommendation it ultimately rests on.

### Classes

| Class | Status | Kind | Definition |
| --- | --- | --- | --- |
| Activity Definition (`activity-definition`) |  | Knowledge | A FHIR ActivityDefinition -- the concrete act a plan's action invokes. Reached from a PlanDefinition action's `definitionCanonical`, which is a real reference rather than a convention. 3 in the immunizations IG: two cpg-immunizationactivity, one cpg-communicationactivity. |
| Actor Definition (`actor-definition`) |  | Conformance | A FHIR ActorDefinition -- an L2 persona made a FHIR resource. ZERO in the immunizations IG and 22 in smart-base, which is itself worth a coverage query. The SOP names no profile for it and says one is not currently possible because SUSHI cannot profile an R5 resource in an R4 IG, and it tells authors not to assign an identifier -- so expect a bare resource and do not infer more. |
| Code System (`code-system`) |  | Conformance | A FHIR CodeSystem. The SOP says each guideline defines one guideline-level code system holding a concept for every data dictionary element -- which is what makes `code[WHO] = IMMZ.DE9` on a logical model element resolvable. 6 in the immunizations IG. The codes themselves are not copied here. |
| Concept Map (`concept-map`) |  | Conformance | A FHIR ConceptMap -- one per target code system in the dictionary's terminology mappings. 8 in the immunizations IG. Records that a mapping exists; the mappings themselves belong to terminology. |
| CQL File (`cql-library`) |  | Knowledge | A .cql file on disk, as opposed to the FHIR Library resource that wraps it. A node so that the mapping table's four CQL rows -- CQL Concepts and CQL Data Elements under Elements, CQL under Decision Tables, CQL IndicatorLogic under Indicators -- do not dead-end. It carries a name, a path and a hash and NOTHING about the logic: no expressions, no comment tags, no data requirements. 279 in the immunizations IG. The l3-cql subgraph is where that content belongs, and it is not built yet. |
| Library (`library`) |  | Knowledge | A FHIR Library -- the resource that carries CQL. Indexed by canonical and status only. Its CONTENTS are deliberately out of scope: a future l3-cql subgraph will elaborate this same IRI, exactly as l2-bpmn elaborates a BPMN file. 279 in the immunizations IG, joined to their PlanDefinition by the `{id}Logic` suffix. |
| Measure (`measure`) |  | Knowledge | A FHIR Measure -- an indicator made computable. 41 in the immunizations IG, all declaring proportion-measure-cqfm; the SOP makes the profile depend on scoring type, which is why the profile is read rather than assumed. Joined to its L2 indicator by id convention (IMMZ.IND.08 -> IMMZIND08). |
| Plan Definition (`plan-definition`) |  | Knowledge | A FHIR PlanDefinition. The published mapping gives it two sources -- Processes and Decision Tables -- so a PlanDefinition alone does not say which it came from; the implementedBy edge does. 138 in the immunizations IG, all declaring cpg-recommendationdefinition, all decision tables. Shares its IRI with the l1:external-artifact for the same canonical. |
| Profile (`profile`) |  | Conformance | A StructureDefinition constraining a FHIR resource. Separate from structure-definition for the reason above. 5 in the immunizations IG. Its internals -- differentials, element definitions, bindings -- are the clearest case of what this layer refuses to re-represent. |
| Questionnaire (`questionnaire`) |  | Knowledge | A FHIR Questionnaire -- a data-collection form over a logical model. 10 in the immunizations IG. Its `sdc-questionnaire-targetStructureMap` extension names the StructureMap that extracts it, which is a real canonical reference. The SOP states no linkId convention and none exists in the estate, so no edge is licensed on linkId. |
| Requirements (`requirements`) |  | Conformance | A FHIR Requirements resource. The ONE place the published SOP names an SG profile -- SGRequirements -- and the grain is one resource per business process holding many statements, not one per requirement. ZERO in the immunizations IG and 41 in smart-base. |
| Logical Model (`structure-definition`) |  | Conformance | A StructureDefinition with kind `logical` -- one data dictionary tab as a data structure. Distinct from `profile`, which constrains a FHIR resource: WHO's ArchiMate model has Logical Model realising Data Object while Profile realises Data Element, and the two are not interchangeable. 15 in the immunizations IG. |
| Structure Map (`structure-map`) |  | Conformance | A FHIR StructureMap. The SOP requires them in threes -- QuestionnaireResponse to logical model, logical model to resource, and a grouping map -- so a count that is not a multiple of three is worth a look. 16 .fml files in the immunizations IG. |
| Value Set (`value-set`) |  | Conformance | A FHIR ValueSet. 192 in the immunizations IG -- the most numerous artefact of all. Indexed by canonical; its expansion, its compose rules and the codes it contains are terminology, which docs/SCOPE.md keeps at arm's length as firmly here as at L1. |

### Attributes

| Class | Attribute | Type | Status | Definition |
| --- | --- | --- | --- | --- |
| Activity Definition (`activity-definition`) | `canonical` | string |  |  |
| Activity Definition (`activity-definition`) | `resourceType` | string |  |  |
| Activity Definition (`activity-definition`) | `profile` | string |  |  |
| Activity Definition (`activity-definition`) | `status` | string |  |  |
| Activity Definition (`activity-definition`) | `version` | string |  |  |
| Activity Definition (`activity-definition`) | `title` | string |  |  |
| Activity Definition (`activity-definition`) | `name` | string |  |  |
| Activity Definition (`activity-definition`) | `publisher` | string |  |  |
| Activity Definition (`activity-definition`) | `experimental` | string |  |  |
| Activity Definition (`activity-definition`) | `source` | string |  |  |
| Activity Definition (`activity-definition`) | `sha256` | string |  |  |
| Actor Definition (`actor-definition`) | `canonical` | string |  |  |
| Actor Definition (`actor-definition`) | `resourceType` | string |  |  |
| Actor Definition (`actor-definition`) | `profile` | string |  |  |
| Actor Definition (`actor-definition`) | `status` | string |  |  |
| Actor Definition (`actor-definition`) | `version` | string |  |  |
| Actor Definition (`actor-definition`) | `title` | string |  |  |
| Actor Definition (`actor-definition`) | `name` | string |  |  |
| Actor Definition (`actor-definition`) | `publisher` | string |  |  |
| Actor Definition (`actor-definition`) | `experimental` | string |  |  |
| Actor Definition (`actor-definition`) | `actorType` | string |  |  |
| Actor Definition (`actor-definition`) | `source` | string |  |  |
| Actor Definition (`actor-definition`) | `sha256` | string |  |  |
| Code System (`code-system`) | `canonical` | string |  |  |
| Code System (`code-system`) | `resourceType` | string |  |  |
| Code System (`code-system`) | `profile` | string |  |  |
| Code System (`code-system`) | `status` | string |  |  |
| Code System (`code-system`) | `version` | string |  |  |
| Code System (`code-system`) | `title` | string |  |  |
| Code System (`code-system`) | `name` | string |  |  |
| Code System (`code-system`) | `publisher` | string |  |  |
| Code System (`code-system`) | `experimental` | string |  |  |
| Code System (`code-system`) | `source` | string |  |  |
| Code System (`code-system`) | `sha256` | string |  |  |
| Concept Map (`concept-map`) | `canonical` | string |  |  |
| Concept Map (`concept-map`) | `resourceType` | string |  |  |
| Concept Map (`concept-map`) | `profile` | string |  |  |
| Concept Map (`concept-map`) | `status` | string |  |  |
| Concept Map (`concept-map`) | `version` | string |  |  |
| Concept Map (`concept-map`) | `title` | string |  |  |
| Concept Map (`concept-map`) | `name` | string |  |  |
| Concept Map (`concept-map`) | `publisher` | string |  |  |
| Concept Map (`concept-map`) | `experimental` | string |  |  |
| Concept Map (`concept-map`) | `sourceScope` | string |  |  |
| Concept Map (`concept-map`) | `targetScope` | string |  |  |
| Concept Map (`concept-map`) | `source` | string |  |  |
| Concept Map (`concept-map`) | `sha256` | string |  |  |
| CQL File (`cql-library`) | `name` | string |  |  |
| CQL File (`cql-library`) | `path` | string |  |  |
| CQL File (`cql-library`) | `libraryType` | string |  |  |
| CQL File (`cql-library`) | `source` | string |  |  |
| CQL File (`cql-library`) | `sha256` | string |  |  |
| Library (`library`) | `canonical` | string |  |  |
| Library (`library`) | `resourceType` | string |  |  |
| Library (`library`) | `profile` | string |  |  |
| Library (`library`) | `status` | string |  |  |
| Library (`library`) | `version` | string |  |  |
| Library (`library`) | `title` | string |  |  |
| Library (`library`) | `name` | string |  |  |
| Library (`library`) | `publisher` | string |  |  |
| Library (`library`) | `experimental` | string |  |  |
| Library (`library`) | `libraryType` | string |  |  |
| Library (`library`) | `source` | string |  |  |
| Library (`library`) | `sha256` | string |  |  |
| Measure (`measure`) | `canonical` | string |  |  |
| Measure (`measure`) | `resourceType` | string |  |  |
| Measure (`measure`) | `profile` | string |  |  |
| Measure (`measure`) | `status` | string |  |  |
| Measure (`measure`) | `version` | string |  |  |
| Measure (`measure`) | `title` | string |  |  |
| Measure (`measure`) | `name` | string |  |  |
| Measure (`measure`) | `publisher` | string |  |  |
| Measure (`measure`) | `experimental` | string |  |  |
| Measure (`measure`) | `scoring` | string |  |  |
| Measure (`measure`) | `source` | string |  |  |
| Measure (`measure`) | `sha256` | string |  |  |
| Plan Definition (`plan-definition`) | `canonical` | string |  |  |
| Plan Definition (`plan-definition`) | `resourceType` | string |  |  |
| Plan Definition (`plan-definition`) | `profile` | string |  |  |
| Plan Definition (`plan-definition`) | `status` | string |  |  |
| Plan Definition (`plan-definition`) | `version` | string |  |  |
| Plan Definition (`plan-definition`) | `title` | string |  |  |
| Plan Definition (`plan-definition`) | `name` | string |  |  |
| Plan Definition (`plan-definition`) | `publisher` | string |  |  |
| Plan Definition (`plan-definition`) | `experimental` | string |  |  |
| Plan Definition (`plan-definition`) | `source` | string |  |  |
| Plan Definition (`plan-definition`) | `sha256` | string |  |  |
| Profile (`profile`) | `canonical` | string |  |  |
| Profile (`profile`) | `resourceType` | string |  |  |
| Profile (`profile`) | `profile` | string |  |  |
| Profile (`profile`) | `status` | string |  |  |
| Profile (`profile`) | `version` | string |  |  |
| Profile (`profile`) | `title` | string |  |  |
| Profile (`profile`) | `name` | string |  |  |
| Profile (`profile`) | `publisher` | string |  |  |
| Profile (`profile`) | `experimental` | string |  |  |
| Profile (`profile`) | `baseDefinition` | string |  |  |
| Profile (`profile`) | `source` | string |  |  |
| Profile (`profile`) | `sha256` | string |  |  |
| Questionnaire (`questionnaire`) | `canonical` | string |  |  |
| Questionnaire (`questionnaire`) | `resourceType` | string |  |  |
| Questionnaire (`questionnaire`) | `profile` | string |  |  |
| Questionnaire (`questionnaire`) | `status` | string |  |  |
| Questionnaire (`questionnaire`) | `version` | string |  |  |
| Questionnaire (`questionnaire`) | `title` | string |  |  |
| Questionnaire (`questionnaire`) | `name` | string |  |  |
| Questionnaire (`questionnaire`) | `publisher` | string |  |  |
| Questionnaire (`questionnaire`) | `experimental` | string |  |  |
| Questionnaire (`questionnaire`) | `source` | string |  |  |
| Questionnaire (`questionnaire`) | `sha256` | string |  |  |
| Requirements (`requirements`) | `canonical` | string |  |  |
| Requirements (`requirements`) | `resourceType` | string |  |  |
| Requirements (`requirements`) | `profile` | string |  |  |
| Requirements (`requirements`) | `status` | string |  |  |
| Requirements (`requirements`) | `version` | string |  |  |
| Requirements (`requirements`) | `title` | string |  |  |
| Requirements (`requirements`) | `name` | string |  |  |
| Requirements (`requirements`) | `publisher` | string |  |  |
| Requirements (`requirements`) | `experimental` | string |  |  |
| Requirements (`requirements`) | `statementCount` | string |  |  |
| Requirements (`requirements`) | `source` | string |  |  |
| Requirements (`requirements`) | `sha256` | string |  |  |
| Logical Model (`structure-definition`) | `canonical` | string |  |  |
| Logical Model (`structure-definition`) | `resourceType` | string |  |  |
| Logical Model (`structure-definition`) | `profile` | string |  |  |
| Logical Model (`structure-definition`) | `status` | string |  |  |
| Logical Model (`structure-definition`) | `version` | string |  |  |
| Logical Model (`structure-definition`) | `title` | string |  |  |
| Logical Model (`structure-definition`) | `name` | string |  |  |
| Logical Model (`structure-definition`) | `publisher` | string |  |  |
| Logical Model (`structure-definition`) | `experimental` | string |  |  |
| Logical Model (`structure-definition`) | `kind` | string |  |  |
| Logical Model (`structure-definition`) | `source` | string |  |  |
| Logical Model (`structure-definition`) | `sha256` | string |  |  |
| Structure Map (`structure-map`) | `canonical` | string |  |  |
| Structure Map (`structure-map`) | `resourceType` | string |  |  |
| Structure Map (`structure-map`) | `profile` | string |  |  |
| Structure Map (`structure-map`) | `status` | string |  |  |
| Structure Map (`structure-map`) | `version` | string |  |  |
| Structure Map (`structure-map`) | `title` | string |  |  |
| Structure Map (`structure-map`) | `name` | string |  |  |
| Structure Map (`structure-map`) | `publisher` | string |  |  |
| Structure Map (`structure-map`) | `experimental` | string |  |  |
| Structure Map (`structure-map`) | `source` | string |  |  |
| Structure Map (`structure-map`) | `sha256` | string |  |  |
| Value Set (`value-set`) | `canonical` | string |  |  |
| Value Set (`value-set`) | `resourceType` | string |  |  |
| Value Set (`value-set`) | `profile` | string |  |  |
| Value Set (`value-set`) | `status` | string |  |  |
| Value Set (`value-set`) | `version` | string |  |  |
| Value Set (`value-set`) | `title` | string |  |  |
| Value Set (`value-set`) | `name` | string |  |  |
| Value Set (`value-set`) | `publisher` | string |  |  |
| Value Set (`value-set`) | `experimental` | string |  |  |
| Value Set (`value-set`) | `source` | string |  |  |
| Value Set (`value-set`) | `sha256` | string |  |  |

### Links

| From | Link | To | Cardinality | Status | Definition |
| --- | --- | --- | --- | --- | --- |
| BPMN Process (`bpmn-process`) | `implementedBy` | Plan Definition (`plan-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| BPMN Task (`bpmn-task`) | `implementedBy` | Activity Definition (`activity-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Business Process Workflow (`business-process`) | `implementedBy` | Activity Definition (`activity-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Business Process Workflow (`business-process`) | `implementedBy` | Plan Definition (`plan-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Concept Map (`concept-map`) | `uses` | Code System (`code-system`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |
| Core Data Element (`data-element`) | `implementedBy` | Code System (`code-system`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Core Data Element (`data-element`) | `implementedBy` | Concept Map (`concept-map`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Core Data Element (`data-element`) | `implementedBy` | CQL File (`cql-library`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Core Data Element (`data-element`) | `implementedBy` | Profile (`profile`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Core Data Element (`data-element`) | `implementedBy` | Questionnaire (`questionnaire`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Core Data Element (`data-element`) | `implementedBy` | Logical Model (`structure-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Core Data Element (`data-element`) | `implementedBy` | Structure Map (`structure-map`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Core Data Element (`data-element`) | `implementedBy` | Value Set (`value-set`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Decision-Support Logic (`decision-support-logic`) | `implementedBy` | Activity Definition (`activity-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Decision-Support Logic (`decision-support-logic`) | `implementedBy` | CQL File (`cql-library`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Decision-Support Logic (`decision-support-logic`) | `implementedBy` | Library (`library`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Decision-Support Logic (`decision-support-logic`) | `implementedBy` | Plan Definition (`plan-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| DMN Decision (`dmn-decision`) | `implementedBy` | Plan Definition (`plan-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Functional Requirement (`functional-requirement`) | `implementedBy` | Requirements (`requirements`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Library (`library`) | `citesSource` | Citation (`citation`) _(L1)_ | 0..* |  | A FHIR artefact cites an L1 source through `relatedArtifact[type = #citation]`. The target is an l1:citation minted from the same string by tools/extract-citations.mjs, so L3 and L1 join without either extractor knowing about the other -- the same mechanism l2-dmn uses from a decision rule. |
| Library (`library`) | `uses` | CQL File (`cql-library`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |
| Measure (`measure`) | `citesSource` | Citation (`citation`) _(L1)_ | 0..* |  | A FHIR artefact cites an L1 source through `relatedArtifact[type = #citation]`. The target is an l1:citation minted from the same string by tools/extract-citations.mjs, so L3 and L1 join without either extractor knowing about the other -- the same mechanism l2-dmn uses from a decision rule. |
| Measure (`measure`) | `crossReferences` | Terminology code (`terminology-code`) _(L1)_ | 0..* |  |  |
| Measure (`measure`) | `uses` | Library (`library`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |
| Non-Functional Requirement (`non-functional-requirement`) | `implementedBy` | Requirements (`requirements`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Generic Persona (`persona`) | `implementedBy` | Actor Definition (`actor-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Plan Definition (`plan-definition`) | `citesSource` | Citation (`citation`) _(L1)_ | 0..* |  | A FHIR artefact cites an L1 source through `relatedArtifact[type = #citation]`. The target is an l1:citation minted from the same string by tools/extract-citations.mjs, so L3 and L1 join without either extractor knowing about the other -- the same mechanism l2-dmn uses from a decision rule. |
| Plan Definition (`plan-definition`) | `uses` | Activity Definition (`activity-definition`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |
| Plan Definition (`plan-definition`) | `uses` | Library (`library`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |
| Profile (`profile`) | `uses` | Logical Model (`structure-definition`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |
| Program Indicator (`program-indicator`) | `implementedBy` | CQL File (`cql-library`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Program Indicator (`program-indicator`) | `implementedBy` | Measure (`measure`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Questionnaire (`questionnaire`) | `uses` | Logical Model (`structure-definition`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |
| Questionnaire (`questionnaire`) | `uses` | Structure Map (`structure-map`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |
| Scheduling Logic (`scheduling-logic`) | `implementedBy` | CQL File (`cql-library`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Scheduling Logic (`scheduling-logic`) | `implementedBy` | Plan Definition (`plan-definition`) | 0..* |  | An L2 component is implemented by a FHIR artefact. Reused from l1 and licensed here per (component, resource) pair transcribed from the published mapping table. ALWAYS `inferred`, never `derived`: with no back-pointer extension in the estate, the join is a naming convention or a canonical reference, and every instance records which rule matched and a resolutionStatus. The optional `targetPath` property on an instance names the element reached (e.g. `PlanDefinition.action[2]`) so traceability can be element-level without this layer modelling FHIR internals as nodes. |
| Logical Model (`structure-definition`) | `crossReferences` | Terminology code (`terminology-code`) _(L1)_ | 0..* |  |  |
| Structure Map (`structure-map`) | `uses` | Logical Model (`structure-definition`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |
| Value Set (`value-set`) | `uses` | Code System (`code-system`) | 0..* |  | One FHIR artefact references another by canonical: a PlanDefinition its Library, an action its ActivityDefinition, a Questionnaire its StructureMap, a Measure its Library. These are real canonical references rather than conventions, so unlike implementedBy they are `derived` when read straight from the field. |


# Calibration content

Gold records: small, hand-checked graphs typed by the schema. They are the schema's tests, and the examples
every change is judged on.

**Public, so never hold-out.** Everything here is illustrative and may serve as a development set. It is
never used to score an agent on hold-out; items for that are drawn separately and kept by a custodian.

## Layout

```
calibration/<slice>/graph.json              the gold record
calibration/<slice>/defects/<name>.json     a seeded defect on it
```

## A gold record

```json
{
  "title": "HIV PrEP",
  "nodes": [ { "id": "FIXTURE:quote-good", "type": "Fixture", "attrs": { "kind": "good" } } ],
  "links": [ { "from": "FIXTURE:quote-paraphrased", "type": "MUTATED_FROM", "to": "FIXTURE:quote-good" } ]
}
```

## A seeded defect

A patch on the gold record, and the findings the checks must produce. If any is missing, the defect is
uncaught and the build fails.

```json
{
  "title": "A seeded defect without its lineage",
  "patch": { "remove_links": [ { "from": "FIXTURE:quote-paraphrased", "type": "MUTATED_FROM", "to": "FIXTURE:quote-good" } ] },
  "expect": ["inv:INV-1"]
}
```

A patch may `remove_nodes` (ids), `remove_links`, `add_nodes`, `add_links` and `set` (`{ "id", "attr",
"value" }`, with `null` to remove). Findings are named by rule and element, e.g. `unknown-class:Judge`,
`required:attr:Fixture.kind`, `bad-value:attr:Sensor.kind`, `bad-end:end:DETECTS:from=FailureMode`,
`card-max:link:MUTATED_FROM`, `inv:INV-1`.

Corrections to a gold record are changes too: the review page shows each gold record's own diff.

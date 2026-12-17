# The schema

`schema.json` is the eval KG schema. It starts empty and grows one reviewed change at a time
([proposal 0001](../proposals/0001-evaluation-framework.md)).

## Format

```json
{
  "name": "SMART eval KG",
  "version": "0.0.0",
  "classes": {
    "Fixture": {
      "definition": "An example a sensor is run on, with the findings it should produce.",
      "attributes": {
        "kind": { "type": "enum", "values": ["good", "seeded-defect"], "required": true,
                  "definition": "Its role in testing the sensor." }
      }
    }
  },
  "links": {
    "MUTATED_FROM": { "from": ["Fixture"], "to": ["Fixture"], "min": 0, "max": "1",
                      "definition": "The good fixture a seeded defect was made from." }
  },
  "invariants": {
    "INV-1": { "definition": "A seeded defect is mutated from a good fixture.",
               "rule": { "kind": "requires-link", "class": "Fixture", "when": { "kind": "seeded-defect" },
                         "link": "MUTATED_FROM", "direction": "out", "min": 1 } }
  }
}
```

- **Every element has a definition.** The definition lives here, once.
- **Tier (optional):** a class or link may carry `"tier": n`, the stage of adoption that brought it in. The site
  groups and filters by it; the checks ignore it.
- **Attribute types:** `string`, `text`, `uri`, `boolean`, `integer`, `date`, `enum` (with `values`).
- **Links:** `from` and `to` list the classes a link may join; `min` and `max` count a node's outgoing
  links of that type (`max` is a number or `"*"`).
- **Rules (invariants):** one kind so far, `requires-link`: every node of `class` (matching `when`) has at
  least `min` links of type `link`, outgoing or (`"direction": "in"`) incoming. A new kind of rule is a
  change to the tools, tested there first.

## Element names

Change records, findings and seeded defects name schema elements this way:

| Element | Name |
|---|---|
| Class | `class:Fixture` |
| Attribute | `attr:Fixture.kind` |
| Value of an enum attribute | `value:Fixture.kind=seeded-defect` |
| Link | `link:MUTATED_FROM` |
| One end of a link | `end:MUTATED_FROM:from=Fixture`, `end:MUTATED_FROM:to=Fixture` |
| Rule | `inv:INV-1` |

# Change records

One file per change, `E-<nnnn>.json`. Every element the schema adds, changes or removes is claimed by exactly
one open record.

```json
{
  "id": "E-0001",
  "title": "Fixtures, and the seeded defects made from them",
  "elements": ["class:Fixture", "link:MUTATED_FROM", "inv:INV-1"],
  "why": "The need.",
  "without": "What the calibration content loses, or what goes unchecked, without the change.",
  "alternatives": ["What else was considered, and why not."],
  "decision": null
}
```

- **Claiming a class** claims the attributes added or removed with it.
- **The example is found, not written:** an added class, attribute, value, link or link end must be used by
  a gold record; an added rule must catch a seeded defect. A widened value set is shown only by a new value.
- **Removals and changes** need a record, but no example.
- **The decision** is written by the human who decides, with the pull request it was taken in:
  `{ "outcome": "accepted", "by": "<name>", "date": "<yyyy-mm-dd>", "link": "<pull request>" }`. The tools
  never write it. Once decided, a record is history and does not change; a later change gets a new record.

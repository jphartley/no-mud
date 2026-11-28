# Resource catalog schema

`resources.json` is a JSON array. Each element describes one resource:

```json
{
  "id": "vidyut",                       // kebab-case, unique
  "name": "Vidyut",
  "url": "https://github.com/ambuda-org/vidyut",
  "category": "tools",                  // script | courses | books | apps | community | texts | tools | science
  "subcategory": "morphology",          // free text, e.g. "anki-deck", "dictionary", "textbook", "youtube"
  "description": "One-line description.",
  "level": ["beginner"],                // beginner | intermediate | advanced | reference (may be empty)
  "format": ["software"],               // text | pdf | video | audio | app-ios | app-android | web | software | dataset | live-class | book-print
  "cost": "free",                       // free | freemium | paid
  "license": "MIT",                     // SPDX id where known; public-domain | proprietary | none | unknown
  "open_source": true,
  "status": "active",                   // active | maintained | stale | defunct | unknown
  "verified": true,                     // URL confirmed reachable when researched
  "checked": "2026-11-28",
  "kb_file": "tools/software-and-nlp.md",
  "tags": ["rust", "python", "panini"],
  "notes": ""
}
```

Example query, listing free beginner resources:

```sh
jq '.[] | select(.cost=="free" and (.level|index("beginner"))) | {name,url,category}' kb/catalog/resources.json
```

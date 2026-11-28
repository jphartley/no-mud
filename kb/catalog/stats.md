# Catalog statistics

Generated from `resources.json` on 2026-11-28. **398 entries**, one per resource. The 61 resources that appear in more than one topic file carry `also in: …` in `notes`.

## By category

| Category | Count |
|---|---|
| tools | 83 |
| apps | 77 |
| script | 67 |
| texts | 54 |
| books | 46 |
| courses | 43 |
| community | 13 |
| science | 15 (SRS algorithms, benchmarks, key papers; added afterwards) |

## By cost

| Cost | Count |
|---|---|
| free | 348 |
| paid | 25 |
| freemium | 10 |

## By license family

| Family | Licenses | Count |
|---|---|---|
| Proprietary | `proprietary` | 138 |
| Unknown / mixed / per-item | `unknown` | 129 |
| Public domain | `public-domain` | 32 |
| Permissive | MIT 21, Apache-2.0 6, Unlicense 1, CC0-1.0 1 | 29 |
| Creative Commons attribution | CC-BY-SA-4.0 14, CC-BY-4.0 10 | 24 |
| Copyleft | GPL-3.0 12, GPL-2.0 3, AGPL-3.0 2, LGPL-3.0 1 | 18 |
| No license file | `none` | 6 |
| Font license | OFL-1.1 | 4 |
| Creative Commons non-commercial | CC-BY-NC-SA-4.0 | 3 |

## By open_source

| open_source | Count |
|---|---|
| false | 270 |
| true | 113 |

## Other breakdowns

- **status:** active 144 · maintained 105 · unknown 107 · stale 26 · defunct 1
- **verified:** true 373 · false 10
- **Primary kb_file:** tools 84 · apps-and-practice 78 · devanagari 66 · libraries-and-corpora 53 · books 45 · courses 41 · community 16
- **Print-only books with `url: ""`:** 9

## Conventions used

- **status:** `active` = updated in 2026 or explicitly described as active. `maintained` = updated in 2024–25, or a stable resource that is still available but not changing much, such as a scanned book, a finished playlist or a reference site. `stale` = last updated 2023 or earlier, or described as stale or abandoned. `unknown` = no date given.
- **open_source:** true for open-source code, openly licensed content (CC, OFL) and public-domain texts. It is false when only the source is visible but no license is stated.
- **license:** Wikimedia items that were marked only "CC BY-SA" are recorded as `CC-BY-SA-4.0`, and "OFL" as `OFL-1.1`. In each case `notes` says the version was not stated.
- **cost:** where the source gives no cost, the entry's `notes` says "cost not stated" and explains the value chosen.
- **URLs built from names:** some repos are named in the source without a link (for example `csl-pywork`, `sanskrit-coders/chandas` and Hugging Face model ids). Their URLs were built from the org and repo name, and `notes` says so.
- **ai-generated:** this tag marks apps, decks and recordings whose content the source says is AI-generated: Sanskrit Daily, Interleaver, the Maya AnkiWeb deck and the Mahābhārata recitation.

## Example queries (tested)

Free beginner resources (166 results):

```sh
jq '.[] | select(.cost=="free" and (.level|index("beginner"))) | {name,url,category}' kb/catalog/resources.json
```

AI-generated content to double-check:

```sh
jq -r '.[] | select(.tags|index("ai-generated")) | [.id,.category,.url] | @tsv' kb/catalog/resources.json
```

Open-source tools grouped by license:

```sh
jq -c '[.[] | select(.category=="tools" and .open_source)] | group_by(.license) | map({license: .[0].license, count: length})' kb/catalog/resources.json
```

Anki decks updated recently (status active):

```sh
jq -r '.[] | select(.tags|index("anki-deck")) | select(.status=="active") | [.name,.url] | @tsv' kb/catalog/resources.json
```

Entries whose URL was not confirmed:

```sh
jq -r '.[] | select(.verified==false) | [.id,.url] | @tsv' kb/catalog/resources.json
```

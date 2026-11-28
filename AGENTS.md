# AGENTS.md

A personal project for learning Sanskrit, and possibly for building tools to help with that.

## Knowledge base

`kb/` holds curated research on Sanskrit learning resources and on language-learning science (compiled 2026-11-28). **Check it before doing new web research** on Sanskrit resources.

## Planning & Architecture

- [`umbrella-intent.md`](umbrella-intent.md) — Umbrella Intent, MVP scope ("Option B: Zero-to-Reading"), and the 5-slice Living Delivery Map (follows the Large Sized / Low Risk pattern in `openspec/Intent & Specification Runbook for Spec Driven Development.pdf`).
- [`technical-strategy.md`](technical-strategy.md) — Shared technical decisions across slices (React + TypeScript + Vite offline-first web app, decoupled `content/` folder, Capacitor later for iOS — **avoid Xcode during Slices 0–4**; verify iOS font rendering in macOS Safari / iPhone Safari instead of Xcode Simulator).
- `openspec/` — OpenSpec specs, active changes, and standing workflow rules (`openspec/config.yaml`). Note: `openspec/Intent & Specification Runbook for Spec Driven Development.pdf` is a reference PDF, not an OpenSpec artifact.

| Path | Contents |
|---|---|
| `kb/README.md` | Index, topic map, conventions |
| `kb/getting-started/learning-path.md` | Phased learning plan and daily routine |
| `kb/script/`, `kb/learning/`, `kb/texts/`, `kb/tools/` | Topic files (Devanagari, courses, books, apps, community, texts, software) |
| `kb/science/` | Learning science, app criticism, tool design brief |
| `kb/catalog/resources.json` | Machine-readable catalog of every resource (schema: `kb/catalog/SCHEMA.md`) |
| `kb/catalog/KNOWN-ISSUES.md` | Conflicting licenses, duplicate scans, unverified items |

## Working with the knowledge base

- **When you add or correct a resource, update both** the topic markdown file **and** `kb/catalog/resources.json`. Set `checked` to the date you verified it.
- **Validate the catalog** after any edit:
  ```sh
  python3 scripts/check_catalog.py kb/catalog/resources.json
  ```
- **Query the catalog** with `jq`, e.g. free beginner resources:
  ```sh
  jq '.[] | select(.cost=="free" and (.level|index("beginner"))) | {name,url,category}' kb/catalog/resources.json
  ```
- **Resolve, don't duplicate.** If you find a conflict, fix it in the topic file and the catalog, then remove the entry from `KNOWN-ISSUES.md`.
- Mark anything you could not confirm as **[unverified]**.

## Preferences

- **Explain Sanskrit terms and non-tech abbreviations inline.** The user is new to Sanskrit and language-learning terminology. Whenever using a Sanskrit term, domain acronym, or non-tech abbreviation (e.g., *varga*, *mātrā*, *saṃyuktākṣara*, FSRS, IAST, SLP1, DCS, Anki), expand or put a short plain-English meaning in brackets right next to it (for example: `*varga* (consonant row)`, `FSRS (Free Spaced Repetition Scheduler)`).
- Prefer **open-source and free** resources. Label commercial ones clearly (💲).
- Use **IAST** for romanized Sanskrit in prose. SLP1 is fine in data and tool contexts.
- Treat LLM-generated Sanskrit as unreliable (it tends to drift into Hindi). Verify forms against the Cologne dictionaries, Ambuda, or a morphological analyzer (Vidyut, Sanskrit Heritage).
- If building tools, follow `kb/science/tool-design-brief.md`:
  - FSRS scheduling
  - morphology-aware data
  - reader-first design
  - offline and open data
  - no unreviewed AI-generated content

## Hygiene

- Put downloaded web pages and scratch files in a temp directory, not the project root.

## Git workflow

- **Solo project — work directly on `main`.** Commit and push straight to `main`; do not create feature branches or pull requests unless explicitly asked.
- Keep commits small, coherent, and well-described (e.g., per completed OpenSpec slice or clear milestone).
- Never force-push or rewrite history on `main` without explicit confirmation.
- Never commit `.DS_Store`, `node_modules/`, build outputs, secrets, or external reference PDFs (see `.gitignore`).

# Design brief: if we build a Sanskrit learning tool

A synthesis of [learning-science.md](learning-science.md) (what works), [app-criticism.md](app-criticism.md) (what users hate and want), and the resource survey (what already exists and can be reused). Compiled 2026-11-28.

## The one-paragraph thesis

Sanskrit learners do not lack resources. One self-learner on r/sanskrit put it: "There is an ocean of resources." What they lack is **integration and trust**. The parsing, dictionaries, tagged corpora, texts and even recitation TTS already exist as open data and code. No product combines them into an evidence-based loop: **graded reading → tap-to-analyze → mine cards → FSRS review → measurable coverage of real texts.** Duolingo-style apps optimize engagement and deliver beginner-level reading at best. Classical learners consistently get more from a textbook plus reading. So the opportunity is a **reader-first, morphology-aware, open, offline tool**, not another gamified quiz app.

## Evidence-backed principles

| # | Principle | Evidence | Anti-pattern it replaces |
|---|---|---|---|
| 1 | **FSRS scheduling**, desired retention around 0.9, parameters fitted per user | Strong: spacing and retrieval research; FSRS beats HLR and SM-2 on a ~350M-review benchmark | Duolingo's path (no review control); homemade Leitner variants |
| 2 | **Every review is a retrieval**: recall or produce before revealing; both directions; generate forms | Strong: testing effect, generation effect (d ≈ .40) | Word banks and multiple choice that reward pattern-matching |
| 3 | **Specific, immediate feedback** ("visarga before a voiced consonant becomes -o") | Moderate–Strong: corrective feedback, hypercorrection | "Wrong, lose a heart" |
| 4 | **Morphology-aware data model**: word = root + affixes + sandhi; credit flows from a root to its derivatives | Moderate–Strong: morphological instruction; Sanskrit's structure | Treating each word form as an isolated card |
| 5 | **Graded reading at 95–98% known coverage**, tap-to-gloss, audio paired | Moderate–Strong: coverage research; extensive reading | Disconnected sentences, the "parrot" problem |
| 6 | **Interleave confusable items only** (a-stems vs. i-stems, parasmaipada vs. ātmanepada, similar conjuncts) | Strong but moderated: interleaving hurts for unrelated word lists | Random shuffling |
| 7 | **Frequency-first sequencing** from DCS, filterable by target text (Gītā, epic, kāvya) | Strong: usage-based and vocabulary research | Arbitrary themed units ("at the café") |
| 8 | **Script as its own explicit track**: sounds → letters → conjuncts by frequency; IAST scaffold that fades | Strong: systematic phonics for alphabetic scripts | Skipping script onboarding (a Duolingo AI-course failure) |
| 9 | **Workload protection**: forecast reviews, cap new cards | Practitioner consensus: overload is the top reason SRS users quit | Anki backlog burnout |
| 10 | **Honest progress**: known lemmas, mastered paradigm cells, "% of Gītā ch. 2 readable" | SDT (informational feedback supports competence) | XP and leagues |
| 11 | **Minimal, forgiving gamification**: weekly goals, streak freezes | Weak–Moderate: gamification raises engagement more reliably than learning | Guilt notifications, energy and hearts meters |
| 12 | **Test on unseen text** periodically | Measures the real outcome | Judging progress by in-app accuracy |

## Non-negotiables from user criticism

- **Offline, no account, no ads, no tracking.** This was the most praised feature of a recent Sanskrit app.
- **Open data and export.** Anki and CSV import and export, an FSRS-compatible review log, and content under CC BY-SA in git. Memrise and Duolingo destroyed volunteer work; don't build where content can be deleted.
- **Explanations are a feature.** Show paradigm tables, link to the grammar, and optionally show Pāṇinian sūtras. Classical learners want grammar.
- **Learner control.** Test out, skip what you know, review freely, set your own intensity.
- **No unreviewed AI-generated Sanskrit.** LLMs drift into Hindi. Use AI only where an analyzer can check it: explaining an already-parsed sentence, or making drills from validated paradigms.
- **Trustworthy audio.** Several apps mispronounce ऋ, ङ, ज्ञ and visarga. Use recordings from known reciters, or validated TTS such as Vāgdhenu.
- **Transliteration choice.** Support ISO 15919 as well as IAST for display, and HK, ITRANS or SLP1 for input.

## Reusable open building blocks

| Need | Use | License |
|---|---|---|
| Transliteration, sandhi, segmentation, derivation, meter | **Vidyut** (Rust/Python/WASM) | MIT |
| Neural segmentation, lemmatization, tagging | **ByT5-Sanskrit** (`chronbmm/sanskrit5-multitask`) | Check: repo has no license |
| Morphological analysis and parsing (rule-based) | Sanskrit Heritage Platform; Samsaadhanii | Heritage: unverified; GPL-2.0 |
| Dictionaries | **Cologne CDSL** (`csl-orig`, `csl-sqlite`) | CC BY-SA 4.0 |
| Inflection tables | `csl-inflect`; ashtadhyayi.com data | LGPL-3.0; "free with credit" |
| Frequency lists and tagged gold data | **DCS** CoNLL-U | CC BY (data) |
| Texts | **Ambuda** TEI/text dumps; GRETIL (non-commercial); gita/gita JSON | Public domain / MIT; CC BY-NC-SA; Unlicense |
| Parallel text | Itihāsa (93k ślokas) | Apache-2.0 (per HF) |
| Graded readers | **StoryWeaver** Sanskrit (312 books) | CC BY 4.0 |
| Scheduler | **FSRS** (`open-spaced-repetition`, many languages) | MIT |
| Audio | **Vāgdhenu** TTS | Apache-2.0 |
| Fonts | **Shobhika**, **Tiro Devanagari Sanskrit** | OFL |
| Stroke order | Wikimedia Commons GIFs and SVGs | CC / public domain |

## Concrete gaps the survey found

1. **No frequency-ranked Sanskrit vocabulary deck** built from DCS, ready-made or open.
2. **No open Sanskrit-conjunct Anki deck**, and no polished web drill for Devanagari or conjuncts.
3. **No graded reader linked to the learner's vocabulary state** that picks texts at 95–98% coverage.
4. **No open-source Duolingo-style app for Sanskrit**; GitHub attempts have 0–1 stars.
5. **Sentence mining from Sanskrit texts** (parsed, with sandhi split) into SRS does not exist as a workflow.
6. **Per-sentence explanations and discussion with a durable, exportable home.**

## A plausible minimum viable product

1. **Script trainer**: the varṇamālā, then the top ~150 conjuncts by frequency, set in a traditional Sanskrit font, with FSRS.
2. **Reader**: StoryWeaver and Amarahasa-level stories, then the Hitopadeśa, then the Gītā. Tap a word to see its Vidyut/DCS analysis plus the Cologne dictionary entry. One tap adds the sentence to SRS.
3. **Review**: FSRS over knowledge components (lemma, root, paradigm cell, sandhi rule, conjunct), with generate-then-check card types.
4. **Dashboard**: known lemmas, and percentage coverage of a selected target text.
5. **Storage**: local-first (SQLite or IndexedDB), Anki export, content in git under CC BY-SA.

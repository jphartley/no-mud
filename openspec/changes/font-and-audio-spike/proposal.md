# Proposal

- **Parent Umbrella Intent:** [`umbrella-intent.md`](../../../umbrella-intent.md) — Slice 0 of 5 (*Zero-to-Reading MVP*)
- **Shared Technical Strategy:** [`technical-strategy.md`](../../../technical-strategy.md)
- **Risk Classification:** **Low Risk** (local offline evaluation lab and initial project scaffold; handles no personal user data, accounts, payments, or external production dependencies)

## Why

Before building lessons or flashcards for a Sanskrit script-learning app, two foundational quality risks must be retired with direct human inspection:

1. **Typography quality on Apple devices and everyday browsers:** Most mainstream Devanagari fonts default to modern Hindi-style side-by-side consonant shapes rather than traditional Sanskrit stacked *conjuncts* (fused consonant clusters), and complex Devanagari fonts can render differently in Safari / iOS (Apple's CoreText shaping engine) versus Firefox and Chrome (HarfBuzz). Choosing a font without testing it visually on Firefox, macOS Safari, and iPhone Safari risks shipping clipped *mātrās* (attached vowel marks) or broken stacked clusters.
2. **Trustworthy, openly licensed Sanskrit audio:** Many existing apps mispronounce core Sanskrit sounds — dropping the built-in final `-a` vowel on words, pronouncing `ऋ` (*ṛ*) as `"ri"` and `ज्ञ` (*jña*) as `"gya"`, skipping `ऌ` (*ḷ*) and `ङ` (*ṅa*), or omitting *visarga* (`ः`, a soft breath mark) — or bundle audio with unclear or restrictive licenses unsuitable for an offline iOS App Store app.

**Expected outcome of Slice 0:** A beginner learner can open a local, offline-capable evaluation lab on Firefox, macOS Safari, iPhone Safari, and Chrome to (a) visually compare four open-source Devanagari fonts and three paper-and-ink color palettes across real Sanskrit text and stacked *conjuncts*, and (b) listen to real offline audio clips for a ~12-item Sanskrit "litmus test" set alongside plain-English listening cues and teacher reference links, then record the chosen font family, Latin `IAST` (International Alphabet of Sanskrit Transliteration) pairing, palette direction, and audio pipeline in [`technical-strategy.md`](../../../technical-strategy.md) to unlock Slice 1 (`starter-script-trainer`).

### Contribution to Umbrella Intent & Shared Constraints

Slice 0 retires the highest visual and audio quality risks in [`umbrella-intent.md`](../../../umbrella-intent.md) before any curriculum UI is built, and establishes the reusable offline project structure so Slice 1 can build straight on top of it.

Shared constraints from [`technical-strategy.md`](../../../technical-strategy.md) that apply to this slice:
- **Cross-browser & Safari / CoreText rendering parity:** All typography and audio playback must be verified in Firefox (the learner's personal browser), Safari (macOS and iPhone Safari over local Wi-Fi for Apple CoreText parity), and Chrome.
- **Offline-first & privacy-first:** Self-host all candidate fonts and audition audio locally in `content/` with zero required runtime network requests for core rendering/playback, zero accounts, and zero tracking.
- **Open, App-Store-compatible licensing:** Every bundled font and candidate audio asset must carry a verified, permissive open license (e.g., `OFL` [SIL Open Font License], `Apache-2.0`, `CC BY` / `CC0`) documented in a manifest.
- **No unverified AI-generated Sanskrit:** Every Sanskrit test word, *conjunct*, and *Bhagavad Gītā* (classical Sanskrit poem) verse used in the specimen lab must come from verified reference sources.
- **Beginner-friendly plain English:** All Sanskrit terms and domain abbreviations shown in the lab UI are explained inline so a complete beginner can evaluate fonts and audio without prior Sanskrit background.

### Scope Boundaries (Slice 0 Only)

- **In scope:** Minimal reusable web app shell + decoupled `content/` folder layout; interactive Font Specimen Lab (4 open-source fonts + `Tiro Devanagari Hindi` contrast font, 3 paper-and-ink palettes); interactive Audio Audition Bench (~12-item litmus set with real offline clips from 2–3 openly licensed candidates, plain-English listening checks, teacher reference links, and tap-to-play latency readout); human review gate and recording final decisions in [`technical-strategy.md`](../../../technical-strategy.md).
- **Out of scope:** Lesson flows, `FSRS` (Free Spaced Repetition Scheduler) drills, IndexedDB learner progress, full 49-letter *varṇamālā* (alphabet) audio generation, or Capacitor / Xcode iOS packaging (all belong to Slices 1–4 or post-MVP).

## What Changes

- Bootstrap the minimal offline-first web application skeleton and decoupled `content/` directory layout (`content/fonts/`, `content/audio/`) that Slice 1 will build directly upon.
- Introduce the **Font Specimen Lab** capability (`typography-system`) comparing `Tiro Devanagari Sanskrit` (with `Tiro Devanagari Hindi` for contrast), `Shobhika` (with its matching `IAST` Latin font), `Sahitya`, and `Noto Serif Devanagari` across hero card sizes, *mātrās* (attached vowel marks), stacked *conjuncts* (fused consonant clusters), confusable letter pairs, and a real *Bhagavad Gītā* passage in three curated paper-and-ink color palettes.
- Introduce the **Audio Audition Bench** capability (`sanskrit-audio`) with a ~12-item Sanskrit litmus test set backed by real offline audio clips (`.m4a`/`.mp3`) from 2–3 openly licensed candidate pipelines (including `Vāgdhenu` [open-source Apache-2.0 Sanskrit `TTS` (Text-to-Speech)] and open-licensed human recordings), complete with source/license metadata, plain-English "what to listen for" notes, links to external teacher references, and playback latency indicators.
- Complete a human review gate on Firefox, macOS Safari, iPhone Safari, and Chrome, then update Section 5 of [`technical-strategy.md`](../../../technical-strategy.md) with the locked font, palette, and audio decisions.

## Capabilities

### New Capabilities

- `typography-system`: Self-hosted open-source Devanagari font specimens, Latin `IAST` (accented Romanized spelling) pairing, curated light/dark paper-and-ink color palettes, and visual verification of traditional Sanskrit stacked *conjuncts* (fused consonant clusters) vs. modern Hindi-style rendering across Firefox, Safari (CoreText), and Chrome.
- `sanskrit-audio`: Verified, openly licensed offline Sanskrit audio audition pipeline, asset/license manifest, litmus-test evaluation bench with beginner listening guidance, and low-latency tap-to-play playback compatible with Firefox, macOS/iOS Safari, and Chrome.

### Modified Capabilities

*(None — this is the first OpenSpec change in the repository.)*

## Impact

- **New project root files & app shell:** Minimal web application configuration and `src/` source tree hosting the two-tab evaluation lab (Font Specimen Lab & Audio Audition Bench).
- **New decoupled content assets:** `content/fonts/` (self-hosted `OFL` font binaries + license files) and `content/audio/` (offline `.m4a`/`.mp3` litmus clips + JSON manifest recording provenance and license).
- **Strategy documentation:** Updates Section 5 ("Pending Slice 0 Decisions") of [`technical-strategy.md`](../../../technical-strategy.md) and the Living Delivery Map status in [`umbrella-intent.md`](../../../umbrella-intent.md) once the human review gate is signed off.

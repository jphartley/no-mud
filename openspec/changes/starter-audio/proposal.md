# Proposal

- **Parent Umbrella Intent:** [`umbrella-intent.md`](../../../umbrella-intent.md) — Slice 1 of 7 (*Zero-to-Reading MVP*)
- **Shared Technical Strategy:** [`technical-strategy.md`](../../../technical-strategy.md)
- **Risk Classification:** **Low Risk** (offline pre-rendered audio clips, manifest metadata, and local audition UI; handles no personal user data, accounts, payments, or external runtime dependencies)

## Why

Slice 0 (`font-and-audio-spike`) established an Audio Audition Bench and tested `Vāgdhenu` (Apache-2.0 open-source Sanskrit chant `TTS` [Text-to-Speech]) plus one public-domain human clip (`ऋ` *ṛ*), but left a concrete blocker before any beginner lessons can be built:

- **Isolated starter letters are missing or awkward.** `अ` (*a*, the short vowel taught first in Devanagari) came back completely silent in `Vāgdhenu`, and other isolated letters such as `क` (*ka*) and `म` (*ma*) only voiced when repeated three times in a chant cadence.
- **No starter audio pack exists yet.** Slice 2 (`starter-script-lessons`) needs trustworthy, App-Store-safe offline `.mp3` clips for every vowel, consonant, attached vowel mark (*mātrā*), and familiar starter word it teaches, without ever falling back to a Hindi voice that drops the built-in final `-a` vowel.

**Expected outcome of Slice 1:** A learner can open the local Audio Audition Bench, hear `indic-parler-tts` (Apache-2.0 open-source spoken `TTS` from AI4Bharat) side by side with `Vāgdhenu` on the 12-item phonetic litmus set to judge pronunciation by ear, lock the winning voice rule (single voice or hybrid) in [`technical-strategy.md`](../../../technical-strategy.md), and inspect and play a complete, App-Store-safe offline `.mp3` starter audio pack covering all 48 starter items (8 vowels, 13 consonants, 7 `क`-series *mātrās* [attached vowel marks], and 20 familiar zero-*conjunct* [no fused consonant clusters] Sanskrit words) with verified manifest provenance.

### Contribution to Umbrella Intent & Shared Constraints

Slice 1 retires the remaining audio quality and coverage risk from [`umbrella-intent.md`](../../../umbrella-intent.md) so Slice 2 (`starter-script-lessons`) can focus cleanly on lesson UX and curriculum without audio surprises.

Shared constraints from [`technical-strategy.md`](../../../technical-strategy.md) that apply to this slice:

- **Offline-first & zero runtime network dependency:** All generated audio clips and manifests live locally under `content/audio/` as static `.mp3` files; the web app never calls Hugging Face or runs speech synthesis at runtime.
- **Open, App-Store-compatible licensing:** Every bundled clip must come from a permissive open license (`Apache-2.0`, `CC BY`, `CC0`, or public domain) with source URL, license, and generation/provenance metadata recorded in the audio manifest. No `CC BY-SA` (share-alike) or Hindi fallback clips.
- **No unverified AI-generated Sanskrit:** Every Sanskrit symbol, `IAST` (International Alphabet of Sanskrit Transliteration — accented Romanized spelling) form, and starter word in the 48-item pack is curated and verified against standard Sanskrit lexicon forms, and every clip is auditionable by ear.
- **Cross-browser playback parity:** All bundled `.mp3` clips play cleanly on single click or tap in Firefox, macOS Safari, iPhone Safari, and Chrome without overlap or codec errors.
- **Beginner-friendly plain English:** Any Sanskrit terms or abbreviations shown in the audition UI remain explained inline in plain English.

### Scope Boundaries (Slice 1 Only)

- **In scope:** Reproducible local `indic-parler-tts` generation tooling (reading `HF_TOKEN` from local environment / gitignored `.env.local`), adding `indic-parler-tts` to the 12-item Audio Audition Bench for ear-check comparison alongside `Vāgdhenu`, human ear-check gate to lock the starter voice rule in [`technical-strategy.md`](../../../technical-strategy.md), generating and validating the 48-item offline `.mp3` starter audio pack and its manifest under `content/audio/`, and surfacing the starter pack in the bench so every clip can be played and verified by ear.
- **Out of scope:** Service Worker / `PWA` (Progressive Web App) offline precaching (explicitly deferred to Section 9 of [`umbrella-intent.md`](../../../umbrella-intent.md)), lesson screens or `content/curriculum/` authoring (Slice 2), `FSRS` (Free Spaced Repetition Scheduler) drills or IndexedDB persistence (Slice 3), and full 49-letter *varṇamālā* (alphabet) audio coverage for rarer letters like `ऌ` (*ḷ*) and `ङ` (*ṅa*) (Slice 4).

## What Changes

- Add `indic-parler-tts` (Apache-2.0 spoken `TTS` [Text-to-Speech]) as a third candidate pipeline on the 12-item phonetic litmus set in the Audio Audition Bench, alongside `Vāgdhenu` and the public-domain human recording, so the learner can judge isolated letters (`अ`, `ऋ`, `ॠ`, `ऌ`, `ङ`, `ज्ञ`, `अः`) and final-`-a` starter words (`कमल`, `देव`, `योग`) by ear.
- Introduce a verified 48-item offline **Starter Audio Pack** (`content/audio/starter-manifest.json` + local mono `.mp3` files under `content/audio/starter/`) covering:
  - 8 core vowels (`अ`, `आ`, `इ`, `ई`, `उ`, `ऊ`, `ए`, `ओ`),
  - 13 starter consonants (`क`, `ग`, `ज`, `त`, `द`, `न`, `प`, `म`, `य`, `र`, `ल`, `व`, `स`),
  - 7 `क`-series *mātrā* (attached vowel mark) syllables (`का`, `कि`, `की`, `कु`, `कू`, `के`, `को`), and
  - 20 familiar, zero-*conjunct* (no fused clusters) Sanskrit words (`कमल`, `वन`, `जल`, `गज`, `पद`, `तारा`, `माला`, `नदी`, `मुनि`, `पूजा`, `देव`, `योग`, `गुरु`, `गीता`, `वेद`, `आसन`, `एक`, `राम`, `माया`, `सेवा`).
- Extend the Audio Audition Bench UI so the learner can inspect and play every clip in the 48-item Starter Audio Pack alongside its voice provenance, license badge, `IAST` spelling, and plain-English gloss (for words), using the existing single-gesture Safari-safe playback controller.
- Record the locked starter voice rule (single voice or hybrid) in [`technical-strategy.md`](../../../technical-strategy.md) and mark Slice 1 done in [`umbrella-intent.md`](../../../umbrella-intent.md) after the human ear-check gate.

## Capabilities

### New Capabilities

*(None — Slice 1 extends the existing `sanskrit-audio` capability.)*

### Modified Capabilities

- `sanskrit-audio`: Adds `indic-parler-tts` as an auditioned Apache-2.0 spoken candidate on the 12-item litmus bench and introduces the complete 48-item offline Starter Audio Pack with structured provenance manifest, automated file/schema validation, and interactive ear-check playback in the Audio Audition Bench.

## Impact

- **Content assets (`content/audio/`):** Updates `content/audio/audition-manifest.json` with the `indic-parler-tts` candidate and adds `content/audio/audition/indic-parler/*.mp3`, `content/audio/starter-manifest.json`, and `content/audio/starter/*.mp3` (48 mono `.mp3` clips, ~0.5–1 MB total).
- **Local generation scripts (`scripts/`):** Adds reproducible setup/generation scripts for `indic-parler-tts` and the starter pack builder (using gitignored `.cache/` and local `HF_TOKEN` from `.env.local`), documented in `scripts/README.md`.
- **App engine & UI (`src/`):** Adds starter audio manifest parser/validator and tests (`src/engine/starterAudioManifest.ts`, `src/engine/__tests__/starterAudioManifest.test.ts`), and adds a Starter Audio Pack review section to `src/ui/AudioAuditionBench.tsx` (reusing `src/engine/audioPlayer.ts`).
- **Strategy documentation:** Updates Sections 3, 5, and 6 of [`technical-strategy.md`](../../../technical-strategy.md) with the locked starter voice rule and updates Slice 1 status in [`umbrella-intent.md`](../../../umbrella-intent.md).

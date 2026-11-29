# Tasks

## 1. Stage 1: `indic-parler-tts` Setup & 12-Item Litmus Audition

- [x] 1.1 Create `scripts/setup_indic_parler.sh` to provision a Python 3.12 `uv` virtual environment and download `ai4bharat/indic-parler-tts` (`Apache-2.0`) weights into gitignored `.cache/indic-parler/` using `HF_TOKEN` from the shell environment or `.env.local` (without echoing or committing secrets), and document the setup in `scripts/README.md`; verify the script runs cleanly and local model files exist under `.cache/indic-parler/`.
- [x] 1.2 Create `scripts/generate_indic_parler_clips.py` to render all 12 Slice 0 litmus items into mono `44.1 kHz` `96 kbps` `.mp3` clips under `content/audio/audition/indic-parler/` (with MPS/CPU support, RMS audibility check, and explicit `unavailable` reason if any item renders silent) and register the `indic-parler` (`Apache-2.0`, `appStoreSafe: true`) candidate in `content/audio/audition-manifest.json`; verify `npm test` (`src/engine/__tests__/auditionManifest.test.ts`) passes and every available clip file exists on disk.

## 2. Human Ear-Check Gate (Litmus Voice Selection)

- [x] 2.1 Start the local dev server (`npm run dev -- --host`) and conduct the human ear-check in the Audio Audition Bench comparing `indic-parler-tts` and `Vāgdhenu` across all 12 litmus items (specifically checking `अ` *a*, `ऋ` *ṛ*, `ज्ञ` *jña*, `अः` *aḥ* with *visarga* [breath mark], and kept final `-a` on `कमल` *kamala*, `देव` *deva*, and `योग` *yoga*); record the learner's chosen starter voice rule (single voice or hybrid, plus any prompt/rendering adjustments) before generating the 48-item pack.

## 3. Stage 2: 48-Item Starter Audio Pack & Manifest Validation

- [x] 3.1 Define the starter audio manifest parser and strict validator (`src/engine/starterAudioManifest.ts`) enforcing all 48 required starter items (8 vowels, 13 consonants, 7 `क`-series *mātrās* [attached vowel marks], 20 words), `appStoreSafe: true` + HTTPS `sourceUrl` + permissive open license on every source, plain-English glosses on all words, and matching `.mp3` files on disk, together with unit tests in `src/engine/__tests__/starterAudioManifest.test.ts` covering valid manifests, missing items/files, and rejected non-App-Store-safe sources; verify `npm test` passes.
- [x] 3.2 Create `scripts/build_starter_audio.py` (documented in `scripts/README.md`) implementing the locked voice rule from Task 2.1 to render the starter clips into mono `44.1 kHz` `96 kbps` `.mp3` files under `content/audio/starter/` and write `content/audio/starter-manifest.json` with full source provenance. Isolated `अ` (*a*) is the agreed gap and has no file. The other 47 clips are non-empty, the pack is about 0.50 MB, and `npm test` passes against the generated manifest.

## 4. Starter Audio Pack Review UI & Cross-Browser Verification

- [x] 4.1 Update `src/App.tsx` and `src/ui/AudioAuditionBench.tsx` to load `/audio/starter-manifest.json` and display the 48-item Starter Audio Pack grouped by category (vowels, consonants, *mātrā* [attached vowel mark] syllables, and familiar starter words) with Devanagari, `IAST` (International Alphabet of Sanskrit Transliteration), plain-English glosses, voice/license provenance, and single-gesture playback sharing the existing `createAudioPlayer` instance so switching between litmus and starter clips never overlaps; add/update component tests in `src/ui/AudioAuditionBench.test.tsx` and `src/App.test.tsx` and verify `npm test`, `npm run typecheck`, and `npm run build` all pass.
- [x] 4.2 The learner listened to every starter clip on 2026-11-29 and accepted the pack as good enough for now. Remaining pronunciation issues are deferred tech debt, not a reason to hold Slice 2. A fresh four-browser and airplane-mode pass was not repeated; the bench uses the same local `.mp3` player Slice 0 already checked, and offline caching stays on the deferred service-worker list.
- [x] 4.3 Record the locked starter voice rule and Slice 1 outcome in [`technical-strategy.md`](../../../technical-strategy.md) (Sections 3, 5, and 6) and update Slice 1's status in [`umbrella-intent.md`](../../../umbrella-intent.md); verify both documents accurately reflect the bundled starter audio assets.

## Workflow follow-up

- Run `openspec validate starter-audio --strict` and confirm all spec deltas and artifacts pass cleanly.
- Archive `starter-audio` with a full spec sync into `openspec/specs/sanskrit-audio/spec.md` and commit on `main` once all tasks (including human ear-checks) are complete.

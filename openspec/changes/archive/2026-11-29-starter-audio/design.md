# Design: Starter Audio (`starter-audio`)

- **Proposal:** [`proposal.md`](./proposal.md)
- **Spec Delta:** [`specs/sanskrit-audio/spec.md`](./specs/sanskrit-audio/spec.md)
- **Shared Technical Strategy:** [`technical-strategy.md`](../../../technical-strategy.md)

## Context

See [`proposal.md`](./proposal.md) for motivation and scope boundaries. Slice 0 already established:
- Local static asset serving from `content/` (`vite.config.ts` uses `publicDir: "content"`),
- The Safari-safe single-gesture audio player (`src/engine/audioPlayer.ts`),
- The 12-item litmus manifest and validator (`content/audio/audition-manifest.json`, `src/engine/auditionManifest.ts`), and
- Reproducible Apple-silicon `Vāgdhenu` (`Apache-2.0`) generation scripts (`scripts/setup_vagdhenu_mlx.sh`, `scripts/generate_vagdhenu_clips.py`) with weights cached in gitignored `.cache/vagdhenu/`.

Slice 1 builds directly on those foundations to audition `ai4bharat/indic-parler-tts` (`Apache-2.0`), lock a starter voice rule by ear, and bundle a complete 48-item offline `.mp3` starter audio pack for Slice 2 (`starter-script-lessons`). Service Worker / `PWA` (Progressive Web App) precaching is explicitly deferred (see Section 9 of [`umbrella-intent.md`](../../../umbrella-intent.md)).

## Goals / Non-Goals

**Goals:**
- Set up a reproducible, gitignored local `indic-parler-tts` (`Apache-2.0`) pipeline on Apple silicon using `HF_TOKEN` from `.env.local` or the shell environment.
- Audition `indic-parler-tts` alongside `Vāgdhenu` and the public-domain human recording on all 12 Slice 0 litmus items in the Audio Audition Bench before committing to a starter voice rule.
- Support either a single-voice (`indic-parler-tts` for all 48 items) or hybrid voice rule (e.g., `indic-parler-tts` for isolated vowels, consonants, and *mātrās* [attached vowel marks]; `Vāgdhenu` for words) depending on the human ear-check gate.
- Deliver a clean, curriculum-ready `content/audio/starter-manifest.json` + 48 mono `.mp3` files under `content/audio/starter/` validated by automated tests and playable in the Audio Audition Bench.

**Non-Goals:**
- Runtime `TTS` (Text-to-Speech) or network calls to Hugging Face from the web app.
- Service Worker precaching or Web App Manifest (`PWA` setup is deferred to post-initial MVP).
- Building lesson screens or `content/curriculum/` lesson flows (Slice 2).
- Generating audio for rarer *varṇamālā* (alphabet) letters outside the 48-item starter set such as `ऌ` (*ḷ*) or `ङ` (*ṅa*) (Slice 4).

## Decisions

### 1. Two-stage ear-check workflow before generating the 48-item pack
- **Choice:** Stage 1 renders only the 12 litmus clips with `indic-parler-tts` into `content/audio/audition/indic-parler/` and registers `indic-parler` in `content/audio/audition-manifest.json`, followed by an explicit human ear-check pause. Stage 2 locks the chosen voice rule (single-voice or hybrid) and renders the 48 starter clips into `content/audio/starter/`.
- **Rationale:** We have not yet heard `indic-parler-tts` pronounce Sanskrit. Checking `अ` (*a*), `ऋ` (*ṛ*), `ज्ञ` (*jña*), *visarga* (`अः` *aḥ*), and final `-a` retention (`कमल` *kamala*, `देव` *deva*, `योग` *yoga*) side by side with `Vāgdhenu` avoids wasting time or shipping subtle Hindi pronunciation drift.
- **Alternative considered:** Generating all 48 clips with `indic-parler-tts` in one shot before listening. Rejected because if `indic-parler-tts` drops final `-a` on words while excelling on isolated letters, we want to switch words to `Vāgdhenu` cleanly after listening.

### 2. Dedicated `starter-manifest.json` alongside `audition-manifest.json`
- **Choice:** Keep `content/audio/audition-manifest.json` exclusively for the 12-item phonetic litmus bench, and introduce a separate `content/audio/starter-manifest.json` + `content/audio/starter/<id>.mp3` for the 48-item starter audio pack.
- **Schema for `content/audio/starter-manifest.json`:**
  - `voiceRule`: plain-English summary of the locked voice selection rule (e.g., which voice handles symbols vs. words).
  - `sources`: array of contributing voice pipelines (`id`, `name`, `sourceUrl`, `license`, `appStoreSafe`, `method`, `notes`). Every source MUST have `appStoreSafe: true` and an HTTPS `sourceUrl`.
  - `items`: 48 ordered entries (`id`, `devanagari`, `iast`, `category`: `"vowel" | "consonant" | "matra" | "word"`, `gloss`: string or `null`, `sourceId`, `file`: `"starter/<id>.mp3"`, optional `notes`).
- **Rationale:** Slice 2 (`starter-script-lessons`) needs a clean, stable lookup from starter symbol/word ID to a single blessed `.mp3` clip without wading through multi-candidate audition arrays or unavailable cells. Keeping the two manifests separate also preserves all Slice 0 audition tests intact.
- **Alternative considered:** Expanding `audition-manifest.json` to hold all 48 items across all 3 candidates (144 clip cells). Rejected because most Wikimedia cells would be unavailable noise and Slice 2 would have to filter audition metadata to find the chosen clip.

### 3. Local Python 3.12 tooling and secret handling for `indic-parler-tts`
- **Choice:** Add `scripts/setup_indic_parler.sh` and `scripts/generate_indic_parler_clips.py` (plus a starter pack builder script `scripts/build_starter_audio.py`) following the exact pattern of Slice 0's `Vāgdhenu` scripts:
  - Isolated Python 3.12 virtual environment and Hugging Face model cache under gitignored `.cache/indic-parler/`.
  - Read `HF_TOKEN` from `os.environ` or parse it cleanly from gitignored `.env.local` in the repo root (never logging, printing, or writing the token into any manifest or script output).
  - Run inference on Apple silicon `mps` when available, with automatic fallback to `cpu` if a PyTorch op is unsupported on `mps`.
  - Use an explicit, deterministic speaker description prompt (clear, calm, studio-quality Indian speaker speaking slowly with zero background noise) and record the exact prompt string in the manifest's `method` field for reproducibility.
- **Rationale:** Matches Slice 0's zero-global-pollution conventions, keeps ~3–4 GB of model weights out of git, and ensures the web app stays 100% static/offline.

### 4. Consistent `.mp3` encoding and audibility verification
- **Choice:** Encode every generated clip via `ffmpeg` (`libmp3lame`, mono, `44100 Hz`, `96 kbps`), matching Slice 0's `Vāgdhenu` clips. Trim excessive leading/trailing dead air safely (preserving natural onset/release and final vowel decay), and verify non-silent RMS energy before accepting a clip; on the litmus bench, any silent item stays `unavailable` with a reason (never silently swapped to Hindi), while the starter pack fails generation if any of the 48 items comes out silent.
- **Rationale:** Mono `44.1 kHz` `96 kbps` `.mp3` already passed Firefox, macOS Safari, iPhone Safari, and Chrome in Slice 0 and keeps the entire 48-clip pack around ~0.5–1.0 MB.

### 5. Single shared playback controller across Litmus Bench and Starter Pack UI
- **Choice:** Add a Starter Audio Pack review section inside `AudioAuditionBench.tsx` (grouped into Vowels, Consonants, *Mātrā* [attached vowel mark] Syllables, and Familiar Starter Words), powered by the same `createAudioPlayer` instance (`src/engine/audioPlayer.ts`) using namespaced keys (`audition:<candidateId>:<itemId>` and `starter:<itemId>`). `App.tsx` loads both `/audio/audition-manifest.json` and `/audio/starter-manifest.json` (rendering the bench cleanly even during Stage 1 before `starter-manifest.json` is generated).
- **Rationale:** Guarantees zero overlapping audio when switching between a litmus clip and a starter clip, keeps single-gesture iOS Safari playback intact, and lets the learner review all 48 starter clips by ear in the same Audio tab.

## Risks / Trade-offs

- **Hindi pronunciation drift in `indic-parler-tts`** -> *Mitigation:* Stage 1 ear-check gate on the 12-item litmus set specifically tests final `-a` (`कमल` *kamala*, `देव` *deva*, `योग` *yoga*) and Sanskrit-specific phonemes (`अ`, `ऋ`, `ज्ञ`, `अः`). If `indic-parler-tts` excels on isolated letters/syllables but drops final `-a` on words, the hybrid rule uses `indic-parler-tts` for letters/*mātrās* and `Vāgdhenu` for words.
- **Isolated-letter quirks in `indic-parler-tts` (e.g., short vowel clipping or prompt sensitivity)** -> *Mitigation:* Auditioning the 12 litmus items first lets us tune the speaker description prompt or input punctuation (e.g., Devanagari *daṇḍa* `।` if helpful) before rendering all 48 clips, and record the exact rendering recipe in the manifest.
- **Large one-time model download (~3–4 GB) & PyTorch/MPS quirks on macOS** -> *Mitigation:* Weights live strictly in gitignored `.cache/indic-parler/` (deletable anytime after clips are generated), and the script falls back cleanly from `mps` to `cpu` if needed.
- **Keeping Slice 0 tests green while extending the bench** -> *Mitigation:* Keep `audition-manifest.json` schema backward-compatible (`candidates.length >= 2` already allows a third candidate), and make `starterManifest` an optional prop on `AudioAuditionBench` so existing Slice 0 component tests continue passing unchanged while new tests cover the starter pack view.

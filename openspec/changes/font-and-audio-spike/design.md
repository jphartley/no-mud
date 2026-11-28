# Design

- **Proposal:** [`proposal.md`](./proposal.md) (see *Why* for motivation and scope boundaries)
- **Specs:** [`specs/typography-system/spec.md`](./specs/typography-system/spec.md), [`specs/sanskrit-audio/spec.md`](./specs/sanskrit-audio/spec.md)
- **Shared Technical Strategy:** [`technical-strategy.md`](../../../technical-strategy.md)

## Context

This repository currently contains research docs (`kb/`), `umbrella-intent.md`, `technical-strategy.md`, and `openspec/` configuration, with no web application code or bundled font/audio assets yet. Slice 0 bootstraps the minimal `React + TypeScript + Vite` application shell and decoupled `content/` directory defined in [`technical-strategy.md`](../../../technical-strategy.md) so the Font Specimen Lab and Audio Audition Bench can run locally on Firefox, macOS Safari, iPhone Safari (over local Wi-Fi), and Chrome, and be carried straight into Slice 1 (`starter-script-trainer`).

## Goals / Non-Goals

**Goals:**
- Establish the reusable `Vite + React + TypeScript` project skeleton and decoupled `content/` asset layout without over-building Slice 1 features (`FSRS` [Free Spaced Repetition Scheduler], IndexedDB, or lessons).
- Serve all candidate fonts (`OFL` [SIL Open Font License]) and audition audio clips (`.m4a`/`.mp3`) 100% locally so offline Safari/iOS testing is faithful to production.
- Measure real tap-to-play latency and verify Apple CoreText Devanagari shaping on macOS Safari and iPhone Safari before locking font and audio decisions.
- Keep audio sourcing/conversion scripts reproducible in `scripts/` (outside `content/`) and capture full license provenance in `content/audio/audition-manifest.json`.

**Non-Goals:**
- Shipping a full Service Worker / `PWA` (Progressive Web App) install manifest (deferred to Slice 1; Slice 0 proves zero-network-dependency asset loading via DevTools offline mode / local server).
- Running `TTS` (Text-to-Speech) inference at runtime in the browser (all audition audio is pre-generated or pre-collected as static audio files).
- Building full-alphabet (49-letter) audio generation pipelines before a winning audio strategy is chosen at the Slice 0 review gate.

## Decisions

### 1. Decoupled `content/` Asset Serving via Vite `publicDir`

- **Decision:** Set `publicDir: 'content'` in `vite.config.ts` and configure `server.host: true` so the dev server is reachable from iPhone Safari on the local Wi-Fi network. Place static assets under `content/fonts/` and `content/audio/`, and keep build/generation helper scripts under `scripts/`.
- **Rationale:** Files in `content/` stay 100% framework-agnostic (plain fonts, audio files, and JSON manifests), are served cleanly at `/fonts/...` and `/audio/...` in both dev and production builds, and copy verbatim into `dist/` for future offline `PWA` and Capacitor iOS builds without duplicating assets.
- **Alternatives considered:**
  - *Standalone static HTML folder (`spike/`):* Rejected because it would require re-scaffolding Vite + React + TypeScript and relocating assets in Slice 1, and lacks built-in LAN dev-server ergonomics for iPhone Safari testing.
  - *Importing font/audio files directly from `src/` via Vite module imports:* Rejected because it couples asset filenames and bundler hashing into UI code, weakening the decoupled `content/` boundary in `technical-strategy.md`.

### 2. Self-Hosted Open-Source Font Bundle & `IAST` Latin Pairing

- **Decision:** Bundle `.woff2` (falling back to `.ttf` only if an official release lacks `.woff2`) for all five Devanagari fonts (`Tiro Devanagari Sanskrit`, `Tiro Devanagari Hindi`, `Shobhika`, `Sahitya`, `Noto Serif Devanagari`) plus one `OFL` Latin serif font with complete `IAST` (International Alphabet of Sanskrit Transliteration) diacritic support (e.g., `Gentium Plus` or `Source Serif 4`, paired alongside `Shobhika`'s built-in Latin glyphs) in `content/fonts/<family>/` together with each family's `OFL.txt` license file.
- **Rationale:** `.woff2` minimizes bundle size while enjoying full support in modern Firefox, macOS Safari, iOS Safari, and Chrome. Bundling an explicit `IAST` Latin font prevents dotted/macron letters (`ā, ī, ū, ṛ, ṝ, ḷ, ṅ, ñ, ṭ, ḍ, ṇ, ś, ṣ, ḥ, ṃ`) from falling back to mismatched system glyphs across browsers and iOS.
- **Alternatives considered:**
  - *Loading Google Fonts via CDN during Slice 0:* Rejected because it violates the offline-first constraint and hides real self-hosted `@font-face` / CoreText behavior until Slice 1.

### 3. CSS Custom-Property Theme Tokens for Three Curated Palettes

- **Decision:** Implement the three paper-and-ink palettes (`Warm Palm-Leaf Ivory`, `Crisp Editorial Paper`, `Calm Night Ink`) as CSS custom property themes toggled via a `data-theme` attribute on the document root, with generous line-height (`1.6`–`1.9`) and vertical padding on Devanagari hero cards so tall upper *mātrās* (attached vowel marks) and lower vowel hooks never clip.
- **Rationale:** Zero-dependency instant switching across all specimen views, and the winning palette tokens can be lifted directly into Slice 1's theme layer.
- **Alternatives considered:**
  - *Single default light/dark toggle:* Rejected because choosing the visual mood alongside the font in Slice 0 avoids redesign churn in Slice 1.

### 4. Offline Audio Audition Pipeline & Manifest Schema

- **Decision:** Pre-produce or collect static `.mp3` (preferred for universal cross-browser decoding across Firefox, Safari/iOS, and Chrome) or `.m4a` (AAC) clips for the ~12-item litmus set under `content/audio/audition/<candidate-id>/<item-id>.<ext>`, indexed by `content/audio/audition-manifest.json`. Target at least two openly licensed candidates:
  1. **`vagdhenu`** (`Apache-2.0` Sanskrit `TTS`) — pre-rendered via a reproducible script in `scripts/` (converted to `.mp3`/`.m4a` via `ffmpeg` or macOS `afconvert`).
  2. **`wikimedia-human` (or verified `CC BY`/`CC0` open human recordings)** — audited human clips for available phonemes/words, documenting gaps cleanly where rare items (like `ऌ` *ḷ*) have no open human recording.
  3. **Optional third candidate (`indic-parler-tts`, `Apache-2.0`)** if human clips cover fewer than half of the ~12 items or if `Vāgdhenu` struggles on isolated single letters, ensuring the learner always has a meaningful side-by-side comparison and can evaluate a hybrid strategy (human letters + `TTS` words/verses).
- **Rationale:** `.mp3` plays natively across Firefox (macOS, Linux, and Windows), macOS Safari, iOS Safari, and Chrome without OS codec dependencies or polyfills (unlike `.ogg`/Opus on Safari). Keeping provenance (`sourceName`, `sourceUrl`, `license`, `appStoreSafe`, `method`, `notes`) inside `audition-manifest.json` makes license compliance auditable and directly visible in the UI.
- **Alternatives considered:**
  - *Bundling `.ogg`/Opus clips:* Rejected due to Safari/iOS WebKit compatibility quirks.
  - *Using `GPL-3.0` or unlicensed GitHub flashcard audio repos:* Rejected for bundled distribution because `GPL-3.0` and "no license" (all rights reserved) are incompatible with a future Apple App Store release.

### 5. Single-Gesture Safari-Safe Audio Playback Engine

- **Decision:** Implement a small pure-TypeScript playback controller (`src/engine/audioPlayer.ts`) using `HTMLAudioElement` (or `Web Audio API` decoded buffer cache) triggered synchronously inside the button's `onClick` handler. Calling `play(clipId)` immediately pauses/resets any currently playing clip, starts the requested clip, and measures elapsed milliseconds from tap (`performance.now()`) to the `playing` event.
- **Rationale:** iOS Safari blocks audio playback unless initiated synchronously within a direct user gesture. Preloading metadata/buffers and canceling active playback on rapid taps keeps audition comparisons crisp and responsive on iPhone Safari.
- **Alternatives considered:**
  - *Async fetch-then-play inside `onClick`:* Rejected because awaiting network/fetch before `.play()` can lose iOS Safari's user-gesture activation token and cause silent failures or double-tap bugs.

## Risks / Trade-offs

- **[Risk] `Vāgdhenu` Python dependencies may not support local Python 3.15 (`arm64` macOS)** → **Mitigation:** Run `Vāgdhenu` in an isolated Python 3.11/3.12 environment (e.g., `uv` or `pyenv`) or via its official Hugging Face Space / model weights during the offline clip-generation task, and document the exact reproduction steps in `scripts/README.md`.
- **[Risk] `Vāgdhenu` (trained on metered chant) may pronounce isolated single letters (`ऋ`, `ऌ`, `ङ`) unnaturally even if words sound great** → **Mitigation:** Include both isolated letters and 3 full words in the ~12-item litmus set alongside open human recordings so the bench explicitly reveals whether a hybrid strategy (human base letters + `TTS` words) is stronger than a single source.
- **[Risk] Openly licensed (`CC BY`/`CC0`) human Sanskrit recordings may be incomplete for rare letters like `ॠ` (*ṝ*) or `ऌ` (*ḷ*)** → **Mitigation:** The manifest and UI explicitly support `unavailable` cells with a clear reason rather than substituting Hindi-accented or restrictively licensed audio; if needed, evaluate a second open Sanskrit `TTS` (`indic-parler-tts`) or note curated recording as a follow-up option.
- **[Risk] Apple CoreText on iOS Safari may misplace a *mātrā* or fail to stack a *conjunct* in a font that looks fine in Chrome** → **Mitigation:** Make visual verification on macOS Safari and iPhone Safari a mandatory task before the Slice 0 human review gate closes and before updating `technical-strategy.md`.
- **[Risk] iPhone hardware mute switch silences Web Audio / `<audio>` or confuses latency checks** → **Mitigation:** Display a brief note in the Audio Audition Bench reminding mobile Safari testers to check volume/silent mode when auditioning clips.

## Decision Recording & Handoff to Slice 1

Slice 0 has no data migration. Upon completion of the human review gate on Firefox, macOS Safari, iPhone Safari, and Chrome:
1. Record the winning primary Devanagari font, Latin `IAST` pairing font, secondary comparison font (for Slice 3's traditional-vs.-modern toggle), chosen paper-and-ink palette direction, and winning Sanskrit audio pipeline in Section 5 of [`technical-strategy.md`](../../../technical-strategy.md).
2. Keep the Font Specimen Lab and Audio Audition Bench accessible (e.g., as a dev/QA route in Slice 1) so future slices—especially Slice 3's 100+ *conjuncts*—can reuse the same visual and audio regression bench.

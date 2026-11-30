# Proposal

## Why

Slices 0 and 1 locked the classical Sanskrit typography (`Tiro Devanagari Sanskrit` paired with `Gentium Plus`), the paper-and-ink palettes (`Warm Palm-Leaf Ivory` and `Calm Night Ink`), and the 48-item offline starter audio pack — but opening the app today still lands on an internal font and audio evaluation lab rather than a learning experience. A complete beginner has no guided path to learn their first Devanagari letters, hear how the built-in `-a` vowel and attached vowel marks (*mātrās*) work, or decode their first real Sanskrit words.

This change delivers **Slice 2 (`starter-script-lessons`)** of [`umbrella-intent.md`](../../../umbrella-intent.md) ("Option B: Zero-to-Reading"), classified as **Low Risk** (offline-only static curriculum plus lightweight local completion state in the browser; no accounts, personal data, or irreversible migrations).

**Expected outcome:** Opening `/` launches **No Mud, No Lotus**, a calm, mobile-first offline Sanskrit reading app where a beginner progresses through 6 short, explicit card-by-card mini-lessons — decoding `कमल` (*kamala*, lotus) and `वन` (*vana*, forest) by the end of Lesson 1, and all 20 zero-*conjunct* (no fused consonant clusters) starter words by Lesson 6 — with a tap-to-hear `Reference` soundboard for revisiting any starter letter, *mātrā* (attached vowel mark), or word, while keeping the Slice 0/1 Font Specimen Lab and Audio Audition Bench accessible on `/lab`.

**Shared constraints from [`umbrella-intent.md`](../../../umbrella-intent.md) and [`technical-strategy.md`](../../../technical-strategy.md) that apply to this slice:**
- Offline-first and privacy-first (zero runtime network requests, no accounts, no ads, no tracking).
- Decoupled `content/` data outside UI components, structured so stable item IDs survive future curriculum growth and `FSRS` (Free Spaced Repetition Scheduler) integration in Slice 3.
- Verified Sanskrit only (no unreviewed AI-generated Sanskrit; every word and symbol matches the verified Slice 1 starter set and audio manifest).
- Plain-English inline explanations of Sanskrit terms (*mātrā*, *akṣara*, *virāma*, `IAST`) throughout the learner interface.
- Safari / CoreText visual and single-gesture audio parity across Firefox, macOS Safari, iPhone Safari, and Chrome (no Xcode required).

**Scope boundary:** This slice delivers explicit mini-lessons, guided tap-to-peek word decoding, a `Reference` soundboard, lightweight local completion progress, branding (**No Mud, No Lotus** with lotus imagery), and the mobile-first desktop iPhone frame. Scored active-recall drills, `FSRS` (Free Spaced Repetition Scheduler) scheduling, IndexedDB persistence, full 49-letter *varṇamālā* (alphabet) coverage, and *conjuncts* (fused consonant clusters) remain in Slices 3–5.

## What Changes

- **Brand & learner app shell on `/`:** Launch **No Mud, No Lotus** on `/` with calm lotus imagery, a Light/Dark palette toggle (`Warm Palm-Leaf Ivory` <-> `Calm Night Ink`), and two bottom navigation tabs: `Lessons` (the 6-lesson starter path, never hard-locked) and `Reference` (a tap-to-hear soundboard of starter vowels, consonants, *mātrās* [attached vowel marks], and words).
- **Mobile-first viewport & desktop iPhone frame:** Design the learner app strictly for a mobile viewport (`390 × 844`), rendered inside a centered, auto-scaling iPhone frame on desktop browsers for fast iteration and full-bleed with safe-area insets on real mobile screens.
- **Secondary `/lab` route:** Move the Slice 0/1 Font Specimen Lab and Audio Audition Bench to `/lab` (unframed on desktop so side-by-side font comparison stays full-width), reachable via direct URL or a subtle footer link.
- **Scalable decoupled `content/` curriculum:** Separate stable learning entities (`content/curriculum/symbols.json`, `content/texts/starter-words.json`, linked to `content/audio/starter-manifest.json`) from lesson sequencing (`content/curriculum/tracks.json` -> `content/curriculum/lessons/starter-01.json` through `starter-06.json`), validated by automated integrity checks.
- **6-lesson word-unlocking spiral:** Group the 48 starter items into 6 short explicit lessons where every word uses only symbols taught in the current or earlier lessons — starting with `कमल` (*kamala*, lotus) and `वन` (*vana*, forest) in Lesson 1 and unlocking all 20 zero-*conjunct* (no fused clusters) words by Lesson 6.
- **Card-by-card lesson flow & guided word decoding:** Present each lesson one focused card at a time — plain-English concept cards, hero symbol cards with single-gesture audio playback (handling the isolated-`अ` [*a*] audio gap explicitly through starter words), guided word-decoding cards with hidden `IAST` (International Alphabet of Sanskrit Transliteration), tap-to-peek *akṣaras* (syllable blocks), and **Reveal & Hear**, followed by a lesson summary that marks the lesson completed locally.

## Capabilities

### New Capabilities
- `script-curriculum`: Decoupled starter Sanskrit curriculum data, 6-lesson word-unlocking spiral, card-by-card explicit mini-lessons with guided word decoding, mobile `Lessons` and `Reference` navigation shell, lightweight local lesson completion tracking, and `/lab` route preservation.

### Modified Capabilities
- `typography-system`: Extends the typography and palette system from the evaluation lab to the **No Mud, No Lotus** learner app (locked `Tiro Devanagari Sanskrit` + `Gentium Plus`, Light/Dark toggle between `Warm Palm-Leaf Ivory` and `Calm Night Ink`, lotus visual identity, and mobile-first viewport framing inside a desktop iPhone bezel while keeping `/lab` full-width).

## Impact

- **Content assets:** Adds `content/curriculum/symbols.json`, `content/curriculum/tracks.json`, `content/curriculum/lessons/starter-01.json`..`starter-06.json`, and `content/texts/starter-words.json`. Keeps `content/audio/starter-manifest.json` and bundled `.mp3` clips untouched as the single source of audio truth.
- **Application code:** Updates `src/App.tsx`, `index.html`, and stylesheets; adds pure curriculum loaders/validators in `src/engine/` and mobile-first UI screens (`Lessons`, `Reference`, card-by-card `LessonPlayer`, desktop `PhoneFrame`, and route wrapper for `/lab`) in `src/ui/`.
- **Tests:** Preserves existing Font Specimen Lab and Audio Audition Bench tests (updated for `/lab` routing), and adds unit/integration tests for curriculum schema/integrity invariants, lesson flow, tap-to-peek decoding, `Reference` playback, and local completion persistence.
- **Docs (during apply):** Updates `umbrella-intent.md` and `technical-strategy.md` to record Slice 2 decisions (brand name **No Mud, No Lotus**, lotus milestone words, mobile-first framing, and decoupled `content/` structure).

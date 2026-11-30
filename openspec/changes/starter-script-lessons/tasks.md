# Tasks

## 1. Decoupled Starter Curriculum Content & Validation

- [x] 1.1 Author the 28 stable starter symbols in `content/curriculum/symbols.json` (8 core vowels, 13 starter consonants, 7 `क`-series *mātrās* [attached vowel marks]) with plain-English sound cues, mouth notes where helpful, and `audioItemId` links to `content/audio/starter-manifest.json`, and verify JSON parses cleanly
- [x] 1.2 Author the 20 zero-*conjunct* (no fused consonant clusters) starter words in `content/texts/starter-words.json` with explicit *akṣara* (syllable block) breakdowns, `symbolIds`, plain-English glosses, special shape tips (including `र + ु = रु` in `गुरु` *guru*), lotus milestone marker on `कमल` (*kamala*, lotus), and `audioItemId` links, and verify every word matches `starter-manifest.json`
- [x] 1.3 Author `content/curriculum/tracks.json` and the 6 per-lesson files `content/curriculum/lessons/starter-01.json` through `starter-06.json` following the 6-lesson word-unlocking spiral (concept cards, hero symbol cards, guided word cards, and plain-English explanations of Sanskrit terms), and verify all 6 files parse cleanly
- [x] 1.4 Implement curriculum types, loader, and validator in `src/engine/starterCurriculum.ts` plus unit tests in `src/engine/__tests__/starterCurriculum.test.ts` verifying all 48 starter items are covered once, every `audioItemId` resolves in `starter-manifest.json`, and every word in Lesson *N* uses only symbols introduced in Lessons `1..N`; verify `npm test` passes

## 2. Local Persistence, Routing & Mobile-First App Shell

- [x] 2.1 Implement lightweight local completion and learner theme persistence (`"palm"` / `"night"`) in `src/storage/localProgress.ts` with unit tests in `src/storage/__tests__/localProgress.test.ts` covering persistence, reload hydration, and graceful fallback when `localStorage` is unavailable; verify `npm test` passes
- [x] 2.2 Implement dependency-free History API routing (`/` for **No Mud, No Lotus**, `/lesson/:id` for card-by-card lessons, `/lab` for the Slice 0/1 lab) in `src/ui/router.ts`, add the inline SVG `LotusMark` component in `src/ui/LotusMark.tsx`, and update `index.html` title to **No Mud, No Lotus**; verify route parsing and transitions with unit tests in `src/ui/__tests__/router.test.ts`
- [x] 2.3 Build the mobile-first `PhoneFrame` wrapper (`390 × 844` centered and viewport-scaled iPhone frame on desktop `>= 520px`, full-bleed `100dvh` with `safe-area-inset` padding on mobile, unframed on `/lab`) and learner app styles in `src/ui/PhoneFrame.tsx` and `src/ui/app.css` using locked `Tiro Devanagari Sanskrit` + `Gentium Plus` typography and `Warm Palm-Leaf Ivory` / `Calm Night Ink` palettes; verify `npm run typecheck` and `npm run build` succeed

## 3. Lessons Path, Card-by-Card Player & Reference Soundboard

- [x] 3.1 Build the `Lessons` home screen (`src/ui/LessonsHome.tsx`) displaying **No Mud, No Lotus** lotus header, Light/Dark palette toggle (`Warm Palm-Leaf Ivory` <-> `Calm Night Ink`), honest `"X of 20 starter words unlocked"` progress, all 6 non-locked lessons with Devanagari word previews and recommended next indicator, bottom `Lessons` / `Reference` tab bar, and a subtle `/lab` footer link; add component tests verifying rendering, theme toggling, and non-locked lesson navigation
- [x] 3.2 Build the card-by-card `LessonPlayer` (`src/ui/LessonPlayer.tsx`) for `/lesson/:id` hiding the bottom tab bar, stepping cleanly through concept cards, hero symbol cards (handling isolated `अ` *a* with example-word audio buttons instead of a dead play control), guided word-decoding cards (hidden `IAST` [accented Romanized spelling] and gloss until tap-to-peek *akṣaras* [syllable blocks] or **Reveal & Hear**), and lesson summary that marks completion and stops audio on exit; add component tests in `src/ui/LessonPlayer.test.tsx` verifying the full Lesson 1 flow (`कमल` and `वन`) and isolated-`अ` handling
- [x] 3.3 Build the `Reference` tap-to-hear soundboard (`src/ui/ReferenceView.tsx`) grouping starter vowels, consonants, *mātrās* (attached vowel marks), and starter words with single-gesture playback via `createAudioPlayer`, overlap cancellation, isolated-`अ` example-word playback, and syllable breakdown inspection for words; add component tests in `src/ui/ReferenceView.test.tsx` verifying playback and overlap cancellation
- [x] 3.4 Wire **No Mud, No Lotus** on `/` and `/lesson/:id` and preserve the full Slice 0/1 Font Specimen Lab and Audio Audition Bench on `/lab` in `src/App.tsx` (ensuring `Crisp Editorial Paper` stays `/lab`-only and leaving `/lab` restores the learner's light/dark theme); update `src/App.test.tsx` to cover `/`, `/lesson/:id`, and `/lab` navigation and verify `npm test` passes

## 4. Shared Constraints, Documentation & Cross-Browser Verification

- [x] 4.1 Update `umbrella-intent.md` and `technical-strategy.md` to record Slice 2 brand decisions (**No Mud, No Lotus** with lotus milestone words), mobile-first desktop iPhone framing, and decoupled `content/` curriculum layout, and verify no broken links or stale Slice 2 open questions remain
- [x] 4.2 Run full automated checks (`npm run typecheck`, `npm test`, `npm run build`) and verify zero external network requests are made at runtime across `/`, `/lesson/starter-01`, `Reference`, and `/lab`
- [ ] 4.3 Human visual & audio check: inspect **No Mud, No Lotus** on desktop (verifying the `390 × 844` iPhone frame scaling, `/lab` full-width layout, Light/Dark toggle, and `Tiro Devanagari Sanskrit` *mātrā* clearance in Firefox and macOS Safari) and on iPhone Safari over local Wi-Fi (`npm run dev -- --host` on `en0`, verifying full-bleed mobile layout, single-gesture audio playback, and decoding `कमल` in Lesson 1)

## Workflow follow-up

- Run `openspec-verify-change`, archive with full spec sync, and commit on `main` once Task 4.3 is confirmed by the learner.

# Design

## Context

See [`proposal.md`](./proposal.md) for motivation and scope, and [`technical-strategy.md`](../../../technical-strategy.md) for shared cross-slice architecture (React + TypeScript + Vite offline-first app, decoupled `content/` assets, locked `Tiro Devanagari Sanskrit` + `Gentium Plus` typography, `Warm Palm-Leaf Ivory` / `Calm Night Ink` palettes, and the Slice 1 48-item `Vāgdhenu` starter audio pack).

Currently `src/App.tsx` boots directly into the Slice 0/1 Font Specimen Lab and Audio Audition Bench, with `publicDir: "content"` serving static assets from `/fonts/...` and `/audio/...`, and `src/engine/audioPlayer.ts` providing Safari-safe single-gesture audio playback with overlap cancellation.

## Goals / Non-Goals

**Goals:**
- Launch **No Mud, No Lotus** on `/` as a mobile-first learner app while preserving the Slice 0/1 evaluation lab intact on `/lab`.
- Establish a decoupled `content/` data model separating stable learning entities (symbols, words, audio) from re-orderable sequencing (tracks, per-lesson files) so the structure scales to hundreds of lessons and preserves `FSRS` (Free Spaced Repetition Scheduler) item IDs in Slice 3+.
- Enforce automated referential integrity and prerequisite-order invariants across all curriculum and audio manifests in unit tests.
- Deliver a strict mobile-only layout wrapped in an auto-scaling `390 × 844` iPhone frame on desktop browsers and full-bleed on mobile screens, with zero new runtime npm dependencies.

**Non-Goals:**
- Building `FSRS` (Free Spaced Repetition Scheduler) scheduling, typed/tapped graded drills, or IndexedDB storage (Slice 3).
- Adding Service Worker / `PWA` (Progressive Web App) precaching (deferred to tech debt in `umbrella-intent.md`).
- Expanding beyond the 48 starter items or adding *conjuncts* (fused consonant clusters) like `पद्म` (*padma*) and `पङ्कज` (*paṅkaja*) — those belong to Slices 4–5 as lotus milestone continuations.
- Adding a desktop multi-column breakpoint for the learner app.

## Decisions

### 1. Entity-vs.-lesson `content/` architecture
Split curriculum data into stable entities and lightweight sequencing files served from `content/` (via Vite's `publicDir: "content"`):

```
content/
  audio/
    starter-manifest.json          (existing Slice 1 single source of audio truth)
    starter/*.mp3                  (existing 47 offline clips)
  curriculum/
    symbols.json                   (28 stable symbol entities: 8 vowels, 13 consonants, 7 matras)
    tracks.json                    (track index -> ordered lesson metadata + file paths)
    lessons/
      starter-01.json              (per-lesson card sequence: concept, symbol, word refs)
      ...
      starter-06.json
  texts/
    starter-words.json             (20 starter words with explicit aksara [syllable] arrays)
```

- **Shared IDs across files:** `symbols.json` and `starter-words.json` use the exact same 48 item IDs as `starter-manifest.json` (`a`, `aa`, `ka`, `kaa`, `kamala`, etc.) via `audioItemId`, avoiding duplicate audio paths or license metadata.
- **Explicit *akṣara* (syllable block) breakdowns:** Each word in `starter-words.json` stores `syllables: Array<{ devanagari, iast, symbolIds, tip? }>` (e.g., `गुरु` -> `गु` [`ga`, `ku`], `रु` [`ra`, `ku`, tip: `"र + ु hooks on the right side"`]). This powers tap-to-peek decoding without brittle Devanagari Unicode splitting and allows automated validation to check that every `symbolId` in Lesson *N*'s words was taught in Lessons `1..N`.
- **Per-lesson JSON files:** Each lesson file contains an explicit ordered `cards` list (`concept` cards, `symbol` refs, `word` refs) plus a short completion note. As the curriculum grows to hundreds of lessons, the app only needs to fetch `tracks.json` at startup and load individual lesson files on demand (in Slice 2 all 6 small starter files load fast and can also be validated together in tests).
- **Alternative considered:** One monolithic `starter.json` file. Rejected because mixing entities and lessons causes painful churn once `FSRS` review logs bind to item IDs and once multiple tracks/hundreds of lessons are added.

### 2. Six-lesson word-unlocking spiral
Order the 48 starter items into 6 short lessons so every lesson unlocks 2–5 real zero-*conjunct* (no fused clusters) words using only taught symbols:

| Lesson | New symbols taught | Words unlocked |
|---|---|---|
| L1 | `अ` (*a*, in words), `क`, `म`, `ल`, `व`, `न` | `कमल` (*kamala*, lotus — lotus milestone), `वन` (*vana*, forest) |
| L2 | `ग`, `ज`, `प`, `द` | `जल`, `गज`, `पद` |
| L3 | `आ`, `का` (`-ā` *mātrā*), `त`, `र`, `य`, `स` | `माला`, `तारा`, `राम`, `माया`, `आसन` |
| L4 | `इ`, `कि` (`-i`), `ई`, `की` (`-ī`) | `नदी`, `गीता` |
| L5 | `उ`, `कु` (`-u`), `ऊ`, `कू` (`-ū`) | `मुनि`, `गुरु` (with `रु` shape note), `पूजा` |
| L6 | `ए`, `के` (`-e`), `ओ`, `को` (`-o`) | `देव`, `वेद`, `सेवा`, `एक`, `योग` |

- **Handling isolated `अ` (*a*):** `starter-manifest.json` explicitly records `a` as an audio gap with `exampleItemIds: ["kamala", "vana", "jala", "gaja", "pada"]`. On the `अ` symbol card (and in `Reference`), the UI renders an honest plain-English note and working audio chips for `कमल` and `वन` rather than a disabled or failing play button.

### 3. Dependency-free client-side routing (`/`, `/lesson/:id`, `/lab`)
Use a tiny History API router helper (`src/ui/router.ts`) built on `window.location.pathname`, `history.pushState`, and `popstate` (with React state sync):
- `/` — **No Mud, No Lotus** learner shell (`Lessons` and `Reference` bottom tabs).
- `/lesson/:lessonId` — Full-screen card-by-card `LessonPlayer` (bottom tab bar hidden; Back returns to `/`). Unknown lesson IDs fall back gracefully to `/` with a gentle notice.
- `/lab` — Existing Slice 0/1 Font Specimen Lab and Audio Audition Bench, with a compact "Back to No Mud, No Lotus" link.
- **Why no `react-router`:** Zero extra npm packages (fast installs, minimal bundle, clean offline/Capacitor behavior), and Vite's default `appType: "spa"` serves `index.html` cleanly for `/lab` and `/lesson/:id` in both `vite dev` and `vite preview`.
- **Alternative considered:** Hash routing (`#/lab`). Path routing looks cleaner in Safari and tests cleanly with `window.history.pushState`; if a future static host needs hash fallback, the tiny router module isolates the change to one file.

### 4. Mobile-first viewport & desktop `PhoneFrame`
- All learner screens (`Lessons`, `Reference`, `LessonPlayer`) are built strictly for a single mobile column (`390px` design width, `100%` fluid up to `430px` on real phones) with touch-friendly `>= 44px` tap targets.
- On desktop viewports (`>= 520px`), `PhoneFrame` wraps the learner routes inside a centered `390 × 844` iPhone silhouette with rounded corners, top speaker/pill bar, bottom home indicator, and a calm neutral desk backdrop. A small viewport-fit scale calculation (`Math.min(1, (viewportHeight - 40) / 868)`) scales the frame smoothly on shorter laptop windows so the header and bottom tabs are never clipped.
- Below `520px` (real iPhone Safari / narrow mobile window), `PhoneFrame` unwraps to a full-bleed `100dvh` container respecting `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`.
- `/lab` bypasses `PhoneFrame` completely so the 5-font side-by-side comparison stays full desktop width.

### 5. Audio playback, theme, and lightweight local persistence
- **Audio:** Reuse `createAudioPlayer` from `src/engine/audioPlayer.ts` across `LessonPlayer` and `Reference`. Every tap calls `player.play(starterClipKey(id))` synchronously inside the click handler (preserving iOS Safari's gesture token and cancelling any active clip). Leaving a lesson or switching tabs invokes `player.stop()`.
- **Theme & lotus brand identity:** `App` stores the learner's preference (`"palm"` or `"night"`) in `localStorage` (`nmnl:v1:theme`), defaulting to `"palm"` (`Warm Palm-Leaf Ivory`). `Crisp Editorial Paper` (`"editorial"`) stays available only inside `/lab`; leaving `/lab` restores the learner's `"palm"` / `"night"` theme. A clean inline SVG `LotusMark` component renders in `currentColor` / `--accent` across the header, lotus milestone badge (`कमल`), and lesson completion card.
- **Completion progress:** Store completed lesson IDs in `localStorage` (`nmnl:v1:completedLessons`) via `src/storage/localProgress.ts` (with safe fallback when storage is unavailable). Unlocked words are derived directly from completed lessons' word lists so the home summary ("2 of 20 starter words unlocked") is always honest and never drifts.

## Risks / Trade-offs

- **Desktop frame scaling on short laptop screens** -> Use viewport-aware scaling in `PhoneFrame` so the entire `390 × 844` bezel fits within shorter desktop windows without outer vertical scrolling or clipped bottom tabs, while keeping inner lesson/reference lists smoothly scrollable inside the phone screen.
- **Safari `100vh` vs. `100dvh` dynamic toolbar jumps on iPhone** -> Use `100dvh` (with `100vh` fallback) and `env(safe-area-inset-bottom)` on the bottom bar so iPhone Safari's floating address bar never covers the `Lessons` / `Reference` tabs or the lesson **Continue** button.
- **Existing Slice 0/1 lab tests expect `/` to render the lab** -> Update `src/App.test.tsx` to navigate to `/lab` for the lab shell checks and add dedicated tests for `/` (**No Mud, No Lotus**), `/lesson/:id`, and `/lab` navigation so zero Slice 0/1 coverage is lost.
- **Placeholder `Vāgdhenu` voice quality (known tech debt)** -> Keeping all audio lookups routed through `starter-manifest.json` by `audioItemId` means replacing the voice later (and adding a real isolated `अ` clip) requires zero UI or curriculum JSON rewrites.

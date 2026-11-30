# Umbrella Intent: Devanagari for Sanskrit (Zero-to-Reading App)

- **Classification:** Large Sized / Low Risk Initiative
- **Shared Technical Strategy:** [`technical-strategy.md`](./technical-strategy.md)
- **Research Knowledge Base:** [`kb/README.md`](./kb/README.md) (especially [`kb/script/devanagari.md`](./kb/script/devanagari.md), [`kb/science/learning-science.md`](./kb/science/learning-science.md), [`kb/science/app-criticism.md`](./kb/science/app-criticism.md), [`kb/science/tool-design-brief.md`](./kb/science/tool-design-brief.md))

---

## 1. Current Problem

Adult beginners who want to learn Sanskrit face a broken script-onboarding experience:

- **Existing apps are Hindi-first, not Sanskrit-first.** They teach pronunciation habits Sanskrit learners later have to unlearn — dropping the built-in final `-a` vowel, pronouncing `ऋ` (*ṛ*) as "ri" and `ज्ञ` (*jña*) as "gya", omitting Sanskrit-specific letters and marks (`ॠ`, `ऌ`, `ॡ`, *avagraha* `ऽ` [elision mark], word-final *virāma* `्` [vowel-killer slash]), and displaying consonant clusters only in modern Hindi side-by-side half-forms instead of traditional Sanskrit vertically stacked shapes.
- **No polished, open, Sanskrit-specific script trainer exists.** The knowledge base survey found no clean Kana-style (Japanese phonetic script trainer) web/iOS app for Devanagari and no open, frequency-ranked deck for Sanskrit *conjuncts* (fused consonant clusters) — even though conjuncts are the main reading bottleneck in an *abugida* (syllable-based alphabet).
- **Mainstream language apps optimize for engagement over learning.** Duolingo-style guessing games skip explicit upfront explanation, rely on passive multiple choice instead of active recall, punish mistakes with hearts/energy, lock user progress behind accounts, and introduce unverified AI-generated errors that drift into Hindi.

---

## 2. Expected Outcome (End State)

A complete beginner with no prior knowledge of Devanagari or Sanskrit can open an offline-first, visually refined app (with no login, no ads, and no tracking) and progress step by step to an observable reading milestone:

- **Hear and distinguish** every sound of the 49-letter Sanskrit *varṇamālā* (alphabet) with trustworthy, traditional Sanskrit pronunciation.
- **Actively recall and decode** all base letters, attached vowel marks (*mātrās*), special Sanskrit marks, visually confusable letter pairs, and the **top ~100–150 Sanskrit *conjuncts*** (fused consonant clusters) ranked by real corpus frequency — set in traditional Sanskrit typography.
- **Read real Sanskrit aloud** — progressing from ~20 recognizable starter words in Slice 2, to ~100+ words in Slice 4, to short two-line proverbs (*subhāṣitas* [well-spoken sayings]), *StoryWeaver* Level 1 Sanskrit stories, and opening verses of the *Bhagavad Gītā* (the classical Sanskrit poem) with Romanized spelling hints (`IAST` [International Alphabet of Sanskrit Transliteration]) faded out to hint-on-tap or fully off.
- **See honest, outcome-based progress** (e.g., *"You can now decode 82% of the syllables in Bhagavad Gītā Chapter 1"*) rather than arbitrary XP points, and **export their data** freely to `Anki` (the open-source flashcard app) or JSON.

---

## 3. Concrete Overall Change

Build an offline-first Devanagari-for-Sanskrit learning application (iterating fast in the web browser and packaging for the iOS App Store via Capacitor once the core learning loop is proven) grounded in six pillars:

1. **Brief explicit instruction before drilling** — teach the scientific mouth-position sound grid (*sthāna* [place of articulation] and *vargas* [consonant rows]), the built-in `"a"` vowel, vowel marks (*mātrās*), and consonant-fusion rules clearly up front before testing.
2. **Print-to-sound phonics with trustworthy Sanskrit audio** — wire symbols directly to accurate Sanskrit sound from the first lessons onward, pairing every taught symbol and word with verified audio.
3. **Active retrieval + smart review (`FSRS`)** — require recall/production before revealing answers, scheduled by `FSRS` (Free Spaced Repetition Scheduler, an open-source memory algorithm) with daily new-item caps to prevent review overload.
4. **Targeted interleaving for visual look-alikes** — deliberately mix confusable pairs (e.g., `घ`/`ध`, `भ`/`म`, `प`/`ष`, `द्य`/`द्ध`/`द्व`) once both are learned, rather than randomly shuffling unrelated letters.
5. **Classical Sanskrit typography as a first-class feature** — evaluate candidate open-source Sanskrit fonts visually before locking them in, render traditional stacked *conjuncts* (fused consonant clusters), and offer a font-style comparison toggle (traditional Sanskrit vs. modern Hindi-style forms).
6. **Light, encouraging progression with zero dark patterns** — clean mastery map, gentle celebrations, forgiving weekly consistency goals, learner controls ("I already know this" / test-out), and open export.

---

## 4. Scope and Important Boundaries

### In scope (MVP — "Option B: Zero-to-Reading")
- Visual font trade-off evaluation and Sanskrit audio sourcing validation (Slice 0).
- Explicit mini-lessons, active-recall drills, `FSRS` (Free Spaced Repetition Scheduler) review engine, and verified Sanskrit audio.
- Full 49-letter *varṇamālā* (alphabet), vowel marks (*mātrās*), Sanskrit-specific marks, confusable-pair discrimination drills, and top ~100–150 frequency-ranked *conjuncts* (fused consonant clusters).
- Progressive real-text decoding bridge: starter words -> expanded vocabulary -> *subhāṣitas* (short proverbs), *StoryWeaver* Level 1 stories, and *Bhagavad Gītā* verses with fading `IAST` (accented Romanized spelling) hints.
- Honest coverage dashboard + `Anki` (open-source flashcard app) / CSV / JSON export.
- Local-first offline storage; no account, no ads, no tracking; no unreviewed AI-generated Sanskrit content.

### Explicitly out of scope for MVP
- Interactive on-screen handwriting / stroke-tracing canvas (static Wikimedia stroke-order animations may come post-MVP; interactive grading is deferred).
- Sanskrit grammar lessons, vocabulary translation drills, or morphological/sandhi parsing (MVP strictly targets **script-to-sound decoding**; grammar and tap-to-analyze reading belong to a future initiative).
- User accounts, cloud sync, social leaderboards, hearts/energy paywalls, or guilt-based notifications.
- App Store / Xcode packaging during Slices 0–6 (deferred to a dedicated post-MVP iOS packaging slice once the web/mobile-Safari experience is proven).

---

## 5. Affected Capabilities

As each delivery slice is implemented, verified, and archived, it will create or evolve these cumulative capabilities inside `openspec/specs/`:

- `typography-system` — chosen open-source classical Sanskrit font, Latin `IAST` (accented Romanized spelling) pairing, light/dark paper-and-ink theme, and traditional-vs.-modern font comparison rules.
- `sanskrit-audio` — verified, accurate Sanskrit pronunciation assets and low-latency offline playback pipeline.
- `script-curriculum` — explicit mini-lessons, starter set, full 49-letter *varṇamālā* (alphabet) by *varga* (consonant row), special Sanskrit marks, and top ~100–150 frequency-ranked *conjuncts* (fused consonant clusters).
- `active-recall-srs` — active-recall drill mechanics (visual -> sound/Romanized input, audio -> symbol), `FSRS` (Free Spaced Repetition Scheduler) scheduling, targeted interleaving for look-alike pairs, learner controls (skip/test-out, daily new-item cap), and light progression UI.
- `reading-bridge` — real Sanskrit words, *subhāṣitas* (proverbs), graded stories, and *Bhagavad Gītā* verses with fading `IAST` (accented Romanized spelling) scaffold and honest corpus-coverage tracking.
- `data-portability` — offline local persistence (IndexedDB) plus `Anki` (open-source flashcard app) / CSV / JSON export.

---

## 6. Living Delivery Map

This map is a living plan, not waterfall. Upcoming slices (1–3) are defined in detail; later slices (4–6) remain intentionally flexible and will adapt as we learn. Every slice maps 1-to-1 to a single OpenSpec change small enough to implement, verify, and archive cleanly.

| Delivery Slice | Contribution to End State | OpenSpec Change | Dependencies | Risk | Status |
|---|---|---|---|---|---|
| **Slice 0: Font Specimen Lab & Audio Strategy Spike** | Retires the typography risk up front (Safari/CoreText, Firefox, Chrome, and iPhone Safari) and records the audio coverage gap: both pipelines stay, and several isolated letters have no clip. | `openspec/changes/archive/2026-11-29-font-and-audio-spike` | None | Low | Done |
| **Slice 1: Starter Audio** | Auditioned `indic-parler-tts` against `Vāgdhenu`, locked `Vāgdhenu` as a placeholder starter voice, and bundled 47 offline `.mp3` clips. Isolated `अ` (*a*) has no clip. The learner accepted the pack as good enough on 2026-11-29. A better voice is deferred. | `openspec/changes/archive/2026-11-29-starter-audio` | Slice 0 | Low | Done |
| **Slice 2: Starter App & Explicit Mini-Lessons** | Delivers **No Mud, No Lotus** on `/` (the Slice 0 lab stays on `/lab`), a decoupled `content/` starter curriculum, 6 explicit mini-lessons, and guided decoding of 20 zero-*conjunct* (no fused clusters) words beginning with `कमल` (*kamala*, lotus). | `starter-script-lessons` | Slice 1 | Low | In progress |
| **Slice 3: Active Recall, `FSRS` & Light Progression** | Turns the starter lessons into a daily study habit with bidirectional active-recall drills (desktop typing + mobile tap ergonomics), `FSRS` (Free Spaced Repetition Scheduler) via `ts-fsrs`, IndexedDB local persistence, daily new-item caps, and light non-punitive progression. | `active-recall-and-fsrs` *(not yet created)* | Slice 2 | Low | Planned |
| **Slice 4: Full *Varṇamālā* (Alphabet) & Confusable Pairs** | Completes all 49 base letters organized by mouth position (*sthāna* / *vargas*) with full audio coverage, adds Sanskrit-specific marks (*anusvāra* [nasal dot], *visarga* [breath mark], *virāma* [vowel-killer slash], *avagraha* [elision mark]), targeted interleaving for visual look-alikes, learner skip/input controls, and ~100+ real words. | `full-varnamala-and-confusables` *(not yet created)* | Slice 3 | Low | Planned (flexible) |
| **Slice 5: Frequency-Ranked *Conjuncts* (Fused Clusters)** | Tackles the main Sanskrit reading bottleneck with explicit cluster-fusion rules, the top ~100–150 Sanskrit *conjuncts* ranked by corpus frequency, confusable-cluster interleaving, and a traditional-vs.-modern font comparison toggle. | `sanskrit-conjuncts-by-frequency` *(not yet created)* | Slice 4 | Low | Planned (flexible) |
| **Slice 6: Real-Text Reading Bridge, Coverage & Export** | Bridges into connected reading (*subhāṣitas* [proverbs], *StoryWeaver* Level 1, *Bhagavad Gītā* verses) with fading `IAST` (accented Romanized spelling) hints, honest *"percentage of text decodable"* progress, and `Anki` (open-source flashcard app) / CSV / JSON export. | `reading-bridge-and-export` *(not yet created)* | Slice 5 | Low | Planned (flexible) |

### Slice 0–3 Detail

- **Slice 0 (`font-and-audio-spike`) — Done:**
  1. Built a standalone interactive **Font Specimen Lab** comparing `Tiro Devanagari Sanskrit` (+ `Tiro Devanagari Hindi`), `Shobhika`, `Sahitya`, and `Noto Serif Devanagari` across hero cards, stacked *conjuncts*, confusable pairs, and *Bhagavad Gītā* passages in light and dark palettes.
  2. Verified in Firefox, macOS Safari (CoreText), Chrome, and iPhone Safari; locked `Tiro Devanagari Sanskrit` + `Gentium Plus` + Warm Palm-Leaf Ivory / Calm Night Ink in [`technical-strategy.md`](./technical-strategy.md).
  3. Audited `Vāgdhenu` (Apache-2.0) and open Wikimedia human recordings against a 12-item phonetic litmus set, identifying the isolated-letter silence gap (`अ` *a*, `ॠ` *ṝ*, `ऌ` *ḷ*, `ङ` *ṅa*).
- **Slice 1 (`starter-audio`) — Done:**
  1. Added `indic-parler-tts` (Apache-2.0) to the 12-item litmus bench and compared it with `Vāgdhenu` by ear.
  2. Locked `Vāgdhenu` as the single placeholder starter voice and bundled 47 App-Store-safe `.mp3` clips (8 vowels with isolated `अ` *a* left as an explicit gap, 13 consonants, 7 `क`-series *mātrās* [attached vowel marks], and 20 familiar words). The learner heard the whole pack and accepted it as good enough for now.
- **Slice 2 (`starter-script-lessons`) — In progress:**
  1. **No Mud, No Lotus** opens on `/`. The Font Specimen Lab and Audio Audition Bench stay on `/lab`, full width, with Crisp Editorial Paper available only there.
  2. Learner screens are a single mobile column. On a desktop browser they sit in a centered `390 × 844` iPhone frame that scales down on short windows. On a phone they are full-bleed, with safe-area padding.
  3. Light/Dark is Warm Palm-Leaf Ivory / Calm Night Ink, stored locally. Devanagari stays `Tiro Devanagari Sanskrit`; `IAST` (accented Romanized spelling) stays `Gentium Plus`.
  4. Curriculum files are split: `content/curriculum/symbols.json` (28 symbols), `content/texts/starter-words.json` (20 words with explicit *akṣara* [syllable block] breakdowns), `content/curriculum/tracks.json`, and `content/curriculum/lessons/starter-01.json` through `starter-06.json`. Audio stays in `content/audio/starter-manifest.json`.
  5. Six short lessons unlock real words using only letters already taught. Lesson 1 is `कमल` (*kamala*, lotus — the lotus milestone) and `वन` (*vana*, forest). Lesson 6 finishes the 20 zero-*conjunct* (no fused clusters) starter words. Lessons are never locked. Completed lesson ids live in `localStorage`. Isolated `अ` (*a*) has no clip; its card plays the example words instead.
- **Slice 3 (`active-recall-and-fsrs`):**
  1. Bidirectional active-recall drills (visual -> recall/input and audio -> symbol) designed cleanly for both desktop typing and iPhone Safari touch ergonomics.
  2. `FSRS` (Free Spaced Repetition Scheduler) via `ts-fsrs`, offline IndexedDB persistence, daily new-item caps, and light, encouraging progression ("words unlocked").

### Post-MVP Horizons (Separate Future Initiatives)
- **iOS App Store packaging:** Wrap the offline web app with Capacitor, add native haptics/audio polish, and ship via TestFlight / App Store.
- **Interactive cluster builder sandbox & old-print letter variants.**
- **Stroke order & handwriting:** Static Wikimedia stroke-order animations first; optional touch / Apple Pencil tracing later.
- **Full Sanskrit reader & morphology loop:** Tap-to-analyze parsing (`Vidyut`), Cologne dictionary lookup, and sentence mining into `FSRS` (see [`kb/science/tool-design-brief.md`](./kb/science/tool-design-brief.md)).

---

## 7. Open Questions (Resolved Just-in-Time During Slice Exploration)

1. **Starter-set audio (Slice 1):** Resolved. `Vāgdhenu` is the placeholder starter voice. Isolated `अ` (*a*) has no clip and is heard inside example words. The other 47 starter items have local `.mp3` files. A better voice is deferred, not blocking.
2. **Starter curriculum boundary (Slice 2):** Resolved. The starter path is the Slice 1 pack: 8 vowels, 13 consonants, 7 `क`-series *mātrās* (attached vowel marks), and 20 zero-*conjunct* (no fused clusters) words, in the 6-lesson order in [`technical-strategy.md`](./technical-strategy.md). Lesson 1 unlocks `कमल` and `वन`.
3. **Drill input ergonomics (Slice 3):** How should active recall adapt between desktop typing (e.g., simple ASCII shortcuts like `aa` -> `ā`) and phone tapping?
4. **Light gamification design (Slice 3):** What specific visual/tactile rewards keep practice fun without drifting into punitive streaks or XP bloat?
5. **Visual identity (Slice 2):** Resolved. The learner app is **No Mud, No Lotus**: lotus mark, card-by-card lessons, Warm Palm-Leaf Ivory and Calm Night Ink, and a `390 × 844` desktop iPhone frame. Crisp Editorial Paper stays on `/lab`.

---

## 8. Review and Adaptation Cadence

After each delivery slice is verified and archived into `openspec/specs/`:

1. **Confirm what was delivered** and test it yourself in real daily study (including on iPhone Safari).
2. **Capture what was learned** (e.g., font legibility, audio clarity, drill friction) and update [`technical-strategy.md`](./technical-strategy.md) if cross-slice decisions changed.
3. **Update the Living Delivery Map** — mark the slice archived, link its archived change path, and add, split, reorder, or refine upcoming slices.
4. **Re-check risk classification** for the next slice (confirm it remains Low Risk, or escalate to High Risk if data migration/integrity risk emerges).
5. **Re-check the Expected Outcome** if our understanding of the best learner journey materially shifts.

---

## 9. Deferred Work & Tech Debt (Post-Initial MVP)

Items intentionally deferred while the initial MVP is taking shape, so early slices stay small and fast without architectural lock-in:

- **Starter voice quality:** The 47-clip `Vāgdhenu` pack is accepted as good enough for Slice 2, and it is not good pronunciation. The 2026-11-29 litmus listen found that neither `Vāgdhenu` nor `indic-parler-tts` is close to good enough. Isolated `अ` (*a*) has no clip. Most other short sounds are said three times because one saying comes out silent, and that repetition sounds strange. `आ` (*ā*) and `र` (*ra*) needed a later seed. The full-pack listen found further issues that were not written down item by item. Come back to this before treating the clips as settled pronunciation: try a better openly licensed voice, and keep the same 48-item bench so the replacement can be compared by ear. Notes: [`kb/script/litmus-ear-check.md`](kb/script/litmus-ear-check.md).
- **Service Worker & `PWA` (Progressive Web App) offline caching:** Precache the app shell, bundled fonts, manifests, and `.mp3` audio clips on first visit, add Web App Manifest + iPhone *"Add to Home Screen"* metadata, handle Safari `<audio>` HTTP `206` range requests in the Service Worker, and verify Airplane Mode playback on desktop and iPhone Safari (over HTTPS). Deferred from Slice 1 because all assets already live locally in `content/` with zero runtime network dependencies, making this a clean bolt-on once real lessons and daily drills exist — and Capacitor native packaging bundles local files directly without needing a Service Worker.


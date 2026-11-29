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
- **Read real Sanskrit aloud** — progressing from ~20 recognizable starter words in Slice 1, to ~100+ words in Slice 2, to short two-line proverbs (*subhāṣitas* [well-spoken sayings]), *StoryWeaver* Level 1 Sanskrit stories, and opening verses of the *Bhagavad Gītā* (the classical Sanskrit poem) with Romanized spelling hints (`IAST` [International Alphabet of Sanskrit Transliteration]) faded out to hint-on-tap or fully off.
- **See honest, outcome-based progress** (e.g., *"You can now decode 82% of the syllables in Bhagavad Gītā Chapter 1"*) rather than arbitrary XP points, and **export their data** freely to `Anki` (the open-source flashcard app) or JSON.

---

## 3. Concrete Overall Change

Build an offline-first Devanagari-for-Sanskrit learning application (iterating fast in the web browser and packaging for the iOS App Store via Capacitor once the core learning loop is proven) grounded in six pillars:

1. **Brief explicit instruction before drilling** — teach the scientific mouth-position sound grid (*sthāna* [place of articulation] and *vargas* [consonant rows]), the built-in `"a"` vowel, vowel marks (*mātrās*), and consonant-fusion rules clearly up front before testing.
2. **Print-to-sound phonics with trustworthy Sanskrit audio** — wire symbols directly to accurate Sanskrit sound from Slice 1 onward, pairing every taught symbol and word with verified audio.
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
- App Store / Xcode packaging during Slices 0–4 (deferred to a dedicated post-MVP iOS packaging slice once the web/mobile-Safari experience is proven).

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

This map is a living plan, not waterfall. Upcoming slices (0 and 1) are defined in detail; later slices (2–4) remain intentionally flexible and will adapt as we learn. Every slice maps 1-to-1 to a single OpenSpec change small enough to implement, verify, and archive cleanly.

| Delivery Slice | Contribution to End State | OpenSpec Change | Dependencies | Risk | Status |
|---|---|---|---|---|---|
| **Slice 0: Font Specimen Lab & Audio Strategy Spike** | Retires the typography risk up front (Safari/CoreText, Firefox, Chrome, and iPhone Safari) and records the audio coverage gap: both pipelines stay, and several isolated letters have no clip. | `openspec/changes/archive/2026-11-29-font-and-audio-spike` | None | Low | Done |
| **Slice 1: Starter Script Trainer (First Usable App)** | Delivers the core offline app shell, explicit mini-lessons for starter vowels, vowel marks (*mātrās*), and first consonants, real Sanskrit audio, `FSRS` (Free Spaced Repetition Scheduler) active-recall loop, light progression, and immediate decoding of ~20 real Sanskrit words. | `starter-script-trainer` *(not yet created)* | Slice 0 | Low | Next |
| **Slice 2: Full *Varṇamālā* (Alphabet) & Confusable Pairs** | Completes all 49 base letters organized by mouth position (*sthāna* / *vargas*), adds Sanskrit-specific marks (*anusvāra* [nasal dot], *visarga* [breath mark], *virāma* [vowel-killer slash], *avagraha* [elision mark]), targeted interleaving for visual look-alikes, learner skip/input controls, and ~100+ real words. | `full-varnamala-and-confusables` *(not yet created)* | Slice 1 | Low | Planned (flexible) |
| **Slice 3: Frequency-Ranked *Conjuncts* (Fused Clusters)** | Tackles the main Sanskrit reading bottleneck with explicit cluster-fusion rules, the top ~100–150 Sanskrit *conjuncts* ranked by corpus frequency, confusable-cluster interleaving, and a traditional-vs.-modern font comparison toggle. | `sanskrit-conjuncts-by-frequency` *(not yet created)* | Slice 2 | Low | Planned (flexible) |
| **Slice 4: Real-Text Reading Bridge, Coverage & Export** | Bridges into connected reading (*subhāṣitas* [proverbs], *StoryWeaver* Level 1, *Bhagavad Gītā* verses) with fading `IAST` (accented Romanized spelling) hints, honest *"percentage of text decodable"* progress, and `Anki` (open-source flashcard app) / CSV / JSON export. | `reading-bridge-and-export` *(not yet created)* | Slice 3 | Low | Planned (flexible) |

### Slice 0 & Slice 1 Detail (Upcoming)

- **Slice 0 (`font-and-audio-spike`):**
  1. Build a standalone interactive **Font Specimen Lab** comparing `Tiro Devanagari Sanskrit` (+ `Tiro Devanagari Hindi`), `Shobhika`, `Sahitya`, and `Noto Serif Devanagari` at hero card size (64–96px), stacked *conjuncts* (`क्त`, `द्व`, `द्य`, `द्ध`, `ह्म`, `ङ्क`, `ष्ट्र`, `त्त`, `श्च`), Devanagari + `IAST` (accented Romanized spelling) pairings, and real *Bhagavad Gītā* passages in light and dark palettes.
  2. Test in **Safari** (Apple CoreText — matches iOS rendering) and Chrome; record the chosen font system in [`technical-strategy.md`](./technical-strategy.md).
  3. Evaluate and select a verified, openly licensed Sanskrit audio source (testing open recordings, `Vāgdhenu` [open-source Sanskrit speech synthesis], or curated recordings — explicitly verifying commonly mispronounced phonemes `ऋ`, `ऌ`, `ङ`, `ज्ञ`, and *visarga* `ः`), and record the decision in [`technical-strategy.md`](./technical-strategy.md).
- **Slice 1 (`starter-script-trainer`):**
  1. Offline-first React + TypeScript + Vite web app / PWA (Progressive Web App) with IndexedDB persistence and the decoupled `content/` data layout.
  2. Curated starter curriculum (core vowels, attached vowel marks [*mātrās*], and starter consonants chosen to unlock ~20 recognizable real Sanskrit words such as *kamala* [lotus], *deva* [god], *veda* [knowledge], *vana* [forest], *yoga*).
  3. Audio playback, active-recall drills (visual -> sound + audio -> symbol), `FSRS` (Free Spaced Repetition Scheduler) via `ts-fsrs`, and light, joyful progression.

### Post-MVP Horizons (Separate Future Initiatives)
- **iOS App Store packaging:** Wrap the offline web app with Capacitor, add native haptics/audio polish, and ship via TestFlight / App Store.
- **Interactive cluster builder sandbox & old-print letter variants.**
- **Stroke order & handwriting:** Static Wikimedia stroke-order animations first; optional touch / Apple Pencil tracing later.
- **Full Sanskrit reader & morphology loop:** Tap-to-analyze parsing (`Vidyut`), Cologne dictionary lookup, and sentence mining into `FSRS` (see [`kb/science/tool-design-brief.md`](./kb/science/tool-design-brief.md)).

---

## 7. Open Questions (Resolved Just-in-Time During Slice Exploration)

1. **Starter-set audio (Slice 1):** Slice 0 kept both voices and did not lock a winner. अ (*a*, the short vowel) is in the starter set and has no clip. How do we get an App-Store-safe Sanskrit sound for every symbol that lesson actually teaches?
2. **Drill input ergonomics (Slice 1):** How should active recall adapt between desktop typing (e.g., simple ASCII shortcuts like `aa` -> `ā`) and phone tapping?
3. **Light gamification design (Slice 1):** What specific visual/tactile rewards keep practice fun without drifting into punitive streaks or XP bloat?
4. **Visual identity (Slice 0/1):** Exact color tokens (warm ink-on-paper light theme + calm dark theme), spacing rhythm, and micro-interactions.

---

## 8. Review and Adaptation Cadence

After each delivery slice is verified and archived into `openspec/specs/`:

1. **Confirm what was delivered** and test it yourself in real daily study (including on iPhone Safari).
2. **Capture what was learned** (e.g., font legibility, audio clarity, drill friction) and update [`technical-strategy.md`](./technical-strategy.md) if cross-slice decisions changed.
3. **Update the Living Delivery Map** — mark the slice archived, link its archived change path, and add, split, reorder, or refine upcoming slices.
4. **Re-check risk classification** for the next slice (confirm it remains Low Risk, or escalate to High Risk if data migration/integrity risk emerges).
5. **Re-check the Expected Outcome** if our understanding of the best learner journey materially shifts.

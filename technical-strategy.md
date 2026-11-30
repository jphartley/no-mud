# Shared Technical Strategy — Devanagari for Sanskrit

- **Parent Umbrella Intent:** [`umbrella-intent.md`](./umbrella-intent.md)
- **Purpose:** Captures technical decisions that apply across Slices 0–4 so individual slice `design.md` files stay focused on slice-specific decisions and reference this document instead of repeating shared architecture.

---

## 1. Platform & Delivery Strategy ("Zero-Xcode Until Release Day")

- **End destination:** iOS App Store (developer has an Apple Developer account and Xcode available when needed).
- **Development runtime (Slices 0–4):** Offline-first **Web App / PWA** (Progressive Web App) built with **React + TypeScript + Vite**.
  - Instant browser reload in Cursor during development — **no Xcode required** across Slices 0–4.
  - Real-device testing on iPhone anytime via local Wi-Fi or Safari's *"Add to Home Screen"* (runs full-screen offline with audio).
  - Full CSS typographic control over Devanagari line-height, ascenders/descenders, and OpenType ligatures (avoiding React Native's Devanagari vowel-mark clipping quirks).
- **App Store packaging (Post-MVP):** Wrap the exact same offline web bundle with **Capacitor** (bundling all fonts, JSON content, and audio locally so it is a fully self-contained native app, not a thin website wrapper), using Xcode Cloud / GitHub Actions where possible to minimize manual Xcode usage.

---

## 2. Decoupled Content & Data Architecture

The highest-value, hardest-to-verify assets in this project are the Sanskrit curriculum, verified audio clips, frequency-ranked *conjuncts* (fused consonant clusters), and open fonts. They MUST live outside React UI components so the UI can evolve (or even be rewritten in SwiftUI later) without redoing content work.

```
  project root/
   +-- content/             UI-agnostic Sanskrit assets (open, versioned in git)
   |    +-- curriculum/     Plain JSON lessons, starter/full varnamala (alphabet),
   |    |                   confusable pairs, frequency-ranked conjuncts (fused clusters)
   |    +-- texts/          Starter words, subhasitas (proverbs), StoryWeaver L1, Gita verses
   |    +-- audio/          Verified Sanskrit pronunciation clips (immutable manifest + files)
   |    +-- fonts/          Self-hosted SIL Open Font License (.woff2 / .ttf) font files
   +-- src/                 React + TypeScript + Vite application
   |    +-- engine/         Pure TS logic: FSRS scheduler wrapper, transliteration, coverage calc
   |    +-- storage/        Local-first IndexedDB persistence + Anki/CSV/JSON exporters
   |    +-- ui/             Visual components, theme, lesson/drill/reader screens
   +-- openspec/            OpenSpec specs, active changes, and archived changes
```

---

## 3. Core Open-Source Building Blocks

| Concern | Chosen Library / Standard | License | Why |
|---|---|---|---|
| **Spaced repetition** | `ts-fsrs` (`open-spaced-repetition`) | MIT | Research-backed `FSRS` (Free Spaced Repetition Scheduler); stores review logs in an FSRS-compatible format for future parameter tuning and export. |
| **Transliteration** | `sanscript.js` (or `vidyut-lipi` WASM if needed later) | MIT | Converts cleanly between Devanagari, `IAST` (International Alphabet of Sanskrit Transliteration), `ISO 15919` (modern sibling of IAST), `SLP1` (ASCII data encoding), Harvard-Kyoto, and ITRANS so learners can type without special keyboards. |
| **Local storage** | Browser **IndexedDB** (offline-first) | Web standard | Zero backend, zero accounts, works offline on desktop and iOS Safari; cleanly exportable to `Anki` (open-source flashcard app), CSV, and JSON. |
| **Fonts** | `Tiro Devanagari Sanskrit` for lessons; `Gentium Plus` for `IAST`; `Tiro Devanagari Hindi` for the later traditional-versus-modern comparison | SIL OFL (all open) | Self-hosted offline so rendering is identical offline and in iOS Capacitor builds. Chosen in Slice 0 after Safari, Firefox, Chrome, and iPhone checks. |
| **Sanskrit audio** | `Vāgdhenu` (Apache-2.0) is the placeholder starter voice. 47 local `.mp3` clips, plus the public-domain human recording of `ऋ`. Isolated `अ` has no clip. | Apache-2.0 and public domain | Accepted as good enough on 2026-11-29 so Slice 2 can start. Pronunciation is not settled. Replacing this voice is deferred work. |

---

## 4. Cross-Slice Engineering Constraints

1. **Safari / CoreText rendering parity:** Chrome renders Devanagari with HarfBuzz, whereas Safari and iOS apps both render with Apple's **CoreText**. Every typography change (starting in Slice 0) MUST be visually verified in **Safari** (and ideally iPhone Safari), not only Chrome.
2. **Offline-first & privacy-first:** No mandatory network requests at runtime (no Google Fonts CDN dependency in production; bundle fonts, data, and audio locally). No analytics, tracking, ads, or accounts.
3. **No unverified AI-generated Sanskrit:** Never generate Sanskrit words, spellings, or translations at runtime via an LLM. All Sanskrit strings in `content/` must come from verified open corpora (e.g., `gita/gita`, Ambuda, StoryWeaver, `DCS` [Digital Corpus of Sanskrit]) or be cross-checked against Cologne dictionaries / `Vidyut`.
4. **Explain domain terms cleanly in UI & docs:** Remember beginners are learning Devanagari from scratch — keep UI copy welcoming and plain-English, introducing Sanskrit terms (*varga* [consonant row], *mātrā* [vowel mark], *virāma* [vowel-killer slash], *conjunct* [fused consonant cluster]) alongside clear everyday explanations.

---

## 5. Slice 0 Decisions

Recorded 2026-11-29 after the Font Specimen Lab and Audio Audition Bench were checked in Firefox, macOS Safari, Chrome, and iPhone Safari.

- [x] **Primary Devanagari font:** `Tiro Devanagari Sanskrit`
- [x] **Latin `IAST` pairing font:** `Gentium Plus` (`IAST` is the accented Roman spelling)
- [x] **Secondary comparison font (for Slice 3 traditional-vs.-modern toggle):** `Tiro Devanagari Hindi`
- [x] **Paper-and-ink palette:** Warm Palm-Leaf Ivory is the default light mode. Calm Night Ink is the dark mode. Crisp Editorial Paper was not chosen.
- [x] **Sanskrit audio pipeline & asset format:** Slice 0 kept both pipelines and locked no winner. Clips are local `.mp3` files. `Vāgdhenu` (Apache-2.0 chant voice) covered 8 of the 12 litmus items; a silent single saying was repeated three times. `ॠ` (*ṝ*), `ऌ` (*ḷ*), `ङ` (*ṅa*), and `अ` (*a*) stayed silent. The only human clip is public-domain `ऋ` (*ṛ*). Slice 1 then locked the starter rule below.

## 6. Slice 1 outcome

Recorded 2026-11-29 after the learner heard every starter clip and accepted the pack as good enough for now.

- **Starter voice.** One voice, `Vāgdhenu` only, prose meter `gadya`, seed 60. If that saying is silent, the same Devanagari is said three times. Seeds 64, 68, and 72 are fallbacks when seed 60 and its triple are still silent. `आ` (*ā*) and `र` (*ra*) needed one of those later seeds. indic-parler-tts is not the starter voice.
- **What shipped.** 47 mono 44.1 kHz 96 kbps `.mp3` clips under `content/audio/starter/`, about 0.50 MB, plus `content/audio/starter-manifest.json`. Isolated `अ` (*a*) has no file. The short vowel is heard in `कमल`, `वन`, `जल`, `गज`, and `पद`.
- **Acceptance.** The pack is good enough to build lessons on. It is not good pronunciation. The litmus listen already found that none of the tools is close to good enough, and the full-pack listen found further issues that were not itemized. Replacing the voice is deferred; see the tech-debt list in [`umbrella-intent.md`](umbrella-intent.md).
- **Still open, and not blocking the starter lessons.** `ऌ` (*ḷ*) is rare and belongs much later. Whether that lesson points at a video or uses a clip is undecided. Airplane-mode caching stays deferred with the service worker. For a phone check, run `npm run dev -- --host` and open the Wi-Fi address on `en0`. A `utun` address is the VPN, and the phone cannot reach it.

## 7. Slice 2 decisions

Recorded with **No Mud, No Lotus**, the first learner app. Typography and palettes stay the Slice 0 locks. Crisp Editorial Paper stays on `/lab` only.

- **Brand.** **No Mud, No Lotus**. The lotus mark is the header, the `कमल` (*kamala*, lotus) milestone, and the lesson-complete card. Later lotus words (`पद्म`, `पङ्कज`) wait for the *conjunct* (fused cluster) slices.
- **Routes.** `/` is the learner app (`Lessons` and `Reference`). `/lesson/:id` is one card at a time, with the tab bar hidden. `/lab` is the Font Specimen Lab and Audio Audition Bench, unframed, so the font comparison stays full width. Routing is the History API in `src/ui/router.ts`, with no router package.
- **Frame.** Learner screens are one mobile column (`390px`, fluid up to a real phone). At `>= 520px`, `PhoneFrame` draws a `390 × 844` iPhone bezel and scales it with `Math.min(1, (viewportHeight - 40) / 868)`. Below that, the app is full-bleed `100dvh` with `env(safe-area-inset-*)`.
- **Content files.** Stable entities and lesson order are separate, and both point at `content/audio/starter-manifest.json` by the same item id:
  - `content/curriculum/symbols.json` — 28 symbols (8 vowels, 13 consonants, 7 `क`-series *mātrās* [attached vowel marks])
  - `content/texts/starter-words.json` — 20 words, each with an *akṣara* (syllable block) list
  - `content/curriculum/tracks.json` plus `content/curriculum/lessons/starter-01.json` … `starter-06.json`
- **Lesson order.** Every word uses only symbols introduced in that lesson or an earlier one. Lesson 1: `अ` (heard in words; no standalone clip), `क म ल व न`, words `कमल` and `वन`. Lesson 2: `ग ज प द`, words `जल गज पद`. Lesson 3: `आ का त र य स`, words `माला तारा राम माया आसन`. Lesson 4: `इ कि ई की`, words `नदी गीता`. Lesson 5: `उ कु ऊ कू`, words `मुनि गुरु पूजा` (`रु` keeps a shape note). Lesson 6: `ए के ओ को`, words `देव वेद सेवा एक योग`.
- **Progress.** `localStorage` keys `nmnl:v1:theme` (`palm` or `night`) and `nmnl:v1:completedLessons`. The home line counts words from completed lessons, so Lesson 1 reads “2 of 20 starter words unlocked”. Lessons are never locked. IndexedDB and `FSRS` (Free Spaced Repetition Scheduler) stay in Slice 3.

## 8. Public web release

The learner app is published from this repository. Lesson content is unchanged. Setup steps live in [`docs/railway.md`](docs/railway.md).

- **Source.** Public GitHub repository `jphartley/no-mud`, branch `main`.
- **Site.** `https://no-mud.ink` serves the production build in `dist/`. The knowledge base, OpenSpec files, and scripts stay in git and are not part of that site. `www` is not configured.
- **Node.** Node 26, the current long-term support release. `engines.node` is `>=26` and `.nvmrc` is `26`.
- **License.** Apache-2.0 for the code and docs written here, copyright `Copyright (c) 2026 Jeremy Hartley`. Fonts stay under the SIL Open Font License (the license already beside each font). Audio stays under the licenses in the manifests.

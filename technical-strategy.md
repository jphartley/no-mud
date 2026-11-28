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
| **Fonts** | **TBD in Slice 0** — candidates: `Tiro Devanagari Sanskrit` (+ `Tiro Devanagari Hindi`), `Shobhika`, `Sahitya`, `Noto Serif Devanagari` | SIL OFL (all open) | Self-hosted offline so rendering is identical offline and in iOS Capacitor builds. |
| **Sanskrit audio** | **TBD in Slice 0** — evaluating open recordings, `Vāgdhenu` (Apache-2.0 Sanskrit speech synthesis), or curated clips | Must be open / clearly licensed | Accuracy on Sanskrit-specific phonemes (`ऋ`, `ऌ`, `ङ`, `ज्ञ`, *visarga* `ः`) is non-negotiable. |

---

## 4. Cross-Slice Engineering Constraints

1. **Safari / CoreText rendering parity:** Chrome renders Devanagari with HarfBuzz, whereas Safari and iOS apps both render with Apple's **CoreText**. Every typography change (starting in Slice 0) MUST be visually verified in **Safari** (and ideally iPhone Safari), not only Chrome.
2. **Offline-first & privacy-first:** No mandatory network requests at runtime (no Google Fonts CDN dependency in production; bundle fonts, data, and audio locally). No analytics, tracking, ads, or accounts.
3. **No unverified AI-generated Sanskrit:** Never generate Sanskrit words, spellings, or translations at runtime via an LLM. All Sanskrit strings in `content/` must come from verified open corpora (e.g., `gita/gita`, Ambuda, StoryWeaver, `DCS` [Digital Corpus of Sanskrit]) or be cross-checked against Cologne dictionaries / `Vidyut`.
4. **Explain domain terms cleanly in UI & docs:** Remember beginners are learning Devanagari from scratch — keep UI copy welcoming and plain-English, introducing Sanskrit terms (*varga* [consonant row], *mātrā* [vowel mark], *virāma* [vowel-killer slash], *conjunct* [fused consonant cluster]) alongside clear everyday explanations.

---

## 5. Pending Slice 0 Decisions (To Be Recorded Here Upon Completion)

- [ ] **Primary Devanagari font:** *(TBD after Slice 0 Font Specimen Lab)*
- [ ] **Latin `IAST` pairing font:** *(TBD after Slice 0 Font Specimen Lab)*
- [ ] **Secondary comparison font (for Slice 3 traditional-vs.-modern toggle):** *(TBD after Slice 0)*
- [ ] **Sanskrit audio pipeline & asset format:** *(TBD after Slice 0 Audio Strategy Spike)*

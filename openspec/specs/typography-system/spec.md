# typography-system Specification

## Purpose

Provides an offline-capable Font Specimen Lab for comparing open-source Devanagari fonts, Latin `IAST` (International Alphabet of Sanskrit Transliteration) pairings, and paper-and-ink color palettes across classical Sanskrit typography edge cases on Firefox, Apple Safari (CoreText), and Chrome.

## Requirements

### Requirement: Candidate Sanskrit fonts are self-hosted and licensed
The system SHALL bundle and load `Tiro Devanagari Sanskrit`, `Tiro Devanagari Hindi`, `Shobhika`, `Sahitya`, and `Noto Serif Devanagari` from local project assets with accompanying `OFL` (SIL Open Font License) license files, without requiring external font network requests at runtime.

#### Scenario: Offline specimen rendering
- **WHEN** a learner opens the Font Specimen Lab with network access disabled
- **THEN** all five candidate Devanagari fonts and the `IAST` (accented Romanized spelling) Latin pairing render from local assets with zero failed font network requests

#### Scenario: License provenance is preserved
- **WHEN** a developer inspects the bundled font assets directory
- **THEN** each bundled font family has an accompanying license file confirming `OFL` (SIL Open Font License) terms

### Requirement: Side-by-side comparison of candidate fonts across Sanskrit typography stress tests
The Font Specimen Lab SHALL allow comparing all candidate Devanagari fonts across four specimen views: hero flashcard sizes (`64px`–`96px`) with *mātrās* (attached vowel marks), traditional stacked *conjuncts* (fused consonant clusters), visually confusable letter pairs, and a real *Bhagavad Gītā* (classical Sanskrit poem) passage paired with `IAST` (accented Romanized spelling).

#### Scenario: Hero flashcard sizing and vowel mark clearance
- **WHEN** a learner views the hero flashcard specimen at `64px` to `96px`
- **THEN** each candidate font displays sample letters with upper and lower *mātrās* (attached vowel marks such as `कि`, `की`, `कु`, `कू`, `कृ`, `कै`, `कौ`) without clipping the top *śirorekhā* (headline bar) or lower marks

#### Scenario: Traditional stacked conjuncts vs. modern Hindi rendering
- **WHEN** a learner views the stacked *conjuncts* (fused consonant clusters) specimen containing `क्त`, `द्व`, `द्य`, `द्ध`, `ह्म`, `ङ्क`, `ष्ट्र`, `त्त`, and `श्च`
- **THEN** the lab renders the identical Unicode text in `Tiro Devanagari Sanskrit`, `Shobhika`, `Sahitya`, `Noto Serif Devanagari`, and `Tiro Devanagari Hindi` side by side so the learner can visually compare traditional stacked Sanskrit shapes against modern Hindi-style half-forms

#### Scenario: Confusable letter pair inspection
- **WHEN** a learner views the confusable pairs specimen containing `घ`/`ध`, `भ`/`म`, `प`/`ष`, and `द्य`/`द्ध`/`द्व`
- **THEN** each candidate font renders the look-alike pairs side by side at study size so distinguishing strokes are clearly comparable

#### Scenario: Real Bhagavad Gītā passage with IAST pairing
- **WHEN** a learner views the connected reading specimen
- **THEN** the lab displays a verified opening verse of the *Bhagavad Gītā* (e.g., 1.1) in each candidate Devanagari font paired cleanly with its `IAST` (accented Romanized spelling) transliteration

### Requirement: Curated light and dark paper-and-ink palette switcher
The Font Specimen Lab SHALL provide a live switcher across three curated paper-and-ink color palettes—two light paper themes (one warm ivory/palm-leaf and one crisp editorial paper) and one calm dark ink theme—applying the selected palette immediately across all specimen cards.

#### Scenario: Switching palettes updates all specimens
- **WHEN** a learner switches between the warm light palette, the crisp light palette, and the dark ink palette
- **THEN** all font specimens, *conjunct* grids, and `IAST` (accented Romanized spelling) labels update immediately with legible foreground-to-background contrast

### Requirement: Beginner-friendly inline explanations in the specimen UI
The Font Specimen Lab SHALL explain every Sanskrit typographic term shown in the interface (including *mātrā*, *conjunct*, *virāma*, *śirorekhā*, and `IAST`) in plain English inline so a complete beginner can understand what visual details to inspect.

#### Scenario: Inspecting specimen headings without prior Sanskrit knowledge
- **WHEN** a beginner opens any section of the Font Specimen Lab
- **THEN** each section heading or caption explains in plain English what typographic feature is being tested and what a good rendering looks like

### Requirement: Cross-browser visual parity across Firefox, Safari (CoreText), and Chrome
The Font Specimen Lab SHALL render cleanly and be accessible for inspection on Firefox, macOS Safari, iPhone Safari (via local network), and Chrome so both HarfBuzz/Gecko shaping and Apple CoreText shaping are verified before locking the primary font.

#### Scenario: Inspecting in desktop Firefox
- **WHEN** a learner opens the Font Specimen Lab in desktop Firefox
- **THEN** all candidate Devanagari fonts, stacked *conjuncts* (fused consonant clusters), `IAST` (accented Romanized spelling) diacritics, and paper-and-ink palettes render cleanly without clipped *mātrās* (attached vowel marks) or font fallback glitches

#### Scenario: Inspecting on iPhone Safari over local Wi-Fi
- **WHEN** a learner opens the local lab URL on iPhone Safari
- **THEN** the layout adapts cleanly to mobile viewport width without horizontal overflow and displays all candidate fonts using Apple's CoreText shaping engine

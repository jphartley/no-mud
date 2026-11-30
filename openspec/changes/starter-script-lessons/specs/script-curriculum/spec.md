# Spec Delta

## Purpose

Delivers the **No Mud, No Lotus** decoupled starter Sanskrit curriculum, a 6-lesson word-unlocking spiral of card-by-card explicit mini-lessons with guided word decoding, a tap-to-hear `Reference` soundboard, lightweight local lesson completion tracking, and preservation of the Slice 0/1 evaluation lab on `/lab`.

## ADDED Requirements

### Requirement: Decoupled entity-and-lesson curriculum assets
The system SHALL store the starter Sanskrit curriculum as decoupled, UI-agnostic JSON assets separating stable learning entities (28 starter symbols and 20 zero-*conjunct* [no fused consonant clusters] starter words with explicit *akṣara* [syllable block] breakdowns) from lesson sequencing (tracks and per-lesson files), linked by item ID to the starter audio manifest.

#### Scenario: Referential integrity across curriculum and audio assets
- **WHEN** automated curriculum validation inspects the starter symbols, starter words, track index, per-lesson files, and starter audio manifest
- **THEN** every symbol and word ID resolves to a matching entry in the starter audio manifest, all 48 starter items are covered exactly once, and every word includes an explicit *akṣara* (syllable block) breakdown and plain-English gloss

#### Scenario: Prerequisite ordering invariant
- **WHEN** automated curriculum validation checks each lesson in track order
- **THEN** every Devanagari consonant and *mātrā* (attached vowel mark) used in a lesson's decoded words has been introduced in that lesson or an earlier lesson

### Requirement: Six-lesson word-unlocking starter spiral
The system SHALL organize the 48 starter items into 6 short explicit lessons that unlock real Sanskrit words in every lesson, beginning with `कमल` (*kamala*, lotus) and `वन` (*vana*, forest) in Lesson 1 and unlocking all 20 starter words by Lesson 6.

#### Scenario: Viewing the starter lesson path
- **WHEN** a learner opens the `Lessons` view of **No Mud, No Lotus**
- **THEN** all 6 starter lessons are listed in order with their plain-English title, preview of the Devanagari words unlocked in that lesson, and a clear indicator of the recommended next lesson

#### Scenario: Learner control without forced lesson locks
- **WHEN** a learner taps any of the 6 starter lessons regardless of prior completion
- **THEN** that lesson opens immediately without locking or blocking access

### Requirement: Card-by-card explicit mini-lessons with audio
Each starter lesson SHALL run as a calm, card-by-card guided flow covering plain-English concept cards, hero symbol cards with single-gesture audio playback, guided word-decoding cards, and a lesson summary card.

#### Scenario: Stepping through a concept and symbol card
- **WHEN** a learner advances through a lesson and taps the play control on a taught symbol card (such as `क` *ka* or `का` *kā*)
- **THEN** the symbol renders at hero size with its `IAST` (International Alphabet of Sanskrit Transliteration) sound and plain-English cue, and the bundled offline audio clip plays within the same user gesture without overlap

#### Scenario: Handling isolated short a without a standalone clip
- **WHEN** a learner views the symbol card for isolated `अ` (*a*), which has no standalone audio clip
- **THEN** the card explains that the short `-a` vowel is heard inside real words and offers working single-gesture audio buttons for its example starter words (such as `कमल` *kamala* and `वन` *vana*) instead of a broken play button

#### Scenario: Returning from a lesson mid-flow
- **WHEN** a learner taps Back during a lesson
- **THEN** active audio stops immediately and the learner returns cleanly to the `Lessons` path

### Requirement: Guided word decoding with tap-to-peek syllables
Each word-decoding card SHALL present the Devanagari word with its `IAST` (accented Romanized spelling) and English gloss initially hidden, allowing the learner to tap individual *akṣaras* (syllable blocks) to peek piece by piece before tapping **Reveal & Hear** to check the full word and hear its pronunciation.

#### Scenario: Peeking individual syllables before revealing
- **WHEN** a learner opens the word-decoding card for `कमल` (*kamala*, lotus) and taps the first *akṣara* (syllable block) `क`
- **THEN** that syllable reveals its sound (`ka`) while the remaining syllables and full gloss stay hidden until tapped or revealed

#### Scenario: Revealing and hearing the full word
- **WHEN** a learner taps **Reveal & Hear** on a word-decoding card (such as `गुरु` *guru*, teacher)
- **THEN** the full `IAST` spelling, plain-English gloss, any special shape note (such as `र + ु = रु`), and all syllable readings appear while the word's bundled `.mp3` audio plays in the same gesture

### Requirement: Mobile navigation shell with Lessons and Reference soundboard
The learner app on `/` SHALL provide a two-tab mobile bottom bar switching between `Lessons` and `Reference`, where `Reference` is an offline tap-to-hear soundboard of starter vowels, consonants, *mātrās* (attached vowel marks), and starter words.

#### Scenario: Re-hearing a symbol or word in Reference
- **WHEN** a learner switches to the `Reference` tab and taps any vowel, consonant, *mātrā* (attached vowel mark), or word tile
- **THEN** any currently playing clip stops and the tapped item's bundled audio plays within the same user gesture (or, for isolated `अ`, directs playback to its example words), displaying the item's `IAST` sound and syllable breakdown for words

#### Scenario: Hiding bottom navigation during an active lesson
- **WHEN** a learner enters a card-by-card lesson
- **THEN** the bottom tab bar is hidden so the full mobile screen stays focused on the lesson card

### Requirement: Lightweight local lesson completion tracking
The system SHALL persist completed lesson IDs locally on the device without accounts or network access and display honest unlocked-word progress on the `Lessons` home screen.

#### Scenario: Completing Lesson 1 updates unlocked-word progress
- **WHEN** a learner finishes Lesson 1's summary card and returns to `Lessons` (including after reloading the browser)
- **THEN** Lesson 1 is marked completed, the home progress reflects 2 of 20 starter words unlocked (`कमल`, `वन`), and Lesson 2 is highlighted as next up

### Requirement: Offline privacy and Slice 0/1 lab route preservation
The learner app SHALL operate fully offline after page load with zero external network requests, no accounts or tracking, and SHALL keep the Slice 0/1 Font Specimen Lab and Audio Audition Bench working at `/lab` via direct navigation or a subtle footer link.

#### Scenario: Opening the evaluation lab on /lab
- **WHEN** a developer or learner navigates to `/lab` (directly or via the subtle lab link)
- **THEN** the full Font Specimen Lab and Audio Audition Bench render with all Slice 0/1 capabilities intact and provide a clear link back to **No Mud, No Lotus** on `/`

#### Scenario: Offline lesson and audio playback
- **WHEN** a learner opens **No Mud, No Lotus**, completes a lesson, and plays audio in `Lessons` and `Reference` with external network access disabled
- **THEN** all curriculum JSON, fonts, and `.mp3` clips load and play locally without external network calls

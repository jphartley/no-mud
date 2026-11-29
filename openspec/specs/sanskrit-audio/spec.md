# sanskrit-audio Specification

## Purpose

Provides an offline Audio Audition Bench for testing openly licensed Sanskrit pronunciation pipelines against a targeted Sanskrit phonetic litmus set, complete with beginner listening guides, license provenance, and cross-browser playback verification across Firefox, Safari/iOS, and Chrome.

## Requirements

### Requirement: Curated Sanskrit phonetic litmus test set
The Audio Audition Bench SHALL present a curated ~12-item Sanskrit litmus test set covering commonly mispronounced Sanskrit phonemes (`ऋ` *ṛ*, `ॠ` *ṝ*, `ऌ` *ḷ*, `ङ` *ṅa*, `ज्ञ` *jña*, and `अः` *aḥ* with *visarga* [breath mark]), baseline letters (`अ` *a*, `क` *ka*, `म` *ma*), and real starter words whose final `-a` vowel must be pronounced (`कमल` *kamala* [lotus], `देव` *deva* [god], `योग` *yoga* [union/practice]).

#### Scenario: Viewing the litmus test bench
- **WHEN** a learner opens the Audio Audition Bench
- **THEN** all ~12 litmus items appear with their Devanagari form, `IAST` (International Alphabet of Sanskrit Transliteration) spelling, plain-English gloss (for words), and phonetic category

### Requirement: Offline audition clips from multiple openly licensed candidate sources
The system SHALL store pre-rendered or curated local audio clips in a cross-browser format (`.mp3` preferred, or `.m4a`) compatible with Firefox, Safari/iOS, and Chrome for the litmus test set from multiple openly licensed candidate pipelines—including `Vāgdhenu` (Apache-2.0 open-source Sanskrit chant `TTS` [Text-to-Speech]), `indic-parler-tts` (Apache-2.0 open-source spoken `TTS`), and openly licensed human recordings—playable offline without runtime network access.

#### Scenario: Playing candidate clips offline
- **WHEN** a learner taps a candidate source's play button on any litmus item while offline
- **THEN** the locally bundled audio clip plays cleanly without making network requests

#### Scenario: Comparing spoken and chant candidates side by side
- **WHEN** a learner opens the Audio Audition Bench and inspects a litmus item such as `अ` (*a*), `क` (*ka*), or `कमल` (*kamala*, lotus)
- **THEN** the bench displays playable controls for both `indic-parler-tts` and `Vāgdhenu` (or an explicit unavailable notice when a pipeline cannot voice an item) so the learner can judge spoken versus chant pronunciation by ear

#### Scenario: Candidate pipeline missing an individual item
- **WHEN** a candidate source cannot produce or does not contain a clip for a specific litmus item (such as rare vowel `ऌ` *ḷ*)
- **THEN** the bench explicitly marks that cell as unavailable with a short reason rather than silently failing or falling back to an unrelated Hindi voice

### Requirement: Audition audio manifest with license and provenance metadata
The system SHALL maintain a structured manifest for all audition audio assets recording each candidate source's name, upstream URL, license identifier, App-Store redistribution suitability, and how clips were obtained or generated, and SHALL surface license status in the Audio Audition Bench UI.

#### Scenario: Checking candidate license suitability
- **WHEN** a learner or developer reviews a candidate pipeline in the Audio Audition Bench
- **THEN** the UI displays the source's license (e.g., `Apache-2.0`, `CC BY 4.0`, `CC0`) and clearly flags whether it is safe to bundle in an offline iOS App Store app

### Requirement: Beginner-friendly listening cues and external teacher references
Each litmus item in the Audio Audition Bench SHALL include a plain-English "What to listen for" guide explaining the exact Sanskrit vs. Hindi pronunciation trap to check, plus an optional external link to a verified human Sanskrit teacher reference (e.g., *Tattvam* or *learnsanskrit.org*) clearly labeled as opening externally.

#### Scenario: Evaluating an unfamiliar Sanskrit sound as a beginner
- **WHEN** a beginner inspects the row for `कमल` (*kamala*, lotus) or `ज्ञ` (*jña*)
- **THEN** the row displays a plain-English cue describing what an accurate Sanskrit pronunciation sounds like versus the common Hindi mistake, alongside a clearly labeled external teacher reference link

### Requirement: Low-latency playback across Firefox, Safari/iOS, and Chrome
The Audio Audition Bench SHALL play audio immediately on a direct user click or tap in Firefox, macOS Safari, iPhone Safari, and Chrome, stopping any previously playing clip before starting the new one and displaying playback state and measured tap-to-play latency.

#### Scenario: Playing audition clips in desktop Firefox
- **WHEN** a learner clicks a clip's play button in desktop Firefox
- **THEN** the locally bundled audio clip plays cleanly without codec errors, displays an active playing state, and reports click-to-play latency

#### Scenario: Tapping play on iPhone Safari
- **WHEN** a learner taps a clip's play button on iPhone Safari
- **THEN** playback starts within a single user gesture without requiring double taps, shows an active playing state, and reports tap-to-play latency

#### Scenario: Switching rapidly between two candidate clips
- **WHEN** a learner taps Candidate B while Candidate A is still playing
- **THEN** Candidate A stops immediately and Candidate B begins playing without overlapping audio

### Requirement: Complete 48-item offline starter audio pack
The system SHALL bundle local mono `.mp3` audio clips for the 48 starter curriculum items—8 core vowels, 13 starter consonants, 7 `क`-series *mātrā* (attached vowel mark) syllables, and 20 familiar zero-*conjunct* (no fused consonant clusters) Sanskrit words—playable without runtime network access. Isolated `अ` (*a*) is an explicit gap with no file. Every other item is available locally.

#### Scenario: Every starter item has a local audio clip on disk
- **WHEN** the starter audio pack is validated
- **THEN** every starter item except isolated `अ` (*a*)—the other 7 vowels (`आ`, `इ`, `ई`, `उ`, `ऊ`, `ए`, `ओ`), 13 consonants (`क`, `ग`, `ज`, `त`, `द`, `न`, `प`, `म`, `य`, `र`, `ल`, `व`, `स`), 7 `क`-series *mātrās* (`का`, `कि`, `की`, `कु`, `कू`, `के`, `को`), and 20 words (`कमल`, `वन`, `जल`, `गज`, `पद`, `तारा`, `माला`, `नदी`, `मुनि`, `पूजा`, `देव`, `योग`, `गुरु`, `गीता`, `वेद`, `आसन`, `एक`, `राम`, `माया`, `सेवा`)—resolves to a non-empty local `.mp3` file

#### Scenario: Isolated short a is an explicit gap
- **WHEN** the starter audio pack is validated
- **THEN** isolated `अ` (*a*) has no audio file and a recorded reason, and the short vowel remains present through the example words `कमल` (*kamala*), `वन` (*vana*), `जल` (*jala*), `गज` (*gaja*), and `पद` (*pada*)

#### Scenario: Playing starter clips without external network access
- **WHEN** a learner plays any clip from the 48-item starter pack while offline after loading the page
- **THEN** the locally bundled `.mp3` clip plays cleanly without making external network requests or invoking runtime speech synthesis

### Requirement: Starter audio manifest with voice rule and App-Store-safe provenance
The system SHALL maintain a structured starter audio manifest recording the locked voice selection rule, each contributing voice's upstream URL, permissive open license (`Apache-2.0`, `CC BY`, `CC0`, or public domain), and App-Store suitability, plus per-item Devanagari, `IAST` (International Alphabet of Sanskrit Transliteration), category, plain-English gloss for words, voice source, and audio file path.

#### Scenario: Validating starter manifest integrity
- **WHEN** automated validation inspects the starter audio manifest
- **THEN** every source declares a verified HTTPS upstream URL, a permissive open license, and App-Store suitability, every starter word includes a plain-English gloss, and every item other than the isolated-`अ` gap references an existing bundled `.mp3` file and declared voice source

#### Scenario: Rejecting share-alike or non-App-Store-safe starter sources
- **WHEN** a starter audio manifest entry marks a source as not App-Store-safe or omits license provenance
- **THEN** manifest validation fails rather than allowing unverified or share-alike assets into the starter pack

### Requirement: Interactive ear-check review of the starter audio pack
The Audio Audition Bench SHALL present the 48-item Starter Audio Pack grouped by category—vowels, consonants, *mātrā* (attached vowel mark) syllables, and starter words—with single-gesture playback, active playback feedback, overlap cancellation, and visible voice and license provenance across Firefox, Safari/iOS, and Chrome.

#### Scenario: Reviewing starter pack clips by category
- **WHEN** a learner opens the Starter Audio Pack section of the Audio Audition Bench
- **THEN** all 48 items are displayed grouped into vowels, consonants, *mātrā* (attached vowel mark) syllables, and familiar starter words, showing Devanagari, `IAST` (accented Romanized spelling), plain-English gloss (for words), and which licensed voice generated each clip

#### Scenario: Playing starter clips without overlap across sections
- **WHEN** a learner taps a starter pack clip while another litmus or starter clip is already playing
- **THEN** the previous clip stops immediately and the newly selected clip starts playing within the same user gesture

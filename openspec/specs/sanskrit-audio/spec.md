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
The system SHALL store pre-rendered or curated local audio clips in a cross-browser format (`.mp3` preferred, or `.m4a`) compatible with Firefox, Safari/iOS, and Chrome for the litmus test set from at least two candidate pipelines—including `Vāgdhenu` (Apache-2.0 open-source Sanskrit `TTS` [Text-to-Speech]) and at least one additional openly licensed source (such as open human recordings or an alternative open Sanskrit `TTS`)—playable offline without runtime network access.

#### Scenario: Playing candidate clips offline
- **WHEN** a learner taps a candidate source's play button on any litmus item while offline
- **THEN** the locally bundled audio clip plays cleanly without making network requests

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

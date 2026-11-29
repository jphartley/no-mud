# Spec Delta: sanskrit-audio

## MODIFIED Requirements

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

## ADDED Requirements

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

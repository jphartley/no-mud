# Spec Delta

## ADDED Requirements

### Requirement: Locked classical typography and lotus brand theme in the learner app
The **No Mud, No Lotus** learner app SHALL render all Devanagari script in `Tiro Devanagari Sanskrit` with loose line-height and vertical padding so upper and lower *mātrās* (attached vowel marks) never clip, pair `IAST` (International Alphabet of Sanskrit Transliteration) text in `Gentium Plus`, display calm lotus brand imagery, and provide a Light/Dark toggle between `Warm Palm-Leaf Ivory` (default) and `Calm Night Ink`.

#### Scenario: Switching between Warm Palm-Leaf Ivory and Calm Night Ink
- **WHEN** a learner toggles the theme control in the **No Mud, No Lotus** header
- **THEN** the learner app switches immediately between `Warm Palm-Leaf Ivory` (light) and `Calm Night Ink` (dark) with legible contrast across lesson cards, word syllables, and the `Reference` soundboard, while `Crisp Editorial Paper` remains exclusive to `/lab`

#### Scenario: Clear rendering of hero glyphs and tall vowel marks on Apple CoreText and Firefox
- **WHEN** a learner views hero symbol cards (such as `कि`, `की`, `कु`, `कू`, `गुरु`) in macOS Safari, iPhone Safari, or Firefox
- **THEN** `Tiro Devanagari Sanskrit` renders the *śirorekhā* (headline bar) and upper/lower *mātrās* (attached vowel marks) cleanly without vertical clipping or font fallback

### Requirement: Mobile-first viewport and desktop iPhone development frame
The **No Mud, No Lotus** learner app SHALL be designed exclusively for mobile phone widths (`390px`–`430px`) with no multi-column desktop layout, displaying inside a centered, auto-scaling iPhone frame (`390 × 844`) on desktop browsers and full-bleed with safe-area insets on mobile viewports, while `/lab` remains unframed at full desktop width.

#### Scenario: Opening the learner app on a desktop browser
- **WHEN** a user opens `/` or a lesson route in a desktop browser wider than a phone viewport
- **THEN** **No Mud, No Lotus** renders inside a centered iPhone frame (`390 × 844`, scaling down cleanly if the browser height is shorter so header and bottom tabs stay visible) surrounded by a calm backdrop

#### Scenario: Opening the learner app on iPhone Safari
- **WHEN** a user opens `/` on iPhone Safari (or any narrow mobile viewport)
- **THEN** the desktop iPhone bezel is not shown and the app fills the real phone viewport edge-to-edge with safe-area padding and zero horizontal overflow

#### Scenario: Opening /lab on desktop
- **WHEN** a user opens `/lab` in a desktop browser
- **THEN** the Font Specimen Lab and Audio Audition Bench render at full desktop width without the iPhone bezel so side-by-side font comparison remains unobstructed

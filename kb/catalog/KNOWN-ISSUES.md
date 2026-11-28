# Known data-quality issues

Found while the catalog was built on 2026-11-28. Fix them in the topic files **and** `resources.json` when you can confirm the correct value.

## License conflicts

| Resource | Conflict | Best current reading |
|---|---|---|
| **DCS (Digital Corpus of Sanskrit)** | The site says CC BY 3.0; the GitHub data readme says CC BY 4.0; the repo *code* has no license file | Data is CC BY (attribution required, commercial use allowed). Ask before reusing the code |
| **Sanscript** | MIT (code) vs. a "CC BY 4.0" mention in texts/ | sanscript.js code is **MIT**. learnsanskrit.org's *content* is CC BY 4.0 |
| **Aksharamukha** | GPL-3.0 (web app) vs. AGPL-3.0 (Python package) | Both are correct. The AGPL matters if you embed the package in a networked service |
| **ashtadhyayi.com data** | Described four ways | No license file. The README says "free to use with credit" |
| **Itihāsa dataset** | The repo states no license; the HF page lists Apache-2.0 | Check the HF card before reuse |
| **Heritage Platform** | Unverified | Historically LGPL-style; confirm on GitLab |
| **Antoine, *Sanskrit Manual*** | Openly served on archive.org, but probably still in copyright | Treat as borrow/read-only |
| **Wikner** | License wording not checked | Free from the author; terms unconfirmed |

## Multiple archive.org scans of the same book

These are **different scans or editions, and all of them work**. Prefer the first one listed.

- Macdonell, *Vedic Reader*: `in.ernet.dli.2015.104089`, `in.ernet.dli.2015.90836`
- Max Müller, *Hitopadeśa*: `firstbookofhitop00ml`, `firstbookofhitop00londuoft`
- Lanman, *Reader*: `in.ernet.dli.2015.279421`, `asanskritreader01lanmgoog`, `sanskritreaderte0000lanm`, `a-sanskrit-reader`
- Perry, *Primer*: `sanskritprimerb00perr`, `perry-a-sanskrit-primer`, `asanskritprimer00bhgoog`

## Inconsistent descriptions

- **Akshara (Android):** script/ says free and untested; apps/ says ads plus in-app purchases, streaks and XP. Its developer's *sister* app (not identified) admits its content is AI-drafted.
- **DCS size:** given as 5.5M in one file and 5.6M words in another. The http and https URLs both work.
- **Gita Supersite:** reached through `heritage.iitk.ac.in/gitasupersite` or `/SBG`; both resolve to the same portal.

## Easy to confuse

- **learnsanskrit.org** (Arun Prasad's course) vs. **learnsanskrit.cc** (the dictionary, formerly spokensanskrit.org)
- **@TheSanskritChannel** (the real one) vs. @SanskritChannel (near-empty)
- **en.amarahasa.com** (real) vs. amarahasa.org (parked)

## Excluded from the catalog (no URL, or the site doesn't exist)

- **No URL in the sources:** Sanskrit Keyboard (Desh), SanskritTypist, AnkiMobile, m17n-db, Tankini-IME, the original ITRANS site, the Sanskrit films, the Sanskrit–Tibetan corpus, Sanskrit Discord servers, and the Leiden, Heidelberg, Harvard and UT summer programs.
- **Doesn't exist or is bad:** Sanskrit Stack Exchange, "Write It! Hindi", vyomalabs.in, and **aiis.org (now a gambling spam site; AIIS is at indiastudies.org)**.
- **No Sanskrit offering:** Coursera, edX, BharatGPT.

## Catalog judgment calls

- Public-domain texts are counted as `open_source: true`.
- Print-only commercial books have `url: ""` and `verified: true`.
- About 20 GitHub and Hugging Face URLs were built from repo or model names; their notes say so.
- Only explicitly confirmed items are tagged `ai-generated`.

# Texts, digital libraries, corpora, reading aids and audio

> Links checked 2026-11-28 with HTTP requests, page fetches, the GitHub API and the archive.org API.
> **Status key:** **V** = verified (page loaded and content confirmed) · **P** = site loads, some details from prior knowledge · **U** = unverified (blocked or timed out).

## Key facts

- **IIT Kanpur sites have moved.** `gitasupersite.iitk.ac.in` and `valmiki.iitk.ac.in` now redirect to **https://heritage.iitk.ac.in/**, a single portal of about 110 texts (SBG = Gītā, VRAM = Rāmāyaṇa).
- **GRETIL's TEI files are CC BY-NC-SA 4.0**, so they are **non-commercial**. The index was last updated 2020-09-10.
- **DCS license:** the site says CC BY 3.0; the GitHub data readme says CC BY 4.0. Either way, attribution is required and commercial use is allowed.
- **Ambuda offers bulk downloads** (TEI and plain text, 2026-05 export). The texts are generally public domain and the code is MIT.
- **The Clay Sanskrit Library has no free PDFs.** It sells e-books only. Copies on archive.org are third-party uploads that likely infringe copyright.
- **StoryWeaver has 312 Sanskrit children's books** under CC BY 4.0.
- **archive.org "Books by language: Sanskrit"** has about 23,500 items.

## 1. E-text repositories and corpora

| # | Resource | URL | Content | Format | License | Learner value | St. |
|---|---|---|---|---|---|---|---|
| 1 | **GRETIL** | https://gretil.sub.uni-goettingen.de/gretil.html | The largest general register: Veda, epics, Purāṇas, kāvya, drama, śāstra, Buddhist and Jain texts | TEI XML, HTML, plain text | **CC BY-NC-SA 4.0** | The standard source text for almost everything. Easy to grep. No translations | V |
| 2 | **SARIT** | http://wujastyk.github.io/SARIT-corpus/ · https://github.com/wujastyk/SARIT-corpus | Carefully encoded editions, mostly philosophy and śāstra. Searches SARIT and GRETIL together | TEI XML; TSV results | Per text | Intermediate and advanced. A good concordance tool | V |
| 3 | **Ambuda** | https://ambuda.org/ · downloads at /texts/downloads/ | About 80 Upaniṣads, Vedānta, epics, kāvya, about 205 stotras. Dictionaries, proofing, 17 scripts | Web; TEI and text zips | Code MIT; texts generally public domain | **One of the best learner reading environments**: click a word for its definition, plus word-by-word parse data | V |
| 4 | **sanskritdocuments.org** | https://sanskritdocuments.org/ | Huge collection of stotras, Gītās, Upaniṣads and devotional texts | ITRANS, Devanagari, PDF | Personal study; non-commercial (terms not seen) | Short, easy metrical texts for early reading | P |
| 5 | **Sanskrit Wikisource** | https://sa.wikisource.org/ | About 20,000 pages: Vedas, epics, Purāṇas, kāvya | Wiki | CC BY-SA | Easy to browse. Quality varies | V |
| 6 | **TITUS** (Frankfurt) | https://titus.uni-frankfurt.de/texte/texte2.htm | Vedic texts with accents (Saṃhitās, Brāhmaṇas, Sūtras) | HTML | Free for scholarly use; no commercial use | Best for Vedic accentuation. Dated interface | V |
| 7 | **Muktabodha** | https://muktabodha.org/digital-library/ | More than 3,000 manuscripts; more than 500 e-texts of Śaiva, Śākta and tantric works | E-text and images | Personal use only | Specialist | V |
| 8 | **Digital Corpus of Sanskrit (DCS)** | https://www.sanskrit-linguistics.org/dcs/ · https://github.com/OliverHellwig/sanskrit | About 5.6 million words, **sandhi-split, lemmatized and morphologically tagged** by hand | Web; CoNLL-U | CC BY 3.0 / 4.0 | **The key word-by-word reading aid**, and the source for frequency lists | V |
| 9 | **Digital Sanskrit Buddhist Canon** | https://www.dsbcproject.org/ | Buddhist sūtras, śāstras, avadānas, tantras | Web | Non-commercial; no reproduction | The main source for Buddhist Sanskrit | V |
| 10 | **VedaWeb** (Köln) | https://vedaweb.uni-koeln.de/ · https://github.com/VedaWebProject/vedaweb-data | Rigveda with morphological glossing, padapāṭha, meter, aligned translations | Web; TEI | CC, varying by source | The best glossed Rigveda | P |
| 11 | **Vedic Heritage Portal** (IGNCA) | https://vedicheritage.gov.in/ | Saṃhitās by śākhā, Brāhmaṇas, Upaniṣads; **audio and video recitation**, including learning tracks | Web, audio, video | Govt. terms | Authentic svara and pronunciation | V |
| 12 | **Mahābhārata critical edition e-text** (BORI) | https://indology.info/bombay/mahabharata/statement.html | Full Pune critical edition | Text | Released with BORI's agreement | The standard epic text | V |
| 13 | **Heritage IIT Kanpur** (formerly Gita Supersite and Valmiki) | https://heritage.iitk.ac.in/ (/SBG, /VRAM) | About 110 texts: Gītā with many commentaries, Rāmāyaṇa with **word-by-word meanings**, Upaniṣads, Yogasūtra | Web app | Unstated | Word-by-word sargas (check that these panels still work in the new app) | V/P |
| 14 | **The Sanskrit Library** (Scharf) | https://sanskritlibrary.org/ | Texts and analysis tools | Web | Free | Tools and texts | V/P |
| 15 | **Sanskrit Sahitya** | https://sanskritsahitya.org/ · https://github.com/sanskritsahitya-com/data | Modern reader: translations, dictionary, semantic and **meter** search, **offline PWA**. Powered by Vidyut | Web, PWA, JSON | Unstated | **A very good mobile and offline reader** | V |
| 16 | **Wisdom Library** | https://www.wisdomlib.org/ | Texts with English translations and glossaries | HTML | Mixed | Bilingual lookups. Check which edition | P |
| 17 | **Vedabase** | https://vedabase.io/en/ | Gītā, Bhāgavata Purāṇa with **word-for-word glosses** | HTML | © BBT | Glosses are excellent; the purports are sectarian | V |
| 18 | **Vedanta Shastras Library** | https://www.shastras.com/ | Gītā, Brahmasūtra, 108+ Upaniṣads with translations | HTML | Unstated | Bilingual Vedānta | V |
| 19 | **ashtadhyayi.com** | https://ashtadhyayi.com/ · https://github.com/ashtadhyayi-com/data | Sūtras with commentaries, dhātupāṭha, generated forms | Web, JSON | Unstated (free with credit) | Grammar lookups | V |
| 20 | **MIU Vedic Reserve** | https://vedicreserve.miu.edu/ | Scanned Devanagari Vedic literature | PDF | Free to read | Large but unannotated | V |

## 2. GitHub text collections and datasets

| # | Resource | URL | Content | License | Notes | St. |
|---|---|---|---|---|---|---|
| 21 | **sanskrit/raw_etexts** | https://github.com/sanskrit/raw_etexts | Many plain-text corpora as git submodules | Varies | Offline grep corpus; active | V |
| 22 | **DCS dump** | https://github.com/OliverHellwig/sanskrit | Lemmas, morphology, sandhi splits (CoNLL-U) | CC BY | Frequency lists and glossed decks | V |
| 23 | **vedaweb-data** | https://github.com/VedaWebProject/vedaweb-data | Glossed Rigveda TEI | CC varies | — | V |
| 24 | **Ambuda downloads** | https://ambuda.org/texts/downloads/ | Every text as TEI and plain text, plus metadata | Public domain / MIT | Clean texts for a reader app | V |
| 25 | **gita/gita** | https://github.com/gita/gita | Gītā verses, transliteration, **word meanings**, translations (JSON) | **Unlicense** | Ideal base for a Gītā flashcard or reader project | V |
| 26 | **Itihāsa** | https://github.com/rahular/itihasa | 93,000 Sanskrit–English ślokas (Dutt translations) | HF page lists Apache-2.0 | Bilingual epic parallel text | V/U |
| 27 | **CLTK parallel sacred texts** | https://github.com/cltk/sanskrit_parallel_sacred_texts | Small Sanskrit–English parallel set | NOASSERTION | — | V |
| 28 | **ERC DHARMA** | https://github.com/erc-dharma/tfd-sanskrit-philology | Inscriptions and philology (TEI) | CC BY 4.0 | Advanced, epigraphic | V |
| 29 | **Cologne CDSL data** | https://github.com/sanskrit-lexicon/csl-orig | About 40 dictionaries | CC BY-SA 4.0 | See tools/software-and-nlp.md | V |
| 30 | **indic-dict** | https://github.com/indic-dict | StarDict dictionaries | Varies | Offline popups in e-readers | V |

## 3. Scanned book archives

| # | Resource | URL | Content | License | St. |
|---|---|---|---|---|---|
| 31 | **archive.org: Sanskrit** | https://archive.org/details/booksbylanguage_sanskrit | About 23,500 items | Varies; many public domain or CC0 | V |
| 32 | **eGangotri** (archive.org) | e.g. https://archive.org/details/kashijangamwadimath , /kashmirresearchinstitute , /dharmarthtrustjkcollectionbyegangotri | Mass digitization of temple and maṭha libraries; about 40,000 hits | Many CC0 / public domain | V |
| 33 | **Digital Library of India** (archive.org) | https://archive.org/details/digitallibraryindia | About 54,000 Sanskrit-tagged items, e.g. Macdonell's *Vedic Reader* (`in.ernet.dli.2015.90836`) | Varies | V |
| 34 | **National Digital Library of India** | https://www.ndl.iitkgp.ac.in/ | Aggregator search | Varies | V |
| 35 | **HathiTrust** | https://babel.hathitrust.org/cgi/ls?q1=sanskrit&lmt=ft | 19th- and 20th-century editions (Bibliotheca Indica, HOS, Ānandāśrama) | Public domain in the US for pre-1930 works | U |
| 36 | **Google Books** | https://books.google.com/ (set the filter to Free eBooks) | 19th-century European editions | Public domain | V |
| 37 | **Wellcome Collection** | https://wellcomecollection.org/collections | Āyurveda, Jyotiṣa manuscripts | Often CC BY | U |
| 38 | **Cambridge Digital Library** | https://cudl.lib.cam.ac.uk/collections/sanskrit/1 | Nepalese palm-leaf manuscripts | Mostly CC BY-NC | V |
| 39 | **Digital Bodleian** | https://digital.bodleian.ox.ac.uk/ | Sanskrit manuscripts | Mostly CC BY-NC | V |
| 40 | **Clay Sanskrit Library** | https://claysanskritlibrary.org/ | 56 facing-page Sanskrit–English volumes | **Commercial** (e-books); check libraries | V |
| 41 | **BDRC / BUDA** | https://library.bdrc.io/ | Buddhist Sanskrit sources | Mostly open | V |

### Free public-domain annotated readers (archive.org)

| # | Title | archive.org ID | Why |
|---|---|---|---|
| 42 | **Max Müller, *First Book of the Hitopadeśa*** (1864): **interlinear** transliteration, grammatical analysis, translation | `firstbookofhitop00londuoft` · books 2–4: `bub_gb_CuKtnjPiS04C` | A true word-by-word interlinear edition of the classic first reader |
| 43 | **Lanman, *A Sanskrit Reader*** (1884) | `sanskritreaderte0000lanm`, `a-sanskrit-reader` | Graded readings with a full glossary keyed to Whitney |
| 44 | **Monier-Williams, *Nalopākhyānam*** (1879) | `nalopkhyanamst00moniuoft` | The traditional first epic reading, with vocabulary and analysis |
| 45 | **Macdonell, *Vedic Reader for Students*** (1917) | `in.ernet.dli.2015.90836` | The standard first Vedic reader |
| 46 | **M. N. Dutt, Mahābhārata and Rāmāyaṇa translations** | `aproseenglishtr00duttgoog`, `in.ernet.dli.2015.134516` | Literal translations to read beside the original |

## 4. Reading aids

| # | Resource | URL | What it does | St. |
|---|---|---|---|---|
| 47 | **Ambuda reader** | https://ambuda.org/ | Click a word for its definition; DCS parses; script switching | V |
| 48 | **Sanskrit Heritage Reader** | https://sanskrit.inria.fr/DICO/reader.en.html | Splits sandhi and tags any sentence, linked to dictionaries | V |
| 49 | **Saṃsādhanī** | https://sanskrit.uohyd.ac.in/scl/ | Sandhi splitter, analyzer, parser | V |
| 50 | **learnsanskrit.cc "Fables"** | https://www.learnsanskrit.cc/ | Stories where you click any word for its entry; trainers | V |
| 51 | **learnsanskrit.org** | https://learnsanskrit.org/ | Grammar guide, Sanscript (CC BY 4.0) | V |
| 52 | **Dharmamitra / BuddhaNexus** | https://dharmamitra.org/ · https://buddhanexus.net/ | Machine translation, analysis, parallel passages | V |
| 53 | **Kosha / Sanskrit.Today** | https://kosha.sanskrit.today/ · https://sanskrit.today/ | 60+ dictionaries in one lookup; online group reading sessions | V |
| 54 | **Cologne dictionaries** | https://www.sanskrit-lexicon.uni-koeln.de/ | Monier-Williams, Apte and others | V |

## 5. Audio, recitation, news

| # | Resource | URL | Content | License | Value | St. |
|---|---|---|---|---|---|---|
| 55 | **Vedic Heritage Portal** | https://vedicheritage.gov.in/ | Śākhā recitations, Ghanapāṭha | Govt. | Authentic svara | V |
| 56 | **"Rare Vedic Chanting"** | https://archive.org/details/rare-vedic-chanting | Upaniṣad chanting | **Public Domain Mark** | High quality | V |
| 57 | **Śukla Yajurveda Pārāyaṇa** | https://archive.org/details/shukla-yajur-veda_recitation | Full Mādhyandina recitation | Unstated | — | V |
| 58 | **P. R. Iyer recitations** | https://archive.org/details/sooktam-pri | Sūktas, Ṛbhu Gītā | Unstated | Clear and slow | V |
| 59 | **Mahābhārata complete recitation** | https://archive.org/details/mahabharata-complete-recitation | **AI-generated**, about 232 hours, by adhyāya | Unstated | Listen while reading; synthetic voice | V |
| 60 | **All India Radio Sanskrit news** | https://newsonair.gov.in/nsd-audio/ | Daily Saṃskṛta Vārtāḥ bulletins | Govt. | **The best regular graded listening**: slow, formal | V |
| 61 | **DD News Vārtāvalī** | YouTube: search "DD News Sanskrit" / "Vartavali" | Weekly Sanskrit current-affairs programme | Govt. | Intermediate | U |
| 62 | **Sambhāṣaṇa Sandeśaḥ** | https://www.sambhashanasandesha.in/ | All-Sanskrit monthly with children's pages, comics, word lists, podcast | Subscription; some free | **The best modern simple Sanskrit** | V |
| 63 | **Sudharmā** | https://sudharma.epapertoday.com/ | Sanskrit daily newspaper since 1970 | Unstated | Short news items | P |
| 64 | **Sanskrit Wikipedia** | https://sa.wikipedia.org/ | About 12,600 articles | CC BY-SA | Modern expository prose | V |
| 65 | **Sanskrit Wiktionary** | https://sa.wiktionary.org/ | About 6,000 entries | CC BY-SA | Minor | V |
| 66 | **Gītā audio sites** | https://bhagavadgita.io/ · https://www.holy-bhagavad-gita.org/ | Verse audio, transliteration, word meanings | © | Listen-and-read | V |
| 67 | **Sanskrit films** | YouTube / archive.org | *Ādi Śaṅkarācārya* (1983), *Bhagavad Gītā* (1993), *Priyamānasam* (2015), *Iṣṭi* (2016) | © | Advanced listening | U |
| 68 | **Samskrita Bharati media** | https://www.samskritabharati.in/ | Spoken-Sanskrit videos, songs, correspondence course | Mostly © | Conversational | V |

## 6. Modern literature and children's books

| # | Resource | URL | Content | License | St. |
|---|---|---|---|---|---|
| 69 | **StoryWeaver: Sanskrit** | https://storyweaver.org.in/en/stories?language=Sanskrit | **312 illustrated children's books, levels 1–4** (PDF and EPUB) | **CC BY 4.0** | V |
| 70 | **Chandamama Sanskrit** (1984–2012) | https://archive.org/details/Chandamama_Sanskrit_1994_01 (about 280 issues) | Folk tales, Vikram–Vetāla stories, in simple Sanskrit | Copyright unclear | V |
| 71 | **Samskrita Bharati children's books** | https://www.samskritabharati.in/ | Picture books, graded readers, comics | Commercial | V |
| 72 | **Modern fiction sample** | https://archive.org/details/sanskritmanthan-drkpatham-sa-sample | Contemporary short fiction | Unstated | V |

## Where a learner should start reading

1. **Weeks 1–8:** read **StoryWeaver Level 1–2** books (CC BY), and listen to the **AIR Sanskrit news** daily, even before you understand it.
2. **First classical text:** Max Müller's **interlinear Hitopadeśa**, alongside the glossary in **Lanman's *Reader***. Then read the same passages again on **Ambuda** or **Sanskrit Sahitya**, using click-to-define.
3. **Easy verse:** the **Bhagavad Gītā**, using word-for-word glosses (Vedabase, or gita/gita JSON for flashcards) and verse audio.
4. **Epic narrative:** **Nala**, then the **Rāmāyaṇa** (IIT Kanpur word-by-word) and the **Mahābhārata** (BORI, with Dutt or Itihāsa). When a sentence won't yield, check its sandhi-split, parsed form in the **DCS**.
5. **Modern habit:** **Sambhāṣaṇa Sandeśaḥ** and **Chandamama Sanskrit** for reading, **Sanskrit Wikipedia** for expository prose, **Vārtāvalī** for listening.
6. **Later branches:**
   - Vedic: Macdonell, then **VedaWeb**, then the Vedic Heritage recordings.
   - Kāvya, śāstra and Buddhist texts: **GRETIL**, **SARIT**, **DSBC**.
   - Tantra: **Muktabodha**.
   - Grammar lookups: **ashtadhyayi.com**.

**Unverified:** sanskritdocuments.org terms, VedaWeb live features, HathiTrust and Wellcome (blocked), the DD News Sanskrit URL, the films, and whether the IIT Kanpur panels still work.

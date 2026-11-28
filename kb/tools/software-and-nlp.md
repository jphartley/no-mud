## Software, NLP and digital infrastructure

> GitHub metadata (language, license, last push, stars) was checked through the GitHub API on 2026-11-28, and Hugging Face entries through the HF API. **"License: none"** means GitHub found no license file, which legally means all rights reserved: ask the author before you redistribute. Items marked **[unverified]** couldn't be confirmed.

### Organizations and hubs

| Name | URL | What it is | Status |
|---|---|---|---|
| **Ambuda** | https://github.com/ambuda-org | Arun Prasad's org. Runs the ambuda.org library (reader, dictionaries, OCR proofing) and builds the Vidyut toolkit. Has a Discord for Sanskrit programmers. | Very active |
| **sanskrit-coders** | https://github.com/sanskrit-coders | Community umbrella with about 25 repos: corpus curation, meter data, Keyman keyboards, TTS, editor plugins. Mostly MIT. | Active |
| **sanskrit-lexicon** | https://github.com/sanskrit-lexicon | Home of the Cologne Digital Sanskrit Dictionaries: data, pipeline, web app, API, mobile app, inflection generator. | Very active |
| **indic-dict** | https://github.com/indic-dict | StarDict dictionaries for Sanskrit and about 15 other Indic languages, plus an Android updater. | Active |
| **indic-transliteration** | https://github.com/indic-transliteration | Sanscript in Python, JS, Scala, Dart, Java, PHP and F#; fonts; IME data. | Very active |
| **sanskrit (org)** | https://github.com/sanskrit | Aṣṭādhyāyī commentaries, raw e-texts, a GRETIL mirror, learnsanskrit.org code. | Mixed |
| **samsaadhanii** | https://github.com/samsaadhanii | University of Hyderabad toolkit (Amba Kulkarni). | Active |
| **Dharmamitra** | https://github.com/dharmamitra | Berkeley-led Buddhist and Sanskrit NLP: MITRA LLMs, ByT5 analyzers, parallel-text search. Mostly no license files. | Very active |
| **ashtadhyayi-com** | https://github.com/ashtadhyayi-com | Data behind ashtadhyayi.com. | Active |
| **Awesome lists** | codefordharma/awesome-sanskrit, epicfaace/awesome-sanskrit, hrishikeshrt/awesome-sanskrit-tools | Curated link lists. | Stale (2021–23); useful only as seed lists |
| **sanskrit-programmers list** | https://groups.google.com/g/sanskrit-programmers | Long-running developer mailing list. | Active |

### Dictionaries and lexicons

1. **Cologne Digital Sanskrit Dictionaries (CDSL)**
   - Site: https://www.sanskrit-lexicon.uni-koeln.de/
   - Data: https://github.com/sanskrit-lexicon/csl-orig (CC-BY-SA-4.0)
   - Contents: about 40 dictionaries, including Monier-Williams, Apte, Macdonell, Böhtlingk–Roth, Cappeller, Wilson, Vācaspatyam and Śabdakalpadruma.
   - Related repos: `csl-pywork` (pipeline, GPL-3), `csl-websanlexicon`, `csl-apidev`, `csl-sqlite` (ready-made SQLite DBs).
   - **This is the canonical open lexical data.**
2. **csl-inflect**: https://github.com/sanskrit-lexicon/csl-inflect. Python, LGPL-3. Declension and conjugation tables for every headword.
3. **csl-app**: https://github.com/sanskrit-lexicon/csl-app. Flutter, GPL-3. Official cross-platform Cologne dictionary app (Android, iOS, macOS, Linux, Windows).
4. **cologne-stardict**: https://github.com/sanskrit-lexicon/cologne-stardict. MIT. Converts the Cologne data to StarDict and Babylon.
5. **PyCDSL**: https://github.com/hrishikeshrt/PyCDSL. Python interface and CLI to CDSL (2022).
6. **indic-dict/stardict-sanskrit**: https://github.com/indic-dict/stardict-sanskrit. The largest StarDict collection, for GoldenDict, KOReader and Kindle. Sister repos cover kāvya, vyākaraṇa, "student", Prakrit and Pali. License: none.
7. **stardict-dictionary-updater**: https://github.com/indic-dict/stardict-dictionary-updater. Android app that installs all of the above in one step.
8. **Sanskrit_Dictionary_For_MacOs**: https://github.com/lalitaalaalitah/Sanskrit_Dictionary_For_MacOs. Builds the StarDict sets into **macOS Dictionary.app**, so you get system-wide lookup.
9. **Dharmamitra StarDict dictionaries**: https://github.com/dharmamitra/dharmamitra-stardict-dictionaries. Buddhist Sanskrit focus.
10. **Sanskrit Heritage Dictionary (Huet)**: https://sanskrit.inria.fr/. Sanskrit–French, hyperlinked to the morphology engine.
11. **learnsanskrit.cc** (formerly spokensanskrit.org): https://www.learnsanskrit.cc/. Modern Sanskrit↔English dictionary with inflection tables and trainers. Proprietary, free to use. **Best for looking up English → Sanskrit.**
12. **Ambuda dictionaries**: https://ambuda.org/tools/dictionaries/. Unified search across MW, Apte and Śabdakalpadruma. Data at https://github.com/ambuda-org/data.
13. **kosha.sanskrit.today**: https://kosha.sanskrit.today/. Multi-dictionary front end, closed source.
14. **sanskritdictionary.com**: popular MW and Apte lookup site. **[unverified: blocked automated requests]**
15. **snskrt/desktop-dict**: https://github.com/snskrt/desktop-dict. Electron offline dictionary. Stale (2020).

### Morphology, sandhi, segmentation, parsing

16. **Vidyut (Ambuda)**: https://github.com/ambuda-org/vidyut
    - Rust, MIT, last push 2026-11. `pip install vidyut`. Docs: https://vidyut.readthedocs.io/
    - Crates: `vidyut-prakriya` (Pāṇinian generator, more than 2,000 sūtras), `-cheda` (segmenter), `-kosha`, `-sandhi`, `-chandas`, `-lipi`.
    - WASM demo: https://ambuda-org.github.io/vidyullekha/
    - **The most modern, actively engineered open Sanskrit stack.**
17. **Sanskrit Heritage Platform (Gérard Huet)**
    - Source: https://gitlab.inria.fr/huet/Heritage_Platform (OCaml)
    - Live: https://sanskrit.inria.fr/
    - Features: segmenter/tagger "Reader", lemmatizer, declension and conjugation generators, sandhi engine.
    - Decades-mature finite-state morphology. **[platform license unverified; the Zen toolkit is LGPL]**
18. **Heritage.py**: https://github.com/hrishikeshrt/heritage. Python wrapper.
19. **sandhi_vicchedika**: https://github.com/SriramKrishnan8/sandhi_vicchedika. Segmentation wrapper around Heritage.
20. **Samsaadhanii (University of Hyderabad)**
    - Source: https://github.com/samsaadhanii/scl (GPL-2.0)
    - Live: https://sanskrit.uohyd.ac.in/scl/
    - Tools: morphological analyzer and generator, sandhi, compound analyzer, **kāraka-based sentence parser**, Sanskrit–Hindi anusaaraka.
    - Flutter app: samsaadhanii/mobile_app.
21. **sanskrit_parser**: https://github.com/kmadathil/sanskrit_parser. Python, MIT, `pip install sanskrit_parser`. Sandhi splitter, morphological tagger and sentence analyzer. Easy to hack on. (Its web demo is down.)
22. **Digital Corpus of Sanskrit (DCS, Oliver Hellwig)**
    - Site: http://www.sanskrit-linguistics.org/dcs/
    - Data: https://github.com/OliverHellwig/sanskrit (data CC-BY-4.0)
    - About 5.5 million words of lemmatized, morphologically tagged CoNLL-U, plus Vedic treebanks. **The gold-standard tagged corpus.**
23. **Hellwig & Nehrdich neural segmenter** (EMNLP 2018): in the DCS repo under `papers/2018emnlp`.
24. **PyDCS**: https://github.com/hrishikeshrt/PyDCS. Python access to DCS.
25. **ambuda-org/dcs**: sanitized DCS data (2022).
26. **ByT5-Sanskrit (Nehrdich, Hellwig, Keutzer 2024)**
    - Code: https://github.com/dharmamitra/byt5-sanskrit-analyzers
    - Model: https://huggingface.co/chronbmm/sanskrit5-multitask
    - One model for segmentation, lemmatization, morphological tagging and OCR post-correction. **Current state of the art.**
27. **SanskritShala (IIT Kharagpur)**: https://github.com/Jivnesh/SanskritShala. Apache-2.0. Neural toolkit with a web UI: segmentation, tagging, dependency parsing, compound typing, poetry analysis (2023).
28. **IIT KGP / Amrith Krishna research code**: energy-based segmentation, compound typing, TransLIST. Pawan Goyal: http://cse.iitkgp.ac.in/~pawang/
29. **SandhiKosh**: https://github.com/sanskrit-sandhi/SandhiKosh. Sandhi benchmark corpus.
30. **ScharfSandhi**: https://github.com/funderburkjim/ScharfSandhi. Python, MIT. Applies sandhi rules.
31. **Dhaval Patel's generators**: SanskritVerb, SanskritSubanta, `prakriya` and `python-prakriya` (https://github.com/drdhaval2785). Step-by-step verb-form derivations.
32. **JNU Sanskrit tools**: https://sanskrit.jnu.ac.in/. Web analyzers for sandhi, subanta, tiṅanta and kāraka. Not open source; dated UI.
33. **buda-base/sanskrit-stemming-data**: Apache-2.0 stemming data (2018).
34. **TueSan**: https://github.com/cicl-iscl/TueSan. Tübingen shared-task system.
35. **CLTK**: https://github.com/cltk/cltk. Python, MIT. In v2.x, Sanskrit annotation is LLM-backed (OpenAI or Ollama). Good if you also study Latin, Greek or Pali; weaker for Sanskrit specifically.
36. **sanskrit-coders/sanskrit_data**: shared schemas and validators (MIT).

### Transliteration and input

37. **indic_transliteration (Python)**: https://github.com/indic-transliteration/indic_transliteration_py. MIT, `pip install indic-transliteration`. Converts between Devanagari, IAST, ISO 15919, HK, ITRANS, SLP1, Velthuis, WX and more, with scheme detection. **The default choice in Python.**
38. **sanscript.js**: https://github.com/indic-transliteration/sanscript.js. MIT, with ports to Scala, Java, Dart, PHP and F#. Live tool: https://www.learnsanskrit.org/tools/sanscript/
39. **Aksharamukha (Vinodh Rajan)**: https://www.aksharamukha.com/
    - Code: https://github.com/virtualvinodh/aksharamukha (GPL-3) and the `aksharamukha` Python package (AGPL-3).
    - Covers more than 120 scripts, including Grantha, Śāradā, Siddham and Brāhmī.
40. **vidyut-lipi**: fast Rust transliterator with WASM and Python bindings (MIT).
41. **lipilekhika**: https://github.com/shubhattin/lipilekhika. Rust, MIT. Typing and conversion tool.
42. **Keyboards and IMEs**
    - m17n-db `sa-itrans` and IAST (Linux)
    - sanskrit-coders Keyman keyboards: https://github.com/sanskrit-coders/keyman-keyboards (all operating systems)
    - Tankini-IME
    - Built into operating systems: macOS Devanagari-QWERTY and "ABC Extended" (Option-key macrons for IAST); Gboard on Android.
43. **ITRANS**: the original ASCII scheme. It survives inside Sanscript, Aksharamukha and m17n. **[original site unverified]**
44. **indic-transliteration/sanskrit-fonts**: https://github.com/indic-transliteration/sanskrit-fonts. Tested Devanagari and IAST fonts.

### Pāṇini / Aṣṭādhyāyī

45. **ashtadhyayi.com**: https://ashtadhyayi.com/. Data at https://github.com/ashtadhyayi-com/data (JSON). All sūtras with commentaries (Kāśikā, Siddhāntakaumudī, Mahābhāṣya and others), dhātupāṭha with full conjugations, śabda forms, audio. "Free to use with credit"; no formal license.
46. **sanskrit/ashtadhyayi**: https://github.com/sanskrit/ashtadhyayi. Commentaries.
47. **vidyut-prakriya**: step-by-step derivations (see item 16).
48. **padmini**: https://github.com/sanskrit/padmini. Predecessor of vidyut-prakriya.
49. **ashtadhyayi-explorer**: https://github.com/brijs/ashtadhyayi-explorer. Svelte. All 3,983 sūtras with interactive explainers (new in 2026).
50. **The Sanskrit Library (Peter Scharf)**: https://sanskritlibrary.org/tools.html. Transcoders, paradigm generators, analyzers, meter identifier. Not open source. **[PaSSim not found]**

### Meter (chandas)

51. **shreevatsa/sanskrit**: https://github.com/shreevatsa/sanskrit (GPL-2). Live at http://sanskritmetres.appspot.com/. Tolerates imperfect input and explains near-misses.
52. **vidyut-chandas**: Rust, MIT.
53. **Chandojñānam**: https://github.com/hrishikeshrt/chandojnanam (AGPL-3). Meter identification with fuzzy matching.
54. **sanskrit-coders/chandas**: MIT, meter code and data.
55. **skrutable**: https://github.com/linguistrix/skrutable-js. Transliteration, scansion and meter identification.

### OCR and digitization

56. **Tesseract `san`**: https://github.com/tesseract-ocr/tessdata_best (Apache-2.0). Free offline baseline.
57. **Ambuda proofing**: https://ambuda.org/proofing/. Code at https://github.com/ambuda-org/ambuda (MIT). Wikisource-style OCR-then-proofread workflow. **A great way for learners to contribute while they read.**
58. **IIT Bombay OCR**: https://www.cse.iitb.ac.in/~ocr/. Akshar Anveshini, plus OpenOCRCorrect (BSD-3).
59. **ihdia/sanskrit-ocr (IIIT Hyderabad)**: https://github.com/ihdia/sanskrit-ocr (MIT).
60. **KhoomeiK/sanskrit-ocr**: MIT (2025).
61. **Post-OCR correction**: `chronbmm/sanskrit-byt5-ocr-postcorrection` and research repos.
62. **VLM OCR fine-tunes**: `diabolic6045/Sanskrit-Qwen2.5-VL-7B-Instruct-OCR`, Dharmamitra's `bdrc-mitra-ocr`, and several OCR datasets on Hugging Face.
63. **drdhaval2785/manuscribe-models** and **sanskrit-spacer**: manuscript OCR, and a tool that restores word spaces (GPL-3).

### LLMs, models and datasets

64. **IndicTrans2 (AI4Bharat)**: https://github.com/AI4Bharat/IndicTrans2 (MIT). Translation for 22 languages including Sanskrit.
65. **Sarvam-Translate**: https://huggingface.co/sarvamai/sarvam-translate. Gemma-3 based, covers 22 Indic languages including Sanskrit.
66. **AI4Bharat Sanskrit-capable models**: IndicBERTv2, indic-parler-tts (TTS), indic-conformer (ASR), and the `sangraha` corpus (CC-BY-4.0).
67. **BharatGPT**: does not list Sanskrit support.
68. **Dharmamitra MITRA**: translation and embedding LLMs for Sanskrit, Pali, Tibetan and Chinese. Web tool: https://dharmamitra.org
69. **Itihāsa dataset**: https://github.com/rahular/itihasa (Apache-2.0). About 93,000 Sanskrit–English shloka pairs from the Rāmāyaṇa and Mahābhārata.
70. **Community Hugging Face models**: DCS BERT, ALBERT, bge-m3 fine-tunes, Qwen translation fine-tunes, wav2vec2 and IndicConformer ASR. Quality varies, so treat them as experiments.
71. **Hugging Face datasets**: GRETIL verses, segmentation and sandhi datasets, verb forms, an eGangotri scan corpus, ASR data.
72. **Vāgdhenu**: https://github.com/prathoshap/vagdhenu (Apache-2.0, about 600 stars). **TTS for metered Sanskrit and Vedic chant.** Great for hearing correct recitation.
73. **Plain-text corpora**: GRETIL (and its `sanskrit/GRETIL-mirror`), `sanskrit/raw_etexts`, `shreevatsa/data`, a Sanskrit–Tibetan parallel corpus.

### Best picks for a developer-learner

1. **Vidyut** (`pip install vidyut`): one MIT stack for transliteration, sandhi, segmentation, full Pāṇinian derivation and meter. Reading its prakriyā output is itself a grammar lesson.
2. **Cologne CDSL data and indic-dict StarDict**: offline Monier-Williams and Apte everywhere (GoldenDict, KOReader, macOS Dictionary.app). Add learnsanskrit.cc for English → Sanskrit.
3. **indic_transliteration / sanscript.js**: learn **IAST and SLP1** early, because nearly every dataset uses them.
4. **Heritage Reader and Samsaadhanii**: check your own sandhi splits and parses while you read. Use **sanskrit_parser** if you want a hackable Python splitter.
5. **The DCS CoNLL-U dump and ashtadhyayi.com data**: build frequency-ranked flashcards from DCS lemmas, or paradigm drills from the dhātu and śabda forms.
6. **ByT5-Sanskrit** for neural analysis; **IndicTrans2 or Dharmamitra** for draft translations to check yourself against (hints, not answers).
7. **Contribute**: proofread on Ambuda or submit CDSL corrections through git.

**License caveats:** the DCS code, ashtadhyayi-com/data, byt5-sanskrit-analyzers and indic-dict have no license file. Aksharamukha-python and Chandojñānam are AGPL; Samsaadhanii is GPL-2.

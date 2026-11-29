/** Verified Bhagavad Gītā 1.1, fetched 2026-11-28 from
 *  https://vedicscriptures.github.io/slok/1/1
 *  (`slok` and `transliteration` fields, unchanged).
 */
export const GITA_1_1 = {
  source: "https://vedicscriptures.github.io/slok/1/1",
  devanagari: [
    "धृतराष्ट्र उवाच |",
    "धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः |",
    "मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ||१-१||",
  ],
  iast: [
    "dhṛtarāṣṭra uvāca .",
    "dharmakṣetre kurukṣetre samavetā yuyutsavaḥ .",
    "māmakāḥ pāṇḍavāścaiva kimakurvata sañjaya ||1-1||",
  ],
} as const;

export const IAST_PROBE = "ā ī ū ṛ ṝ ḷ ṅ ñ ṭ ḍ ṇ ś ṣ ḥ ṃ";

export const HERO_MATRAS = ["कि", "की", "कु", "कू", "कृ", "कै", "कौ"] as const;

export const STACKED_CONJUNCTS = ["क्त", "द्व", "द्य", "द्ध", "ह्म", "ङ्क", "ष्ट्र", "त्त", "श्च"] as const;

export const CONFUSABLE_GROUPS = [
  ["घ", "ध"],
  ["भ", "म"],
  ["प", "ष"],
  ["द्य", "द्ध", "द्व"],
] as const;

export const SPECIMEN_FONTS = [
  {
    id: "tiro-sanskrit",
    family: "Tiro Devanagari Sanskrit",
    lang: "sa",
    note: "Traditional Sanskrit shapes. Stacked conjuncts (fused consonant clusters) are the point of this font.",
  },
  {
    id: "shobhika",
    family: "Shobhika",
    lang: "sa",
    note: "Scholarly Sanskrit font with a very large conjunct set.",
  },
  {
    id: "sahitya",
    family: "Sahitya",
    lang: "sa",
    note: "Literary serif. Check whether clusters stay stacked.",
  },
  {
    id: "noto-serif",
    family: "Noto Serif Devanagari",
    lang: "sa",
    note: "Broad-coverage serif. Compare its stacks with the fonts above.",
  },
  {
    id: "tiro-hindi",
    family: "Tiro Devanagari Hindi",
    lang: "hi",
    note: "Modern Hindi contrast. The same Unicode often becomes a side-by-side half-form here instead of a vertical stack.",
  },
] as const;

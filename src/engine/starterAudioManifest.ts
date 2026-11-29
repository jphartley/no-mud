export type StarterCategory = "vowel" | "consonant" | "matra" | "word";

export interface StarterSource {
  id: string;
  name: string;
  sourceUrl: string;
  license: string;
  appStoreSafe: boolean;
  method: string;
  notes: string;
}

export interface StarterItem {
  id: string;
  devanagari: string;
  iast: string;
  category: StarterCategory;
  gloss: string | null;
  sourceId: string | null;
  file?: string;
  unavailableReason?: string;
  exampleItemIds?: string[];
  notes?: string;
}

export interface StarterAudioManifest {
  voiceRule: string;
  sources: StarterSource[];
  items: StarterItem[];
}

/** Isolated अ (short a) has no usable clip. The vowel is heard in these words. */
export const SHORT_A_GAP_ID = "a";

export const REQUIRED_STARTER: ReadonlyArray<{
  id: string;
  devanagari: string;
  category: StarterCategory;
}> = [
  { id: "a", devanagari: "अ", category: "vowel" },
  { id: "aa", devanagari: "आ", category: "vowel" },
  { id: "i", devanagari: "इ", category: "vowel" },
  { id: "ii", devanagari: "ई", category: "vowel" },
  { id: "u", devanagari: "उ", category: "vowel" },
  { id: "uu", devanagari: "ऊ", category: "vowel" },
  { id: "e", devanagari: "ए", category: "vowel" },
  { id: "o", devanagari: "ओ", category: "vowel" },
  { id: "ka", devanagari: "क", category: "consonant" },
  { id: "ga", devanagari: "ग", category: "consonant" },
  { id: "ja", devanagari: "ज", category: "consonant" },
  { id: "ta", devanagari: "त", category: "consonant" },
  { id: "da", devanagari: "द", category: "consonant" },
  { id: "na", devanagari: "न", category: "consonant" },
  { id: "pa", devanagari: "प", category: "consonant" },
  { id: "ma", devanagari: "म", category: "consonant" },
  { id: "ya", devanagari: "य", category: "consonant" },
  { id: "ra", devanagari: "र", category: "consonant" },
  { id: "la", devanagari: "ल", category: "consonant" },
  { id: "va", devanagari: "व", category: "consonant" },
  { id: "sa", devanagari: "स", category: "consonant" },
  { id: "kaa", devanagari: "का", category: "matra" },
  { id: "ki", devanagari: "कि", category: "matra" },
  { id: "kii", devanagari: "की", category: "matra" },
  { id: "ku", devanagari: "कु", category: "matra" },
  { id: "kuu", devanagari: "कू", category: "matra" },
  { id: "ke", devanagari: "के", category: "matra" },
  { id: "ko", devanagari: "को", category: "matra" },
  { id: "kamala", devanagari: "कमल", category: "word" },
  { id: "vana", devanagari: "वन", category: "word" },
  { id: "jala", devanagari: "जल", category: "word" },
  { id: "gaja", devanagari: "गज", category: "word" },
  { id: "pada", devanagari: "पद", category: "word" },
  { id: "tara", devanagari: "तारा", category: "word" },
  { id: "mala", devanagari: "माला", category: "word" },
  { id: "nadi", devanagari: "नदी", category: "word" },
  { id: "muni", devanagari: "मुनि", category: "word" },
  { id: "puja", devanagari: "पूजा", category: "word" },
  { id: "deva", devanagari: "देव", category: "word" },
  { id: "yoga", devanagari: "योग", category: "word" },
  { id: "guru", devanagari: "गुरु", category: "word" },
  { id: "gita", devanagari: "गीता", category: "word" },
  { id: "veda", devanagari: "वेद", category: "word" },
  { id: "asana", devanagari: "आसन", category: "word" },
  { id: "eka", devanagari: "एक", category: "word" },
  { id: "rama", devanagari: "राम", category: "word" },
  { id: "maya", devanagari: "माया", category: "word" },
  { id: "seva", devanagari: "सेवा", category: "word" },
];

const CATEGORIES = new Set<StarterCategory>(["vowel", "consonant", "matra", "word"]);
const PERMISSIVE_LICENSES = new Set(["apache-2.0", "cc by", "cc-by", "cc by 4.0", "cc-by-4.0", "cc0", "cc-0", "public domain"]);

export function starterClipKey(itemId: string): string {
  return `starter:${itemId}`;
}

export function starterPublicUrl(item: StarterItem): string | null {
  if (!item.file || item.unavailableReason) return null;
  return `/audio/${item.file}`;
}

export function validateStarterAudioManifest(
  manifest: StarterAudioManifest,
  fileExists: (file: string) => boolean = () => true,
): string[] {
  const problems: string[] = [];
  if (!manifest.voiceRule?.trim()) problems.push("voiceRule is required");
  if (!Array.isArray(manifest.sources) || manifest.sources.length < 1) {
    problems.push("expected at least one voice source");
  }
  if (!Array.isArray(manifest.items)) {
    problems.push("items must be a list");
    return problems;
  }

  const sourceIds = new Set<string>();
  for (const source of manifest.sources ?? []) {
    if (sourceIds.has(source.id)) problems.push(`duplicate source ${source.id}`);
    sourceIds.add(source.id);
    for (const field of ["name", "sourceUrl", "license", "method", "notes"] as const) {
      if (!String(source[field] ?? "").trim()) problems.push(`${source.id} is missing ${field}`);
    }
    if (!/^https:\/\//.test(source.sourceUrl ?? "")) {
      problems.push(`${source.id} sourceUrl must be https`);
    }
    if (source.appStoreSafe !== true) {
      problems.push(`${source.id} must be appStoreSafe`);
    }
    const license = String(source.license ?? "").trim().toLowerCase();
    if (!PERMISSIVE_LICENSES.has(license)) {
      problems.push(`${source.id} license must be a permissive open license`);
    }
  }

  const byId = new Map<string, StarterItem>();
  const seenDevanagari = new Set<string>();
  for (const item of manifest.items) {
    if (byId.has(item.id)) problems.push(`duplicate item id ${item.id}`);
    byId.set(item.id, item);
    seenDevanagari.add(item.devanagari);
    if (!item.iast?.trim()) problems.push(`${item.id} is missing IAST`);
    if (!CATEGORIES.has(item.category)) problems.push(`${item.id} has an unknown category`);
    if (item.category === "word" && !item.gloss?.trim()) {
      problems.push(`${item.id} is a word and needs a plain-English gloss`);
    }
    if (item.category !== "word" && item.gloss) {
      problems.push(`${item.id} is not a word and must not have a gloss`);
    }
  }

  if (manifest.items.length !== REQUIRED_STARTER.length) {
    problems.push(`expected ${REQUIRED_STARTER.length} starter items`);
  }
  REQUIRED_STARTER.forEach((required, index) => {
    const item = manifest.items[index];
    if (!item || item.id !== required.id || item.devanagari !== required.devanagari || item.category !== required.category) {
      problems.push(`item ${index + 1} must be ${required.devanagari} (${required.id})`);
    }
    if (!seenDevanagari.has(required.devanagari)) {
      problems.push(`missing starter form ${required.devanagari}`);
    }
  });

  for (const item of manifest.items) {
    for (const exampleId of item.exampleItemIds ?? []) {
      if (!byId.has(exampleId)) problems.push(`${item.id} example ${exampleId} is not in the pack`);
    }
    const isGap = item.id === SHORT_A_GAP_ID;
    if (item.unavailableReason?.trim()) {
      if (!isGap) problems.push(`${item.id} cannot be an audio gap`);
      if (item.file) problems.push(`${item.id} is a gap and must not have a file`);
      continue;
    }
    if (isGap) {
      problems.push(`${SHORT_A_GAP_ID} must record why the isolated vowel has no clip`);
      continue;
    }
    if (!item.sourceId || !sourceIds.has(item.sourceId)) {
      problems.push(`${item.id} must name a declared voice source`);
    }
    if (!item.file?.trim()) {
      problems.push(`${item.id} is missing its audio file`);
      continue;
    }
    if (!item.file.startsWith("starter/") || !item.file.endsWith(".mp3")) {
      problems.push(`${item.id} file must be a starter mp3`);
    }
    if (!fileExists(item.file)) problems.push(`${item.id} file is not on disk`);
  }

  const shortA = byId.get(SHORT_A_GAP_ID);
  const examples = new Set(shortA?.exampleItemIds ?? []);
  for (const wordId of ["kamala", "vana", "jala", "gaja", "pada"]) {
    if (!examples.has(wordId)) problems.push(`isolated अ must point at example word ${wordId}`);
  }

  return problems;
}

export function parseStarterAudioManifest(data: unknown): StarterAudioManifest {
  const manifest = data as StarterAudioManifest;
  const problems = validateStarterAudioManifest(manifest);
  if (problems.length > 0) {
    throw new Error(`Invalid starter audio manifest:\n${problems.join("\n")}`);
  }
  return manifest;
}

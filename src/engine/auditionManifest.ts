export interface TeacherRef {
  label: string;
  url: string;
}

export interface LitmusItem {
  id: string;
  devanagari: string;
  iast: string;
  gloss: string | null;
  category: "tricky-phoneme" | "baseline-letter" | "starter-word";
  listenFor: string;
  teacherRefs: TeacherRef[];
}

export interface AudioCandidate {
  id: string;
  name: string;
  sourceUrl: string;
  license: string;
  appStoreSafe: boolean;
  method: string;
  notes: string;
}

export interface AudioClip {
  itemId: string;
  candidateId: string;
  status: "available" | "unavailable";
  file?: string;
  reason?: string;
  notes?: string;
}

export interface AuditionManifest {
  items: LitmusItem[];
  candidates: AudioCandidate[];
  clips: AudioClip[];
}

export const REQUIRED_DEVANAGARI = ["ऋ", "ॠ", "ऌ", "ङ", "ज्ञ", "अः", "अ", "क", "म", "कमल", "देव", "योग"] as const;

const CATEGORIES = new Set(["tricky-phoneme", "baseline-letter", "starter-word"]);

export function clipKey(candidateId: string, itemId: string): string {
  return `${candidateId}:${itemId}`;
}

export function findClip(manifest: AuditionManifest, candidateId: string, itemId: string): AudioClip | undefined {
  return manifest.clips.find((clip) => clip.candidateId === candidateId && clip.itemId === itemId);
}

export function clipPublicUrl(clip: AudioClip): string | null {
  if (clip.status !== "available" || !clip.file) return null;
  return `/audio/${clip.file}`;
}

export function validateAuditionManifest(manifest: AuditionManifest): string[] {
  const problems: string[] = [];
  if (!Array.isArray(manifest.items) || manifest.items.length < 12) {
    problems.push("expected at least 12 litmus items");
  }
  if (!Array.isArray(manifest.candidates) || manifest.candidates.length < 2) {
    problems.push("expected at least 2 candidate pipelines");
  }

  const itemIds = new Set<string>();
  const seenDevanagari = new Set<string>();
  for (const item of manifest.items ?? []) {
    if (itemIds.has(item.id)) problems.push(`duplicate item id ${item.id}`);
    itemIds.add(item.id);
    seenDevanagari.add(item.devanagari);
    if (!item.iast?.trim()) problems.push(`${item.id} is missing IAST`);
    if (!item.listenFor?.trim()) problems.push(`${item.id} is missing a listening cue`);
    if (!CATEGORIES.has(item.category)) problems.push(`${item.id} has an unknown category`);
    if (item.category === "starter-word" && !item.gloss?.trim()) {
      problems.push(`${item.id} is a word and needs a plain-English gloss`);
    }
    if (!item.teacherRefs?.length) problems.push(`${item.id} needs a teacher reference`);
    for (const ref of item.teacherRefs ?? []) {
      if (!/^https:\/\//.test(ref.url)) problems.push(`${item.id} teacher link must be https`);
      if (!ref.label?.trim()) problems.push(`${item.id} teacher link needs a label`);
    }
  }

  for (const text of REQUIRED_DEVANAGARI) {
    if (!seenDevanagari.has(text)) problems.push(`missing litmus form ${text}`);
  }

  const candidateIds = new Set<string>();
  for (const candidate of manifest.candidates ?? []) {
    if (candidateIds.has(candidate.id)) problems.push(`duplicate candidate ${candidate.id}`);
    candidateIds.add(candidate.id);
    for (const field of ["name", "sourceUrl", "license", "method", "notes"] as const) {
      if (!String(candidate[field] ?? "").trim()) problems.push(`${candidate.id} is missing ${field}`);
    }
    if (!/^https:\/\//.test(candidate.sourceUrl ?? "")) {
      problems.push(`${candidate.id} sourceUrl must be https`);
    }
    if (typeof candidate.appStoreSafe !== "boolean") {
      problems.push(`${candidate.id} must set appStoreSafe`);
    }
  }

  const clipIds = new Set<string>();
  for (const item of manifest.items ?? []) {
    for (const candidate of manifest.candidates ?? []) {
      const matches = (manifest.clips ?? []).filter(
        (clip) => clip.itemId === item.id && clip.candidateId === candidate.id,
      );
      if (matches.length !== 1) {
        problems.push(`${candidate.id}/${item.id} should have exactly one clip entry`);
      }
    }
  }

  for (const clip of manifest.clips ?? []) {
    const key = clipKey(clip.candidateId, clip.itemId);
    if (clipIds.has(key)) problems.push(`duplicate clip ${key}`);
    clipIds.add(key);
    if (!itemIds.has(clip.itemId)) problems.push(`clip item ${clip.itemId} is not in the litmus set`);
    if (!candidateIds.has(clip.candidateId)) problems.push(`clip candidate ${clip.candidateId} is unknown`);
    if (clip.status === "available") {
      if (!clip.file?.trim()) problems.push(`${key} is available but has no file`);
    } else if (clip.status === "unavailable") {
      if (!clip.reason?.trim()) problems.push(`${key} is unavailable but has no reason`);
    } else {
      problems.push(`${key} has an unknown status`);
    }
  }

  return problems;
}

export function parseAuditionManifest(data: unknown): AuditionManifest {
  const manifest = data as AuditionManifest;
  const problems = validateAuditionManifest(manifest);
  if (problems.length > 0) {
    throw new Error(`Invalid audition manifest:\n${problems.join("\n")}`);
  }
  return manifest;
}

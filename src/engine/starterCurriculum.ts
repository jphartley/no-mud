import {
  REQUIRED_STARTER,
  parseStarterAudioManifest,
  type StarterAudioManifest,
  type StarterCategory,
} from "./starterAudioManifest";

export type SymbolCategory = Exclude<StarterCategory, "word">;

export interface SymbolEntity {
  id: string;
  devanagari: string;
  iast: string;
  category: SymbolCategory;
  soundCue: string;
  mouthNote?: string;
  audioItemId: string;
}

export interface Syllable {
  devanagari: string;
  iast: string;
  symbolIds: string[];
  tip?: string;
}

export interface WordEntity {
  id: string;
  devanagari: string;
  iast: string;
  gloss: string;
  audioItemId: string;
  lotusMilestone?: boolean;
  syllables: Syllable[];
}

export interface ConceptCard {
  type: "concept";
  id: string;
  title: string;
  body: string;
}

export interface SymbolCard {
  type: "symbol";
  symbolId: string;
}

export interface WordCard {
  type: "word";
  wordId: string;
}

export type LessonCard = ConceptCard | SymbolCard | WordCard;

export interface LessonFile {
  id: string;
  title: string;
  completionNote: string;
  cards: LessonCard[];
}

export interface TrackLessonRef {
  id: string;
  title: string;
  file: string;
}

export interface Track {
  id: string;
  title: string;
  lessons: TrackLessonRef[];
}

export interface TrackIndex {
  tracks: Track[];
}

export interface CurriculumBundle {
  symbols: unknown;
  words: unknown;
  tracks: unknown;
  lessons: unknown[];
  audio: unknown;
}

export interface StarterCurriculum {
  symbols: SymbolEntity[];
  words: WordEntity[];
  tracks: TrackIndex;
  lessons: LessonFile[];
  audio: StarterAudioManifest;
}

export interface LessonListItem {
  id: string;
  title: string;
  number: number;
  previews: { devanagari: string; lotusMilestone: boolean }[];
  completed: boolean;
  recommended: boolean;
}

const LESSON_IDS = ["starter-01", "starter-02", "starter-03", "starter-04", "starter-05", "starter-06"] as const;
const SYMBOL_CATEGORIES = new Set<SymbolCategory>(["vowel", "consonant", "matra"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateStarterCurriculum(bundle: CurriculumBundle): string[] {
  const problems: string[] = [];

  let audio: StarterAudioManifest;
  try {
    audio = parseStarterAudioManifest(bundle.audio);
  } catch (error) {
    problems.push(error instanceof Error ? error.message : "Invalid starter audio manifest");
    return problems;
  }
  const audioById = new Map(audio.items.map((item) => [item.id, item]));

  const symbolFile = bundle.symbols;
  const symbols = isRecord(symbolFile) && Array.isArray(symbolFile.symbols) ? symbolFile.symbols : null;
  if (!symbols) {
    problems.push("symbols.json must contain a symbols list");
    return problems;
  }

  const wordFile = bundle.words;
  const words = isRecord(wordFile) && Array.isArray(wordFile.words) ? wordFile.words : null;
  if (!words) {
    problems.push("starter-words.json must contain a words list");
    return problems;
  }

  const trackFile = bundle.tracks;
  const tracks = isRecord(trackFile) && Array.isArray(trackFile.tracks) ? trackFile.tracks : null;
  if (!tracks) {
    problems.push("tracks.json must contain a tracks list");
    return problems;
  }

  const parsedSymbols: SymbolEntity[] = [];
  const seenSymbolIds = new Set<string>();
  for (const entry of symbols) {
    if (!isRecord(entry)) {
      problems.push("a symbol entry is not an object");
      continue;
    }
    const id = text(entry.id);
    const category = text(entry.category);
    if (!id) problems.push("a symbol is missing id");
    if (seenSymbolIds.has(id)) problems.push(`duplicate symbol ${id}`);
    seenSymbolIds.add(id);
    if (!SYMBOL_CATEGORIES.has(category as SymbolCategory)) {
      problems.push(`${id || "symbol"} has an unknown category`);
    }
    for (const field of ["devanagari", "iast", "soundCue", "audioItemId"] as const) {
      if (!text(entry[field])) problems.push(`${id || "symbol"} is missing ${field}`);
    }
    if (entry.mouthNote !== undefined && !text(entry.mouthNote)) {
      problems.push(`${id} has an empty mouthNote`);
    }
    const audioItemId = text(entry.audioItemId);
    if (audioItemId && audioItemId !== id) problems.push(`${id} audioItemId must match its id`);
    const audioItem = audioById.get(audioItemId);
    if (!audioItem) {
      problems.push(`${id} audioItemId does not resolve in the starter audio manifest`);
    } else if (audioItem.category === "word") {
      problems.push(`${id} must link to a symbol, not a word`);
    } else {
      if (audioItem.devanagari !== text(entry.devanagari)) problems.push(`${id} devanagari does not match the audio manifest`);
      if (audioItem.iast !== text(entry.iast)) problems.push(`${id} iast does not match the audio manifest`);
      if (audioItem.category !== category) problems.push(`${id} category does not match the audio manifest`);
    }
    parsedSymbols.push({
      id,
      devanagari: text(entry.devanagari),
      iast: text(entry.iast),
      category: category as SymbolCategory,
      soundCue: text(entry.soundCue),
      mouthNote: text(entry.mouthNote) || undefined,
      audioItemId,
    });
  }

  const parsedWords: WordEntity[] = [];
  const seenWordIds = new Set<string>();
  for (const entry of words) {
    if (!isRecord(entry)) {
      problems.push("a word entry is not an object");
      continue;
    }
    const id = text(entry.id);
    if (!id) problems.push("a word is missing id");
    if (seenWordIds.has(id)) problems.push(`duplicate word ${id}`);
    seenWordIds.add(id);
    for (const field of ["devanagari", "iast", "gloss", "audioItemId"] as const) {
      if (!text(entry[field])) problems.push(`${id || "word"} is missing ${field}`);
    }
    if (entry.lotusMilestone !== undefined && typeof entry.lotusMilestone !== "boolean") {
      problems.push(`${id} lotusMilestone must be a boolean`);
    }
    const audioItemId = text(entry.audioItemId);
    if (audioItemId && audioItemId !== id) problems.push(`${id} audioItemId must match its id`);
    const audioItem = audioById.get(audioItemId);
    if (!audioItem) {
      problems.push(`${id} audioItemId does not resolve in the starter audio manifest`);
    } else if (audioItem.category !== "word") {
      problems.push(`${id} must link to a word in the audio manifest`);
    } else {
      if (audioItem.devanagari !== text(entry.devanagari)) problems.push(`${id} devanagari does not match the audio manifest`);
      if (audioItem.iast !== text(entry.iast)) problems.push(`${id} iast does not match the audio manifest`);
      if (audioItem.gloss !== text(entry.gloss)) problems.push(`${id} gloss does not match the audio manifest`);
    }
    if (!Array.isArray(entry.syllables) || entry.syllables.length === 0) {
      problems.push(`${id} needs an explicit akṣara breakdown`);
      continue;
    }
    const syllables: Syllable[] = [];
    for (const syllable of entry.syllables) {
      if (!isRecord(syllable)) {
        problems.push(`${id} has a syllable that is not an object`);
        continue;
      }
      const symbolIds = Array.isArray(syllable.symbolIds)
        ? syllable.symbolIds.filter((symbolId): symbolId is string => typeof symbolId === "string" && symbolId.trim() !== "")
        : [];
      if (!text(syllable.devanagari) || !text(syllable.iast) || symbolIds.length === 0) {
        problems.push(`${id} has a syllable missing devanagari, iast, or symbolIds`);
      }
      if (syllable.tip !== undefined && !text(syllable.tip)) problems.push(`${id} has an empty syllable tip`);
      for (const symbolId of symbolIds) {
        if (!seenSymbolIds.has(symbolId)) problems.push(`${id} syllable uses unknown symbol ${symbolId}`);
      }
      syllables.push({
        devanagari: text(syllable.devanagari),
        iast: text(syllable.iast),
        symbolIds,
        tip: text(syllable.tip) || undefined,
      });
    }
    const joinedDevanagari = syllables.map((syllable) => syllable.devanagari).join("");
    const joinedIast = syllables.map((syllable) => syllable.iast).join("");
    if (joinedDevanagari !== text(entry.devanagari)) {
      problems.push(`${id} syllables do not join to ${text(entry.devanagari)}`);
    }
    if (joinedIast !== text(entry.iast)) {
      problems.push(`${id} syllable sounds do not join to ${text(entry.iast)}`);
    }
    parsedWords.push({
      id,
      devanagari: text(entry.devanagari),
      iast: text(entry.iast),
      gloss: text(entry.gloss),
      audioItemId,
      lotusMilestone: entry.lotusMilestone === true,
      syllables,
    });
  }

  const covered = new Set<string>([
    ...parsedSymbols.map((symbol) => symbol.audioItemId),
    ...parsedWords.map((word) => word.audioItemId),
  ]);
  if (parsedSymbols.length + parsedWords.length !== REQUIRED_STARTER.length || covered.size !== REQUIRED_STARTER.length) {
    problems.push(`expected all ${REQUIRED_STARTER.length} starter items to be covered exactly once`);
  }
  for (const required of REQUIRED_STARTER) {
    if (!covered.has(required.id)) problems.push(`starter item ${required.id} is not covered`);
  }
  const overlap = parsedSymbols.filter((symbol) => seenWordIds.has(symbol.id));
  if (overlap.length > 0) problems.push("a symbol id collides with a word id");

  const milestones = parsedWords.filter((word) => word.lotusMilestone);
  if (milestones.length !== 1 || milestones[0]?.id !== "kamala") {
    problems.push("कमल (kamala) must be the only lotus milestone");
  }
  const guru = parsedWords.find((word) => word.id === "guru");
  const guruHook = guru?.syllables.find((syllable) => syllable.devanagari === "रु");
  if (!guruHook?.tip?.includes("र + ु") || !guruHook.tip.includes("right")) {
    problems.push("गुरु must explain that र + ु = रु hooks on the right side");
  }

  if (tracks.length !== 1) problems.push("expected one starter track");
  const track = isRecord(tracks[0]) ? tracks[0] : null;
  const trackLessons = track && Array.isArray(track.lessons) ? track.lessons : null;
  if (!track || text(track.id) !== "starter" || !trackLessons) {
    problems.push("the starter track is missing");
    return problems;
  }
  if (trackLessons.length !== LESSON_IDS.length) problems.push("expected 6 starter lessons");

  if (!Array.isArray(bundle.lessons) || bundle.lessons.length !== trackLessons.length) {
    problems.push("lesson files must match the track index");
    return problems;
  }

  const taught = new Set<string>();
  const usedSymbols = new Set<string>();
  const usedWords = new Set<string>();
  const wordsById = new Map(parsedWords.map((word) => [word.id, word]));

  trackLessons.forEach((ref, index) => {
    if (!isRecord(ref)) {
      problems.push(`track lesson ${index + 1} is not an object`);
      return;
    }
    const expectedId = LESSON_IDS[index];
    const lesson = bundle.lessons[index];
    if (!isRecord(lesson)) {
      problems.push(`${expectedId} is not an object`);
      return;
    }
    const id = text(lesson.id);
    if (id !== expectedId || text(ref.id) !== expectedId) {
      problems.push(`lesson ${index + 1} must be ${expectedId}`);
    }
    if (text(ref.file) !== `curriculum/lessons/${expectedId}.json`) {
      problems.push(`${expectedId} has the wrong track file path`);
    }
    if (!text(lesson.title) || text(lesson.title) !== text(ref.title)) {
      problems.push(`${expectedId} title must match the track index`);
    }
    if (!text(lesson.completionNote)) problems.push(`${expectedId} is missing a completion note`);
    if (!Array.isArray(lesson.cards) || lesson.cards.length === 0) {
      problems.push(`${expectedId} needs cards`);
      return;
    }

    for (const card of lesson.cards) {
      if (!isRecord(card)) {
        problems.push(`${id} has a card that is not an object`);
        continue;
      }
      if (card.type === "concept") {
        if (!text(card.id) || !text(card.title) || !text(card.body)) {
          problems.push(`${id} has a concept card missing id, title, or body`);
        }
      } else if (card.type === "symbol") {
        const symbolId = text(card.symbolId);
        if (!seenSymbolIds.has(symbolId)) problems.push(`${id} names unknown symbol ${symbolId}`);
        if (usedSymbols.has(symbolId)) problems.push(`${symbolId} is introduced more than once`);
        usedSymbols.add(symbolId);
        taught.add(symbolId);
      } else if (card.type === "word") {
        const wordId = text(card.wordId);
        const word = wordsById.get(wordId);
        if (!word) problems.push(`${id} names unknown word ${wordId}`);
        if (usedWords.has(wordId)) problems.push(`${wordId} is unlocked more than once`);
        usedWords.add(wordId);
        if (word) {
          for (const syllable of word.syllables) {
            for (const symbolId of syllable.symbolIds) {
              if (!taught.has(symbolId)) {
                problems.push(`${id} word ${wordId} uses ${symbolId} before it is introduced`);
              }
            }
          }
        }
      } else {
        problems.push(`${id} has an unknown card type`);
      }
    }
  });

  for (const symbol of parsedSymbols) {
    if (!usedSymbols.has(symbol.id)) problems.push(`symbol ${symbol.id} is never taught`);
  }
  for (const word of parsedWords) {
    if (!usedWords.has(word.id)) problems.push(`word ${word.id} is never unlocked`);
  }

  return problems;
}

export function parseStarterCurriculum(bundle: CurriculumBundle): StarterCurriculum {
  const problems = validateStarterCurriculum(bundle);
  if (problems.length > 0) {
    throw new Error(`Invalid starter curriculum:\n${problems.join("\n")}`);
  }
  const audio = parseStarterAudioManifest(bundle.audio);
  const symbols = (bundle.symbols as { symbols: SymbolEntity[] }).symbols.map((symbol) => ({
    ...symbol,
    mouthNote: symbol.mouthNote?.trim() || undefined,
  }));
  const words = (bundle.words as { words: WordEntity[] }).words.map((word) => ({
    ...word,
    lotusMilestone: word.lotusMilestone === true,
  }));
  const tracks = bundle.tracks as TrackIndex;
  const lessons = bundle.lessons as LessonFile[];
  return { symbols, words, tracks, lessons, audio };
}

export function wordsInLesson(curriculum: StarterCurriculum, lessonId: string): WordEntity[] {
  const lesson = curriculum.lessons.find((entry) => entry.id === lessonId);
  if (!lesson) return [];
  const byId = new Map(curriculum.words.map((word) => [word.id, word]));
  return lesson.cards
    .filter((card): card is WordCard => card.type === "word")
    .map((card) => byId.get(card.wordId))
    .filter((word): word is WordEntity => Boolean(word));
}

export function unlockedWords(curriculum: StarterCurriculum, completedLessonIds: readonly string[]): WordEntity[] {
  const done = new Set(completedLessonIds);
  const seen = new Set<string>();
  const words: WordEntity[] = [];
  for (const lesson of curriculum.lessons) {
    if (!done.has(lesson.id)) continue;
    for (const word of wordsInLesson(curriculum, lesson.id)) {
      if (seen.has(word.id)) continue;
      seen.add(word.id);
      words.push(word);
    }
  }
  return words;
}

export async function fetchStarterCurriculum(fetchImpl: typeof fetch = fetch): Promise<StarterCurriculum> {
  async function load(url: string): Promise<unknown> {
    const response = await fetchImpl(url);
    if (!response.ok) throw new Error(`Could not read ${url} (HTTP ${response.status}).`);
    return response.json() as Promise<unknown>;
  }

  const [symbols, words, tracks, audio] = await Promise.all([
    load("/curriculum/symbols.json"),
    load("/texts/starter-words.json"),
    load("/curriculum/tracks.json"),
    load("/audio/starter-manifest.json"),
  ]);
  const index = tracks as TrackIndex;
  const lessons = await Promise.all(
    index.tracks.flatMap((track) => track.lessons).map((lesson) => load(`/${lesson.file}`)),
  );
  return parseStarterCurriculum({ symbols, words, tracks, lessons, audio });
}

export function lessonListItems(curriculum: StarterCurriculum, completedLessonIds: readonly string[]): LessonListItem[] {
  const done = new Set(completedLessonIds);
  const recommendedId = curriculum.lessons.find((lesson) => !done.has(lesson.id))?.id ?? null;
  return curriculum.lessons.map((lesson, index) => ({
    id: lesson.id,
    title: lesson.title,
    number: index + 1,
    previews: wordsInLesson(curriculum, lesson.id).map((word) => ({
      devanagari: word.devanagari,
      lotusMilestone: word.lotusMilestone === true,
    })),
    completed: done.has(lesson.id),
    recommended: lesson.id === recommendedId,
  }));
}

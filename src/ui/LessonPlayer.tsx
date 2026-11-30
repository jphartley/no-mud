import { useEffect, useMemo, useRef, useState } from "react";
import {
  CancelledPlaybackError,
  createAudioPlayer,
  MissingClipError,
  type AudioPlayer,
} from "../engine/audioPlayer";
import { SHORT_A_GAP_ID, starterClipKey, starterPublicUrl } from "../engine/starterAudioManifest";
import type { LessonFile, StarterCurriculum, SymbolEntity, WordEntity } from "../engine/starterCurriculum";
import { LotusMark } from "./LotusMark";

type Step =
  | { kind: "concept"; title: string; body: string }
  | { kind: "symbol"; symbol: SymbolEntity }
  | { kind: "word"; word: WordEntity }
  | { kind: "summary"; note: string };

export function LessonPlayer({
  lesson,
  curriculum,
  onExit,
  onComplete,
  player,
}: {
  lesson: LessonFile;
  curriculum: StarterCurriculum;
  onExit: () => void;
  onComplete: (lessonId: string) => void;
  player?: AudioPlayer;
}) {
  const symbols = useMemo(() => new Map(curriculum.symbols.map((symbol) => [symbol.id, symbol])), [curriculum.symbols]);
  const words = useMemo(() => new Map(curriculum.words.map((word) => [word.id, word])), [curriculum.words]);
  const steps = useMemo(() => buildSteps(lesson, symbols, words), [lesson, symbols, words]);
  const [index, setIndex] = useState(0);
  const [peeked, setPeeked] = useState<ReadonlySet<number>>(new Set());
  const [revealed, setRevealed] = useState(false);
  const completedFor = useRef<string | null>(null);
  const engine = usePlayer(curriculum, player);
  const step = steps[index] ?? steps[0];

  useEffect(() => {
    engine.stop();
  }, [engine, index]);

  useEffect(() => () => engine.stop(), [engine]);

  useEffect(() => {
    if (step?.kind !== "summary" || completedFor.current === lesson.id) return;
    completedFor.current = lesson.id;
    onComplete(lesson.id);
  }, [lesson.id, onComplete, step]);

  function leave() {
    engine.stop();
    onExit();
  }

  function continueToNext() {
    setPeeked(new Set());
    setRevealed(false);
    setIndex((current) => Math.min(steps.length - 1, current + 1));
  }

  function play(itemId: string) {
    void engine.play(starterClipKey(itemId)).catch((error: unknown) => {
      if (error instanceof CancelledPlaybackError || error instanceof MissingClipError) return;
    });
  }

  return (
    <div className="app-shell">
      <header className="lesson-top">
        <button type="button" onClick={leave}>
          Back
        </button>
        <h1>{lesson.title}</h1>
        <p className="step-count">
          {index + 1} of {steps.length}
        </p>
      </header>
      <div className="app-main">
        {step?.kind === "concept" ? <ConceptStep title={step.title} body={step.body} /> : null}
        {step?.kind === "symbol" ? (
          <SymbolStep symbol={step.symbol} curriculum={curriculum} onPlay={play} />
        ) : null}
        {step?.kind === "word" ? (
          <WordStep
            word={step.word}
            peeked={peeked}
            revealed={revealed}
            onPeek={(syllableIndex) => {
              setPeeked((current) => {
                const next = new Set(current);
                next.add(syllableIndex);
                return next;
              });
            }}
            onReveal={() => {
              setRevealed(true);
              play(step.word.audioItemId);
            }}
          />
        ) : null}
        {step?.kind === "summary" ? <SummaryStep note={step.note} /> : null}
      </div>
      <footer className="lesson-footer">
        {step?.kind === "summary" ? (
          <button type="button" onClick={leave}>
            Done
          </button>
        ) : (
          <button type="button" onClick={continueToNext}>
            Continue
          </button>
        )}
      </footer>
    </div>
  );
}

function ConceptStep({ title, body }: { title: string; body: string }) {
  return (
    <article className="study-card">
      <h2>{title}</h2>
      <p>{body}</p>
    </article>
  );
}

function SymbolStep({
  symbol,
  curriculum,
  onPlay,
}: {
  symbol: SymbolEntity;
  curriculum: StarterCurriculum;
  onPlay: (itemId: string) => void;
}) {
  const examples =
    symbol.id === SHORT_A_GAP_ID
      ? (curriculum.audio.items.find((item) => item.id === SHORT_A_GAP_ID)?.exampleItemIds ?? [])
          .map((id) => curriculum.words.find((word) => word.id === id))
          .filter((word): word is WordEntity => Boolean(word))
      : [];

  return (
    <article className="study-card">
      <p className="hero-glyph" lang="sa">
        {symbol.devanagari}
      </p>
      <p className="iast">{symbol.iast}</p>
      <p className="sound-cue">{symbol.soundCue}</p>
      {symbol.mouthNote ? <p className="mouth-note">{symbol.mouthNote}</p> : null}
      {symbol.id === SHORT_A_GAP_ID ? (
        <div className="example-row">
          {examples.map((word) => (
            <button key={word.id} type="button" onClick={() => onPlay(word.audioItemId)}>
              Play {word.devanagari}
            </button>
          ))}
        </div>
      ) : (
        <div className="play-row">
          <button type="button" onClick={() => onPlay(symbol.audioItemId)}>
            Play {symbol.devanagari}
          </button>
        </div>
      )}
    </article>
  );
}

function WordStep({
  word,
  peeked,
  revealed,
  onPeek,
  onReveal,
}: {
  word: WordEntity;
  peeked: ReadonlySet<number>;
  revealed: boolean;
  onPeek: (index: number) => void;
  onReveal: () => void;
}) {
  return (
    <article className="study-card">
      {word.lotusMilestone ? (
        <p className="milestone">
          <LotusMark className="lotus-mark" />
          Lotus milestone
        </p>
      ) : null}
      <div className="syllable-row">
        {word.syllables.map((syllable, syllableIndex) => {
          const open = revealed || peeked.has(syllableIndex);
          return (
            <button
              key={`${syllable.devanagari}-${syllableIndex}`}
              type="button"
              aria-label={open ? `${syllable.devanagari}, ${syllable.iast}` : syllable.devanagari}
              onClick={() => onPeek(syllableIndex)}
            >
              <span className="deva" lang="sa">
                {syllable.devanagari}
              </span>
              {open ? <span className="iast">{syllable.iast}</span> : <span className="peek-hint">tap</span>}
            </button>
          );
        })}
      </div>
      {revealed ? (
        <>
          <p className="iast">{word.iast}</p>
          <p className="gloss">{word.gloss}</p>
          {word.syllables
            .filter((syllable) => syllable.tip)
            .map((syllable) => (
              <p key={syllable.tip} className="mouth-note">
                {syllable.tip}
              </p>
            ))}
        </>
      ) : (
        <p className="mouth-note">The spelling and meaning stay hidden until you peek or reveal.</p>
      )}
      <div className="play-row">
        <button type="button" onClick={onReveal}>
          Reveal & Hear
        </button>
      </div>
    </article>
  );
}

function SummaryStep({ note }: { note: string }) {
  return (
    <article className="study-card">
      <p className="milestone">
        <LotusMark className="lotus-mark" />
        Lesson complete
      </p>
      <h2>You can read these words</h2>
      <p>{note}</p>
    </article>
  );
}

function buildSteps(lesson: LessonFile, symbols: Map<string, SymbolEntity>, words: Map<string, WordEntity>): Step[] {
  const steps: Step[] = [];
  for (const card of lesson.cards) {
    if (card.type === "concept") steps.push({ kind: "concept", title: card.title, body: card.body });
    if (card.type === "symbol") {
      const symbol = symbols.get(card.symbolId);
      if (symbol) steps.push({ kind: "symbol", symbol });
    }
    if (card.type === "word") {
      const word = words.get(card.wordId);
      if (word) steps.push({ kind: "word", word });
    }
  }
  steps.push({ kind: "summary", note: lesson.completionNote });
  return steps;
}

function usePlayer(curriculum: StarterCurriculum, player?: AudioPlayer): AudioPlayer {
  const owned = useRef<AudioPlayer | null>(null);
  if (!player && !owned.current) {
    owned.current = createAudioPlayer({
      resolveUrl: (key) => {
        if (!key.startsWith("starter:")) return null;
        const item = curriculum.audio.items.find((entry) => entry.id === key.slice("starter:".length));
        return item ? starterPublicUrl(item) : null;
      },
    });
  }
  return player ?? owned.current!;
}

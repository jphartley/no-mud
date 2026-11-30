import { useEffect, useRef, useState } from "react";
import {
  CancelledPlaybackError,
  createAudioPlayer,
  MissingClipError,
  type AudioPlayer,
} from "../engine/audioPlayer";
import { SHORT_A_GAP_ID, starterClipKey, starterPublicUrl } from "../engine/starterAudioManifest";
import type { StarterCurriculum, SymbolEntity, WordEntity } from "../engine/starterCurriculum";

export function ReferenceView({
  curriculum,
  player,
}: {
  curriculum: StarterCurriculum;
  player?: AudioPlayer;
}) {
  const engine = usePlayer(curriculum, player);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const selectedWord = curriculum.words.find((word) => word.id === selectedWordId) ?? null;
  const examples = exampleWords(curriculum);

  useEffect(() => () => engine.stop(), [engine]);

  function play(itemId: string) {
    void engine.play(starterClipKey(itemId)).catch((error: unknown) => {
      if (error instanceof CancelledPlaybackError || error instanceof MissingClipError) return;
    });
  }

  const vowels = curriculum.symbols.filter((symbol) => symbol.category === "vowel" && symbol.id !== SHORT_A_GAP_ID);
  const consonants = curriculum.symbols.filter((symbol) => symbol.category === "consonant");
  const matras = curriculum.symbols.filter((symbol) => symbol.category === "matra");
  const shortA = curriculum.symbols.find((symbol) => symbol.id === SHORT_A_GAP_ID);

  return (
    <div>
      <p className="intro">Tap a letter or word to hear it. A new tap stops whatever is already playing.</p>
      <section className="reference-section" aria-labelledby="vowels-heading">
        <h2 id="vowels-heading">Vowels</h2>
        {shortA ? (
          <div className="gap-card">
            <p className="deva hero-glyph" lang="sa">
              {shortA.devanagari}
            </p>
            <p className="iast">{shortA.iast}</p>
            <p>{shortA.soundCue}</p>
            <div className="example-row">
              {examples.map((word) => (
                <button key={word.id} type="button" onClick={() => play(word.audioItemId)}>
                  Play {word.devanagari}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        <div className="tile-grid">
          {vowels.map((symbol) => (
            <SymbolButton key={symbol.id} symbol={symbol} onPlay={play} />
          ))}
        </div>
      </section>
      <section className="reference-section" aria-labelledby="consonants-heading">
        <h2 id="consonants-heading">Consonants</h2>
        <div className="tile-grid">
          {consonants.map((symbol) => (
            <SymbolButton key={symbol.id} symbol={symbol} onPlay={play} />
          ))}
        </div>
      </section>
      <section className="reference-section" aria-labelledby="matras-heading">
        <h2 id="matras-heading">Mātrās (attached vowel marks)</h2>
        <div className="tile-grid">
          {matras.map((symbol) => (
            <SymbolButton key={symbol.id} symbol={symbol} onPlay={play} />
          ))}
        </div>
      </section>
      <section className="reference-section" aria-labelledby="words-heading">
        <h2 id="words-heading">Starter words</h2>
        <div className="tile-grid word-grid">
          {curriculum.words.map((word) => (
            <button
              key={word.id}
              type="button"
              aria-label={`${word.devanagari} ${word.iast}`}
              aria-pressed={selectedWordId === word.id}
              onClick={() => {
                setSelectedWordId(word.id);
                play(word.audioItemId);
              }}
            >
              <span className="deva" lang="sa">
                {word.devanagari}
              </span>
              <span className="iast">{word.iast}</span>
            </button>
          ))}
        </div>
        {selectedWord ? (
          <div className="breakdown" aria-label="Syllable breakdown">
            <p className="gloss">{selectedWord.gloss}</p>
            <ol>
              {selectedWord.syllables.map((syllable) => (
                <li key={`${selectedWord.id}-${syllable.devanagari}`}>
                  <span className="deva" lang="sa">
                    {syllable.devanagari}
                  </span>{" "}
                  <span className="iast">{syllable.iast}</span>
                  {syllable.tip ? <span> {syllable.tip}</span> : null}
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </section>
    </div>
  );
}

function SymbolButton({ symbol, onPlay }: { symbol: SymbolEntity; onPlay: (itemId: string) => void }) {
  return (
    <button type="button" aria-label={`${symbol.devanagari} ${symbol.iast}`} onClick={() => onPlay(symbol.audioItemId)}>
      <span className="deva" lang="sa">
        {symbol.devanagari}
      </span>
      <span className="iast">{symbol.iast}</span>
    </button>
  );
}

function exampleWords(curriculum: StarterCurriculum): WordEntity[] {
  const ids = curriculum.audio.items.find((item) => item.id === SHORT_A_GAP_ID)?.exampleItemIds ?? [];
  return ids
    .map((id) => curriculum.words.find((word) => word.id === id))
    .filter((word): word is WordEntity => Boolean(word));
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

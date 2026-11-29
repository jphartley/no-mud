import { useRef, useState } from "react";
import {
  CancelledPlaybackError,
  createAudioPlayer,
  type AudioPlayer,
} from "../engine/audioPlayer";
import {
  clipKey,
  clipPublicUrl,
  findClip,
  type AudioCandidate,
  type AuditionManifest,
  type LitmusItem,
} from "../engine/auditionManifest";
import {
  starterClipKey,
  starterPublicUrl,
  type StarterAudioManifest,
  type StarterCategory,
  type StarterItem,
} from "../engine/starterAudioManifest";

const CATEGORY_LABEL: Record<LitmusItem["category"], string> = {
  "tricky-phoneme": "Sound that apps often get wrong",
  "baseline-letter": "Baseline letter",
  "starter-word": "Starter word",
};

const STARTER_GROUP_LABEL: Record<StarterCategory, string> = {
  vowel: "Vowels",
  consonant: "Consonants",
  matra: "Mātrā (attached vowel mark) syllables",
  word: "Familiar starter words",
};

function playerFor(
  manifestRef: { current: AuditionManifest },
  starterRef: { current: StarterAudioManifest | null },
): AudioPlayer {
  return createAudioPlayer({
    resolveUrl: (key) => {
      if (key.startsWith("starter:")) {
        const itemId = key.slice("starter:".length);
        const item = starterRef.current?.items.find((entry) => entry.id === itemId);
        return item ? starterPublicUrl(item) : null;
      }
      const [candidateId, itemId] = key.split(":");
      const clip = findClip(manifestRef.current, candidateId, itemId);
      return clip ? clipPublicUrl(clip) : null;
    },
  });
}

export function AudioAuditionBench({
  manifest,
  starterManifest = null,
  player,
}: {
  manifest: AuditionManifest;
  starterManifest?: StarterAudioManifest | null;
  player?: AudioPlayer;
}) {
  const manifestRef = useRef(manifest);
  const starterRef = useRef(starterManifest);
  manifestRef.current = manifest;
  starterRef.current = starterManifest;
  const owned = useRef<AudioPlayer | null>(null);
  if (!owned.current) owned.current = player ?? playerFor(manifestRef, starterRef);
  const engine = player ?? owned.current;
  const request = useRef(0);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  function playClip(key: string) {
    const token = ++request.current;
    setActiveKey(key);
    setLatencyMs(null);
    setError(null);
    engine.play(key).then(
      (result) => {
        if (token !== request.current) return;
        setLatencyMs(result.latencyMs);
      },
      (err: unknown) => {
        if (token !== request.current || err instanceof CancelledPlaybackError) return;
        setActiveKey(null);
        setError(err instanceof Error ? err.message : "Playback failed");
      },
    );
  }

  return (
    <div className="stack">
      <p className="lede">
        Listen for a short list of Sanskrit sounds that learning apps often get wrong. Every clip is
        stored in this project. Nothing is fetched when you press play.
      </p>
      <p className="reminder">
        On iPhone, the silent switch can mute this page. If a tap does nothing, check the side switch
        and the volume.
      </p>

      <div className="candidate-list">
        {manifest.candidates.map((candidate) => (
          <CandidateCard key={candidate.id} candidate={candidate} />
        ))}
      </div>

      {manifest.items.map((item) => (
        <article key={item.id} className="litmus-item">
          <header>
            <h3 lang="sa">{item.devanagari}</h3>
            <p className="item-meta">
              <span className="iast">{item.iast}</span>
              {item.gloss ? ` — ${item.gloss}` : null}
              {" · "}
              {CATEGORY_LABEL[item.category]}
            </p>
          </header>
          <p className="listen-for">
            <strong>What to listen for. </strong>
            <span>{item.listenFor}</span>
          </p>
          <div className="teacher-links">
            {item.teacherRefs.map((ref) => (
              <div key={ref.url}>
                <a href={ref.url} target="_blank" rel="noreferrer">
                  {ref.label}
                </a>{" "}
                <span className="external-tag">opens externally</span>
              </div>
            ))}
          </div>
          <div className="clip-actions">
            {manifest.candidates.map((candidate) => {
              const clip = findClip(manifest, candidate.id, item.id);
              const key = clipKey(candidate.id, item.id);
              if (!clip || clip.status === "unavailable") {
                return (
                  <div key={key} className="clip">
                    <span className="badge">Unavailable</span>
                    <p className="unavailable-reason">
                      {candidate.name}: {clip?.reason ?? "No clip recorded."}
                    </p>
                  </div>
                );
              }
              const playing = activeKey === key;
              return (
                <div key={key} className="clip">
                  <button
                    type="button"
                    aria-pressed={playing}
                    onClick={() => playClip(key)}
                  >
                    Play {candidate.name}, {item.devanagari}
                  </button>
                  {playing && latencyMs === null && <span className="latency">Playing…</span>}
                  {playing && latencyMs !== null && (
                    <span className="latency">Tap to sound: {Math.round(latencyMs)} ms</span>
                  )}
                  {clip.notes ? <p className="font-note">{clip.notes}</p> : null}
                </div>
              );
            })}
          </div>
        </article>
      ))}
      {starterManifest ? (
        <StarterPack
          manifest={starterManifest}
          activeKey={activeKey}
          latencyMs={latencyMs}
          onPlay={playClip}
        />
      ) : null}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

function CandidateCard({ candidate }: { candidate: AudioCandidate }) {
  return (
    <article className="candidate-card">
      <h2>{candidate.name}</h2>
      <p>
        <span className={candidate.appStoreSafe ? "badge safe" : "badge"}>{candidate.license}</span>
      </p>
      <p>
        {candidate.appStoreSafe
          ? "Safe to bundle in an offline iOS App Store app, with the attribution in the notes."
          : "Not safe to bundle in an offline iOS App Store app."}
      </p>
      <p className="font-note">{candidate.notes}</p>
      <p>
        <a href={candidate.sourceUrl} target="_blank" rel="noreferrer">
          Source
        </a>{" "}
        <span className="external-tag">opens externally</span>
      </p>
    </article>
  );
}

function StarterPack({
  manifest,
  activeKey,
  latencyMs,
  onPlay,
}: {
  manifest: StarterAudioManifest;
  activeKey: string | null;
  latencyMs: number | null;
  onPlay: (key: string) => void;
}) {
  const byId = new Map(manifest.items.map((item) => [item.id, item]));
  const groups = (["vowel", "consonant", "matra", "word"] as const).map((category) => ({
    category,
    items: manifest.items.filter((item) => item.category === category),
  }));

  return (
    <section className="starter-pack" aria-label="Starter Audio Pack">
      <h2>Starter Audio Pack</h2>
      <p>{manifest.voiceRule}</p>
      <div className="candidate-list">
        {manifest.sources.map((source) => (
          <CandidateCard key={source.id} candidate={source} />
        ))}
      </div>
      {groups.map((group) => (
        <section key={group.category} aria-label={STARTER_GROUP_LABEL[group.category]}>
          <h3>{STARTER_GROUP_LABEL[group.category]}</h3>
          {group.items.map((item) => (
            <StarterRow
              key={item.id}
              item={item}
              source={manifest.sources.find((source) => source.id === item.sourceId)}
              examples={(item.exampleItemIds ?? [])
                .map((id) => byId.get(id))
                .filter((entry): entry is StarterItem => Boolean(entry))}
              activeKey={activeKey}
              latencyMs={latencyMs}
              onPlay={onPlay}
            />
          ))}
        </section>
      ))}
    </section>
  );
}

function StarterRow({
  item,
  source,
  examples,
  activeKey,
  latencyMs,
  onPlay,
}: {
  item: StarterItem;
  source: StarterAudioManifest["sources"][number] | undefined;
  examples: StarterItem[];
  activeKey: string | null;
  latencyMs: number | null;
  onPlay: (key: string) => void;
}) {
  const key = starterClipKey(item.id);
  const playing = activeKey === key;
  return (
    <article className="starter-item">
      <header>
        <h4 lang="sa">{item.devanagari}</h4>
        <p className="item-meta">
          <span className="iast">{item.iast}</span>
          {item.gloss ? ` — ${item.gloss}` : null}
          {source ? ` · ${source.name}` : null}
          {source ? ` · ${source.license}` : null}
        </p>
      </header>
      {examples.length > 0 ? (
        <p className="font-note">
          Example: {examples.map((example) => `${example.devanagari} ${example.iast}`).join(", ")}
        </p>
      ) : null}
      {item.unavailableReason ? (
        <p className="unavailable-reason">
          <span className="badge">Unavailable</span> {item.unavailableReason}
        </p>
      ) : (
        <div className="clip">
          <button type="button" aria-pressed={playing} onClick={() => onPlay(key)}>
            Play {source?.name ?? "starter"}, {item.devanagari}
          </button>
          {playing && latencyMs === null && <span className="latency">Playing…</span>}
          {playing && latencyMs !== null && (
            <span className="latency">Tap to sound: {Math.round(latencyMs)} ms</span>
          )}
          {item.notes ? <p className="font-note">{item.notes}</p> : null}
        </div>
      )}
    </article>
  );
}

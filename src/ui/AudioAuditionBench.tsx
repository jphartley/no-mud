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

const CATEGORY_LABEL: Record<LitmusItem["category"], string> = {
  "tricky-phoneme": "Sound that apps often get wrong",
  "baseline-letter": "Baseline letter",
  "starter-word": "Starter word",
};

function playerFor(manifest: AuditionManifest): AudioPlayer {
  return createAudioPlayer({
    resolveUrl: (key) => {
      const [candidateId, itemId] = key.split(":");
      const clip = findClip(manifest, candidateId, itemId);
      return clip ? clipPublicUrl(clip) : null;
    },
  });
}

export function AudioAuditionBench({
  manifest,
  player,
}: {
  manifest: AuditionManifest;
  player?: AudioPlayer;
}) {
  const owned = useRef<AudioPlayer | null>(null);
  if (!owned.current) owned.current = player ?? playerFor(manifest);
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

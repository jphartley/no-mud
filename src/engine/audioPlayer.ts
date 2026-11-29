export class MissingClipError extends Error {
  readonly clipId: string;

  constructor(clipId: string) {
    super(`No audio clip for ${clipId}`);
    this.name = "MissingClipError";
    this.clipId = clipId;
  }
}

export class CancelledPlaybackError extends Error {
  readonly clipId: string;

  constructor(clipId: string) {
    super(`Playback cancelled for ${clipId}`);
    this.name = "CancelledPlaybackError";
    this.clipId = clipId;
  }
}

/** The small slice of HTMLAudioElement the lab needs. Tests supply a fake. */
export interface Playable {
  src: string;
  currentTime: number;
  pause: () => void;
  play: () => Promise<void> | void;
  addEventListener: (type: string, listener: () => void) => void;
  removeEventListener: (type: string, listener: () => void) => void;
}

export interface PlayResult {
  clipId: string;
  latencyMs: number;
}

export interface AudioPlayer {
  play: (clipId: string) => Promise<PlayResult>;
  stop: () => void;
  getActiveClipId: () => string | null;
}

interface Session {
  clipId: string;
  audio: Playable;
  settled: boolean;
  reject: (error: Error) => void;
}

function defaultCreateAudio(): Playable {
  const audio = new Audio();
  audio.preload = "auto";
  return audio;
}

/**
 * Safari-safe playback. `play()` calls `HTMLAudioElement.play()` synchronously,
 * before any await, so a click handler can keep iOS Safari's user-gesture token.
 * A new call pauses and resets whatever is already playing.
 * Latency is the time from the call to the media `playing` event.
 */
export function createAudioPlayer(options: {
  resolveUrl: (clipId: string) => string | null;
  createAudio?: () => Playable;
  now?: () => number;
}): AudioPlayer {
  const createAudio = options.createAudio ?? defaultCreateAudio;
  const now = options.now ?? (() => performance.now());
  let active: Session | null = null;

  function stop() {
    if (!active) return;
    const session = active;
    active = null;
    session.audio.pause();
    session.audio.currentTime = 0;
    if (!session.settled) {
      session.settled = true;
      session.reject(new CancelledPlaybackError(session.clipId));
    }
  }

  function play(clipId: string): Promise<PlayResult> {
    const start = now();
    stop();
    const url = options.resolveUrl(clipId);
    if (!url) {
      return Promise.reject(new MissingClipError(clipId));
    }

    const audio = createAudio();
    audio.src = url;

    let resolvePlay!: (result: PlayResult) => void;
    let rejectPlay!: (error: Error) => void;
    const result = new Promise<PlayResult>((resolve, reject) => {
      resolvePlay = resolve;
      rejectPlay = reject;
    });

    const session: Session = {
      clipId,
      audio,
      settled: false,
      reject: (error) => rejectPlay(error),
    };
    active = session;

    const finish = (error?: Error) => {
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("error", onError);
      if (session.settled) return;
      session.settled = true;
      if (active === session) active = null;
      if (error) rejectPlay(error);
    };

    const onPlaying = () => {
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("error", onError);
      if (session.settled || active !== session) return;
      session.settled = true;
      resolvePlay({ clipId, latencyMs: now() - start });
    };

    const onError = () => {
      finish(new Error(`Playback failed for ${clipId}`));
    };

    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("error", onError);

    try {
      const started = audio.play();
      if (started && typeof started.catch === "function") {
        started.catch((error: unknown) => {
          finish(error instanceof Error ? error : new Error(String(error)));
        });
      }
    } catch (error) {
      finish(error instanceof Error ? error : new Error(String(error)));
    }

    return result;
  }

  return {
    play,
    stop,
    getActiveClipId: () => active?.clipId ?? null,
  };
}

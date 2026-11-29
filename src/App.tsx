import { useEffect, useLayoutEffect, useState } from "react";
import { parseAuditionManifest, type AuditionManifest } from "./engine/auditionManifest";
import { parseStarterAudioManifest, type StarterAudioManifest } from "./engine/starterAudioManifest";
import { AudioAuditionBench } from "./ui/AudioAuditionBench";
import { FontSpecimenLab } from "./ui/FontSpecimenLab";
import { PaletteSwitcher } from "./ui/PaletteSwitcher";
import type { ThemeId } from "./ui/themes";

type LabTab = "fonts" | "audio";

export function App() {
  const [tab, setTab] = useState<LabTab>("fonts");
  const [theme, setTheme] = useState<ThemeId>("palm");
  const [manifest, setManifest] = useState<AuditionManifest | null>(null);
  const [starterManifest, setStarterManifest] = useState<StarterAudioManifest | null>(null);
  const [manifestError, setManifestError] = useState<string | null>(null);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    fetch("/audio/audition-manifest.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Could not read the audio manifest (HTTP ${response.status}).`);
        return response.json() as Promise<unknown>;
      })
      .then((data) => {
        if (!cancelled) setManifest(parseAuditionManifest(data));
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setManifestError(error instanceof Error ? error.message : "Could not read the audio manifest.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/audio/starter-manifest.json")
      .then(async (response) => {
        if (!response.ok) return null;
        return parseStarterAudioManifest(await response.json());
      })
      .then((data) => {
        if (!cancelled && data) setStarterManifest(data);
      })
      .catch(() => {
        // The audition bench still works before the starter pack exists.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="lab">
      <header>
        <p className="eyebrow">Offline evaluation lab</p>
        <h1>Sanskrit type and sound</h1>
        <p className="lede">
          A local bench for choosing a Devanagari font, a paper-and-ink palette, and a Sanskrit
          pronunciation source before any lessons are built.
        </p>
        <nav className="tab-row" aria-label="Lab sections">
          <button type="button" aria-pressed={tab === "fonts"} onClick={() => setTab("fonts")}>
            Font Specimen Lab
          </button>
          <button type="button" aria-pressed={tab === "audio"} onClick={() => setTab("audio")}>
            Audio Audition Bench
          </button>
        </nav>
        <PaletteSwitcher theme={theme} onChange={setTheme} />
      </header>
      <main className="panel">
        {tab === "fonts" ? (
          <FontSpecimenLab />
        ) : manifest ? (
          <AudioAuditionBench manifest={manifest} starterManifest={starterManifest} />
        ) : (
          <p role="status">{manifestError ?? "Loading the audition list from this project…"}</p>
        )}
      </main>
    </div>
  );
}

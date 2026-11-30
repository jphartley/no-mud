import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { parseAuditionManifest, type AuditionManifest } from "./engine/auditionManifest";
import {
  fetchStarterCurriculum,
  lessonListItems,
  unlockedWords,
  type StarterCurriculum,
} from "./engine/starterCurriculum";
import type { StarterAudioManifest } from "./engine/starterAudioManifest";
import {
  readCompletedLessonIds,
  readLearnerTheme,
  writeCompletedLessonIds,
  writeLearnerTheme,
  type LearnerTheme,
} from "./storage/localProgress";
import { AudioAuditionBench } from "./ui/AudioAuditionBench";
import { FontSpecimenLab } from "./ui/FontSpecimenLab";
import { LearnerFrame, LessonsHome, type LearnerTab } from "./ui/LessonsHome";
import { LessonPlayer } from "./ui/LessonPlayer";
import { PaletteSwitcher } from "./ui/PaletteSwitcher";
import { PhoneFrame } from "./ui/PhoneFrame";
import { ReferenceView } from "./ui/ReferenceView";
import { useRoute } from "./ui/router";
import type { ThemeId } from "./ui/themes";

const UNKNOWN_LESSON = "That lesson is not on the starter path.";

export function App() {
  const { route, navigate } = useRoute();
  const [learnerTheme, setLearnerTheme] = useState<LearnerTheme>(() => readLearnerTheme());
  const [labTheme, setLabTheme] = useState<ThemeId>(() => readLearnerTheme());
  const [completed, setCompleted] = useState<string[]>(() => readCompletedLessonIds());
  const [tab, setTab] = useState<LearnerTab>("lessons");
  const [notice, setNotice] = useState<string | null>(null);
  const [curriculum, setCurriculum] = useState<StarterCurriculum | null>(null);
  const [curriculumError, setCurriculumError] = useState<string | null>(null);
  const [audition, setAudition] = useState<AuditionManifest | null>(null);
  const [auditionError, setAuditionError] = useState<string | null>(null);
  const previousRoute = useRef(route.name);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = route.name === "lab" ? labTheme : learnerTheme;
  }, [labTheme, learnerTheme, route.name]);

  useEffect(() => {
    if (route.name === "lab" && previousRoute.current !== "lab") {
      setLabTheme(learnerTheme);
    }
    previousRoute.current = route.name;
  }, [learnerTheme, route.name]);

  useEffect(() => {
    let cancelled = false;
    fetchStarterCurriculum()
      .then((data) => {
        if (!cancelled) setCurriculum(data);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setCurriculumError(error instanceof Error ? error.message : "Could not read the starter lessons.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (route.name !== "lab" || audition || auditionError) return;
    let cancelled = false;
    fetch("/audio/audition-manifest.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Could not read the audio manifest (HTTP ${response.status}).`);
        return response.json() as Promise<unknown>;
      })
      .then((data) => {
        if (!cancelled) setAudition(parseAuditionManifest(data));
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setAuditionError(error instanceof Error ? error.message : "Could not read the audio manifest.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [audition, auditionError, route.name]);

  const lesson = route.name === "lesson" ? curriculum?.lessons.find((entry) => entry.id === route.lessonId) : undefined;
  const unknownLesson = route.name === "lesson" && curriculum !== null && !lesson;

  useEffect(() => {
    if (!unknownLesson) return;
    setNotice(UNKNOWN_LESSON);
    navigate({ name: "home" });
  }, [navigate, unknownLesson]);

  function toggleTheme() {
    const next: LearnerTheme = learnerTheme === "palm" ? "night" : "palm";
    writeLearnerTheme(next);
    setLearnerTheme(next);
  }

  function completeLesson(lessonId: string) {
    setCompleted((current) => {
      if (current.includes(lessonId)) return current;
      const next = [...current, lessonId];
      writeCompletedLessonIds(next);
      return next;
    });
  }

  function openLab() {
    setLabTheme(learnerTheme);
    navigate({ name: "lab" });
  }

  if (route.name === "lab") {
    return (
      <LabShell
        theme={labTheme}
        onTheme={setLabTheme}
        onHome={() => navigate({ name: "home" })}
        audition={audition}
        auditionError={auditionError}
        starterManifest={curriculum?.audio ?? null}
      />
    );
  }

  let learner;
  if (!curriculum) {
    learner = (
      <div className="app-shell">
        <p className="intro" role={curriculumError ? "alert" : "status"}>
          {curriculumError ?? "Loading lessons…"}
        </p>
      </div>
    );
  } else if (lesson) {
    learner = (
      <LessonPlayer
        lesson={lesson}
        curriculum={curriculum}
        onExit={() => navigate({ name: "home" })}
        onComplete={completeLesson}
      />
    );
  } else if (tab === "reference") {
    learner = (
      <LearnerFrame theme={learnerTheme} onToggleTheme={toggleTheme} tab={tab} onTab={setTab}>
        <ReferenceView curriculum={curriculum} />
      </LearnerFrame>
    );
  } else {
    learner = (
      <LessonsHome
        lessons={lessonListItems(curriculum, completed)}
        unlockedCount={unlockedWords(curriculum, completed).length}
        wordCount={curriculum.words.length}
        theme={learnerTheme}
        onToggleTheme={toggleTheme}
        onOpenLesson={(lessonId) => {
          setNotice(null);
          setTab("lessons");
          navigate({ name: "lesson", lessonId });
        }}
        onOpenLab={openLab}
        onTab={setTab}
        notice={unknownLesson ? UNKNOWN_LESSON : notice}
      />
    );
  }

  return <PhoneFrame>{learner}</PhoneFrame>;
}

function LabShell({
  theme,
  onTheme,
  onHome,
  audition,
  auditionError,
  starterManifest,
}: {
  theme: ThemeId;
  onTheme: (theme: ThemeId) => void;
  onHome: () => void;
  audition: AuditionManifest | null;
  auditionError: string | null;
  starterManifest: StarterAudioManifest | null;
}) {
  const [tab, setTab] = useState<"fonts" | "audio">("fonts");
  return (
    <div className="lab">
      <p>
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onHome();
          }}
        >
          Back to No Mud, No Lotus
        </a>
      </p>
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
        <PaletteSwitcher theme={theme} onChange={onTheme} />
      </header>
      <main className="panel">
        {tab === "fonts" ? (
          <FontSpecimenLab />
        ) : audition ? (
          <AudioAuditionBench manifest={audition} starterManifest={starterManifest} />
        ) : (
          <p role="status">{auditionError ?? "Loading the audition list from this project…"}</p>
        )}
      </main>
    </div>
  );
}

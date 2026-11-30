import type { ReactNode } from "react";
import type { LessonListItem } from "../engine/starterCurriculum";
import type { LearnerTheme } from "../storage/localProgress";
import { LotusMark } from "./LotusMark";

export type LearnerTab = "lessons" | "reference";

export function LearnerFrame({
  theme,
  onToggleTheme,
  tab,
  onTab,
  children,
}: {
  theme: LearnerTheme;
  onToggleTheme: () => void;
  tab: LearnerTab;
  onTab: (tab: LearnerTab) => void;
  children: ReactNode;
}) {
  return (
    <div className="app-shell">
      <BrandHeader theme={theme} onToggleTheme={onToggleTheme} />
      <div className="app-main">{children}</div>
      <TabBar tab={tab} onTab={onTab} />
    </div>
  );
}

export function BrandHeader({
  theme,
  onToggleTheme,
}: {
  theme: LearnerTheme;
  onToggleTheme: () => void;
}) {
  return (
    <header className="brand-header">
      <LotusMark className="lotus-mark" />
      <div className="brand-copy">
        <p className="eyebrow">Sanskrit reading</p>
        <h1>No Mud, No Lotus</h1>
      </div>
      <button type="button" className="theme-toggle" aria-pressed={theme === "night"} onClick={onToggleTheme}>
        {theme === "palm" ? "Calm Night Ink" : "Warm Palm-Leaf Ivory"}
      </button>
    </header>
  );
}

export function TabBar({ tab, onTab }: { tab: LearnerTab; onTab: (tab: LearnerTab) => void }) {
  return (
    <nav className="tab-bar" aria-label="App sections">
      <button type="button" aria-pressed={tab === "lessons"} onClick={() => onTab("lessons")}>
        Lessons
      </button>
      <button type="button" aria-pressed={tab === "reference"} onClick={() => onTab("reference")}>
        Reference
      </button>
    </nav>
  );
}

export function LessonsHome({
  lessons,
  unlockedCount,
  wordCount,
  theme,
  onToggleTheme,
  onOpenLesson,
  onOpenLab,
  onTab,
  notice,
}: {
  lessons: LessonListItem[];
  unlockedCount: number;
  wordCount: number;
  theme: LearnerTheme;
  onToggleTheme: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenLab: () => void;
  onTab: (tab: LearnerTab) => void;
  notice?: string | null;
}) {
  return (
    <LearnerFrame theme={theme} onToggleTheme={onToggleTheme} tab="lessons" onTab={onTab}>
      <p className="progress" role="status">
        {unlockedCount} of {wordCount} starter words unlocked
      </p>
      {notice ? (
        <p className="notice" role="status">
          {notice}
        </p>
      ) : null}
      <ol className="lesson-list">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <button type="button" onClick={() => onOpenLesson(lesson.id)}>
              <span className="lesson-kicker">Lesson {lesson.number}</span>
              {lesson.recommended ? <span className="next-flag">Next</span> : null}
              {lesson.completed ? <span className="done-flag">Done</span> : null}
              <span className="lesson-title">{lesson.title}</span>
              <span className="lesson-preview" lang="sa">
                {lesson.previews.map((preview) => preview.devanagari).join("  ")}
              </span>
              {lesson.previews.some((preview) => preview.lotusMilestone) ? (
                <span className="milestone">
                  <LotusMark className="lotus-mark" />
                  Lotus milestone
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ol>
      <a
        className="lab-link"
        href="/lab"
        onClick={(event) => {
          event.preventDefault();
          onOpenLab();
        }}
      >
        Font and sound lab
      </a>
    </LearnerFrame>
  );
}

import { THEMES, type ThemeId } from "./themes";

export function PaletteSwitcher({
  theme,
  onChange,
}: {
  theme: ThemeId;
  onChange: (theme: ThemeId) => void;
}) {
  return (
    <div className="palette-row" role="group" aria-label="Paper and ink palette">
      {THEMES.map((entry) => (
        <button
          key={entry.id}
          type="button"
          aria-pressed={theme === entry.id}
          onClick={() => onChange(entry.id)}
        >
          {entry.label}
        </button>
      ))}
    </div>
  );
}

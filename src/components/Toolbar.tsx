import { version } from "../../package.json";
import { exportPdf } from "../utils/exportPdf";
import type { Theme } from "../types/theme";
import "./Toolbar.css";

interface ToolbarProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

const themeOptions: { value: Theme; label: string }[] = [
  { value: "nord", label: "Nord" },
  { value: "github", label: "GitHub" },
  { value: "dracula", label: "Dracula" },
  { value: "solarized-light", label: "Solarized Light" },
  { value: "tokyo-night", label: "Tokyo Night" },
  { value: "monokai", label: "Monokai" },
  { value: "one-dark", label: "One Dark" },
  { value: "gruvbox-dark", label: "Gruvbox Dark" },
  { value: "catppuccin", label: "Catppuccin Mocha" },
  { value: "rose-pine", label: "Rose Pine" },
];

export function Toolbar({ theme, onThemeChange }: ToolbarProps) {
  return (
    <header className="toolbar">
      <h1 className="toolbar__title">MD → PDF <span className="toolbar__version">v{version}</span></h1>
      <div className="toolbar__actions">
        <select
          className="toolbar__theme-select"
          value={theme}
          onChange={(e) => onThemeChange(e.target.value as Theme)}
        >
          {themeOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <button className="toolbar__export-btn" onClick={exportPdf}>
          Export PDF
        </button>
      </div>
    </header>
  );
}

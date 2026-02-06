import { useState } from "react";
import { Toolbar } from "./components/Toolbar";
import { EditorLayout } from "./components/EditorLayout";
import { MarkdownEditor } from "./components/MarkdownEditor";
import { MarkdownPreview } from "./components/MarkdownPreview";
import { defaultMarkdown } from "./utils/defaultMarkdown";
import type { Theme } from "./types/theme";
import { THEME_CONFIG } from "./types/theme";
import "./App.css";

function App() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);
  const [theme, setTheme] = useState<Theme>("nord");

  const config = THEME_CONFIG[theme];

  return (
    <div className="app" data-theme={theme}>
      <Toolbar theme={theme} onThemeChange={setTheme} />
      <EditorLayout
        editor={
          <MarkdownEditor
            value={markdown}
            onChange={setMarkdown}
            editorTheme={config.editor}
          />
        }
        preview={
          <MarkdownPreview markdown={markdown} codeStyle={config.codeStyle} />
        }
      />
    </div>
  );
}

export default App;

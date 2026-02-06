import { useState } from "react";
import { Toolbar } from "./components/Toolbar";
import { EditorLayout } from "./components/EditorLayout";
import { MarkdownEditor } from "./components/MarkdownEditor";
import { MarkdownPreview } from "./components/MarkdownPreview";
import { defaultMarkdown } from "./utils/defaultMarkdown";
import "./App.css";

function App() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);

  return (
    <div className="app">
      <Toolbar />
      <EditorLayout
        editor={<MarkdownEditor value={markdown} onChange={setMarkdown} />}
        preview={<MarkdownPreview markdown={markdown} />}
      />
    </div>
  );
}

export default App;

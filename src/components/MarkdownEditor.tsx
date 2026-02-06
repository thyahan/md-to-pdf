import CodeMirror from "@uiw/react-codemirror";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { languages } from "@codemirror/language-data";
import "./MarkdownEditor.css";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  editorTheme: "light" | "dark";
}

export function MarkdownEditor({ value, onChange, editorTheme }: MarkdownEditorProps) {
  return (
    <div className="markdown-editor">
      <CodeMirror
        value={value}
        onChange={onChange}
        height="100%"
        theme={editorTheme}
        extensions={[
          markdown({ base: markdownLanguage, codeLanguages: languages }),
        ]}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          highlightActiveLine: true,
          bracketMatching: true,
        }}
      />
    </div>
  );
}

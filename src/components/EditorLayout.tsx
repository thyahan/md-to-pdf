import type { ReactNode } from "react";
import "./EditorLayout.css";

interface EditorLayoutProps {
  editor: ReactNode;
  preview: ReactNode;
}

export function EditorLayout({ editor, preview }: EditorLayoutProps) {
  return (
    <div className="editor-layout">
      <div className="editor-layout__editor">{editor}</div>
      <div className="editor-layout__preview">{preview}</div>
    </div>
  );
}

import { useState, type ReactNode } from "react";
import "./EditorLayout.css";

interface EditorLayoutProps {
  editor: ReactNode;
  preview: ReactNode;
}

export function EditorLayout({ editor, preview }: EditorLayoutProps) {
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");

  return (
    <div className="editor-layout">
      <div className="editor-layout__mobile-toggle">
        <button
          className={`editor-layout__toggle-btn ${mobileView === "edit" ? "editor-layout__toggle-btn--active" : ""}`}
          onClick={() => setMobileView("edit")}
        >
          Edit
        </button>
        <button
          className={`editor-layout__toggle-btn ${mobileView === "preview" ? "editor-layout__toggle-btn--active" : ""}`}
          onClick={() => setMobileView("preview")}
        >
          Preview
        </button>
      </div>
      <div className={`editor-layout__editor ${mobileView !== "edit" ? "editor-layout__hidden-mobile" : ""}`}>
        {editor}
      </div>
      <div className={`editor-layout__preview ${mobileView !== "preview" ? "editor-layout__hidden-mobile" : ""}`}>
        {preview}
      </div>
    </div>
  );
}

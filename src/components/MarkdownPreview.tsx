import { useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import type { Components } from "react-markdown";
import { MermaidBlock } from "./MermaidBlock";
import hljsLightUrl from "highlight.js/styles/github.css?url";
import hljsDarkUrl from "highlight.js/styles/github-dark.css?url";
import "./MarkdownPreview.css";

interface MarkdownPreviewProps {
  markdown: string;
  codeStyle: "light" | "dark";
}

const components: Components = {
  code({ className, children, ...props }) {
    const match = className?.match(/language-(\w+)/);
    const lang = match?.[1];
    const text = String(children).replace(/\n$/, "");

    if (lang === "mermaid") {
      return <MermaidBlock chart={text} />;
    }

    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },
};

const HLJS_LINK_ID = "hljs-theme";

export function MarkdownPreview({ markdown, codeStyle }: MarkdownPreviewProps) {
  useEffect(() => {
    const href = codeStyle === "dark" ? hljsDarkUrl : hljsLightUrl;
    let link = document.getElementById(HLJS_LINK_ID) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.id = HLJS_LINK_ID;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
    link.href = href;
  }, [codeStyle]);

  return (
    <div className="markdown-preview">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

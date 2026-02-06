# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A browser-based Markdown-to-PDF editor built with React 19, TypeScript, and Vite. Features a split-pane interface with a CodeMirror editor (left) and live rendered preview (right), supporting GitHub Flavored Markdown, syntax highlighting, Mermaid diagrams, and print-based PDF export.

## Commands

- **Dev server:** `pnpm dev`
- **Build (typecheck + bundle):** `pnpm build`
- **Lint:** `pnpm lint`
- **Preview production build:** `pnpm preview`

Package manager is **pnpm**.

## Architecture

### Component Hierarchy

```
App (holds markdown state + theme state)
├── Toolbar (theme selector dropdown, export PDF button)
├── EditorLayout (responsive two-pane container, manages mobile view toggle)
│   ├── MarkdownEditor (CodeMirror via @uiw/react-codemirror)
│   └── MarkdownPreview (react-markdown with remark-gfm + rehype-highlight)
│       └── MermaidBlock (async mermaid diagram rendering via useEffect)
```

### Data Flow

1. User types in CodeMirror editor → `onChange` updates `markdown` state in App
2. `MarkdownPreview` re-renders with updated content using react-markdown plugins
3. Code blocks with `mermaid` language are delegated to `MermaidBlock` for SVG rendering
4. PDF export temporarily forces GitHub theme (light background) and swaps to a light highlight.js stylesheet, then calls `window.print()`. Print CSS media queries hide the editor and show only the preview at A4 size. Original theme is restored after the print dialog closes.

### Theming System

Themes are applied via `data-theme` attribute on the document root. CSS custom properties in `src/styles/variables.css` define colors, spacing, typography, and border radii per theme. 10 themes available: Nord (default), GitHub, Dracula, Solarized Light, Tokyo Night, Monokai, One Dark, Gruvbox Dark, Catppuccin Mocha, Rose Pine. Each theme specifies an editor variant (light/dark) and a highlight.js code style (light/dark) in `src/types/theme.ts`. `MarkdownPreview` dynamically injects the appropriate highlight.js stylesheet based on the active theme's `codeStyle`.

### Key Conventions

- State management uses React `useState` only (no external state library)
- Styles are component-scoped CSS files alongside their components, plus global styles in `src/styles/`
- Fonts (Inter, JetBrains Mono) are loaded from Google Fonts in `index.html`
- ESLint uses flat config format (`eslint.config.js`)
- TypeScript strict mode is enabled with no unused locals/parameters
- Mobile-responsive layout with edit/preview toggle at `< 768px` breakpoint
- Utility functions live in `src/utils/` (PDF export, default markdown content)

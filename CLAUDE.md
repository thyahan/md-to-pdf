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
├── EditorLayout (flex two-column container)
│   ├── MarkdownEditor (CodeMirror via @uiw/react-codemirror)
│   └── MarkdownPreview (react-markdown with remark-gfm + rehype-highlight)
│       └── MermaidBlock (async mermaid diagram rendering via useEffect)
```

### Data Flow

1. User types in CodeMirror editor → `onChange` updates `markdown` state in App
2. `MarkdownPreview` re-renders with updated content using react-markdown plugins
3. Code blocks with `mermaid` language are delegated to `MermaidBlock` for SVG rendering
4. PDF export calls `window.print()`, relying on `print.css` media queries to hide the editor and show only the preview at A4 size

### Theming System

Themes are applied via `data-theme` attribute on the document root. CSS custom properties in `src/styles/variables.css` define colors, spacing, typography, and border radii per theme. Available themes: default (GitHub light), Dracula, Solarized Light, Nord. Theme types and config are in `src/types/theme.ts`.

### Key Conventions

- State management uses React `useState` only (no external state library)
- Styles are component-scoped CSS files alongside their components, plus global styles in `src/styles/`
- Fonts (Inter, JetBrains Mono) are loaded from Google Fonts in `index.html`
- ESLint uses flat config format (`eslint.config.js`)
- TypeScript strict mode is enabled with no unused locals/parameters

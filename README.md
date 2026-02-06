# md-to-pdf

A browser-based Markdown editor with live preview and PDF export. Write Markdown on the left, see the rendered output on the right, and export to PDF with one click.

## Features

- **Live Preview** — Real-time split-pane editing with CodeMirror
- **GitHub Flavored Markdown** — Tables, task lists, strikethrough, and more
- **Syntax Highlighting** — Code blocks with language-aware highlighting
- **Mermaid Diagrams** — Render diagrams directly from fenced code blocks
- **Themes** — 10 built-in themes: Nord (default), GitHub, Dracula, Solarized Light, Tokyo Night, Monokai, One Dark, Gruvbox Dark, Catppuccin Mocha, Rose Pine
- **Mobile Responsive** — Toggle between editor and preview on smaller screens
- **PDF Export** — Print-optimized output at A4 size

## Getting Started

```bash
pnpm install
pnpm dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Typecheck and build for production |
| `pnpm lint` | Run ESLint |
| `pnpm preview` | Preview production build |

## Tech Stack

- React 19 + TypeScript
- Vite
- CodeMirror (via @uiw/react-codemirror)
- react-markdown + remark-gfm + rehype-highlight
- Mermaid

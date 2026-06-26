# Project Context: Leo — Portfolio

## 1. Installed Skills & MCP
- **Agentic Skills**: `UI/UX Pro Max` (enforces rich modern aesthetics, curated vibrant color palettes, Google Fonts typography, smooth micro-animations, dynamic interactive states, and premium design patterns).
- **MCP (Model Context Protocol)**: Default filesystem and browser automation tools. No external 3rd-party MCP servers configured (`mcp_config.json` is empty).

## 2. Technical Stack
- **Core Languages**: HTML5, TypeScript (`^5.6.3`), JavaScript (ESNext).
- **Framework & Bundler**: React (`^18.3.1`), Vite (`^5.4.10`) with `@vitejs/plugin-react`.
- **Styling System**: Tailwind CSS v4 (`^4.0.0` via `@tailwindcss/vite`), Vanilla CSS variables (`src/index.css` `@theme` block defining custom CMYK pre-press design tokens).
- **Build & Quality Tooling**: TypeScript Compiler (`tsc -b`), standard Vite dev server (`npm run dev`).
- **Graphics & Motion**: Native SVG registration marks (`CropMarks`), CSS CMYK plate separation animations, interactive floating parallax background assets (`InteractiveBackground`), dynamic opacity calculation.

## 3. Architectural Rules
- **Modular Directory Layout**:
  - `src/components/`: Focused presentation and interactive UI components (`Hero`, `Work`, `ProjectCard`, `CaseStudyModal`, `Process`, `About`, `Contact`, `LayersPanel`, `CropMarks`, `CanvasGuides`, `InteractiveBackground`).
  - `src/data/`: Single source of truth for static content models (`projects.ts`).
  - `src/hooks/`: Encapsulated UI logic and reveal animations (`useScrollSpy.ts`, `useReveal.ts`).
- **Design System & Concept**:
  - The UI simulates an active pre-press design canvas / layout editor.
  - Corner registration crop marks pin the viewport edges.
  - CMYK misregistered color plates (`cyan`, `magenta`, `yellow`) snap into alignment on initial reveal.
  - Interactive design files (targets, color bars, outline wireframes) float in the background and move with cursor parallax (Z-depth multiplier mapping).
  - Live right-hand "Layers" sidebar acts as scroll-spy navigation, displaying layer visibility as real-time opacity percentages.
- **Coding Conventions**:
  - **Strict Typing**: Explicitly define and export TypeScript interfaces (`Project`, `ProjectCategory`). Avoid `any` types.
  - **Design Tokens**: Reference established theme variables (`--color-paper`, `--color-ink`, `--color-cyan`, `--color-magenta`, `--color-yellow`). Avoid ad-hoc hex values.
  - **Documentation Integrity**: Preserve existing comments and docstrings during refactoring.

## 4. Business Context
- **Product**: Personal portfolio website showcasing Leo's bold, maximalist design and frontend engineering capabilities.
- **Target Audience**: Prospective clients, creative directors, technical recruiters, and potential collaborators.
- **Primary Objective**: Deliver an unforgettable WOW-factor first impression that highlights featured case studies (`src/data/projects.ts`), creative methodology, and technical execution.

## 5. Usage Protocol (To Save Tokens)
AI coding assistants interacting with this codebase must follow these rules to minimize token consumption and latency:
1. **Skip Exploratory Reads**: Do not read `package.json`, `README.md`, or execute directory listing commands unless investigating specific build or dependency failures. Assume this document is complete and authoritative.
2. **Precision Code Edits**: Use targeted block replacement (`replace_file_content` or `multi_replace_file_content`) rather than rewriting full component files.
3. **Content Management**: To add, modify, or reorder portfolio projects, edit `src/data/projects.ts` directly. Do not inspect UI components for content changes.
4. **Style Reuse**: Check existing `@theme` utilities in `src/index.css` before introducing new styling rules.
5. **Live Dev Server**: A local development server is already running (`npm run dev`). Do not restart or kill dev processes unless testing production bundles (`npm run build`).

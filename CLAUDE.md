# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React SPA that enhances user prompts using the Anthropic Claude API. Users input a prompt, it gets sent to Claude with a system prompt for prompt engineering, and the enhanced result is displayed side-by-side with the original.

## Commands

- `npm run dev` — Start Vite dev server with HMR
- `npm run build` — Production build
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build locally

No test framework is configured.

## Architecture

**Stack**: React 19 + Vite 7 + Tailwind CSS v4 (via `@tailwindcss/vite` plugin) — JavaScript, no TypeScript.

**Structure**: Nearly all application logic lives in `src/PromptEnhancer.jsx` (~265 lines). It contains:
- The main `PromptEnhancer` component with all state management (React hooks, no external state library)
- Sub-components defined as functions in the same file: `Header`, `InputSection`, `ErrorDisplay`, `ComparisonView`, `PromptCard`, `CopyButton`
- A module-level `SYSTEM_PROMPT` constant with detailed prompt engineering instructions for the Claude API

**API Integration**: Direct `fetch()` calls to `https://api.anthropic.com/v1/messages` using model `claude-sonnet-4-20250514`. The API key is passed via an `x-api-key` header. No API wrapper library is used.

**Entry flow**: `index.html` → `src/main.jsx` → `src/App.jsx` → `src/PromptEnhancer.jsx`

## Conventions

- Tailwind v4 with zero config — styles are purely utility classes, no custom CSS. Dark theme (gray-900 bg, indigo accents).
- ESLint configured with react-hooks and react-refresh plugins. Uppercase variable names are allowed (`varsIgnorePattern: '^[A-Z_]'`).
- Icons from `lucide-react`.
- `useCallback` is used for memoized event handlers (`handleEnhance`, `handleReset`, `handleCopy`).

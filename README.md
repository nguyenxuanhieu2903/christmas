# A Little Christmas Magic

An interactive Christmas experience, designed as a digital gift for friends, family and someone special.

## Technology Stack

- React 19
- TypeScript (strict mode)
- Vite
- CSS Modules and vanilla CSS with design tokens (CSS variables)
- Oxlint
- Planned: Canvas API (snowfall), HTML Audio API (music), Vitest and React Testing Library
- Deployment target: Vercel (static site)

## Prerequisites

- Node.js (current LTS recommended)
- npm

## Installation

```bash
npm install
```

## Development Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (http://localhost:5173) |
| `npm run build` | Type-check with `tsc -b`, then build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with Oxlint |

Type checking alone: `npx tsc -b`

## Project Structure

```
public/            Static files (favicon.svg)
src/
  app/             App component and its CSS Module
  styles/          Design tokens, reset and global styles
  assets/          Reserved for images, fonts and audio
  main.tsx         Application entry point
```

Further folders (`components/`, `hooks/`, `pages/`, `config/`, `types/`, `utils/`) are added when they contain real code. See `AGENTS.md` for the target architecture.

## Implementation Status

Phase 1 (foundation) is complete: project architecture, design tokens, global styles and a minimal app shell.

Not yet implemented: welcome screen, snowfall, Christmas tree, music player, personalized letters, tests.

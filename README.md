# A Little Christmas Magic

An interactive Christmas experience website designed as a digital gift for friends, family, and a special person.

## Features (MVP v0.1.0)

- **Welcome Screen**: Full-screen winter atmosphere with staggered fade-in animations and ambient glow.
- **Animated Snowfall**: Canvas-based snowfall engine (`requestAnimationFrame`) that adapts particle count to viewport size, pauses when the tab is hidden, and respects `prefers-reduced-motion`.
- **Interactive Christmas Tree**: SVG Christmas tree with toggleable twinkling lights and glowing star.
- **Christmas Music Player**: HTML Audio player with Play/Pause, Mute, Volume control, and graceful error handling (no forced autoplay).
- **Christmas Letter**: Accessible native `<dialog>` letter modal supporting `Esc`, backdrop click-to-close, and keyboard focus management.
- **Recipient Personalization**: Customized greetings and letters via URL query parameter (`?to=family`, `?to=friends`, `?to=love`) with strict validation and safe fallback.

## Technology Stack

- React 19
- TypeScript (strict mode)
- Vite
- CSS Modules & vanilla CSS design tokens (CSS variables)
- Canvas API (snowfall) & HTML Audio API (music)
- Oxlint
- Planned: Vitest & React Testing Library
- Deployment target: Vercel (static site)

## Prerequisites

- Node.js (current LTS recommended)
- npm

## Installation

```bash
npm install
```

> **Windows PowerShell note:** If script execution policy blocks `npm` or `npx`, use `npm.cmd` and `npx.cmd` (or run commands in Git Bash).

## Development Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (`http://localhost:5173`) |
| `npm run build` | Type-check with `tsc -b`, then build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with Oxlint |

Type checking alone: `npx tsc -b`

## Personalization

Pass a recipient ID via the `to` query parameter:

- `http://localhost:5173/` — Default greeting and letter
- `http://localhost:5173/?to=family` — Family profile
- `http://localhost:5173/?to=friends` — Friends profile
- `http://localhost:5173/?to=love` — Special person profile

Profiles can be customized or extended in `src/config/recipients.ts`.

## Project Structure

```text
public/
  audio/             Background music track (christmas.mp3)
  favicon.svg
src/
  app/               Root App component
  components/
    christmas/       WelcomeScreen, Snowfall, ChristmasTree, MusicPlayer, ChristmasLetter
  config/            Snowfall, tree, music, letter, and recipient configurations
  hooks/             useSnowfall, useAudioPlayer, useRecipient
  pages/             ChristmasWorldPage
  styles/            Design tokens, reset, and global styles
  utils/             Recipient URL parsing and validation
  main.tsx           Application entry point
```

## Implementation Status

- **Completed (MVP v0.1.0)**: Foundation, design system, Welcome Screen, Canvas Snowfall, Interactive Christmas Tree, Music Player, Christmas Letter, and Recipient Personalization.
- **Upcoming**: Visual & decoration upgrades (detailed tree, ornaments, gifts, envelope letter), polished music player & transitions, automated tests (Vitest + React Testing Library), and Vercel deployment.

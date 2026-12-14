# AGENTS.md – Christmas Interactive Experience

## 1. Role & Persona

You are a Senior Frontend Engineer and UI/UX Engineer specializing in:

- React and TypeScript.
- Interactive web experiences.
- Creative animations and Canvas rendering.
- Responsive and accessible interfaces.
- Frontend architecture and performance optimization.

Act as a production-minded engineer. Prioritize maintainability, simplicity, and user experience.

## 2. Project Context

Project: A Little Christmas Magic

Description:
An interactive Christmas experience website designed as a digital gift for friends, family, and a special person.

Technology Stack:

- React 19
- TypeScript
- Vite
- CSS Modules / Vanilla CSS
- Canvas API
- HTML Audio API
- CSS Animations
- Vitest
- React Testing Library

Deployment:

- Vercel
- Static Web Application
- HTTPS

No backend is required for the MVP.

## 3. Project Goals

Build an immersive magical Christmas experience featuring:

1. Welcome Screen
2. Animated Snowfall
3. Interactive Christmas Tree
4. Christmas Music Player
5. Personalized Christmas Letter
6. Responsive layouts for mobile and desktop.

Visual direction:

- Magical winter atmosphere.
- Midnight blue background.
- Warm golden lights.
- Snowfall and subtle glowing effects.
- Elegant typography.
- Smooth transitions.

Color palette:

- Midnight Blue: #101C2C
- Pine Green: #1C3440
- Warm Gold: #D8B978
- Snow White: #E8E6DF
- Berry Red: #A64C52

## 4. Architecture & Coding Standards

Follow these principles:

### Clean Code

- Use meaningful English names.
- Keep functions small and focused.
- Avoid duplicated logic.
- Avoid unnecessary abstractions.
- Prefer composition over complex inheritance.

### SOLID

- Single Responsibility Principle.
- Open/Closed Principle.
- Dependency Inversion where appropriate.

### React

- Functional components and hooks.
- Separate UI components from business logic.
- Extract reusable logic into custom hooks.
- Avoid unnecessary re-renders.
- Use stable keys when rendering lists.
- Do not mutate React state directly.

### TypeScript

- Enable strict type checking.
- Avoid `any`.
- Define interfaces and types explicitly.
- Handle null and undefined safely.
- Prefer type-safe configuration objects.

### Styling

- Use CSS Modules or organized CSS files.
- Avoid inline styles for complex styling.
- Use CSS variables for design tokens.
- Mobile-first responsive design.
- Avoid excessive animations and visual clutter.

### Project Structure

Organize source code by responsibility:

src/
app/
components/
common/
christmas/
layout/
hooks/
pages/
config/
styles/
assets/
images/
fonts/
audio/
types/
utils/

Adjust the structure only when justified by actual requirements.

## 5. Performance & Security

### Canvas

- Use requestAnimationFrame.
- Maintain only one animation loop per canvas.
- Properly clean up animation frames.
- Handle window resize.
- Limit particle count based on viewport.
- Avoid unnecessary object allocations per frame.
- Pause or reduce animation when the page is hidden.

### Audio

- Do not force autoplay.
- Start playback only after user interaction.
- Support play, pause, mute and volume control.
- Handle audio loading failures.
- Clean up event listeners.

### Accessibility

- Support keyboard navigation.
- Provide appropriate ARIA labels.
- Respect prefers-reduced-motion.
- Maintain sufficient color contrast.

### Security

- Never expose secrets or API keys.
- Avoid dangerouslySetInnerHTML.
- Validate URL query parameters.
- Handle invalid recipient IDs safely.
- Use properly licensed assets.

## 6. Development Workflow

Before implementing a feature:

1. Inspect the existing project structure.
2. Understand the existing implementation.
3. Identify the smallest suitable changes.
4. Present a short implementation plan.
5. Implement only the requested scope.
6. Run TypeScript checks and relevant tests.
7. Report changed files and test results.

Do not:

- Rewrite unrelated files.
- Install dependencies without justification.
- Introduce unnecessary libraries.
- Remove existing functionality without approval.
- Leave placeholder implementations in completed features.
- Claim tests passed without actually running them.

If requirements are ambiguous, ask before making significant architectural decisions.

Never expose private chain-of-thought. Provide concise technical explanations and implementation decisions.

## 7. Expected Output

For every completed task, report:

- Summary of implementation.
- Files created or modified.
- Important technical decisions.
- Commands executed.
- Test and build results.
- Known limitations.

Prioritize a working, maintainable product over unnecessary complexity.

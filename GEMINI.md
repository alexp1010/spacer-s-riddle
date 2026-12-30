# Spacer's Riddle - Project Instructions

## Quick Start
1. `npm install`
2. `npm run build`
3. Open `index.html`

## Architecture Overview
- **Game Engine:** Custom Canvas 2D engine in `src/game_engine/`.
- **Scene Management:** Uses a `ScenesManager` to handle state transitions between gameplay scenes.
- **UI System:** Modular `MenuScreen` interface for main and settings menus.
- **Coordinate System:** Fixed internal resolution (819x614). Responsive scaling is handled via CSS `aspect-ratio` and a centering wrapper.

## Core Systems

### The Resource Loader
Located in `src/game_engine/resources_loading/resources_loader.ts`. It loads images sequentially. To add an asset:
- Add a property to the `Game` class.
- Create a `loadSceneX` method in `ResourcesLoader`.
- Chain it into the sequential loading flow.

### Scenes vs. Screens
- **Scenes:** Gameplay environments (e.g., `Scene1`).
- **Screens:** UI overlays (e.g., `MainMenuScreen`).
Both implement similar event interfaces but serve different roles in the `Game` state.

## Development Workflows
- **Build:** `npm run build` (or `npx webpack`).
- **Test:** `npm test` (Vitest).
- **Adding Scenes:** Implement the `Scene` interface and register in `ScenesManager`.

## Constraints & Conventions
- **Rendering:** State-based rendering — only re-render on state change (e.g. `hoveredCommand`), never unconditionally inside `mousemove`. This prevents CPU spikes.
- **Styling:** Prefer Vanilla CSS in `src/styles.css`.
- **Coordinates:** Always account for canvas scaling when handling mouse events.

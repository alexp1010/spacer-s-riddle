# Spacer's Riddle — Project Evaluation

_Evaluation date: 2026-09-20_

## What it is

A browser-based point-and-click space adventure game, rendered on an HTML5 canvas at a fixed 819×614 internal resolution. Built with TypeScript, bundled via Webpack, with `lodash` as the only runtime dependency.

## Architecture

- `Game` (`src/game_engine/game.ts`) is the central orchestrator — owns the canvas, image/sound assets, and routes mouse click/move events to whichever subsystem is active (starting screen → gameplay scenes → menu overlay).
- **Scenes vs. Screens**: Scenes (`Scene1`, managed by `ScenesManager`) are gameplay environments; Screens (`StartingScreen`, `MainMenuScreen`, `SettingsMenuScreen`) are UI overlays. Both follow a similar hover/click event interface but are separate concepts (documented in `src/DEVELOPER.md`).
- `ResourcesLoader` loads images sequentially at startup; `GameSound`/`Sound` handle background music and volume.
- Rendering is state-driven — screens re-render only when hover state changes, to avoid doing canvas work on every `mousemove`.

## Recent uncommitted work

Adds a menu system: a `MainMenuScreen` (Return/Settings/Exit) and `SettingsMenuScreen` (volume controls, Back), wired into `game.ts`, plus tweaks to `StartingScreen` and a new `styles.css`/`index.html` for responsive canvas scaling.

## Testing

Vitest + jsdom were just introduced (`tests/game.test.ts`, `vitest.config.ts`), with two passing smoke tests on `Game.init()`. This is a good start but covers almost none of the actual interaction logic (menus, scenes, sound).

## Resolved since initial evaluation

- **Build-breaking TS errors fixed.** `MainMenuScreen`, `SettingsMenuScreen`, and `StartingScreen` now declare their layout fields as class properties; `npm run build` and `npx tsc --noEmit` (scoped to `src/`) are clean.
- **Test script fixed.** `package.json`'s `"test"` script now runs `vitest run` instead of the stale placeholder. Test suite has grown to 6 files / 13 passing tests.
- **`.gitignore` added** for `node_modules/` and `dist/`.
- **AI-assistant context files consolidated.** `src/DEVELOPER.md` was merged into `GEMINI.md` (root) and removed, so there's a single source of truth.

## Other observations

- `tsconfig.json` targets `es5`/`module: es6` with only `noImplicitAny` (not full `strict`), and lacks explicit `include`/`exclude`, so a bare `npx tsc --noEmit` also type-checks `node_modules` and errors on unrelated library typings. Not build-breaking (webpack's `ts-loader` only compiles `src/`), but worth scoping the tsconfig if `tsc --noEmit` is to be used directly (e.g. in CI).

## Bottom line

Solid, simple architecture for a small canvas game with a sensible scene/screen separation and real test scaffolding. The build-breaking issue and the minor cleanup items noted above have been addressed; remaining changes are still uncommitted.

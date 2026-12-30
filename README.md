# Spacer's Riddle

Spacer's Riddle is a browser-based point-and-click adventure set aboard a mysterious spaceship. The game is rendered on an HTML5 Canvas and combines pixel-inspired space visuals, short narrative prompts, mouse-driven interaction, and atmospheric background music.

## Current experience

The game currently provides:

- A star-filled starting screen with pixel-art planets.
- A playable opening scene aboard the ship.
- A pause menu with Return, Settings, and Exit actions.
- Volume controls for the background music.
- Sequential image loading with a loading percentage indicator.
- Responsive canvas styling for displaying the fixed 819×614 game surface in the browser.

The project is an early adventure-game foundation: the first scene establishes the story and interaction model, while additional rooms, puzzles, and dialogue can be added through the scene system.

## Technology

- TypeScript
- HTML5 Canvas
- Webpack
- Vitest and jsdom for tests
- Lodash

The game engine is organized around a central `Game` class. `ScenesManager` handles gameplay scenes, menu screens handle interface overlays, `ResourcesLoader` loads image assets, and the sound classes manage looping music and volume changes.

## Getting started

Install dependencies:

```bash
npm install
```

Build the browser bundle:

```bash
npm run build
```

Then open `index.html` in a browser. The generated bundle is written to `dist/bundle.js`.

Run the test suite with:

```bash
npm test
```

## Project layout

```text
src/
  game_engine/
    game.ts                  Main game coordinator and input routing
    scenes/                  Gameplay scenes
    scenes_manager/          Scene selection and delegation
    menu/                    Main and settings menu screens
    screens/                 Starting screen
    resources_loading/       Image asset loading
    sound_engine/            Music and volume controls
images/                      Game artwork
sound/                       Background music
tests/                       Unit and interaction tests
```

## Assets and licensing

The game is free to use, and its source, images, and audio may be reused in other projects. The artwork was generated with [Gencraft](https://gencraft.com/), and the audio was generated with [ILoveSong](https://ilovesong.ai/).

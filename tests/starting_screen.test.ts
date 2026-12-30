import { describe, it, expect, vi, beforeEach } from 'vitest';
import { StartingScreen } from '../src/game_engine/screens/starting_screen';

describe('StartingScreen', () => {
    let game: any;
    let screen: StartingScreen;

    beforeEach(() => {
        game = {
            canvas: { width: 819, height: 614 },
            startingScreenImage: {},
            ctx: {
                drawImage: vi.fn(),
                fillRect: vi.fn(),
                fillText: vi.fn(),
                strokeRect: vi.fn(),
                fillStyle: '',
                font: '',
                textBaseline: '',
                strokeStyle: '',
                lineWidth: 0,
            },
            isStartingScreenShown: true,
            beginGame: vi.fn(),
        };
        screen = new StartingScreen(game);
    });

    it('starts the game when clicking the Start command', () => {
        screen.handleMouseClickEvents(400, 210);
        expect(game.beginGame).toHaveBeenCalledTimes(1);
        expect(game.isStartingScreenShown).toBe(false);
    });

    it('does nothing when clicking outside the Start command', () => {
        screen.handleMouseClickEvents(10, 10);
        expect(game.beginGame).not.toHaveBeenCalled();
    });

    it('only re-renders when the hovered command actually changes', () => {
        const showScreenSpy = vi.spyOn(screen, 'showScreen');

        screen.handleMouseMoveEvents(400, 210); // enters "start"
        expect(showScreenSpy).toHaveBeenCalledTimes(1);

        screen.handleMouseMoveEvents(400, 210); // still over "start"
        expect(showScreenSpy).toHaveBeenCalledTimes(1);

        screen.handleMouseMoveEvents(10, 10); // leaves "start"
        expect(showScreenSpy).toHaveBeenCalledTimes(2);
    });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Game } from '../src/game_engine/game';

describe('Game Engine Initialization', () => {
    let mockDocument: any;
    let mockCanvas: any;
    let mockCtx: any;

    beforeEach(() => {
        mockCtx = {
            drawImage: vi.fn(),
            fillText: vi.fn(),
            clearRect: vi.fn(),
            beginPath: vi.fn(),
            moveTo: vi.fn(),
            lineTo: vi.fn(),
            stroke: vi.fn(),
            getContext: vi.fn().mockReturnValue({}),
        };

        mockCanvas = {
            getContext: vi.fn().mockReturnValue(mockCtx),
            getBoundingClientRect: vi.fn().mockReturnValue({ left: 0, top: 0, width: 819, height: 614 }),
            width: 819,
            height: 614,
            addEventListener: vi.fn(),
        };

        mockDocument = {
            getElementById: vi.fn().mockReturnValue(mockCanvas),
            createElement: vi.fn().mockImplementation((tag) => {
                if (tag === 'audio') return { setAttribute: vi.fn(), style: {} };
                return {};
            }),
            body: { appendChild: vi.fn() },
        };
    });

    it('should initialize with correct default dimensions', () => {
        const game = new Game(mockDocument);
        game.init();
        expect(game.canvas.width).toBe(1092);
        expect(game.canvas.height).toBe(614);
    });

    it('should start with starting screen shown', () => {
        const game = new Game(mockDocument);
        game.init();
        expect(game.isStartingScreenShown).toBe(true);
        expect(game.isGameActive).toBe(false);
    });
});

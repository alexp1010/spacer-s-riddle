import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ScenesManager } from '../src/game_engine/scenes_manager/scenes_manager';
import { Scenes } from '../src/game_engine/scenes/scenes';

describe('ScenesManager', () => {
    let game: any;
    let manager: ScenesManager;

    beforeEach(() => {
        game = {
            canvas: { width: 819, height: 614 },
            ctx: {
                drawImage: vi.fn(),
                fillText: vi.fn(),
                font: '',
                fillStyle: '',
            },
            boardComputerImage: { width: 1672, height: 941 },
            menuIcon: {},
            thoughtCloud: {},
        };
        manager = new ScenesManager(game);
    });

    it('falls back to scene1 for an unknown scene name', () => {
        manager.setCurrentScene('some-unregistered-scene');
        manager.showCurrentScene();
        expect(game.ctx.drawImage).toHaveBeenCalled();
    });

    it('delegates mouse events to the current scene', () => {
        manager.setCurrentScene(Scenes.scene1);
        expect(() => manager.handleMouseClickEvents(10, 10)).not.toThrow();
        expect(() => manager.handleMouseMoveEvents(10, 10)).not.toThrow();
    });
});

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { ResourcesLoader } from '../src/game_engine/resources_loading/resources_loader';

class FakeImage {
    static instances: FakeImage[] = [];
    src = '';
    private listeners: Record<string, Array<() => void>> = {};

    constructor() {
        FakeImage.instances.push(this);
    }

    addEventListener(event: string, callback: () => void): void {
        (this.listeners[event] ??= []).push(callback);
    }

    triggerLoad(): void {
        this.listeners['load']?.forEach((callback) => callback());
    }
}

describe('ResourcesLoader', () => {
    let game: any;

    beforeEach(() => {
        FakeImage.instances = [];
        vi.stubGlobal('Image', FakeImage);

        game = {
            ctx: {
                fillStyle: '',
                font: '',
                fillText: vi.fn(),
                clearRect: vi.fn(),
            },
            loadGame: vi.fn(),
        };
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('loads assets one at a time, in order, and starts the game once all are loaded', () => {
        const loader = new ResourcesLoader(game);
        loader.loadResources();

        expect(FakeImage.instances).toHaveLength(1);
        expect(game.boardComputerImage).toBe(FakeImage.instances[0]);
        expect(game.loadGame).not.toHaveBeenCalled();

        FakeImage.instances[0].triggerLoad();
        expect(FakeImage.instances).toHaveLength(2);
        expect(game.menuIcon).toBe(FakeImage.instances[1]);

        FakeImage.instances[1].triggerLoad();
        expect(game.thoughtCloud).toBe(FakeImage.instances[2]);

        FakeImage.instances[2].triggerLoad();
        expect(game.menuImage).toBe(FakeImage.instances[3]);
        expect(game.loadGame).not.toHaveBeenCalled();

        FakeImage.instances[3].triggerLoad();
        expect(game.startingScreenImage).toBe(FakeImage.instances[4]);
        expect(game.loadGame).not.toHaveBeenCalled();

        FakeImage.instances[4].triggerLoad();
        expect(game.scene2Image).toBe(FakeImage.instances[5]);
        expect(game.loadGame).not.toHaveBeenCalled();

        FakeImage.instances[5].triggerLoad();
        expect(game.loadGame).toHaveBeenCalledTimes(1);
    });
});

import { describe, it, expect, beforeEach } from 'vitest';
import { Sound } from '../src/game_engine/sound_engine/sound';

describe('Sound', () => {
    let sound: Sound;

    beforeEach(() => {
        sound = new Sound('./sound/test.mp3', document);
    });

    it('appends a hidden, looping audio element to the document body', () => {
        const audioEl = document.body.querySelector('audio');
        expect(audioEl).not.toBeNull();
        expect(audioEl?.style.display).toBe('none');
        expect(audioEl?.getAttribute('loop')).toBe('true');
    });

    it('reports volume in 10% buckets, rounding down', () => {
        sound.setVolume(0);
        expect(sound.getVolumeInPercentage()).toBe('0%');

        sound.setVolume(0.35);
        expect(sound.getVolumeInPercentage()).toBe('30%');

        sound.setVolume(0.99);
        expect(sound.getVolumeInPercentage()).toBe('90%');

        sound.setVolume(1);
        expect(sound.getVolumeInPercentage()).toBe('100%');
    });

    it('lowers volume by a fixed step, floored at 0', () => {
        sound.setVolume(1);
        sound.lesserVolume();
        expect(sound.getVolume()).toBeCloseTo(0.9);

        sound.setVolume(0);
        sound.lesserVolume();
        expect(sound.getVolume()).toBe(0);
    });

    it('raises volume by a fixed step, capped at 1', () => {
        sound.setVolume(0.9);
        sound.growVolume();
        expect(sound.getVolume()).toBeCloseTo(1);

        sound.setVolume(1);
        sound.growVolume();
        expect(sound.getVolume()).toBe(1);
    });
});

import { describe, it, expect } from 'vitest';
import { MainMenu } from '../src/game_engine/menu/main_menu';

describe('MainMenu geometry', () => {
    it('treats the command Y position as the top edge of the button', () => {
        const game: any = { gameZone: { right: 819, bottom: 614 } };
        const menu = new MainMenu(game);

        // menuWidth is 290, so a 90-wide command centers between x=100 and x=190.
        expect(menu.isMouseOverCommand(150, 30, 20, 90, 30)).toBe(true);
        expect(menu.isMouseOverCommand(150, 20, 20, 90, 30)).toBe(true); // upper edge
        expect(menu.isMouseOverCommand(150, 50, 20, 90, 30)).toBe(true); // lower edge
        expect(menu.isMouseOverCommand(150, 51, 20, 90, 30)).toBe(false); // below the button
        expect(menu.isMouseOverCommand(50, 30, 20, 90, 30)).toBe(false); // left of the button
    });
});

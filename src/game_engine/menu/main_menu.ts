import { Game } from "../game";
import { MenuScreens } from "./screens";
import { MainMenuScreen } from "./screens/main_menu_screen";
import { MenuScreen } from "./screens/menu_screen";
import { SettingsMenuScreen } from "./screens/settings_menu_screen";

export class MainMenu {

    private game: Game;
    private currentMenuScreenName: string;
    private currentMenuScreen: MenuScreen;
    private menuCenterX: number;
    private commandSpace: number;
    private menuTopMargin: number;
    private menuX: number;
    private menuY: number;
    private menuWidth: number;
    private menuHeight: number;

    private mainMenuScreen: MenuScreen;
    private settingsMenuScreen: MenuScreen;

    constructor(game: Game) {
        this.game = game;
        this.currentMenuScreenName = "none"; // "main", "settings"
        this.menuWidth = 290;
        this.menuHeight = 498;
        this.menuCenterX = this.menuWidth / 2;
        this.menuX = this.game.gameZone.right / 2 - this.menuWidth / 2;
        this.menuY = this.game.gameZone.bottom / 2 - this.menuHeight / 2;
        this.commandSpace = 20;
        this.menuTopMargin = 20;

        this.mainMenuScreen = new MainMenuScreen(this.game, this, this.menuX, this.menuY, this.menuTopMargin, this.commandSpace);
        this.settingsMenuScreen = new SettingsMenuScreen(this.game, this, this.menuX, this.menuY, this.menuCenterX);
    }

    public handleMouseClickEvents(canvasMouseX: number, canvasMouseY: number): void {
        this.currentMenuScreen.handleMouseClickEvents(canvasMouseX, canvasMouseY);
    }

    public handleMouseMoveEvents(canvasMouseX: number, canvasMouseY: number): void {
        this.currentMenuScreen.handleMouseMoveEvents(canvasMouseX, canvasMouseY);
    }

    public isMouseOverCommand(
        mouseX: number,
        mouseY: number,
        commandPositionY: number,
        commandWidth: number,
        commandHeight: number
    ): boolean {
        return (
            mouseX >= this.getCommandLeftX(commandWidth) &&
            mouseX <= this.getCommandRightX(commandWidth) &&
            mouseY >= this.getCommandUpperY(commandPositionY) &&
            mouseY <= this.getCommandLowerY(commandPositionY, commandHeight)
        );
    }

    public closeMenu(): void {
        this.game.isMenuShown = false;
        this.currentMenuScreenName = "none";
        this.game.renderCurrentScene();
    }

    public showSettingsMenu(): void {
        this.currentMenuScreenName = "settings";
        this.setCurrentMenuScreen(MenuScreens.settings);
        this.game.renderCurrentScene();
        this.showBlankMenu(this.game.menuImage);
        this.getCurrentMenuScreen().showMenu(0, 0);
    }

    public getCommandLeftX(commandWidth: number): number {
        return this.menuWidth / 2 - commandWidth / 2;
    }

    public getCommandRightX(commandWidth: number): number {
        return this.menuWidth / 2 + commandWidth / 2;
    }

    public getCommandUpperY(commandY: number): number {
        return commandY;
    }

    public getCommandLowerY(commandY: number, commandHeight: number): number {
        return commandY + commandHeight;
    }

    public showMenu(mouseX: number, mouseY: number): void {
        this.setCurrentMenuScreen(MenuScreens.main);
        this.game.renderCurrentScene();
        this.currentMenuScreen.showMenu(mouseX, mouseY);
    }

    public showBlankMenu(image: CanvasImageSource): void {
        this.game.ctx.drawImage(image, this.menuX, this.menuY);
    }

    public convertToCanvasX(x: number): number {
        return this.menuX + x; 
    }

    public convertToCanvasY(y: number): number {
        return this.menuY + y; 
    }

    public setCurrentMenuScreen(menuScreenName: string): void {
        this.currentMenuScreen = this.getSceneByName(menuScreenName);
    }

    private getSceneByName(menuScreenName: string): MenuScreen {
        let screen: MenuScreen;

        switch (menuScreenName) {
            case MenuScreens.main: {
                screen = this.mainMenuScreen;
                break;
            }
            case MenuScreens.settings: {
                screen = this.settingsMenuScreen;
                break;
            }
            default: {
                screen = this.mainMenuScreen;
            }
        }

        return screen;
    }

    public getCurrentMenuScreen(): MenuScreen {
        return this.currentMenuScreen;
    }
}

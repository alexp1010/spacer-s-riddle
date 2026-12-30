import { Game } from "../../game";
import { MainMenu } from "../main_menu";
import { MenuScreens } from "../screens";
import { Button } from "../button";
import { MenuScreen } from "./menu_screen";

export class SettingsMenuScreen implements MenuScreen {
    private hoveredCommand: string | null = null;

    private settingsBackButton: Button;
    private volumeDownButton: Button;
    private volumeUpButton: Button;

    constructor(private game: Game,
                private menuManager: MainMenu,
                private menuX: number,
                private menuY: number,
                private menuCenterX: number) {

        this.hoveredCommand = null;
        this.settingsBackButton = new Button(this.menuCenterX, 210, "Back");
        this.volumeDownButton = new Button(35, 82, "-", 30, 5, 0, 5, 2, true);
        this.volumeUpButton = new Button(176, 82, "+", 30, 5, 0, 5, 2, true);
    }

    public showMenu(): void {
        this.game.ctx.fillStyle = "#000000";
        this.game.ctx.font = "30px Arial";
        this.game.ctx.fillText("Volume: ", this.menuManager.convertToCanvasX(this.menuCenterX - 50), this.menuManager.convertToCanvasY(50));
        this.volumeDownButton.renderLabel(this.game.ctx, this.menuX, this.menuY);
        this.volumeDownButton.renderFrame(this.game.ctx, this.menuX, this.menuY);

        this.game.ctx.fillText(this.game.gameSound.getVolumeInPercentage(), this.menuManager.convertToCanvasX(70), this.menuManager.convertToCanvasY(102));

        this.volumeUpButton.renderLabel(this.game.ctx, this.menuX, this.menuY);
        this.volumeUpButton.renderFrame(this.game.ctx, this.menuX, this.menuY);

        this.settingsBackButton.renderLabel(this.game.ctx, this.menuX, this.menuY);

        if (this.hoveredCommand === "back") {
            this.renderHighlight();
        }
    }

    private renderHighlight(): void {
        this.settingsBackButton.renderFrame(this.game.ctx, this.menuX, this.menuY);
    }

    public handleMouseMoveEvents(canvasMouseX: number, canvasMouseY: number): void {
        var menuMouseX = canvasMouseX - this.menuX;
        var menuMouseY = canvasMouseY - this.menuY;
        let newHoveredCommand: string | null = null;

        if (this.settingsBackButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            newHoveredCommand = "back";
        }

        if (newHoveredCommand !== this.hoveredCommand) {
            this.hoveredCommand = newHoveredCommand;
            this.game.renderCurrentScene();
            this.menuManager.showBlankMenu(this.game.menuImage);
            this.showMenu();
        }
    }

    private renderSettingsMenu(): void {
        this.showMenu();
    }

    public handleMouseClickEvents(canvasMouseX: number, canvasMouseY: number): void {
        var menuMouseX = canvasMouseX - this.menuX;
        var menuMouseY = canvasMouseY - this.menuY;

        if (this.volumeDownButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {

            if (this.game.gameSound.getBackgroundMusicVolume() > 0) {
                this.game.gameSound.lesserVolume();
            }

            this.game.renderCurrentScene();
            this.menuManager.showBlankMenu(this.game.menuImage);

            this.renderSettingsMenu();
        }
        else if (this.volumeUpButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {

            if (this.game.gameSound.getBackgroundMusicVolume() < 1) {
                this.game.gameSound.growVolume();
            }

            this.game.renderCurrentScene();
            this.menuManager.showBlankMenu(this.game.menuImage);

            this.renderSettingsMenu();
        }
        else if (this.settingsBackButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            this.menuManager.setCurrentMenuScreen(MenuScreens.main);

            this.game.renderCurrentScene();
            this.menuManager.getCurrentMenuScreen().showMenu(menuMouseX, menuMouseY);
        }
    }

}

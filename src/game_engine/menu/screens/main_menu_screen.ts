import { Game } from "../../game";
import { MainMenu } from "../main_menu";
import { Button } from "../button";
import { MenuScreen } from "./menu_screen";

export class MainMenuScreen implements MenuScreen {
    private hoveredCommand: string | null = null;

    private returnButton: Button;
    private newGameButton: Button;
    private settingsButton: Button;
    private exitButton: Button;

    constructor(private game: Game,
        private menuManager: MainMenu,
        private menuX: number,
        private menuY: number,
        private menuTopMargin: number,
        private commandSpace: number
    ) {
        this.hoveredCommand = null;

        const returnY = this.menuTopMargin;
        const newGameY = returnY + 50;
        const settingsY = newGameY + 50;
        const exitY = settingsY + 50;

        this.returnButton = new Button(this.menuManager.getCommandRightX(0), returnY, "Return");
        this.newGameButton = new Button(this.menuManager.getCommandRightX(0), newGameY, "New Game");
        this.settingsButton = new Button(this.menuManager.getCommandRightX(0), settingsY, "Settings");
        this.exitButton = new Button(this.menuManager.getCommandRightX(0), exitY, "Exit");
    }

    public showMenu(mouseX: number, mouseY: number): void {
        this.menuManager.showBlankMenu(this.game.menuImage);

        this.game.ctx.fillStyle = "#000000";
        this.game.ctx.font = "30px Arial";
        this.renderButtonLabel(this.returnButton);
        this.renderButtonLabel(this.newGameButton);
        this.renderButtonLabel(this.settingsButton);
        this.renderButtonLabel(this.exitButton);

        this.game.ctx.font = "16px Arial";
        this.game.ctx.fillText("x: " + mouseX, this.menuManager.convertToCanvasX(20), this.menuManager.convertToCanvasY(200));
        this.game.ctx.fillText("y: " + mouseY, this.menuManager.convertToCanvasX(110), this.menuManager.convertToCanvasY(200));
        this.game.ctx.fillText("canvas.rigth: " + this.game.gameZone.right, this.menuManager.convertToCanvasX(20), this.menuManager.convertToCanvasY(250));
        this.game.ctx.fillText("canvas.bottom: " + this.game.gameZone.bottom, this.menuManager.convertToCanvasX(20), this.menuManager.convertToCanvasY(300));

        if (this.hoveredCommand) {
            this.renderHighlight(this.hoveredCommand);
        }
    }

    private renderHighlight(commandName: string): void {
        let button: Button;
        switch (commandName) {
            case "return":
                button = this.returnButton;
                break;
            case "newGame":
                button = this.newGameButton;
                break;
            case "settings":
                button = this.settingsButton;
                break;
            case "exit":
                button = this.exitButton;
                break;
            default:
                return;
        }
        button.renderFrame(this.game.ctx, this.menuX, this.menuY);
    }

    private renderButtonLabel(button: Button): void {
        button.renderLabel(this.game.ctx, this.menuX, this.menuY);
    }

    public handleMouseMoveEvents(canvasMouseX: number, canvasMouseY: number): void {
        var menuMouseX = canvasMouseX - this.menuX;
        var menuMouseY = canvasMouseY - this.menuY;
        let newHoveredCommand: string | null = null;

        if (this.returnButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            newHoveredCommand = "return";
        } else if (this.newGameButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            newHoveredCommand = "newGame";
        } else if (this.settingsButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            newHoveredCommand = "settings";
        } else if (this.exitButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            newHoveredCommand = "exit";
        }

        if (newHoveredCommand !== this.hoveredCommand) {
            this.hoveredCommand = newHoveredCommand;
            this.game.renderCurrentScene();
            this.showMenu(menuMouseX, menuMouseY);
        }
    }

    public handleMouseClickEvents(canvasMouseX: number, canvasMouseY: number): void {
        var menuMouseX = canvasMouseX - this.menuX;
        var menuMouseY = canvasMouseY - this.menuY;

        if (this.returnButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            this.menuManager.closeMenu();
            this.game.returnToGame();
        }
        else if (this.newGameButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            this.game.startNewGame();
            this.menuManager.closeMenu();
            this.game.returnToGame();
        }
        else if (this.exitButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            this.menuManager.closeMenu();
            this.game.showStartingScreen();
        }
        else if (this.settingsButton.containsPoint(this.game.ctx, menuMouseX, menuMouseY)) {
            this.menuManager.showSettingsMenu();
        }
    }
}

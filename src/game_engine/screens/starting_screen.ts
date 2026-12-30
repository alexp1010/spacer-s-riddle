import { Game } from "../game";
import { Button } from "../menu/button";

export class StartingScreen {
    private startButton: Button;
    private settingsButton: Button;
    private credentialsButton: Button;
    private soundButton: Button;
    private hoveredCommand: string | null = null;

    constructor(private game: Game) {
        const centerX = this.game.canvas.width / 2;
        this.startButton = new Button(centerX, 195, "Start");
        this.settingsButton = new Button(centerX, 245, "Settings");
        this.credentialsButton = new Button(centerX, 295, "Credentials");
        this.soundButton = new Button(centerX, 345, "Sound On/Off");
    }

    public showScreen(): void {
        this.drawBackground();

        this.game.ctx.fillStyle = "#ffffff";
        this.game.ctx.textBaseline = "alphabetic";
        this.startButton.renderLabel(this.game.ctx, 0, 0);
        this.settingsButton.renderLabel(this.game.ctx, 0, 0);
        this.credentialsButton.renderLabel(this.game.ctx, 0, 0);
        this.soundButton.renderLabel(this.game.ctx, 0, 0);

        if (this.hoveredCommand) {
            this.getButton(this.hoveredCommand).renderFrame(this.game.ctx, 0, 0, "white");
        }
    }

    private drawBackground(): void {
        const image = this.game.startingScreenImage;
        const canvasWidth = this.game.canvas.width;
        const canvasHeight = this.game.canvas.height;
        const imageWidth = image.naturalWidth || image.width;
        const imageHeight = image.naturalHeight || image.height;

        if (!imageWidth || !imageHeight) {
            return;
        }

        const canvasRatio = canvasWidth / canvasHeight;
        const imageRatio = imageWidth / imageHeight;

        if (imageRatio > canvasRatio) {
            const sourceWidth = imageHeight * canvasRatio;
            const sourceX = (imageWidth - sourceWidth) / 2;
            this.game.ctx.drawImage(
                image,
                sourceX, 0, sourceWidth, imageHeight,
                0, 0, canvasWidth, canvasHeight
            );
        } else {
            const sourceHeight = imageWidth / canvasRatio;
            const sourceY = (imageHeight - sourceHeight) / 2;
            this.game.ctx.drawImage(
                image,
                0, sourceY, imageWidth, sourceHeight,
                0, 0, canvasWidth, canvasHeight
            );
        }
    }

    private getButton(commandName: string): Button {
        switch (commandName) {
            case "settings": return this.settingsButton;
            case "credentials": return this.credentialsButton;
            case "sound": return this.soundButton;
            default: return this.startButton;
        }
    }

    public handleMouseClickEvents(canvasMouseX: number, canvasMouseY: number): void {
        if (this.game.isStartingScreenShown && this.startButton.containsPoint(this.game.ctx, canvasMouseX, canvasMouseY)) {
            this.game.isStartingScreenShown = false;
            this.game.beginGame();
        }
    }

    public handleMouseMoveEvents(canvasMouseX: number, canvasMouseY: number): void {
        let newHoveredCommand: string | null = null;

        if (this.startButton.containsPoint(this.game.ctx, canvasMouseX, canvasMouseY)) {
            newHoveredCommand = "start";
        } else if (this.settingsButton.containsPoint(this.game.ctx, canvasMouseX, canvasMouseY)) {
            newHoveredCommand = "settings";
        } else if (this.credentialsButton.containsPoint(this.game.ctx, canvasMouseX, canvasMouseY)) {
            newHoveredCommand = "credentials";
        } else if (this.soundButton.containsPoint(this.game.ctx, canvasMouseX, canvasMouseY)) {
            newHoveredCommand = "sound";
        }

        if (newHoveredCommand !== this.hoveredCommand) {
            this.hoveredCommand = newHoveredCommand;
            this.showScreen();
        }
    }

    public isMouseOverSettingsCommand(mouseX: number, mouseY: number): boolean {
        return this.settingsButton.containsPoint(this.game.ctx, mouseX, mouseY);
    }

    public isMouseOverCredentialsCommand(mouseX: number, mouseY: number): boolean {
        return this.credentialsButton.containsPoint(this.game.ctx, mouseX, mouseY);
    }

    public isMouseOverSoundOnCommand(mouseX: number, mouseY: number): boolean {
        return this.soundButton.containsPoint(this.game.ctx, mouseX, mouseY);
    }
}

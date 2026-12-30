import { Game } from "../game";
import { Scene } from "./scene";
import { Scenes } from "./scenes";

export class Scene1 implements Scene {
    boardComputerImage: CanvasImageSource;
    menuIcon: CanvasImageSource;
    thoughtCloud: CanvasImageSource;
    private continueButtonLeftX = 360;
    private continueButtonUpperY = 145;
    private continueButtonWidth = 70;
    private continueButtonHeight = 20;

    constructor(private game: Game) {
        this.boardComputerImage = game.boardComputerImage;
        this.menuIcon = game.menuIcon;
        this.thoughtCloud = game.thoughtCloud;
    }

    public showScreen(): void {
        this.drawBackgroundImage();
        this.game.ctx.drawImage(this.game.thoughtCloud, 300, 0);
        this.game.ctx.drawImage(this.game.menuIcon, 10, 10);
        this.game.ctx.font = "16px Arial";
        this.game.ctx.textBaseline = "alphabetic";
        this.game.ctx.fillStyle = "#000000";
        this.game.ctx.fillText("Hmm, what was it?", 360, 70);
        this.game.ctx.fillText("It seems that I heard", 360, 100);
        this.game.ctx.fillText("some noise in the hall...", 360, 130);
        this.game.ctx.fillStyle = "green";
        this.game.ctx.fillText("continue...", 360, 160);
    }

    private drawBackgroundImage(): void {
        const image = this.game.boardComputerImage;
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
            // The new artwork is wider than the game surface. Crop its sides
            // while preserving its proportions instead of stretching it.
            const sourceWidth = imageHeight * canvasRatio;
            const sourceX = (imageWidth - sourceWidth) / 2;
            this.game.ctx.drawImage(
                image,
                sourceX, 0, sourceWidth, imageHeight,
                0, 0, canvasWidth, canvasHeight
            );
        } else {
            // Keep this branch for future scenes using a taller background.
            const sourceHeight = imageWidth / canvasRatio;
            const sourceY = (imageHeight - sourceHeight) / 2;
            this.game.ctx.drawImage(
                image,
                0, sourceY, imageWidth, sourceHeight,
                0, 0, canvasWidth, canvasHeight
            );
        }
    }

    public handleMouseMoveEvents(canvasMouseX: number, canvasMouseY: number): void {
    }

    public handleMouseClickEvents(canvasMouseX: number, canvasMouseY: number): void {
        if (this.isMouseInsideContinueButton(canvasMouseX, canvasMouseY)) {
            this.game.showScene(Scenes.scene2);
        }
    }

    private isMouseInsideContinueButton(mouseX: number, mouseY: number): boolean {
        return (
            mouseX > this.continueButtonLeftX &&
            mouseX < this.continueButtonLeftX + this.continueButtonWidth &&
            mouseY > this.continueButtonUpperY &&
            mouseY < this.continueButtonUpperY + this.continueButtonHeight
        );
    }
}

import { Game } from "../game";
import { Scene } from "./scene";

export class Scene2 implements Scene {
    sceneImage: CanvasImageSource;
    menuIcon: CanvasImageSource;

    constructor(private game: Game) {
        this.sceneImage = game.scene2Image;
        this.menuIcon = game.menuIcon;
    }

    public showScreen(): void {
        this.drawBackgroundImage();
        this.game.ctx.drawImage(this.game.menuIcon, 10, 10);
    }

    private drawBackgroundImage(): void {
        const image = this.game.scene2Image;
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

    public handleMouseMoveEvents(canvasMouseX: number, canvasMouseY: number): void {
    }

    public handleMouseClickEvents(canvasMouseX: number, canvasMouseY: number): void {
    }
}

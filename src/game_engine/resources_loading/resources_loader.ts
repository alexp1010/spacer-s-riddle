import { Game } from "./../game";

type GameImageProperty =
    | "boardComputerImage"
    | "menuIcon"
    | "thoughtCloud"
    | "menuImage"
    | "startingScreenImage"
    | "scene2Image";

interface AssetToLoad {
    property: GameImageProperty;
    src: string;
}

const ASSETS_TO_LOAD: AssetToLoad[] = [
    { property: "boardComputerImage", src: "./images/scene1.png" },
    { property: "menuIcon", src: "./images/menu_icon.png" },
    { property: "thoughtCloud", src: "./images/thought_cloud.png" },
    { property: "menuImage", src: "./images/menu_tablet_with_opacity.png" },
    { property: "startingScreenImage", src: "./images/space_view.png" },
    { property: "scene2Image", src: "./images/scene2.png" },
];

export class ResourcesLoader {

    constructor(private game: Game) { }

    public loadResources(): void {
        this.game.ctx.fillStyle = "#000000";
        this.game.ctx.font = "30px Arial";
        this.game.ctx.fillText("Loading Resources... ", 50, 50);
        this.showPercentage(0);

        this.loadAsset(0);
    }

    private loadAsset(index: number): void {
        if (index >= ASSETS_TO_LOAD.length) {
            this.game.loadGame();
            return;
        }

        const { property, src } = ASSETS_TO_LOAD[index];
        const image = new Image();
        image.addEventListener("load", () => {
            this.showPercentage(Math.round(((index + 1) / ASSETS_TO_LOAD.length) * 100));
            this.loadAsset(index + 1);
        });
        image.src = src;

        this.game[property] = image;
    }

    private showPercentage(percentage: number): void {
        this.game.ctx.clearRect(50, 50, 40, 100);
        this.game.ctx.font = "30px Arial";
        this.game.ctx.fillText(percentage + "%", 50, 90);
    }
}

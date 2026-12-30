import { Game } from "../game";
import { Scene } from "../scenes/scene";
import { Scene1 } from "../scenes/scene1";
import { Scene2 } from "../scenes/scene2";
import { Scenes } from "../scenes/scenes";
import { ProgressStorage } from "../settings/progress_storage";

export class ScenesManager {
    private currentScene: Scene;
    private scene1: Scene;
    private scene2: Scene;
    private progressStorage = new ProgressStorage();

    constructor(private game: Game) {
        this.scene1 = new Scene1(this.game);
        this.scene2 = new Scene2(this.game);
    }

    public setCurrentScene(sceneName: string): void {
        const { scene, name } = this.getSceneByName(sceneName);
        this.currentScene = scene;
        this.progressStorage.saveProgress({ currentScene: name });
    }

    public getInitialSceneName(): string {
        const progress = this.progressStorage.loadProgress();
        return progress ? progress.currentScene : Scenes.scene1;
    }

    private getSceneByName(sceneName: string): { scene: Scene; name: string } {
        switch (sceneName) {
            case Scenes.scene1: {
                return { scene: this.scene1, name: Scenes.scene1 };
            }
            case Scenes.scene2: {
                return { scene: this.scene2, name: Scenes.scene2 };
            }
            default: {
                return { scene: this.scene1, name: Scenes.scene1 };
            }
        }
    }

    public showCurrentScene(): void {
        this.currentScene.showScreen();
    }
    
    public handleMouseClickEvents(canvasMouseX: number, canvasMouseY: number): void {
        this.currentScene.handleMouseClickEvents(canvasMouseX, canvasMouseY);
    }

    public handleMouseMoveEvents(canvasMouseX: number, canvasMouseY: number): void {
        this.currentScene.handleMouseMoveEvents(canvasMouseX, canvasMouseY);
    }
}
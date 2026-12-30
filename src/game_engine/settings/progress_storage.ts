const PROGRESS_STORAGE_KEY = "spacers-riddle-progress";

export interface GameProgress {
    currentScene: string;
}

export class ProgressStorage {
    public loadProgress(): GameProgress | null {
        const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);

        if (!raw) {
            return null;
        }

        return JSON.parse(raw);
    }

    public saveProgress(progress: GameProgress): void {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    }
}

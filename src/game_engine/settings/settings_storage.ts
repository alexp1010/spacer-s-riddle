const SETTINGS_STORAGE_KEY = "spacers-riddle-settings";

export interface GameSettings {
    volume: number;
}

export class SettingsStorage {
    public loadSettings(): GameSettings | null {
        const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);

        if (!raw) {
            return null;
        }

        return JSON.parse(raw);
    }

    public saveSettings(settings: GameSettings): void {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    }
}

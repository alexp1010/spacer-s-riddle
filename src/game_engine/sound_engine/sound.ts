export class Sound {
    private sound: HTMLAudioElement;
    private step = 0.1;

    constructor(src: string, document: Document) {
        this.sound = document.createElement("audio");
        this.sound.src = src;
        this.sound.setAttribute("preload", "auto");
        this.sound.setAttribute("controls", "none");
        this.sound.setAttribute("autoplay", "true");
        this.sound.setAttribute("loop", "true");
        this.sound.style.display = "none";
        document.body.appendChild(this.sound);
    }

    public setMusic(musicName: string): void {
        this.sound.src = musicName;
    }

    public play(): void {
        this.sound.volume = 0.5;
        this.sound.play();
    };

    public pause(): void {
        this.sound.pause();
    };

    public getVolume(): number {
        return this.sound.volume;
    }

    public getVolumeInPercentage(): string {
        return Math.floor(this.sound.volume * 10) * 10 + "%";
    }

    public setVolume(volume: number): void {
        this.sound.volume = volume;
    }

    public lesserVolume(): void {
        if (this.sound.volume > 0) {
            var newSoundVolume = this.sound.volume - this.step;

            if (newSoundVolume >= 0 && newSoundVolume <= 1) {
                this.sound.volume = newSoundVolume;
            }
        }
    }

    public growVolume(): void {
        if (this.sound.volume < 1) {
            var newSoundVolume = this.sound.volume + this.step;

            if (newSoundVolume >= 0 && newSoundVolume <= 1) {
                this.sound.volume = newSoundVolume;
            }
        }
    }
}
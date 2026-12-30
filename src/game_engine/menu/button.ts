export class Button {
    private readonly font: string;

    constructor(
        private centerX: number,
        private topY: number,
        private label: string,
        private textHeight: number = 30,
        private paddingLeft: number = 5,
        private paddingTop: number = 0,
        private paddingRight: number = 5,
        private paddingBottom: number = 5,
        private square: boolean = false
    ) {
        this.font = this.textHeight + "px Arial";
    }

    public containsPoint(ctx: CanvasRenderingContext2D, mouseX: number, mouseY: number): boolean {
        const bounds = this.getBounds(ctx);
        return mouseX >= bounds.left && mouseX <= bounds.left + bounds.width &&
            mouseY >= bounds.top && mouseY <= bounds.top + bounds.height;
    }

    public renderLabel(ctx: CanvasRenderingContext2D, canvasX: number, canvasY: number): void {
        const bounds = this.getBounds(ctx);
        ctx.font = this.font;
        ctx.fillText(this.label, canvasX + bounds.left + (bounds.width - bounds.textWidth) / 2,
            canvasY + bounds.top + this.paddingTop + this.textHeight);
    }

    public renderFrame(ctx: CanvasRenderingContext2D, canvasX: number, canvasY: number, strokeStyle: string = "black"): void {
        const bounds = this.getBounds(ctx);
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 2;
        ctx.strokeRect(canvasX + bounds.left, canvasY + bounds.top, bounds.width, bounds.height);
    }

    private getBounds(ctx: CanvasRenderingContext2D): {
        left: number;
        top: number;
        width: number;
        height: number;
        textWidth: number;
    } {
        ctx.font = this.font;
        const metrics = typeof (ctx as any).measureText === "function"
            ? ctx.measureText(this.label)
            : null;
        const textWidth = metrics ? metrics.width : this.label.length * this.textHeight * 0.5;
        const naturalWidth = textWidth + this.paddingLeft + this.paddingRight;
        const naturalHeight = this.textHeight + this.paddingTop + this.paddingBottom;
        const width = this.square ? Math.max(naturalWidth, naturalHeight) : naturalWidth;
        const height = this.square ? width : naturalHeight;
        return {
            left: this.centerX - width / 2,
            top: this.topY,
            width: width,
            height: height,
            textWidth: textWidth
        };
    }
}

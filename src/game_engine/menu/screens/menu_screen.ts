export interface MenuScreen {
    showMenu(mouseX: number, mouseY: number): void;
    handleMouseMoveEvents(canvasMouseX: number, canvasMouseY: number): void;
    handleMouseClickEvents(canvasMouseX: number, canvasMouseY: number): void;
}
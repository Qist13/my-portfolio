export const TASKBAR_HEIGHT = 32;
export const MIN_WIN_W = 260;
export const MIN_WIN_H = 180;

export function initialPlacement(app, index) {
    const vw = window.innerWidth;
    const vh = window.innerHeight - TASKBAR_HEIGHT;
    const w = Math.min(app.width, vw - 16);
    const h = Math.min(app.height, vh - 16);
    const offset = (index % 6) * 28;
    const x = Math.max(8, Math.min((vw - w) / 2 - 40 + offset, vw - w - 8));
    const y = Math.max(8, Math.min((vh - h) / 2 - 40 + offset, vh - h - 8));
    return { x: Math.round(x), y: Math.round(y), w, h };
}

export function fitToViewport(win) {
    const vw = window.innerWidth;
    const vh = window.innerHeight - TASKBAR_HEIGHT;
    const w = Math.max(Math.min(win.w, vw - 16), Math.min(MIN_WIN_W, vw));
    const h = Math.max(Math.min(win.h, vh - 16), Math.min(MIN_WIN_H, vh));
    const x = Math.min(Math.max(win.x, 0), Math.max(vw - w, 0));
    const y = Math.min(Math.max(win.y, 0), Math.max(vh - h, 0));
    return { ...win, x, y, w, h };
}

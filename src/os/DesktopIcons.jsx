import { useEffect, useRef, useState } from "react";
import { TASKBAR_HEIGHT } from "./layout";

const CELL_W = 84;
const CELL_H = 84;
const PAD = 6;
const DRAG_THRESHOLD = 4;
const STORAGE_KEY = "desktop-icon-positions";

function loadPositions() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    } catch {
        return {};
    }
}

function savePositions(positions) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
    } catch {
        return;
    }
}

function gridSize() {
    const cols = Math.max(1, Math.floor((window.innerWidth - PAD * 2) / CELL_W));
    const rows = Math.max(
        1,
        Math.floor((window.innerHeight - TASKBAR_HEIGHT - PAD * 2) / CELL_H),
    );
    return { cols, rows };
}

function useGridSize() {
    const [size, setSize] = useState(gridSize);
    useEffect(() => {
        const onResize = () => setSize(gridSize());
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);
    return size;
}

const key = (c) => `${c.col},${c.row}`;

function nearestFree(cell, taken, { cols, rows }) {
    let best = null;
    let bestDist = Infinity;
    for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
            if (taken.has(`${col},${row}`)) continue;
            const dist = (col - cell.col) ** 2 + (row - cell.row) ** 2;
            if (dist < bestDist) {
                best = { col, row };
                bestDist = dist;
            }
        }
    }
    return best ?? cell;
}

function resolveLayout(apps, positions, grid) {
    const taken = new Set();
    const layout = {};
    apps.forEach((app, i) => {
        const saved = positions[app.id];
        const wanted = saved
            ? {
                  col: Math.min(saved.col, grid.cols - 1),
                  row: Math.min(saved.row, grid.rows - 1),
              }
            : { col: Math.floor(i / grid.rows), row: i % grid.rows };
        const cell = taken.has(key(wanted))
            ? nearestFree(wanted, taken, grid)
            : wanted;
        taken.add(key(cell));
        layout[app.id] = cell;
    });
    return layout;
}

function DesktopIcons({ apps, isMobile, selected, onSelect, onOpen }) {
    const grid = useGridSize();
    const [positions, setPositions] = useState(loadPositions);
    const [drag, setDrag] = useState(null);
    const pending = useRef(null);
    const justDragged = useRef(false);

    const layout = resolveLayout(apps, positions, grid);

    const onPointerDown = (id, e) => {
        if (isMobile || e.button !== 0) return;
        pending.current = { id, startX: e.clientX, startY: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
        const p = pending.current;
        if (!p) return;
        const dx = e.clientX - p.startX;
        const dy = e.clientY - p.startY;
        if (!drag && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
        setDrag({ id: p.id, dx, dy });
    };

    const onPointerUp = () => {
        const p = pending.current;
        pending.current = null;
        if (!p || !drag) return;

        const from = layout[drag.id];
        const target = {
            col: Math.min(
                Math.max(Math.round(from.col + drag.dx / CELL_W), 0),
                grid.cols - 1,
            ),
            row: Math.min(
                Math.max(Math.round(from.row + drag.dy / CELL_H), 0),
                grid.rows - 1,
            ),
        };
        const occupant = apps.find(
            (a) => a.id !== drag.id && key(layout[a.id]) === key(target),
        );

        const next = { ...layout, [drag.id]: target };
        if (occupant) next[occupant.id] = from;
        setPositions(next);
        savePositions(next);
        setDrag(null);
        justDragged.current = true;
        setTimeout(() => {
            justDragged.current = false;
        }, 0);
    };

    return (
        <nav aria-label="Desktop" className="absolute inset-0">
            {apps.map((app) => {
                const cell = layout[app.id];
                const dragging = drag?.id === app.id;
                const isSelected = selected === app.id;
                return (
                    <button
                        key={app.id}
                        type="button"
                        className={`absolute w-[76px] flex flex-col items-center gap-1 p-1 text-white text-center outline-none cursor-pointer touch-none ${
                            dragging ? "z-10 opacity-70" : ""
                        }`}
                        style={{
                            left: PAD + cell.col * CELL_W + (CELL_W - 76) / 2,
                            top: PAD + cell.row * CELL_H,
                            transform: dragging
                                ? `translate(${drag.dx}px, ${drag.dy}px)`
                                : undefined,
                        }}
                        onPointerDown={(e) => onPointerDown(app.id, e)}
                        onPointerMove={onPointerMove}
                        onPointerUp={onPointerUp}
                        onPointerCancel={() => {
                            pending.current = null;
                            setDrag(null);
                        }}
                        onClick={(e) => {
                            e.stopPropagation();
                            if (justDragged.current) {
                                justDragged.current = false;
                                return;
                            }
                            if (isMobile) onOpen(app.id);
                            else onSelect(app.id);
                        }}
                        onDoubleClick={() => onOpen(app.id)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                onOpen(app.id);
                            }
                        }}
                        onFocus={() => onSelect(app.id)}
                    >
                        <span
                            className={
                                isSelected
                                    ? "opacity-70 [filter:sepia(1)_hue-rotate(190deg)_saturate(4)]"
                                    : ""
                            }
                        >
                            <app.Icon className="w-8 h-8" />
                        </span>
                        <span
                            className={`px-0.5 leading-tight ${isSelected ? "selected-label" : "[text-shadow:1px_1px_0_#000]"}`}
                        >
                            {app.desktopLabel ?? app.title}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
}

export default DesktopIcons;

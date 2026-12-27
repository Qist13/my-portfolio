import { useRef } from "react";
import { TASKBAR_HEIGHT, MIN_WIN_W, MIN_WIN_H } from "./layout";

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

function Glyph({ type }) {
    const paths = {
        min: <rect x="1" y="6" width="6" height="2" />,
        max: (
            <>
                <rect x="0" y="0" width="9" height="2" />
                <rect x="0" y="0" width="1" height="8" />
                <rect x="8" y="0" width="1" height="8" />
                <rect x="0" y="7" width="9" height="1" />
            </>
        ),
        restore: (
            <>
                <rect x="2" y="0" width="6" height="2" />
                <rect x="7" y="0" width="1" height="5" />
                <rect x="0" y="3" width="6" height="2" />
                <rect x="0" y="3" width="1" height="5" />
                <rect x="5" y="3" width="1" height="5" />
                <rect x="0" y="7" width="6" height="1" />
            </>
        ),
        close: [0, 1, 2, 3, 4, 5, 6].map((row) => (
            <g key={row}>
                <rect x={row + 0.5} y={row} width="2" height="1" />
                <rect x={6.5 - row} y={row} width="2" height="1" />
            </g>
        )),
    };
    return (
        <svg
            viewBox="0 0 9 8"
            width="9"
            height="8"
            shapeRendering="crispEdges"
            aria-hidden="true"
        >
            {paths[type]}
        </svg>
    );
}

function Window({
    app,
    win,
    active,
    isMobile,
    onFocus,
    onClose,
    onMinimize,
    onToggleMax,
    onMove,
    onResize,
    children,
}) {
    const drag = useRef(null);
    const maximized = isMobile || win.maximized;

    const beginDrag = (mode, e) => {
        if (maximized || e.button !== 0) return;
        if (mode === "move" && e.target.closest("button")) return;
        drag.current = {
            mode,
            startX: e.clientX,
            startY: e.clientY,
            x: win.x,
            y: win.y,
            w: win.w,
            h: win.h,
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        e.preventDefault();
    };

    const onPointerMove = (e) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;
        const vw = window.innerWidth;
        const vh = window.innerHeight - TASKBAR_HEIGHT;
        if (d.mode === "move") {
            onMove(
                clamp(d.x + dx, 60 - d.w, vw - 60),
                clamp(d.y + dy, 0, vh - 22),
            );
        } else {
            onResize(
                clamp(d.w + dx, MIN_WIN_W, vw - d.x),
                clamp(d.h + dy, MIN_WIN_H, vh - d.y),
            );
        }
    };

    const endDrag = () => {
        drag.current = null;
    };

    const style = maximized
        ? { left: 0, top: 0, right: 0, bottom: TASKBAR_HEIGHT, zIndex: win.z }
        : {
              left: win.x,
              top: win.y,
              width: win.w,
              height: win.h,
              zIndex: win.z,
          };

    return (
        <section
            role="dialog"
            aria-label={app.title}
            className={`raised fixed flex flex-col p-[3px] ${win.minimized ? "hidden" : ""}`}
            style={style}
            onPointerDown={onFocus}
        >
            <header
                className={`titlebar ${active ? "" : "inactive"} flex items-center gap-1 h-[18px] pl-0.5 pr-0.5 select-none touch-none`}
                onPointerDown={(e) => beginDrag("move", e)}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onDoubleClick={(e) => {
                    if (!isMobile && !e.target.closest("button")) onToggleMax();
                }}
            >
                <app.Icon className="w-4 h-4 shrink-0" />
                <h2 className="flex-1 truncate font-bold text-[13px] leading-none">
                    {app.title}
                </h2>
                <div className="flex items-center">
                    <button
                        type="button"
                        className="title-btn"
                        aria-label="Minimize"
                        onClick={onMinimize}
                    >
                        <Glyph type="min" />
                    </button>
                    {!isMobile && (
                        <button
                            type="button"
                            className="title-btn"
                            aria-label={win.maximized ? "Restore" : "Maximize"}
                            onClick={onToggleMax}
                        >
                            <Glyph type={win.maximized ? "restore" : "max"} />
                        </button>
                    )}
                    <button
                        type="button"
                        className="title-btn ml-0.5"
                        aria-label="Close"
                        onClick={onClose}
                    >
                        <Glyph type="close" />
                    </button>
                </div>
            </header>

            <div className="@container flex-1 min-h-0 mt-[3px] flex flex-col">
                {children}
            </div>

            {!maximized && (
                <div
                    className="absolute right-0 bottom-0 w-4 h-4 cursor-nwse-resize touch-none"
                    onPointerDown={(e) => beginDrag("resize", e)}
                    onPointerMove={onPointerMove}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    aria-hidden="true"
                >
                    <svg viewBox="0 0 12 12" className="w-3 h-3 absolute right-[3px] bottom-[3px]">
                        <path d="M11 1 1 11M11 5 5 11M11 9 9 11" stroke="#fff" />
                        <path d="M12 2 2 12M12 6 6 12M12 10 10 12" stroke="#808080" />
                    </svg>
                </div>
            )}
        </section>
    );
}

export default Window;

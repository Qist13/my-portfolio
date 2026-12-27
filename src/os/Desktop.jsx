import { useCallback, useEffect, useRef, useState } from "react";
import { APPS, APP_LIST } from "../apps/registry";
import Window from "./Window";
import Taskbar from "./Taskbar";
import StartMenu from "./StartMenu";
import { useIsMobile } from "./useIsMobile";
import { TASKBAR_HEIGHT, initialPlacement, fitToViewport } from "./layout";

const DEFAULT_APP = "about";

const topZ = (wins) => wins.reduce((m, w) => Math.max(m, w.z), 0);

function newWindow(id, wins) {
    return {
        id,
        ...initialPlacement(APPS[id], wins.length),
        z: topZ(wins) + 1,
        minimized: false,
        maximized: false,
    };
}

function initialWindows() {
    const fromHash = window.location.hash.slice(1);
    const id = APPS[fromHash] ? fromHash : DEFAULT_APP;
    return [newWindow(id, [])];
}

function DesktopIcon({ app, selected, isMobile, onSelect, onOpen }) {
    return (
        <button
            type="button"
            className="w-[76px] flex flex-col items-center gap-1 p-1 text-white text-center outline-none cursor-pointer"
            onClick={(e) => {
                e.stopPropagation();
                if (isMobile) onOpen();
                else onSelect();
            }}
            onDoubleClick={onOpen}
            onKeyDown={(e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    onOpen();
                }
            }}
            onFocus={onSelect}
        >
            <span className={selected ? "opacity-70 [filter:sepia(1)_hue-rotate(190deg)_saturate(4)]" : ""}>
                <app.Icon className="w-8 h-8" />
            </span>
            <span
                className={`px-0.5 leading-tight ${selected ? "selected-label" : ""}`}
            >
                {app.desktopLabel ?? app.title}
            </span>
        </button>
    );
}

function Desktop() {
    const isMobile = useIsMobile();
    const [windows, setWindows] = useState(initialWindows);
    const [selectedIcon, setSelectedIcon] = useState(null);
    const [startOpen, setStartOpen] = useState(false);
    const [poweredOff, setPoweredOff] = useState(false);
    const startButton = useRef(null);
    const startMenu = useRef(null);

    const visible = windows.filter((w) => !w.minimized);
    const activeId = visible.length
        ? visible.reduce((a, b) => (b.z > a.z ? b : a)).id
        : null;

    const update = useCallback((id, patch) => {
        setWindows((ws) =>
            ws.map((w) => (w.id === id ? { ...w, ...patch } : w)),
        );
    }, []);

    const openApp = useCallback((id) => {
        setStartOpen(false);
        setWindows((ws) => {
            if (!ws.some((w) => w.id === id)) return [...ws, newWindow(id, ws)];
            return ws.map((w) =>
                w.id === id ? { ...w, minimized: false, z: topZ(ws) + 1 } : w,
            );
        });
    }, []);

    const focus = useCallback((id) => {
        setWindows((ws) => {
            const top = topZ(ws);
            const win = ws.find((w) => w.id === id);
            if (!win || win.z === top) return ws;
            return ws.map((w) => (w.id === id ? { ...w, z: top + 1 } : w));
        });
    }, []);

    const close = (id) => setWindows((ws) => ws.filter((w) => w.id !== id));

    const onTaskbarClick = (id) => {
        if (id === activeId) update(id, { minimized: true });
        else openApp(id);
    };

    useEffect(() => {
        const url = activeId
            ? `#${activeId}`
            : window.location.pathname + window.location.search;
        window.history.replaceState(null, "", url);
    }, [activeId]);

    useEffect(() => {
        const onResize = () => setWindows((ws) => ws.map(fitToViewport));
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    useEffect(() => {
        if (!startOpen) return;
        const onPointerDown = (e) => {
            if (
                startMenu.current?.contains(e.target) ||
                startButton.current?.contains(e.target)
            )
                return;
            setStartOpen(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        return () => document.removeEventListener("pointerdown", onPointerDown);
    }, [startOpen]);

    if (poweredOff) {
        return (
            <button
                type="button"
                className="fixed inset-0 bg-black text-[#ff9a1f] flex flex-col items-center justify-center gap-6 text-xl md:text-3xl px-6 text-center cursor-pointer"
                onClick={() => {
                    setWindows(initialWindows());
                    setPoweredOff(false);
                }}
            >
                It's now safe to turn off your computer.
                <span className="text-sm text-white/60">
                    (Click anywhere to start it back up.)
                </span>
            </button>
        );
    }

    return (
        <main
            className="fixed inset-0 bg-desk overflow-hidden select-none"
            onClick={() => setSelectedIcon(null)}
        >
            <h1 className="sr-only">Qi Kun Xia, Software Developer</h1>

            <nav
                aria-label="Desktop"
                className="absolute top-0 left-0 p-2 flex flex-col flex-wrap content-start gap-3"
                style={{ height: `calc(100% - ${TASKBAR_HEIGHT}px)` }}
            >
                {APP_LIST.map((app) => (
                    <DesktopIcon
                        key={app.id}
                        app={app}
                        isMobile={isMobile}
                        selected={selectedIcon === app.id}
                        onSelect={() => setSelectedIcon(app.id)}
                        onOpen={() => openApp(app.id)}
                    />
                ))}
            </nav>

            {windows.map((win) => {
                const app = APPS[win.id];
                const Content = app.Component;
                return (
                    <Window
                        key={win.id}
                        app={app}
                        win={win}
                        active={win.id === activeId}
                        isMobile={isMobile}
                        onFocus={() => focus(win.id)}
                        onClose={() => close(win.id)}
                        onMinimize={() => update(win.id, { minimized: true })}
                        onToggleMax={() =>
                            update(win.id, { maximized: !win.maximized })
                        }
                        onMove={(x, y) => update(win.id, { x, y })}
                        onResize={(w, h) => update(win.id, { w, h })}
                    >
                        <div className="contents select-text">
                            <Content openApp={openApp} />
                        </div>
                    </Window>
                );
            })}

            {startOpen && (
                <StartMenu
                    ref={startMenu}
                    apps={APP_LIST}
                    onOpenApp={openApp}
                    onShutDown={() => {
                        setStartOpen(false);
                        setPoweredOff(true);
                    }}
                    onClose={(refocus) => {
                        setStartOpen(false);
                        if (refocus) startButton.current?.focus();
                    }}
                />
            )}

            <Taskbar
                ref={startButton}
                windows={windows}
                apps={APPS}
                activeId={activeId}
                startOpen={startOpen}
                onStartClick={(e) => {
                    e.stopPropagation();
                    setStartOpen((o) => !o);
                }}
                onWindowClick={onTaskbarClick}
            />
        </main>
    );
}

export default Desktop;

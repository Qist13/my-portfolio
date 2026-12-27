import { forwardRef, useEffect, useState } from "react";
import { ComputerIcon } from "./icons";
import { TASKBAR_HEIGHT } from "./layout";

function Clock() {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 15000);
        return () => clearInterval(timer);
    }, []);

    return (
        <time
            dateTime={now.toISOString()}
            className="thin-sunken h-[22px] px-2.5 flex items-center shrink-0 tabular-nums"
        >
            {now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
        </time>
    );
}

const Taskbar = forwardRef(function Taskbar(
    { windows, apps, activeId, startOpen, onStartClick, onWindowClick },
    startRef,
) {
    return (
        <footer
            className="fixed bottom-0 inset-x-0 z-[10000] bg-face flex items-center gap-1 px-[3px] shadow-[inset_0_1px_#dfdfdf,inset_0_2px_#fff]"
            style={{ height: TASKBAR_HEIGHT }}
        >
            <button
                ref={startRef}
                type="button"
                className="btn !min-w-0 !px-1.5 font-bold shrink-0"
                aria-pressed={startOpen}
                aria-haspopup="menu"
                aria-expanded={startOpen}
                onClick={onStartClick}
            >
                <span className="flex items-center gap-1">
                    <ComputerIcon className="w-4 h-4" />
                    Start
                </span>
            </button>

            <div className="w-0.5 h-[22px] border-l border-shade border-r border-r-white mx-0.5 shrink-0" />

            <nav
                aria-label="Open windows"
                className="flex-1 min-w-0 flex gap-1 overflow-hidden"
            >
                {windows.map((win) => {
                    const app = apps[win.id];
                    const active = win.id === activeId;
                    return (
                        <button
                            key={win.id}
                            type="button"
                            className={`btn !min-w-0 !justify-start flex-1 max-w-40 ${active ? "font-bold" : ""}`}
                            aria-pressed={active}
                            onClick={() => onWindowClick(win.id)}
                            title={app.title}
                        >
                            <span className="flex items-center gap-1.5 min-w-0">
                                <app.Icon className="w-4 h-4 shrink-0" />
                                <span className="truncate hidden sm:inline">
                                    {app.title}
                                </span>
                            </span>
                        </button>
                    );
                })}
            </nav>

            <Clock />
        </footer>
    );
});

export default Taskbar;

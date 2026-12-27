import { forwardRef, useEffect, useRef } from "react";
import { socials } from "../data/socials";
import { PowerIcon } from "./icons";
import { TASKBAR_HEIGHT } from "./layout";

const itemClass =
    "w-full flex items-center gap-2.5 px-2 py-1.5 text-left cursor-pointer outline-none hover:bg-navy hover:text-white focus-visible:bg-navy focus-visible:text-white";

const StartMenu = forwardRef(function StartMenu(
    { apps, onOpenApp, onShutDown, onClose },
    menuRef,
) {
    const firstItem = useRef(null);

    useEffect(() => {
        firstItem.current?.focus();
    }, []);

    const onKeyDown = (e) => {
        if (e.key === "Escape") {
            onClose(true);
            return;
        }
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault();
        const items = [...e.currentTarget.querySelectorAll("[role=menuitem]")];
        const i = items.indexOf(document.activeElement);
        const next = e.key === "ArrowDown" ? i + 1 : i - 1;
        items[(next + items.length) % items.length]?.focus();
    };

    return (
        <div
            ref={menuRef}
            role="menu"
            aria-label="Start menu"
            className="raised fixed left-0.5 z-[10001] flex p-[3px] w-60"
            style={{ bottom: TASKBAR_HEIGHT - 2 }}
            onKeyDown={onKeyDown}
        >
            <div className="w-7 shrink-0 bg-gradient-to-t from-navy to-[#1084d0] flex items-end justify-center pb-2">
                <span className="text-white text-lg font-bold [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                    Qi Kun <span className="font-normal text-hilite">Xia</span>
                </span>
            </div>

            <ul className="flex-1 min-w-0">
                {apps.map((app, i) => (
                    <li key={app.id}>
                        <button
                            ref={i === 0 ? firstItem : undefined}
                            type="button"
                            role="menuitem"
                            className={itemClass}
                            onClick={() => onOpenApp(app.id)}
                        >
                            <app.Icon className="w-6 h-6 shrink-0" />
                            {app.title}
                        </button>
                    </li>
                ))}
                <li role="separator" className="separator my-1 mx-0.5" />
                {socials.map((s) => (
                    <li key={s.name}>
                        <a
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            role="menuitem"
                            className={itemClass}
                            onClick={() => onClose(false)}
                        >
                            <s.icon className="w-5 h-5 mx-0.5 shrink-0" />
                            {s.name}
                        </a>
                    </li>
                ))}
                <li role="separator" className="separator my-1 mx-0.5" />
                <li>
                    <button
                        type="button"
                        role="menuitem"
                        className={itemClass}
                        onClick={onShutDown}
                    >
                        <PowerIcon className="w-6 h-6 shrink-0" />
                        Shut Down...
                    </button>
                </li>
            </ul>
        </div>
    );
});

export default StartMenu;

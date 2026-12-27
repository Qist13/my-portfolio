import { useState } from "react";
import { projects } from "../data/projects";
import StatusBar from "./StatusBar";

const openLink = (url) => window.open(url, "_blank", "noopener,noreferrer");

function ProjectsApp() {
    const [selected, setSelected] = useState(0);
    const project = projects[selected];

    return (
        <>
            <div className="flex items-center gap-2 mb-[3px] shrink-0">
                <span className="pl-1">Address</span>
                <div className="field flex-1 truncate">C:\Qikun\Projects</div>
            </div>

            <div className="flex-1 min-h-0 flex flex-col @2xl:flex-row gap-[3px]">
                <ul
                    aria-label="Projects"
                    className="sunken bg-white flex-1 min-h-0 overflow-auto p-2 grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] gap-2 content-start"
                >
                    {projects.map((p, i) => (
                        <li key={p.title}>
                            <button
                                type="button"
                                aria-current={i === selected}
                                onClick={() => setSelected(i)}
                                onDoubleClick={() => openLink(p.link)}
                                className="w-full flex flex-col items-center gap-1 p-1 cursor-pointer outline-none group"
                            >
                                <img
                                    src={p.image}
                                    alt=""
                                    loading="lazy"
                                    className={`w-16 h-16 object-contain ${i === selected ? "opacity-75" : ""}`}
                                />
                                <span
                                    className={`text-xs text-center leading-tight px-0.5 group-focus-visible:outline-dotted group-focus-visible:outline-1 ${
                                        i === selected ? "selected-label" : ""
                                    }`}
                                >
                                    {p.title}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>

                <aside className="sunken bg-white shrink-0 overflow-auto p-3 max-h-[50%] @2xl:max-h-none @2xl:w-72 flex flex-col gap-2">
                    <div className="thin-sunken bg-face/40 h-40 shrink-0 flex items-center justify-center p-2">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="max-w-full max-h-full object-contain"
                        />
                    </div>
                    <h3 className="text-base font-bold text-navy">
                        {project.title}
                    </h3>
                    <p className="leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                        {project.tags.split(",").map((tag) => (
                            <span
                                key={tag}
                                className="thin-sunken bg-face px-1.5 py-0.5 text-xs"
                            >
                                {tag.trim()}
                            </span>
                        ))}
                    </div>
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn self-start mt-1"
                    >
                        View on GitHub
                    </a>
                </aside>
            </div>

            <StatusBar
                items={[
                    `${projects.length} object(s)`,
                    "Double-click to open on GitHub",
                ]}
            />
        </>
    );
}

export default ProjectsApp;

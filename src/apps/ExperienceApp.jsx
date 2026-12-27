import { useState } from "react";
import { experiences } from "../data/experience";
import StatusBar from "./StatusBar";

function ExperienceApp() {
    const [selected, setSelected] = useState(0);
    const job = experiences[selected];

    return (
        <>
            <div className="flex-1 min-h-0 flex flex-col @lg:flex-row gap-[3px]">
                <ul
                    aria-label="Companies"
                    className="sunken bg-white p-[3px] shrink-0 overflow-auto max-h-32 @lg:max-h-none @lg:w-52"
                >
                    {experiences.map((exp, i) => (
                        <li key={exp.company}>
                            <button
                                type="button"
                                aria-current={i === selected}
                                onClick={() => setSelected(i)}
                                className={`w-full flex items-center gap-2 px-1.5 py-1 text-left cursor-pointer outline-none focus-visible:outline-dotted focus-visible:outline-1 ${
                                    i === selected ? "bg-navy text-white" : ""
                                }`}
                            >
                                <img
                                    src={exp.logo}
                                    alt=""
                                    className="w-5 h-5 object-contain bg-white shrink-0"
                                />
                                <span className="truncate">{exp.company}</span>
                            </button>
                        </li>
                    ))}
                </ul>

                <article className="sunken bg-white flex-1 min-h-0 overflow-auto p-4">
                    <div className="flex items-center gap-3 mb-3">
                        <img
                            src={job.logo}
                            alt={`${job.company} logo`}
                            className="w-14 h-14 object-contain shrink-0"
                        />
                        <div className="min-w-0">
                            <h3 className="text-lg font-bold text-navy">
                                {job.website ? (
                                    <a
                                        href={job.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline-offset-2 hover:underline"
                                    >
                                        {job.company}
                                    </a>
                                ) : (
                                    job.company
                                )}
                            </h3>
                            <p className="font-bold">{job.role}</p>
                            <p className="text-shade">{job.duration}</p>
                        </div>
                        {job.website && (
                            <a
                                href={job.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn ml-auto self-start shrink-0"
                            >
                                Visit website
                            </a>
                        )}
                    </div>
                    <div className="separator mb-3" />
                    <ul className="list-disc pl-5 flex flex-col gap-2 leading-relaxed">
                        {job.points.map((point) => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>
                </article>
            </div>
            <StatusBar
                items={[
                    `${experiences.length} object(s)`,
                    job.website?.replace(/^https?:\/\/(www\.)?/, "") ?? job.duration,
                ]}
            />
        </>
    );
}

export default ExperienceApp;

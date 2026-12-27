import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { ComputerIcon } from "../os/icons";

const TYPING_SPEED_MS = 25;

const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function TypedText({ text }) {
    const [count, setCount] = useState(() =>
        reducedMotion() ? text.length : 0,
    );

    useEffect(() => {
        if (count >= text.length) return;
        const timer = setTimeout(() => setCount(count + 1), TYPING_SPEED_MS);
        return () => clearTimeout(timer);
    }, [count, text.length]);

    return (
        <div className="grid">
            <p className="invisible col-start-1 row-start-1">{text}</p>
            <p className="col-start-1 row-start-1" aria-label={text}>
                <span aria-hidden="true">
                    {text.slice(0, count)}
                    <span
                        className={`inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-black ${
                            count >= text.length ? "animate-pulse" : ""
                        }`}
                    />
                </span>
            </p>
        </div>
    );
}

function AboutApp({ openApp }) {
    const { name, title, tagline, about, education, skills } = profile;

    return (
        <div className="flex-1 min-h-0 overflow-auto p-3 flex flex-col gap-4">
            <div className="flex items-center gap-4">
                <div className="sunken bg-desk p-2 shrink-0">
                    <ComputerIcon className="w-14 h-14" />
                </div>
                <div className="min-w-0">
                    <p className="text-xs text-shade">Hi, my name is</p>
                    <h2 className="text-2xl @md:text-3xl font-bold leading-tight">
                        {name}
                    </h2>
                    <p className="text-base font-bold text-navy">{title}</p>
                    <p className="text-shade">{tagline}</p>
                </div>
            </div>

            <fieldset className="group-box">
                <legend>About me</legend>
                <div className="field p-3 leading-relaxed">
                    <TypedText text={about} />
                </div>
            </fieldset>

            <fieldset className="group-box">
                <legend>Education</legend>
                <div className="flex flex-wrap justify-between gap-x-4">
                    <p className="font-bold">{education.school}</p>
                    <p className="text-shade">{education.date}</p>
                </div>
                <p>{education.degree}</p>
            </fieldset>

            <fieldset className="group-box">
                <legend>Skills</legend>
                <dl className="grid @md:grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
                    {skills.map((s) => (
                        <div key={s.label} className="contents">
                            <dt className="font-bold">{s.label}:</dt>
                            <dd className="mb-1 @md:mb-0">{s.value}</dd>
                        </div>
                    ))}
                </dl>
            </fieldset>

            <div className="flex flex-wrap justify-end gap-2 mt-auto">
                <button type="button" className="btn" onClick={() => openApp("experience")}>
                    Experience
                </button>
                <button type="button" className="btn" onClick={() => openApp("projects")}>
                    Projects
                </button>
                <button type="button" className="btn" onClick={() => openApp("contact")}>
                    Contact Me
                </button>
            </div>
        </div>
    );
}

export default AboutApp;

import AboutApp from "./AboutApp";
import ExperienceApp from "./ExperienceApp";
import ProjectsApp from "./ProjectsApp";
import ResumeApp from "./ResumeApp";
import ContactApp from "./ContactApp";
import {
    ComputerIcon,
    BriefcaseIcon,
    FolderIcon,
    DocumentIcon,
    EnvelopeIcon,
} from "../os/icons";

export const APP_LIST = [
    {
        id: "about",
        title: "About Me",
        Icon: ComputerIcon,
        Component: AboutApp,
        width: 620,
        height: 640,
    },
    {
        id: "experience",
        title: "Experience",
        Icon: BriefcaseIcon,
        Component: ExperienceApp,
        width: 760,
        height: 500,
    },
    {
        id: "projects",
        title: "Projects",
        Icon: FolderIcon,
        Component: ProjectsApp,
        width: 820,
        height: 560,
    },
    {
        id: "resume",
        title: "Resume.pdf",
        Icon: DocumentIcon,
        Component: ResumeApp,
        width: 720,
        height: 760,
    },
    {
        id: "contact",
        title: "Contact Me",
        Icon: EnvelopeIcon,
        Component: ContactApp,
        width: 520,
        height: 520,
    },
];

export const APPS = Object.fromEntries(APP_LIST.map((app) => [app.id, app]));

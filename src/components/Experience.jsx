import ExperienceCard from "./ExperienceCard";
import DreamschoolsLogo from "../assets/logos/dreamschools.png";
import DefinityLogo from "../assets/logos/definity.png";
import AvanteIOLogo from "../assets/logos/avante-io.png";
import ScrawlrLogo from "../assets/logos/scrawlr.png";

const experiences = [
    {
        company: "Scrawlr",
        role: "Backend Software Engineering Intern",
        duration: "Jan 2026 - Apr 2026",
        points: [
            "Designed and built a cron-based email notification feature in a Node.js backend that queries booking data to identify eligible tenants, delivering 40+ emails per month",
            "Built location-based search for short-term accommodations with Google Places autocomplete, filtering 350+ listings with a 110 ms average response time",
            "Collaborated with a front-end engineer to plan and deliver end-to-end features, designing the PostgreSQL schema and building REST APIs with Fastify in TypeScript",
        ],
        logo: ScrawlrLogo,
    },
    {
        company: "Avante IO",
        role: "Software Engineering Intern",
        duration: "May 2025 - Aug 2025",
        points: [
            "Built an asynchronous job processing system in Python using Celery tasks for AI-powered analysis of files stored in AWS S3, implementing job queuing, status tracking, and automatic retries on failure",
            "Normalized PostgreSQL schemas across 4 tables to eliminate redundant data and wrote migrations that moved 12,700+ records with zero data loss",
            "Migrated Django API endpoints from OAuth 1.0 to OAuth 2.0 in Apigee, replacing per-request signature verification with bearer tokens",
        ],
        logo: AvanteIOLogo,
    },
    {
        company: "Definity",
        role: "Test Automation Developer Intern",
        duration: "Sept 2024 - Dec 2024",
        points: [
            "Automated monthly Jira error reporting with Excel VBA scripts that fetch and format the data, saving 16 hours of manual work per month",
            "Built end-to-end automated tests in Tricentis Tosca, reducing production defects by 9%",
        ],
        logo: DefinityLogo,
    },
    {
        company: "Dreamschools",
        role: "Full-Stack Software Developer Intern",
        duration: "Jan 2023 - Aug 2023",
        points: [
            "Developed RESTful APIs and React components for a marketplace web app using Node.js, JavaScript, HTML, and CSS",
            "Reduced page load latency by 85% by implementing pagination and adding PostgreSQL indexes on frequently filtered and sorted columns",
            "Built the cart checkout workflow, processing over $75,000 in monthly transactions",
        ],
        logo: DreamschoolsLogo,
    },
];

function Experience() {
    return (
        <div className="text-accent text-3xl">
            Experience
            {experiences.map((experience) => (
                <ExperienceCard
                    key={experience.company}
                    experience={experience}
                />
            ))}
        </div>
    );
}

export default Experience;

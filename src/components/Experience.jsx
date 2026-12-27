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
            "Designed and implemented a scheduled email notification system in Node.js, querying booking data to identify eligible tenants and delivering 120+ emails monthly",
            "Built location-based accommodation search using Google Places Autocomplete, filtering 350+ listings with an average response time of 110 ms",
            "Designed PostgreSQL schemas and developed REST APIs using Fastify and TypeScript, collaborating with frontend engineers to deliver end-to-end product features",
        ],
        logo: ScrawlrLogo,
    },
    {
        company: "Avante IO",
        role: "Software Engineering Intern",
        duration: "May 2025 - Aug 2025",
        points: [
            "Developed an asynchronous job processing pipeline using Python and Celery to execute AI-powered analysis of files in AWS S3, implementing task queuing, status tracking, and automatic retries",
            "Redesigned and normalized PostgreSQL schemas across three tables, eliminating redundant data and migrating 12,700+ records with zero data loss",
        ],
        logo: AvanteIOLogo,
    },
    {
        company: "Definity",
        role: "Test Automation Developer Intern",
        duration: "Sept 2024 - Dec 2024",
        points: [
            "Automated monthly Jira error reporting with Excel VBA scripts that fetch and format the data, saving 16 hours of manual work per month",
            "Developed 65+ end-to-end automated test cases in Tricentis Tosca across 7 business workflows, reducing production defects by 9%",
        ],
        logo: DefinityLogo,
    },
    {
        company: "Dreamschools",
        role: "Full-Stack Software Developer Intern",
        duration: "Jan 2023 - Aug 2023",
        points: [
            "Built multi-item cart checkout using JavaScript, Node.js, and Stripe, processing $75K+ monthly",
            "Reduced page load latency by 85% by implementing pagination and adding PostgreSQL indexes on frequently filtered and sorted columns",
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

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  projectUrl: string;
  githubUrl?: string;
  visual: "agents" | "food" | "health" | "relay";
};

const projects: Project[] = [
  {
    number: "01",
    title: "Multi-Agent AI Vendor Bid Evaluation",
    category: "AGENTIC AI · FEATURED PROJECT",
    description:
      "A team of AI agents that analyzes procurement bids clause by clause, helping teams make faster, clearer decisions.",
    tags: ["LangChain", "LangGraph", "FastAPI", "React"],
    projectUrl: "https://poshalanavateja-bidpilot-app-cr0k.onrender.com/projects",
    githubUrl: "https://github.com/poshalanavateja/Vendor-Bid-Evaluation-Ai",
    visual: "agents",
  },
  {
    number: "02",
    title: "Zordr",
    category: "FULL STACK · COMMERCE",
    description:
      "A campus food ordering company I co-built, with real-time inventory and role-based workflows for vendors.",
    tags: ["React Native", "Node.js", "PostgreSQL"],
    projectUrl: "https://www.zordr.in/",
    visual: "food",
  },
  {
    number: "03",
    title: "Parkinson’s Prediction",
    category: "MACHINE LEARNING · HEALTHCARE",
    description:
      "A multimodal model combining handwriting and voice signals for Parkinson’s disease prediction.",
    tags: ["TensorFlow", "Python", "OpenCV"],
    projectUrl: "https://parkinsons-disease-prediction-ml.vercel.app",
    visual: "health",
  },
  {
    number: "04",
    title: "Relay",
    category: "PRODUCT DESIGN · WORKSPACE",
    description:
      "An internal ticketing workspace to file defects, find owners, and keep every handoff moving.",
    tags: ["React", "TypeScript", "Workspace"],
    projectUrl: "https://relay-production-bc91e9a8.up.railway.app/workspace",
    visual: "relay",
  },
];

function ProjectVisual({ type }: { type: Project["visual"] }) {
  if (type === "agents")
    return (
      <div className="project-art art-agents">
        <img
          src="/images/vendor-bid-bidpilot.png"
          alt="BidPilot interface for comparing government requirements with vendor bids"
          width="2880"
          height="1620"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  if (type === "food")
    return (
      <div className="project-art art-food">
        <img
          src="/images/zordr-logo.png"
          alt="Zordr campus food ordering brand logo"
          width="512"
          height="512"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  if (type === "health")
    return (
      <div className="project-art art-health">
        <img
          src="/images/parkinsons-neuropredict.jpg"
          alt="NeuroPredict interface for detecting Parkinson's early with AI"
          width="2000"
          height="1130"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  return (
    <div className="project-art art-relay">
      <img
        src="/images/relay-workspace.png"
        alt="Relay workspace sign-in screen with green quality operations branding"
        width="1600"
        height="902"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card ${project.number === "01" ? "project-featured" : ""}`}>
      <a
        className="project-card-link"
        href={project.projectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} project`}
      />
      <ProjectVisual type={project.visual} />
      <div className="project-info">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>/{project.number}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tag-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="project-links">
          <span className="project-primary-action">
            View project <ArrowUpRight size={18} />
          </span>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              Source code <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="work-section section-wrap">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">01 / SELECTED WORK</p>
          <h2>
            Ideas made <span className="gradient-text">real.</span>
          </h2>
        </div>
        <p>
          From intelligent agents to products people use. Here’s a selection of what I’ve built.
        </p>
      </Reveal>
      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal key={project.number} delay={index * 70}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

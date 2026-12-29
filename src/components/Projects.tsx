import { Reveal } from "./Reveal";

type Project = {
  index: string;
  title: string;
  description: string;
  stack: string[];
  flagship?: boolean;
  liveUrl?: string;
  githubUrl?: string;
};

const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Multi-Agent AI Vendor Bid Evaluation",
    description:
      "GDG Agentathon 2025: Multi-agent LLM system built with LangChain & FastAPI for automated clause-level procurement analysis.",
    stack: ["LangChain", "LangGraph", "FastAPI", "Gemini 2.0", "React"],
    flagship: true,
    liveUrl: "https://poshalanavateja.github.io/Vendor-Bid-Evaluation-Ai/",
    githubUrl: "https://github.com/poshalanavateja/Vendor-Bid-Evaluation-Ai",
  },
  {
    index: "02",
    title: "Zordr — Campus Food Ordering Ecosystem",
    description:
      "Multi-tenant food ordering ecosystem with RBAC & real-time inventory tracking; sold MVP to client for ₹80,000 ($1,000 USD).",
    stack: ["React Native", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma"],
  },
  {
    index: "03",
    title: "Multimodal Parkinson's Disease Prediction",
    description:
      "Biomedical ML system fusing EfficientNetB0 handwriting CNN & Random Forest voice classifier (92.3% test accuracy).",
    stack: ["Python", "TensorFlow", "scikit-learn", "OpenCV", "EfficientNetB0"],
    liveUrl: "https://parkinsons-disease-prediction-ml.vercel.app",
  },
  {
    index: "04",
    title: "Relay · Internal Ticketing",
    description:
      "File a defect, find its owner, and track the handoff.",
    stack: ["React", "TypeScript", "Ticketing", "Workspace"],
    liveUrl: "https://relay-production-bc91e9a8.up.railway.app/workspace",
  },
];

function Card({ p }: { p: Project }) {
  const handleClick = (e: React.MouseEvent) => {
    if (p.liveUrl) {
      const target = e.target as HTMLElement;
      if (target.closest("a")) return;
      window.open(p.liveUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <article
      onClick={handleClick}
      className={`grain group relative flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:border-primary/50 sm:p-8 ${
        p.liveUrl ? "cursor-pointer hover:bg-surface/80" : ""
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
          <span>{p.index}</span>
          <div className="flex items-center gap-2">
            {p.flagship && <span className="text-primary font-semibold">flagship · GDG Agentathon 2025</span>}
            {p.liveUrl && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-mono text-primary border border-primary/20">
                Live Demo ↗
              </span>
            )}
          </div>
        </div>
        <h3
          className={`mt-4 font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors ${
            p.flagship ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          {p.liveUrl ? (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              {p.title}
              <span className="text-sm font-normal text-muted-foreground group-hover:text-primary">↗</span>
            </a>
          ) : (
            p.title
          )}
        </h3>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed sm:text-base">{p.description}</p>
      </div>

      <div className="mt-8">
        <ul className="flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
            >
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-6 font-mono text-xs">
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw text-primary font-semibold flex items-center gap-1"
              onClick={(e) => e.stopPropagation()}
            >
              Live Demo ↗
            </a>
          )}
          <a
            href={p.githubUrl || "https://github.com/poshalanavateja"}
            target="_blank"
            rel="noopener noreferrer"
            className="link-draw text-foreground hover:text-primary"
            onClick={(e) => e.stopPropagation()}
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="mx-auto w-full max-w-none px-6 py-24 sm:px-12 lg:px-16 sm:py-32">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Selected work</h2>
        <span className="font-mono text-xs text-muted-foreground">04 projects</span>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal
            key={p.index}
            delay={i * 80}
            className={p.flagship ? "lg:col-span-2" : "lg:col-span-1"}
          >
            <div className="h-full">
              <Card p={{ ...p }} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

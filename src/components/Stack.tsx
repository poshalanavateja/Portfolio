import { ArrowUpRight, Code2, Database, Workflow } from "lucide-react";
import { Reveal } from "./Reveal";

const groups = [
  {
    icon: <Workflow size={27} />,
    title: "AI & machine learning",
    text: "Designing useful intelligence with agents, multimodal models, and thoughtful evaluation.",
    items: ["LangChain", "LangGraph", "TensorFlow", "scikit-learn", "OpenCV"],
  },
  {
    icon: <Code2 size={27} />,
    title: "Product engineering",
    text: "Building smooth experiences across the browser and mobile, with a focus on the details.",
    items: ["React", "React Native", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    icon: <Database size={27} />,
    title: "Systems & backend",
    text: "Connecting interfaces to reliable APIs, data models, and real-world workflows.",
    items: ["FastAPI", "Node.js", "Express", "PostgreSQL", "Prisma"],
  },
];

export function Stack() {
  return (
    <section id="stack" className="expertise-section">
      <div className="section-wrap">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">02 / WHAT I DO</p>
            <h2>
              Built to solve <span className="gradient-text">real problems.</span>
            </h2>
          </div>
          <p>
            I work across the stack to bring ambitious ideas into focus and into people’s hands.
          </p>
        </Reveal>
        <div className="expertise-grid">
          {groups.map((group, index) => (
            <Reveal key={group.title} delay={index * 80}>
              <article className="expertise-card">
                <div className="expertise-icon">{group.icon}</div>
                <h3>{group.title}</h3>
                <p>{group.text}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ArrowUpRight className="expertise-arrow" size={22} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { Sparkles, Terminal, Compass } from "lucide-react";
import { Reveal } from "./Reveal";

type LensKey = "mindset" | "craft" | "next";

const lenses: Record<
  LensKey,
  {
    code: string;
    label: string;
    icon: typeof Sparkles;
    headline: string;
    detail: string;
    signal: string;
  }
> = {
  mindset: {
    code: "01",
    label: "Mindset",
    icon: Sparkles,
    headline: "AI meets useful product design.",
    detail:
      "I like turning complex multi-agent workflows and machine learning models into calm, intuitive tools people actually enjoy using.",
    signal: "CURIOSITY → CLARITY",
  },
  craft: {
    code: "02",
    label: "Craft",
    icon: Terminal,
    headline: "End-to-end ownership, zero fluff.",
    detail:
      "Whether it’s training a multimodal classifier or wiring a responsive full-stack interface, I care about speed, reliability, and sharp details.",
    signal: "PROTOTYPE → PRODUCTION",
  },
  next: {
    code: "03",
    label: "Next",
    icon: Compass,
    headline: "Ready to build with ambitious teams.",
    detail:
      "Looking for software engineering roles where I can ship high-impact AI systems, learn fast from sharp teammates, and own real outcomes.",
    signal: "STATUS → OPEN TO ROLES",
  },
};

const lensOrder: LensKey[] = ["mindset", "craft", "next"];

export function About() {
  const [activeLens, setActiveLens] = useState<LensKey>("mindset");
  const current = lenses[activeLens];
  const ActiveIcon = current.icon;

  return (
    <section id="about" className="about-section section-wrap">
      <Reveal className="about-label">
        <p className="eyebrow">03 / THE PERSON BEHIND THE WORK</p>
      </Reveal>
      <div className="about-layout">
        <Reveal>
          <h2>
            Curious by nature.
            <br />
            <span className="gradient-text">Engineer by practice.</span>
          </h2>
          <div className="about-facts">
            <div>
              <span>FOCUS</span>
              <strong>AI · full stack · ML</strong>
            </div>
            <div>
              <span>STATUS</span>
              <strong>Open to engineering roles</strong>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90} className="about-console-wrap">
          <div className="about-console">
            <div className="console-topbar">
              <div className="console-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="console-file">navateja.profile</span>
              <span className="console-live">
                <i aria-hidden="true" />
                AVAILABLE
              </span>
            </div>

            <div className="console-tabs" role="tablist" aria-label="About perspectives">
              {lensOrder.map((key) => {
                const item = lenses[key];
                const isActive = key === activeLens;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`console-tab ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveLens(key)}
                  >
                    <span>{item.code}</span>
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="console-body" role="tabpanel">
              <div className="console-badge">
                <ActiveIcon size={14} />
                <span>{current.signal}</span>
              </div>
              <h3>{current.headline}</h3>
              <p>{current.detail}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

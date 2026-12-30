import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-glow hero-glow-violet" aria-hidden="true" />
      <div className="hero-glow hero-glow-mint" aria-hidden="true" />
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow">
          <span className="status-dot" /> SOFTWARE ENGINEER · AI BUILDER
        </p>
        <h1 id="hero-title">
          Building what’s
          <br />
          <span className="gradient-text">next</span> with code.
        </h1>
        <p className="hero-description">
          I’m Poshala Navateja. I turn ambitious ideas into useful AI systems and polished digital
          products — from the first prototype to the real world.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore my work <ArrowUpRight size={20} />
          </a>
          <a className="button button-outline" href="#contact">
            Get in touch <ArrowUpRight size={20} />
          </a>
        </div>
        <a className="scroll-cue" href="#work">
          SCROLL TO EXPLORE <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}

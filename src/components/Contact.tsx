import { useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { Reveal } from "./Reveal";

const email = "poshalanavateja@gmail.com";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <footer id="contact" className="contact-section">
      <div className="contact-glow" aria-hidden="true" />
      <div className="section-wrap contact-inner">
        <Reveal>
          <p className="eyebrow">04 / LET’S CONNECT</p>
          <h2>
            Have something
            <br />
            <span className="gradient-text">great in mind?</span>
          </h2>
          <p className="contact-description">
            I’d love to hear about your idea, team, or the problem you’re trying to solve.
          </p>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${email}`}>
              Start a conversation <ArrowUpRight size={20} />
            </a>
            <button className="button button-outline" type="button" onClick={copy}>
              <Copy size={18} /> {copied ? "Email copied" : "Copy email"}
            </button>
          </div>
        </Reveal>
        <div className="footer-bottom">
          <a className="footer-brand" href="#top">
            <img className="brand-mark" src="/navateja-mark.svg" alt="" width="29" height="32" />
            NAVATEJA<span>.</span>
          </a>
          <span>© {new Date().getFullYear()} Poshala Navateja</span>
          <div>
            <a href="https://github.com/poshalanavateja" target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={15} />
            </a>
            <a
              href="https://www.linkedin.com/in/poshalanavateja/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

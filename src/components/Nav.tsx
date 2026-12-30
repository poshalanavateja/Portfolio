import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Expertise" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a
          className="brand"
          href="#top"
          onClick={() => setOpen(false)}
          aria-label="Navateja, back to top"
        >
          <img className="brand-mark" src="/navateja-mark.svg" alt="" width="34" height="38" />
          <span>
            NAVATEJA<span className="brand-period">.</span>
          </span>
        </a>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a
            className="nav-mobile-cta"
            href="mailto:poshalanavateja@gmail.com"
            onClick={() => setOpen(false)}
          >
            Let’s talk <ArrowUpRight size={18} />
          </a>
        </div>
        <a className="nav-cta" href="mailto:poshalanavateja@gmail.com">
          Let’s talk <ArrowUpRight size={18} />
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
    </header>
  );
}

import { useEffect, useState } from "react";
import { profile } from "../data.js";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Work", "#work"],
  ["Projects", "#projects"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav--solid" : ""}`}>
      <div className="wrap nav__inner">
        <a href="#top"  className="logo" aria-label="Home">
          <span className="logo__mark" aria-hidden="true">
            <svg viewBox="0 0 20 20"><rect x="4" y="10" width="3" height="6" /><rect x="8.5" y="6" width="3" height="10" /><rect x="13" y="8" width="3" height="8" /></svg>
          </span>
          {profile.shortName}
        </a>

        <ul className={`nav__links ${open ? "is-open" : ""}`}>
          {links.map(([label, href]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>

        <div className="nav__right">
          <a href="#contact" className="btn btn--primary btn--sm">Contact Me</a>
          <button className="nav__toggle" aria-label="Menu" onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}

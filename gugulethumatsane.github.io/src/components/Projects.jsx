import { useState } from "react";
import { projects } from "../data.js";

const filters = [
  { key: "all", label: "All" },
  { key: "ds", label: "DS" },
  { key: "web", label: "Web Dev" },
  { key: "both", label: "DS + Web Dev" },
];

const typeLabel = { ds: "Data Science", web: "Web Dev", both: "DS + Web Dev" };

export default function Projects() {
  const [active, setActive] = useState("all");

  // "DS" and "Web Dev" also include combined projects
  const shown = projects.filter(
    (p) => active === "all" || p.type === active || (p.type === "both" && active !== "both")
  );

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <p className="eyebrow">Projects</p>
        <h2 className="section__title">Selected projects</h2>

        <div className="filters">
          {filters.map((f) => (
            <button
              key={f.key}
              className={`filter ${active === f.key ? "is-active" : ""}`}
              onClick={() => setActive(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid">
          {shown.map((p, i) => (
            <article className="card project" key={p.title + i}>
              <p className="project__type"><span className="badge__dot" />{typeLabel[p.type]}</p>
              <h3 className="card__title">{p.title}</h3>
              <p className="project__desc">{p.description}</p>
              <p className="stack">{p.stack.join(" · ")}</p>
              <div className="project__links">
                {p.code && <a href={p.code} target="_blank" rel="noreferrer">Code →</a>}
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo →</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

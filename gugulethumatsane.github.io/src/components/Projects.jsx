import Section from "./Section.jsx";
import Featured from "./Featured.jsx";
import { work } from "../data.js";

export default function Projects() {
  return (
    <Section id="work" num="02" title="SELECTED WORK">
      <Featured />
      <div className="work">
        {work.map((w, i) => {
          const Tag = w.link ? "a" : "div";
          return (
            <Tag key={w.title} className="work__item"
              {...(w.link ? { href: w.link, target: "_blank", rel: "noreferrer" } : {})}>
              <div className="work__image">
                {w.image
                  ? <img src={w.image} alt={w.title} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                  : <span className="mono">[ {String(i + 1).padStart(2, "0")} · add screenshot ]</span>}
              </div>
              <div className="work__info">
                <h3>{w.title}</h3>
                <p className="mono">{w.meta.join(" · ")}</p>
              </div>
            </Tag>
          );
        })}
      </div>
    </Section>
  );
}

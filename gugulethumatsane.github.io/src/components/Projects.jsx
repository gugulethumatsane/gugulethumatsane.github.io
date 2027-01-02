import Section from "./Section.jsx";
import { caseStudies, otherWork } from "../data.js";

const steps = [
  ["problem", "The problem"],
  ["data", "The data"],
  ["approach", "What I did"],
  ["result", "The result"],
];

function CaseStudy({ cs, index }) {
  return (
    <article className="case">
      <div className="case__head">
        <div className="case__image">
          {cs.image
            ? <img src={cs.image} alt={cs.title} onError={(e) => { e.currentTarget.style.display = "none"; }} />
            : <span className="mono">[ add screenshot or chart ]</span>}
          <span className="case__num mono">CASE {String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="case__intro">
          <p className="mono label">{cs.tag}</p>
          <h3>{cs.title}</h3>
          <p className="case__summary">{cs.summary}</p>
          <p className="mono case__tools">{cs.tools.join(" · ")}</p>
          {cs.links?.length > 0 && (
            <div className="case__links">
              {cs.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="mono">{l.label} ↗</a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="case__steps">
        {steps.map(([key, label], i) => (
          <div className="case__step" key={key}>
            <p className="mono case__step-label"><span>0{i + 1}</span> {label}</p>
            <p>{cs[key]}</p>
          </div>
        ))}
      </div>

      {cs.stack?.length > 0 && (
        <div className="case__stack">
          <p className="mono case__step-label"><span>05</span> Tech stack</p>
          <dl>
            {cs.stack.map((row) => (
              <div className="case__stack-row" key={row.layer}>
                <dt className="mono">{row.layer}</dt>
                <dd>{row.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="work" num="02" title="CASE STUDIES">
      {caseStudies.map((cs, i) => <CaseStudy cs={cs} index={i} key={cs.title} />)}

      {otherWork?.length > 0 && (
        <div className="also">
          <p className="mono also__label">ALSO BUILT</p>
          {otherWork.map((w) => {
            const Tag = w.link ? "a" : "div";
            return (
              <Tag key={w.title} className="also__item"
                {...(w.link ? { href: w.link, target: "_blank", rel: "noreferrer" } : {})}>
                <span className="also__title">{w.title}</span>
                <span className="mono also__meta">{w.meta.join(" · ")}</span>
              </Tag>
            );
          })}
        </div>
      )}
    </Section>
  );
}

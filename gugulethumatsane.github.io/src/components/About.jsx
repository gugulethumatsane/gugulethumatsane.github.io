import Section from "./Section.jsx";
import { about } from "../data.js";

export default function About() {
  return (
    <Section id="about" num="01" title="ABOUT ME">
      <div className="about">
        {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        {about.signoff && <p className="about__signoff">{about.signoff}</p>}
      </div>
      {about.stats && (
        <div className="stats">
          {about.stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat__value">{s.value}</div>
              <div className="mono stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

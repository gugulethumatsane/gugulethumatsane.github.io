import Section from "./Section.jsx";
import { experience } from "../data.js";

export default function Experience() {
  return (
    <Section id="experience" num="04" title="EXPERIENCE & EDUCATION">
      <ol className="timeline">
        {experience.map((e, i) => (
          <li key={i}>
            <span className="mono timeline__period">{e.period}</span>
            <div>
              <h3>{e.title}</h3>
              <p className="timeline__place">{e.place}</p>
              <p className="timeline__note">{e.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

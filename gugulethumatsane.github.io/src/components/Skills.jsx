import Section from "./Section.jsx";
import { skills } from "../data.js";

export default function Skills() {
  return (
    <Section id="skills" num="03" title="SKILLS">
      <div className="skillgroups">
        {skills.groups.map((g, i) => (
          <div className="skillgroup" key={g.title}>
            <h3><span className="mono">0{i + 1}</span>{g.title}</h3>
            <ul>
              {g.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
      {skills.learning?.length > 0 && (
        <p className="learning mono">
          <span>CURRENTLY DEEPENING →</span> {skills.learning.join(" · ")}
        </p>
      )}
    </Section>
  );
}

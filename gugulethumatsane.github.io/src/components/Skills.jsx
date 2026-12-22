import { skills } from "../data.js";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <p className="eyebrow">Skills</p>
        <h2 className="section__title">What I work with</h2>

        <div className="core">
          <span className="core__label">Core stack</span>
          {skills.core.map((s) => <span className="core__pill" key={s}>{s}</span>)}
        </div>

        <div className="skills">
          {skills.groups.map((g) => (
            <div className="card" key={g.title}>
              <h3 className="card__title">{g.title}</h3>
              <div className="chips">
                {g.items.map((item) => <span className="chip" key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

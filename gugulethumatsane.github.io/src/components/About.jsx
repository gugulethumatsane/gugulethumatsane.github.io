import { about } from "../data.js";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <p className="eyebrow">About</p>
        <h2 className="section__title">{about.heading}</h2>
        <div className="about">
          <div className="about__text">
            {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="stats">
            {about.stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat__value">{s.value}</div>
                <div className="stat__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

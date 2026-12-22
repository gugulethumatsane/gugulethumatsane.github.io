import { featured } from "../data.js";

export default function Featured() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <p className="eyebrow">Real Life Work</p>
        <h2 className="section__title">Built for real customers</h2>

        <article className="featured">
          <div className="featured__shot">
            {featured.image
              ? <img src={featured.image} alt={`${featured.name} website`} />
              : <span>[ screenshot of {featured.name} ]</span>}
          </div>
          <div className="featured__body">
            <p className="badge"><span className="badge__dot" />{featured.badge}</p>
            <h3 className="featured__name">{featured.name}</h3>
            <p className="featured__desc">{featured.description}</p>
            <p className="stack">Developed with: {featured.stack.join(" · ")}</p>
            <a href={featured.url} className="btn btn--primary" target="_blank" rel="noreferrer">Visit Website</a>
          </div>
        </article>
      </div>
    </section>
  );
}

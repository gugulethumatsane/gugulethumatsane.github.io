import { featured } from "../data.js";

export default function Featured() {
  if (!featured) return null;
  return (
    <a href={featured.url} target="_blank" rel="noreferrer" className="featured">
      <div className="featured__image">
        {featured.image
          ? <img src={featured.image} alt={`${featured.name} website`} onError={(e) => { e.currentTarget.style.display = "none"; }} />
          : <span className="mono">[ add screenshot ]</span>}
      </div>
      <div className="featured__body">
        <p className="mono label">{featured.badge}</p>
        <h3>{featured.name} <span>↗</span></h3>
        <p className="featured__desc">{featured.description}</p>
        <p className="mono featured__stack">{featured.stack.join(" · ")}</p>
      </div>
    </a>
  );
}

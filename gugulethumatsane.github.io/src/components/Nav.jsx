import { profile } from "../data.js";

export default function Nav() {
  return (
    <nav className="nav">
      <div className="wrap nav__inner">
        <a href="#top" className="wordmark">{profile.wordmark}</a>
        <span className="mono nav__tag">{profile.tagline}</span>
      </div>
    </nav>
  );
}

import { profile } from "../data.js";

export default function Hero() {
  const base = import.meta.env.BASE_URL;
  return (
    <header className="hero" id="top">
      <video
        className="hero__video"
        src={`${base}hero.mp4`}
        poster={`${base}hero-poster.jpg`}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="hero__overlay" />

      <div className="wrap hero__content">
        <p className="badge"><span className="badge__dot" />{profile.badge}</p>
        <h1 className="hero__title">
          {profile.headline.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p className="hero__lead">{profile.intro}</p>
        <div className="btns">
          <a href="#projects" className="btn btn--primary">See My Work</a>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll down"><span /></a>
    </header>
  );
}

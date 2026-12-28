import { useEffect, useRef } from "react";
import { intro } from "../data.js";

// Background video, with the fix that makes it autoplay on phones
function HeroVideo() {
  const base = import.meta.env.BASE_URL;
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    const play = () => v.play().catch(() => {});
    play();
    // If the phone blocked autoplay, start on the first tap or scroll
    const events = ["touchstart", "click", "scroll"];
    const once = () => { play(); events.forEach((e) => window.removeEventListener(e, once)); };
    events.forEach((e) => window.addEventListener(e, once, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, once));
  }, []);

  return (
    <video ref={ref} className="intro__video" poster={`${base}hero-poster.jpg`}
      autoPlay muted loop playsInline preload="auto" aria-hidden="true">
      <source src={`${base}hero.mp4`} type="video/mp4" />
    </video>
  );
}

export default function Hero() {
  return (
    <header id="top" className="intro">
      <HeroVideo />
      <div className="intro__overlay" />
      <div className="wrap intro__content">
        <p className="mono label">{intro.label}</p>
        <h1 className="intro__headline">{intro.headline}</h1>
        <p className="intro__text">{intro.text}</p>
        <ul className="focus">
          {intro.focus.map((f, i) => (
            <li key={f}><span className="mono">0{i + 1}</span>{f}</li>
          ))}
        </ul>
        <a href="#work" className="mono cta">[ {intro.cta} ]</a>
      </div>
    </header>
  );
}

import { useEffect, useRef } from "react";
import { profile } from "../data.js";

export default function Hero() {
  const base = import.meta.env.BASE_URL;
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Phones only autoplay videos that are muted. React doesn't always write
    // the "muted" attribute into the page, so set it here as well.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const tryPlay = () => video.play().catch(() => {});
    tryPlay();

    // If the phone still blocked autoplay (e.g. Low Power Mode),
    // start the video on the visitor's first tap or scroll.
    const events = ["touchstart", "click", "scroll"];
    const onFirstTouch = () => {
      tryPlay();
      events.forEach((e) => window.removeEventListener(e, onFirstTouch));
    };
    events.forEach((e) => window.addEventListener(e, onFirstTouch, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, onFirstTouch));
  }, []);

  return (
    <header className="hero" id="top">
      <video
        ref={videoRef}
        className="hero__video"
        poster={`${base}hero-poster.jpg`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      >
        <source src={`${base}hero.mp4`} type="video/mp4" />
      </video>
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
          <a href="#contact" className="btn btn--ghost">Let's Talk</a>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll down"><span /></a>
    </header>
  );
}

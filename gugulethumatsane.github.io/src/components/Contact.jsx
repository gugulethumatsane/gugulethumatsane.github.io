import { profile } from "../data.js";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <p className="eyebrow eyebrow--center">Contact</p>
        <h2 className="contact__title">Let's build something.</h2>
        <p className="contact__lead">
          I'm open to junior and entry-level roles, internships and freelance projects. The fastest way to reach me is email.
        </p>
        <div className="btns btns--center">
          <a href={`mailto:${profile.email}`} className="btn btn--primary">Email Me</a>
          <a href={profile.github} className="btn btn--ghost" target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} className="btn btn--ghost" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <p className="badge badge--center"><span className="badge__dot" />Available · based in {profile.location}</p>

        <a href={profile.blacktech} className="biz" target="_blank" rel="noreferrer">
          <div>
            <div className="biz__name">BL∧CKTECH</div>
            <div className="biz__sub">My business: see what we do</div>
          </div>
          <span className="biz__arrow">→</span>
        </a>
      </div>
    </section>
  );
}

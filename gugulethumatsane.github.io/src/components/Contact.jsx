import { useState } from "react";
import { profile } from "../data.js";
import "./Contact.css";

// Phones have an email app, so "mailto:" works there.
// Computers often don't, so open Gmail's compose window in a new tab instead.
const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

export default function Contact() {
  const [copied, setCopied] = useState("");

  const subject = encodeURIComponent("Hello from your portfolio");
  const mailto = `mailto:${profile.email}?subject=${subject}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}`;
  const phoneDigits = profile.phone.replace(/[^\d+]/g, "");     // +27785045340
  const whatsapp = `https://wa.me/${phoneDigits.replace("+", "")}`; // 27785045340

  const openEmail = (e) => {
    if (!isMobile()) {
      e.preventDefault();
      window.open(gmail, "_blank", "noopener");
    }
  };

  const copy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      /* clipboard not available: the text is still visible to copy by hand */
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <p className="eyebrow eyebrow--center">Contact</p>
        <h2 className="contact__title">Let's build something.</h2>
        <p className="contact__lead">
          I'm open to junior and entry-level roles, internships and freelance projects. The fastest way to reach me is email or WhatsApp.
        </p>

        <div className="btns btns--center">
          <a href={mailto} onClick={openEmail} className="btn btn--primary">Email Me</a>
          <a href={whatsapp} className="btn btn--ghost" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={`tel:${phoneDigits}`} className="btn btn--ghost">Call Me</a>
          <a href={profile.github} className="btn btn--ghost" target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} className="btn btn--ghost" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>

        <div className="contact__details">
          <button className="contact__item" onClick={() => copy(profile.email, "email")}>
            <span className="contact__label">Email</span>
            <span className="contact__value">{profile.email}</span>
            <span className="contact__copy">{copied === "email" ? "Copied ✓" : "Copy"}</span>
          </button>
          <button className="contact__item" onClick={() => copy(profile.phone, "phone")}>
            <span className="contact__label">Phone</span>
            <span className="contact__value">{profile.phone}</span>
            <span className="contact__copy">{copied === "phone" ? "Copied ✓" : "Copy"}</span>
          </button>
        </div>

        <p className="badge badge--center"><span className="badge__dot" />Available · based in {profile.location}</p>
      </div>
    </section>
  );
}

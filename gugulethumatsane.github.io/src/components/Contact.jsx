import { useState } from "react";
import Section from "./Section.jsx";
import { profile } from "../data.js";

// Email: opens Gmail on computers, the mail app on phones
function useEmailLink() {
  const subject = encodeURIComponent("Hello from your portfolio");
  const mailto = `mailto:${profile.email}?subject=${subject}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}`;
  const onClick = (e) => {
    if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      e.preventDefault();
      window.open(gmail, "_blank", "noopener");
    }
  };
  return { href: mailto, onClick };
}

export default function Contact() {
  const email = useEmailLink();
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked: the address is still visible */ }
  };

  return (
    <Section id="contact" num="05" title="CONTACT">
      <p className="contact__lead">Let's build something.</p>
      <div className="contact__links">
        <a {...email}>Email <span>↗</span></a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
      </div>
      <div className="contact__details mono">
        <button onClick={copyEmail}>{profile.email} · {copied ? "COPIED ✓" : "COPY"}</button>
        <a href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">{profile.phone} · WHATSAPP</a>
      </div>
    </Section>
  );
}

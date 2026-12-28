import { profile } from "../data.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner mono">
        <span>© {new Date().getFullYear()} {profile.wordmark}</span>
        <span>{profile.location}</span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

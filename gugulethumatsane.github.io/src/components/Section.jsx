// Shared layout for the numbered sections, e.g. "01 / ABOUT ME"
export default function Section({ id, num, title, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap section__grid">
        <h2 className="section__label"><span>{num}</span> / {title}</h2>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}

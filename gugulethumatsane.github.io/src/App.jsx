import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Featured from "./components/Featured.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <About />
        <Skills />
        <Featured />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">© {new Date().getFullYear()} Gugulethu Matsane · Johannesburg, RSA</div>
      </footer>
    </>
  );
}

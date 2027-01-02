import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <About />       {/* 01 / ABOUT ME */}
        <Projects />    {/* 02 / SELECTED WORK (includes Featured: Wigify) */}
        <Skills />      {/* 03 / SKILLS */}
        <Experience />  {/* 04 / EXPERIENCE & EDUCATION */}
        <Contact />     {/* 05 / CONTACT */}
      </main>
      <Footer />
    </>
  );
}

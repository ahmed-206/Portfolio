import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";


export default function Home() {
  return (
    <div className="flex flex-col gap-20 md:gap-40 pb-20">
      <section id="hero" className="px-6">
        <Hero />
      </section>
      <section id="skills" className="px-6">
        <Skills />
      </section>
      <section id="projects" className="px-6">
        <Projects />
      </section>
      <section id="contact" className="px-6">
        <Contact />
      </section>
      <Footer />
    </div>
  );
}

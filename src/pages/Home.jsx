import About from '../sections/About.jsx';
import Contact from '../sections/Contact.jsx';
import Experience from '../sections/Experience.jsx';
import Hero from '../sections/Hero.jsx';
import Projects from '../sections/Projects.jsx';
import Services from '../sections/Services.jsx';
import Skills from '../sections/Skills.jsx';
import Testimonials from '../sections/Testimonials.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <Testimonials />
      <Contact />
    </>
  );
}

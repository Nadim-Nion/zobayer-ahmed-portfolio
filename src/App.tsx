import { ScrollAnimations } from "./components/ScrollAnimations";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
export const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
    </main>
    <Contact />
    <ScrollAnimations />
  </>
);

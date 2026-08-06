import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import TechStack from "./components/sections/TechStack";
import SectionDivider from "./components/sections/SectionDivider";
import ProjectsGrid from "./components/sections/projects/ProjectsGrid";
import DeployStrategy from "./components/sections/DeployStrategy";
import Timeline from "./components/sections/Timeline";

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-bg">
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <SectionDivider id="projetos" eyebrow="// portfólio" title="O que eu já construí" />
        <ProjectsGrid />
        <DeployStrategy />
        <SectionDivider id="trajetoria" eyebrow="// linha do tempo" title="Trajetória" />
        <Timeline />
      </main>
      <Footer />
    </div>
  );
}
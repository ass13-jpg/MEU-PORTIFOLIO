import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import TechStack from "./components/sections/TechStack";
import ProjectsGrid from "./components/sections/projects/ProjectsGrid";

export default function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <ProjectsGrid />
      </main>
      <Footer />
    </div>
  );
}
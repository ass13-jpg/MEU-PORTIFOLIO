import { useState } from "react";
import FadeInSection from "../../animations/FadeInSection";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects } from "../../../data/projects";

export default function ProjectsGrid() {
  const [active, setActive] = useState(null);

  return (
    <section className="bg-paper py-20 text-paper-ink">
      <div className="mx-auto max-w-5xl px-6">
        <FadeInSection>
          <p className="max-w-xl text-sm leading-relaxed text-paper-muted">
            4 projetos fullstack — do backend em C++ à IA aplicada — com
            código aberto e demos no ar.
          </p>
        </FadeInSection>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {projects.map((project, i) => (
            <FadeInSection key={project.id} delay={i * 0.06}>
              <ProjectCard project={project} onOpen={setActive} />
            </FadeInSection>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
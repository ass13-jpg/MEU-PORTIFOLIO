import { useState } from "react";
import FadeInSection from "../../animations/FadeInSection";
import ProjectCard from "../../../sections/projects/ProjectCard";
import ProjectModal from "../../../sections/projects/ProjectModal";
import { projects } from "../../../../data/projects";

export default function ProjectsGrid() {
  const [active, setActive] = useState(null);

  return (
    <section id="projetos" className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeInSection>
          <p className="font-mono text-[13px] text-signal">// projetos</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-ink">
            Projetos em destaque
          </h2>
        </FadeInSection>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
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
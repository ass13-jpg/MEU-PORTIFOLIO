import { ArrowUpRight, Github } from "lucide-react";

// Classes literais (o Tailwind precisa "ver" a string inteira pra gerar o CSS).
const COLOR_STYLES = {
  "proj-blue": "bg-proj-blue",
  "proj-violet": "bg-proj-violet",
  "proj-coral": "bg-proj-coral",
  "proj-dark": "bg-proj-dark",
};

export default function ProjectCard({ project, onOpen }) {
  const Icon = project.icon;
  const bgClass = COLOR_STYLES[project.color] ?? "bg-proj-dark";

  return (
    <div
      className={`group flex h-full flex-col overflow-hidden rounded-2xl ${bgClass} text-white shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-xl`}
    >
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between">
          <div className="rounded-xl bg-white/15 p-2.5">
            <Icon size={22} strokeWidth={2} />
          </div>
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`Repositório de ${project.title}`}
              onClick={(e) => e.stopPropagation()}
              className="text-white/70 opacity-0 transition-opacity hover:text-white group-hover:opacity-100"
            >
              <Github size={18} />
            </a>
          )}
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-1 font-mono text-[11px] text-white/70">{project.category}</p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-white/85">
          {project.tagline}
        </p>
      </div>

      <button
        onClick={() => onOpen(project)}
        className="flex items-center justify-between border-t border-white/15 bg-black/10 px-6 py-4 font-mono text-[12px] font-medium uppercase tracking-wide text-white transition-colors hover:bg-black/20"
      >
        Ver mais
        <ArrowUpRight size={15} />
      </button>
    </div>
  );
}
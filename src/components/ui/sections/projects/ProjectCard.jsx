import { ArrowUpRight, Github } from "lucide-react";
import Card from "../../ui/Card";
import Badge from "../../ui/Badge";

export default function ProjectCard({ project, onOpen }) {
  return (
    <Card className="group flex flex-col p-6 hover:border-signal/30 hover:-translate-y-1 duration-300">
      <div className="flex items-start justify-between">
        <span className="font-mono text-[12px] text-muted">{project.number}</span>
        <div className="flex gap-3 opacity-0 transition-opacity group-hover:opacity-100">
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`Repositório de ${project.title}`}
              onClick={(e) => e.stopPropagation()}
              className="text-muted hover:text-ink"
            >
              <Github size={16} />
            </a>
          )}
        </div>
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold text-ink">
        {project.title}
      </h3>
      <p className="mt-1 font-mono text-[11px] text-signal">{project.category}</p>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
        {project.tagline}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
        {project.stack.length > 4 && (
          <Badge>+{project.stack.length - 4}</Badge>
        )}
      </div>

      <button
        onClick={() => onOpen(project)}
        className="mt-6 inline-flex items-center gap-1.5 self-start font-mono text-[13px] text-ink transition-colors hover:text-signal"
      >
        Ver mais <ArrowUpRight size={14} />
      </button>
    </Card>
  );
}
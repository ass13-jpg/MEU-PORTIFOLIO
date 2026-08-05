import { Github, ExternalLink, Check } from "lucide-react";
import Modal from "../../ui/Modal";
import Badge from "../../ui/Badge";
import Button from "../../ui/Button";

export default function ProjectModal({ project, onClose }) {
  return (
    <Modal open={!!project} onClose={onClose}>
      {project && (
        <div>
          <span className="font-mono text-[12px] text-muted">{project.number}</span>
          <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-[12px] text-signal">{project.category}</p>

          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            {project.description}
          </p>

          <div className="mt-6">
            <p className="mb-3 text-xs uppercase tracking-wider text-muted">
              Destaques
            </p>
            <ul className="space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-sm text-ink/90">
                  <Check size={16} className="mt-0.5 shrink-0 text-signal" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-xs uppercase tracking-wider text-muted">
              Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.repo && (
              <Button href={project.links.repo} icon={Github} variant="secondary">
                Repositório
              </Button>
            )}
            {project.links.demo && (
              <Button href={project.links.demo} icon={ExternalLink}>
                Ver demo
              </Button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
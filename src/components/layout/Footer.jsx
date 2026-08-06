import { Github, Linkedin, Mail } from "lucide-react";
import ParticleField from "../canvas/ParticleField";
import FadeInSection from "../animations/FadeInSection";

const SITE_LINKS = [
  { href: "#top", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#trajetoria", label: "Trajetória" },
];

export default function Footer() {
  return (
    <footer id="contato" className="relative overflow-hidden bg-bg py-20">
      <ParticleField density={40} interactive={false} className="opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,transparent_0%,#0B0F14_75%)]" />

      <div className="relative mx-auto max-w-5xl px-6">
        <FadeInSection className="flex flex-col items-start justify-between gap-8 border-b border-border pb-12 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[12px] text-signal">// vamos conversar</p>
            <h2 className="mt-3 max-w-md font-display text-3xl font-semibold text-ink text-balance">
              Aberto a oportunidades em Engenharia de Software.
            </h2>
          </div>

          {/* ALTERAÇÃO 1: Adicionados os dois botões de e-mail na área superior */}
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:ass13@cin.ufpe.br"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-ink transition-colors hover:border-signal/40"
            >
              <Mail size={16} /> ass13@cin.ufpe.br
            </a>
            <a
              href="mailto:albertsantos.s.t.i@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-ink transition-colors hover:border-signal/40"
            >
              <Mail size={16} /> albertsantos.s.t.i@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/albert-santos-01a6982b0/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-ink transition-colors hover:border-signal/40"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href="https://github.com/albertsantanadev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-ink transition-colors hover:border-signal/40"
            >
              <Github size={16} /> GitHub
            </a>
          </div>
        </FadeInSection>

        <FadeInSection
          delay={0.1}
          className="grid grid-cols-2 gap-8 pt-10 sm:grid-cols-3"
        >
          {/* ALTERAÇÃO 2: Adicionados os dois e-mails na coluna de Contato */}
          <div>
            <p className="mb-3 text-xs uppercase tracking-wider text-muted">Contato</p>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a href="mailto:ass13@cin.ufpe.br" className="hover:text-ink">
                  ass13@cin.ufpe.br
                </a>
              </li>
              <li>
                <a href="mailto:albertsantos.s.t.i@gmail.com" className="hover:text-ink">
                  albertsantos.s.t.i@gmail.com
                </a>
              </li>
              <li>Recife, PE — Brasil</li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs uppercase tracking-wider text-muted">Mapa do site</p>
            <ul className="space-y-2 text-sm text-muted">
              {SITE_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </FadeInSection>

        <p className="mt-14 font-mono text-[12px] text-muted">
          © {new Date().getFullYear()} Albert Santos — build v2.0.0
        </p>
      </div>
    </footer>
  );
}
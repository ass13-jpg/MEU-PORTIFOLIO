import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contato" className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[12px] text-signal">// vamos conversar</p>
            <h2 className="mt-3 max-w-md font-display text-3xl font-semibold text-ink text-balance">
              Aberto a oportunidades em Engenharia de Software.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:ass13@ufpe.br"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-ink transition-colors hover:border-signal/40"
            >
              <Mail size={16} /> ass13@ufpe.br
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
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-border pt-6 font-mono text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Albert Santos — build v2.0.0</p>
          <p>Recife, PE — Brasil</p>
        </div>
      </div>
    </footer>
  );
}
import { Globe, Server } from "lucide-react";
import FadeInSection from "../animations/FadeInSection";

const DEPLOYS = [
  {
    icon: Globe,
    title: "Vercel",
    desc: "CDN global, HTTPS automático e deploy contínuo a cada push — o fluxo padrão da indústria hoje.",
    tags: ["CI/CD", "Edge CDN", "Preview deployments"],
  },
  {
    icon: Server,
    title: "Servidor CIn-UFPE",
    desc: "Build servido em infraestrutura Linux própria, acessada via VPN institucional — a base que sustenta tudo isso por trás.",
    tags: ["Nginx", "Linux", "Rede institucional"],
  },
];

export default function DeployStrategy() {
  return (
    <section className="bg-paper-alt py-20 text-paper-ink">
      <div className="mx-auto max-w-5xl px-6">
        <FadeInSection>
          <p className="font-mono text-[12px] text-signal">// infraestrutura</p>
          <h3 className="mt-2 font-display text-xl font-semibold text-balance">
            Este site roda em dois lugares ao mesmo tempo, de propósito
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper-muted">
            Não por redundância — cada deploy demonstra uma metade da minha
            formação: nuvem moderna de um lado, infraestrutura de rede
            própria do outro.
          </p>
        </FadeInSection>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {DEPLOYS.map((d, i) => (
            <FadeInSection key={d.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-paper-border bg-white/70 p-6">
                <div className="inline-flex rounded-lg bg-signal/10 p-2.5 text-signal-dim">
                  <d.icon size={18} />
                </div>
                <h4 className="mt-4 font-display text-lg font-semibold">{d.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-paper-muted">{d.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {d.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-paper-border px-2.5 py-1 font-mono text-[11px] text-paper-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
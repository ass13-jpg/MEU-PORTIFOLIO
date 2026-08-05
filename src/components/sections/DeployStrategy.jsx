import { Globe, Server } from "lucide-react";
import FadeInSection from "../ui/animations/FadeInSection";
import Card from "../ui/Card";

const DEPLOYS = [
  {
    icon: Globe,
    title: "Vercel",
    tone: "signal",
    desc: "CDN global, HTTPS automático e deploy contínuo a cada push — o fluxo padrão da indústria hoje.",
    tags: ["CI/CD", "Edge CDN", "Preview deployments"],
  },
  {
    icon: Server,
    title: "Servidor CIn-UFPE",
    tone: "coral",
    desc: "Build servido via Nginx em infraestrutura Linux própria, acessada via VPN institucional — a base que sustenta tudo isso por trás.",
    tags: ["Nginx", "Linux", "Rede institucional"],
  },
];

export default function DeployStrategy() {
  return (
    <section id="deploy" className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeInSection>
          <p className="font-mono text-[13px] text-signal">// infraestrutura</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-ink text-balance">
            Deploy duplo, de propósito
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            Este site roda em dois lugares ao mesmo tempo — não por
            redundância, mas porque cada um demonstra uma metade da minha
            formação: nuvem moderna de um lado, infraestrutura de rede
            própria do outro.
          </p>
        </FadeInSection>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {DEPLOYS.map((d, i) => (
            <FadeInSection key={d.title} delay={i * 0.1}>
              <Card className="h-full p-6">
                <div
                  className={`inline-flex rounded-lg p-2.5 ${
                    d.tone === "signal"
                      ? "bg-signal/10 text-signal"
                      : "bg-coral/10 text-coral"
                  }`}
                >
                  <d.icon size={18} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {d.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Card>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
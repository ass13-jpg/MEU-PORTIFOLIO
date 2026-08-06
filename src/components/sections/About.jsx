import { Coffee, Terminal, Cpu, Wrench } from "lucide-react";
import FadeInSection from "../animations/FadeInSection";
import albertFoto from "../../assets/albert-foto.png";

const TIMELINE_SHORT = [
  { year: "2022 — 2024", label: "Técnico em Redes de Computadores" },
  { year: "2025.2 — Atual", label: "Sistemas de Informação — CIn-UFPE (3º Período)" },
];

const FUN_FACTS = [
  { icon: Coffee, text: "Café é considerado dependência de build essencial." },
  { icon: Terminal, text: "Acha mais intuitivo debugar pacotes na rede do que centralizar div em CSS." },
  { icon: Cpu, text: "Os bugs mais complexos em C++ e javascript (backend) costumam ser resolvidos de madrugada." },
  { icon: Wrench, text: "Suporte oficial de TI para amigos e família desde os tempos do curso técnico." },
];

export default function Bio() {
  return (
    <section id="sobre" className="bg-paper py-24 text-paper-ink">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <FadeInSection>
            <p className="font-mono text-[13px] text-signal">// sobre mim</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-balance sm:text-4xl">
              Hey! 👋
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-paper-muted">
              <p>
                Sou <strong className="font-medium text-paper-ink">Albert Santos</strong>,
                de Recife. Minha trajetória na tecnologia começou pela base: conclui a formação como 
                <strong className="font-medium text-paper-ink"> Técnico em Redes de Computadores (2022–2024)</strong>,
                dominando protocolos, arquitetura de servidores e infraestrutura na prática.
              </p>
              <p>
                Em <strong className="font-medium text-paper-ink">setembro de 2025, ingressei em Sistemas de Informação no CIn-UFPE</strong> e 
                atualmente estou no <strong className="font-medium text-paper-ink">3º período</strong>. 
                Unifico essa bagagem de redes com o desenvolvimento de software moderno de alta escala.
              </p>
              <p>
                Enquanto muitos desenvolvedores tratam a infraestrutura como uma caixa preta, eu crio soluções 
                <strong className="font-medium text-paper-ink"> fullstack e cloud-native</strong> conectando
                desenvolvimento a uma infraestrutura confiável.
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              {TIMELINE_SHORT.map((t) => (
                <li key={t.year} className="flex items-baseline gap-2">
                  <span className="font-mono text-[12px] font-bold text-signal">{t.year}</span>
                  <span className="text-sm font-medium text-paper-ink">{t.label}</span>
                </li>
              ))}
            </ul>
          </FadeInSection>

          <FadeInSection delay={0.15} className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-[2rem] bg-signal/15" />
            <div className="absolute inset-0 -z-10 -translate-x-3 -translate-y-3 rounded-[2rem] border border-paper-border" />
            <img
              src={albertFoto}
              alt="Albert Santos"
              className="w-full rounded-[2rem] object-cover"
            />
          </FadeInSection>
        </div>

        <FadeInSection delay={0.1} className="mt-16">
          <p className="mb-4 text-xs uppercase tracking-wider text-paper-muted">
            Fatos aleatórios
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FUN_FACTS.map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-paper-border bg-white/60 p-4"
              >
                <f.icon size={18} className="mt-0.5 shrink-0 text-signal" />
                <p className="text-sm text-paper-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
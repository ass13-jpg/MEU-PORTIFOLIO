import FadeInSection from "../animations/FadeInSection";

const TIMELINE = [
  { year: "2019", label: "Técnico em Redes de Computadores" },
  { year: "2022", label: "Graduando em Sistemas de Informação — CIn-UFPE" },
  { year: "Hoje", label: "Engenharia de Software Fullstack" },
];

export default function About() {
  return (
    <section id="sobre" className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeInSection>
          <p className="font-mono text-[13px] text-signal">// sobre mim</p>
        </FadeInSection>

        <div className="mt-6 grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <FadeInSection delay={0.1}>
            <div className="space-y-5 text-[15px] leading-relaxed text-muted">
              <p>
                Minha jornada começou nas redes — entendendo como pacotes
                trafegam, como servidores se comunicam, como uma
                infraestrutura se mantém de pé. Formado como{" "}
                <strong className="font-medium text-ink">
                  Técnico em Redes de Computadores
                </strong>{" "}
                antes de entrar em{" "}
                <strong className="font-medium text-ink">
                  Sistemas de Informação no CIn-UFPE
                </strong>
                , carrego essa base para todo sistema que construo.
              </p>
              <p>
                Enquanto boa parte dos desenvolvedores enxerga a
                infraestrutura como uma caixa preta, eu já a projetei,
                configurei e mantive. Isso muda a forma como escrevo código:
                penso em performance, segurança e escalabilidade desde a
                primeira linha — não como um ajuste de última hora.
              </p>
              <p>
                Hoje transito entre React, Node.js, FastAPI, C++ e Docker,
                sempre buscando a interseção entre bom design de software e
                infraestrutura confiável.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <ol className="space-y-6 border-l border-border pl-6">
              {TIMELINE.map((t) => (
                <li key={t.year} className="relative">
                  <span className="absolute -left-[27px] top-1 h-2.5 w-2.5 rounded-full border-2 border-signal bg-bg" />
                  <p className="font-mono text-[12px] text-signal">{t.year}</p>
                  <p className="mt-1 text-sm text-ink">{t.label}</p>
                </li>
              ))}
            </ol>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
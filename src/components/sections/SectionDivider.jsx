import ParticleField from "../canvas/ParticleField";
import FadeInSection from "../animations/FadeInSection";

/**
 * Faixa escura e curta usada para separar os blocos claros de conteúdo
 * (Bio, Projetos, Trajetória) — mesma linguagem visual do Hero/Footer,
 * criando ritmo entre "leitura" (claro) e "identidade" (escuro).
 */
export default function SectionDivider({ id, eyebrow, title }) {
  return (
    <section id={id} className="relative overflow-hidden bg-bg py-16">
      <ParticleField density={30} interactive={false} className="opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0B0F14_80%)]" />
      <FadeInSection className="relative mx-auto max-w-5xl px-6 text-center">
        {eyebrow && <p className="font-mono text-[12px] text-signal">{eyebrow}</p>}
        <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
          {title}
        </h2>
      </FadeInSection>
    </section>
  );
}
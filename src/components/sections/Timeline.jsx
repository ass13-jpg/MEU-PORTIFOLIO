import FadeInSection from "../animations/FadeInSection";
import { timeline } from "../../data/timeline";

function TimelineCard({ item }) {
  const isCurrent = item.date.includes("Presente");

  return (
    <div
      className={`group rounded-xl border bg-white/70 p-5 transition-all duration-300 hover:bg-white hover:shadow-md ${
        isCurrent ? "border-signal/50 ring-1 ring-signal/30" : "border-paper-border hover:border-signal/40"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-semibold text-signal-dim">{item.date}</p>
        {isCurrent && (
          <span className="inline-flex items-center rounded-full bg-signal/15 px-2 py-0.5 font-mono text-[10px] font-medium text-signal-dim">
            Atual
          </span>
        )}
      </div>

      <h4 className="mt-1.5 font-display text-base font-semibold text-paper-ink group-hover:text-black">
        {item.title}
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-paper-muted">{item.desc}</p>
    </div>
  );
}

function TimelineRow({ item, index, delay }) {
  const Icon = item.icon;
  const isRight = index % 2 === 0;

  return (
    <FadeInSection
      delay={delay}
      className="relative grid grid-cols-[2rem_1fr] items-start gap-x-6 sm:grid-cols-[1fr_2rem_1fr] sm:gap-x-10"
    >
      {/* Nó da linha do tempo com o ícone */}
      <div className="relative z-10 col-start-1 row-start-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-signal bg-paper shadow-sm sm:col-start-2 sm:mx-auto">
        <Icon size={14} className="text-signal-dim" />
      </div>

      {/* Cartão contendo as informações */}
      <div
        className={`col-start-2 row-start-1 ${
          isRight ? "sm:col-start-3" : "sm:col-start-1 sm:text-right"
        }`}
      >
        <TimelineCard item={item} />
      </div>
    </FadeInSection>
  );
}

export default function Timeline() {
  return (
    <section className="bg-paper py-20 text-paper-ink">
      <div className="mx-auto max-w-4xl px-6">
        <FadeInSection className="mb-12 text-center">
          <p className="font-mono text-[12px] text-signal-dim">// trajetória</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-paper-ink sm:text-3xl">
            Minha Jornada
          </h3>
          <p className="mt-2 text-sm text-paper-muted">
            Do curso técnico em redes ao desenvolvimento fullstack no CIn-UFPE.
          </p>
        </FadeInSection>

        <div className="relative">
          {/* Linha vertical centralizadora */}
          <div className="absolute bottom-0 left-4 top-0 w-px bg-paper-border sm:left-1/2 sm:-translate-x-1/2" />
          <div className="space-y-10">
            {timeline.map((item, i) => (
              <TimelineRow key={item.title} item={item} index={i} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
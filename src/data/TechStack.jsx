import FadeInSection from "../components/ui/animations/FadeInSection";
import Badge from "../ui/Badge";
import { techGroups } from "../../data/techStack";

export default function TechStack() {
  return (
    <section id="stack" className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeInSection>
          <p className="font-mono text-[13px] text-signal">// stack</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-ink">
            Ferramentas que uso no dia a dia
          </h2>
        </FadeInSection>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {techGroups.map((group, i) => (
            <FadeInSection key={group.label} delay={i * 0.05}>
              <p className="mb-3 text-xs uppercase tracking-wider text-muted">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
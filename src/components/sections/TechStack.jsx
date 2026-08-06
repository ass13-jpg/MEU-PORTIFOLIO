import FadeInSection from "../animations/FadeInSection";
import { techGroups } from "../../data/techStack";

export default function TechStack() {
  const allTech = techGroups.flatMap((g) => g.items);

  return (
    <section className="border-y border-paper-border bg-paper-alt py-8">
      <div className="mx-auto max-w-5xl px-6">
        <FadeInSection className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {allTech.map((item) => (
            <span
              key={item}
              className="font-mono text-[12px] text-paper-muted"
            >
              {item}
            </span>
          ))}
        </FadeInSection>
      </div>
    </section>
  );
}
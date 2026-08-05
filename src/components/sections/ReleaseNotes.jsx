import FadeInSection from "../ui/animations/FadeInSection";
import Card from "../ui/Card";
import { releaseNotes } from "../../data/releaseNotes";

const dotTone = {
  signal: "bg-signal",
  coral: "bg-coral",
  muted: "bg-muted",
};

export default function ReleaseNotes() {
  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-5xl px-6">
        <FadeInSection>
          <div className="flex items-center gap-3">
            <p className="font-mono text-[13px] text-signal">// changelog</p>
            <span className="rounded-full border border-signal/30 bg-signal/10 px-2 py-0.5 font-mono text-[11px] text-signal">
              {releaseNotes.version}
            </span>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            {releaseNotes.intro}
          </p>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <Card className="mt-8 divide-y divide-border">
            {releaseNotes.sections.map((s) => (
              <div key={s.label} className="p-6">
                <p className="font-display text-sm font-semibold text-ink">
                  {s.label}
                </p>
                <ul className="mt-3 space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-muted">
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotTone[s.color]}`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Card>
        </FadeInSection>
      </div>
    </section>
  );
}
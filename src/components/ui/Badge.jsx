export default function Badge({ children, tone = "default" }) {
  const tones = {
    default: "border-border bg-surface-alt text-muted",
    signal: "border-signal/30 bg-signal/10 text-signal",
    coral: "border-coral/30 bg-coral/10 text-coral",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
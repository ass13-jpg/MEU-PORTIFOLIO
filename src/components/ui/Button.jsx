export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  icon: Icon,
  as,
  ...props
}) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none";

  const variants = {
    primary: "bg-signal text-bg hover:bg-signal/90 hover:-translate-y-0.5",
    secondary:
      "border border-border bg-surface text-ink hover:border-signal/40 hover:-translate-y-0.5",
    ghost: "text-muted hover:text-ink",
  };

  const className = `${base} ${variants[variant]}`;
  const Comp = as || (href ? "a" : "button");

  return (
    <Comp href={href} onClick={onClick} className={className} {...props}>
      {Icon && <Icon size={16} strokeWidth={2} />}
      {children}
    </Comp>
  );
}
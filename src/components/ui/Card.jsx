export default function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`rounded-xl border border-border bg-surface transition-colors duration-200 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
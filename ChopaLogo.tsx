export function ChopaLogo({ className = '' }: { className?: string }) {
  return (
    <span
      className={`font-chopa text-4xl font-semibold tracking-tight text-sand sm:text-5xl ${className}`}
      aria-label="Chopa"
    >
      Chopa
    </span>
  );
}

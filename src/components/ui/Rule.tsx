import { cn } from "./cn";

/** Thin gold rule. Decorative, so hidden from screen readers. */
export function Rule({
  variant = "short",
  className,
}: {
  variant?: "short" | "full" | "ornament";
  className?: string;
}) {
  if (variant === "ornament") {
    return (
      <div aria-hidden className={cn("flex items-center gap-3", className)}>
        <span className="h-px flex-1 bg-gold/70" />
        <span className="size-1.5 rotate-45 bg-gold" />
        <span className="h-px flex-1 bg-gold/70" />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn(
        "h-px bg-gold",
        variant === "short" ? "w-14" : "w-full",
        className,
      )}
    />
  );
}

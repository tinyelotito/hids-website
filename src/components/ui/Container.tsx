import { cn } from "./cn";

export function Container({
  className,
  children,
  narrow = false,
}: {
  className?: string;
  children: React.ReactNode;
  narrow?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        narrow ? "max-w-3xl" : "max-w-6xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A page section with generous vertical spacing. */
export function Section({
  className,
  children,
  tone = "ivory",
  id,
  labelledBy,
}: {
  className?: string;
  children: React.ReactNode;
  tone?: "ivory" | "parchment" | "navy";
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "py-16 md:py-24",
        tone === "parchment" && "bg-parchment",
        tone === "navy" && "on-navy bg-navy text-ivory",
        className,
      )}
    >
      {children}
    </section>
  );
}

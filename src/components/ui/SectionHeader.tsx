import { Rule } from "./Rule";
import { cn } from "./cn";

/** Small-caps label, serif title and a thin gold rule. */
export function SectionHeader({
  label,
  title,
  id,
  as: Heading = "h2",
  align = "left",
  action,
  className,
  onNavy = false,
}: {
  label?: string;
  title: React.ReactNode;
  id?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
  onNavy?: boolean;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4 md:mb-12",
        !centered && !!action && "md:flex-row md:items-end md:justify-between",
        centered && "items-center text-center",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-3", centered && "items-center")}>
        {label && (
          <p
            className={cn(
              "label-caps",
              onNavy ? "text-ivory/85" : "text-navy/75",
            )}
          >
            {label}
          </p>
        )}
        <Heading
          id={id}
          className={cn(
            Heading === "h1"
              ? "text-4xl md:text-6xl"
              : "text-3xl md:text-[2.75rem]",
            onNavy && "text-ivory",
          )}
        >
          {title}
        </Heading>
        <Rule className="mt-2" />
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

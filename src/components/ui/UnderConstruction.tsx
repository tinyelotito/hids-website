import { Construction } from "lucide-react";
import { cn } from "./cn";

/** Notice for any feature that does not work yet in the preview. */
export function UnderConstruction({
  title,
  text,
  className,
  compact = false,
}: {
  title: string;
  text?: string;
  className?: string;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 border border-dashed border-navy/35 px-2 py-0.5 font-sans text-[0.6875rem] font-medium tracking-wide text-navy/80",
          className,
        )}
      >
        <Construction
          aria-hidden
          className="size-3.5 text-gold"
          strokeWidth={1.75}
        />
        {title}
      </span>
    );
  }
  return (
    <div
      role="note"
      className={cn(
        "flex gap-4 border border-dashed border-navy/30 bg-parchment/60 p-5",
        className,
      )}
    >
      <Construction
        aria-hidden
        className="mt-0.5 size-5 shrink-0 text-gold"
        strokeWidth={1.5}
      />
      <div>
        <p className="label-caps text-navy">{title}</p>
        {text && (
          <p className="mt-1.5 font-sans text-sm leading-relaxed text-ink/80">
            {text}
          </p>
        )}
      </div>
    </div>
  );
}

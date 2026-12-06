import { ImageIcon } from "lucide-react";
import { cn } from "./cn";

/**
 * Neutral stand-in for a real photo: a parchment block with a fixed aspect
 * ratio and a thin frame. No stock photos (see the build guide, "Imagery").
 */
export function ImagePlaceholder({
  label,
  ratio = "aspect-[4/3]",
  className,
  showLabel = true,
}: {
  label: string;
  ratio?: string;
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative grid place-items-center overflow-hidden border border-navy/15 bg-parchment",
        ratio,
        className,
      )}
    >
      <div aria-hidden className="absolute inset-2 border border-gold/35" />
      <div
        aria-hidden
        className="flex flex-col items-center gap-2 text-navy/45"
      >
        <ImageIcon className="size-6" strokeWidth={1.25} />
        {showLabel && (
          <span className="label-caps text-[0.625rem] text-navy/70">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

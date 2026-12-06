import { Building2 } from "lucide-react";
import { plain } from "@/lib/i18n";
import type { Partner } from "@/lib/types";
import { cn } from "@/components/ui/cn";

/** Placeholder logo tile until real logos (with permission) are supplied. */
export function PartnerLogo({
  partner,
  className,
}: {
  partner: Partner;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex aspect-[3/2] flex-col items-center justify-center gap-2 border border-navy/15 bg-ivory p-4 text-center",
        className,
      )}
    >
      <Building2
        aria-hidden
        className="size-6 text-navy/45"
        strokeWidth={1.25}
      />
      <span className="font-sans text-xs leading-snug text-ink/80">
        {plain(partner.name)}
      </span>
    </div>
  );
}

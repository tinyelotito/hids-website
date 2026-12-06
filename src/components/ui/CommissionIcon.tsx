import {
  BriefcaseBusiness,
  Globe2,
  Handshake,
  Landmark,
  MonitorSmartphone,
  type LucideProps,
} from "lucide-react";
import type { CommissionSlug } from "@/lib/types";

const icons: Record<CommissionSlug, React.ComponentType<LucideProps>> = {
  "institutional-partnerships": Handshake,
  "career-pathways-and-communications": BriefcaseBusiness,
  "cultural-diplomacy-and-cohesion": Globe2,
  "digital-transformation": MonitorSmartphone,
  "economic-strategy-and-finance": Landmark,
};

export function CommissionIcon({
  slug,
  className,
}: {
  slug: CommissionSlug;
  className?: string;
}) {
  const Icon = icons[slug];
  return <Icon aria-hidden className={className} strokeWidth={1.25} />;
}

/** Roman numerals I to V for the commission numbers. */
export function roman(n: number) {
  return (
    ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][n] ??
    String(n)
  );
}

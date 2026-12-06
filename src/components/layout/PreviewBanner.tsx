import { Construction } from "lucide-react";
import { useTranslations } from "next-intl";

/** Thin bar at the very top making clear this is a preview with sample content. */
export function PreviewBanner() {
  const t = useTranslations("preview");
  return (
    <div className="on-navy bg-navy text-ivory">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-5 py-2 text-center font-sans text-xs leading-snug sm:text-[0.8125rem]">
        <Construction
          aria-hidden
          className="size-4 shrink-0 text-gold"
          strokeWidth={1.75}
        />
        <span className="sm:hidden">{t("short")}</span>
        <span className="hidden sm:inline">{t("text")}</span>
      </p>
    </div>
  );
}

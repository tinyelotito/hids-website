"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/components/ui/cn";

const names: Record<string, string> = { en: "English", tr: "Türkçe" };

/** "English · Türkçe": the current language is marked, the other is a link. */
export function LanguageSwitch({
  className,
  pathname,
}: {
  className?: string;
  /** Current path without the language prefix; null if not known yet. */
  pathname: string | null;
}) {
  const locale = useLocale();
  const t = useTranslations("common");

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn(
        "flex items-center gap-2 font-sans text-xs tracking-wide",
        className,
      )}
    >
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && (
            <span aria-hidden className="text-gold">
              ·
            </span>
          )}
          {l === locale ? (
            <span aria-current="true" className="font-semibold text-navy">
              {names[l]}
            </span>
          ) : (
            <Link
              href={pathname ?? "/"}
              locale={l}
              lang={l}
              hrefLang={l}
              aria-label={t("switchLanguageLabel")}
              className="link-underline text-navy/80 hover:text-navy"
            >
              {names[l]}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}

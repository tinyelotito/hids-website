import { useTranslations } from "next-intl";

/** First focusable element on every page: jumps past the menu. */
export function SkipLink() {
  const t = useTranslations("common");
  return (
    <a
      href="#main"
      className="sr-only z-[60] bg-navy px-4 py-3 font-sans text-sm font-semibold text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {t("skipToContent")}
    </a>
  );
}

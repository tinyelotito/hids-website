import { getTranslations } from "next-intl/server";
import { Crest } from "@/components/ui/Crest";

/** Shown while a page is still loading: a calm, animated placeholder, never a frozen screen. */
export default async function Loading() {
  const t = await getTranslations("common");
  return (
    <div role="status" className="grid min-h-[55vh] place-items-center px-5">
      <div className="flex flex-col items-center gap-5">
        <Crest className="h-16 w-auto animate-pulse motion-reduce:animate-none" />
        <div
          aria-hidden
          className="relative h-px w-32 overflow-hidden bg-gold/25"
        >
          <span className="absolute inset-0 animate-progress bg-gold" />
        </div>
        <p className="label-caps text-navy/75">{t("loading")}…</p>
      </div>
    </div>
  );
}

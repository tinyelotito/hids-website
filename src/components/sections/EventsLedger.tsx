import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { dateParts, formatTime, pick, plain } from "@/lib/i18n";
import type { EventItem } from "@/lib/types";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { FadeIn } from "@/components/ui/FadeIn";
import { SampleText } from "@/components/ui/SampleText";

/** Events as a ledger: date, title, place and link, separated by thin rules. */
export async function EventsLedger({
  events,
  headingLevel = "h3",
}: {
  events: EventItem[];
  headingLevel?: "h2" | "h3";
}) {
  const t = await getTranslations("events");
  const locale = (await getLocale()) as Locale;
  const Heading = headingLevel;

  return (
    <ul className="border-b border-navy/15">
      {events.map((e, i) => {
        const d = dateParts(e.startDate, locale);
        return (
          <FadeIn
            as="li"
            key={e.slug}
            delay={i * 0.05}
            className="border-t border-navy/15"
          >
            <article className="group relative grid grid-cols-[4.5rem_1fr] gap-x-5 gap-y-2 py-6 transition-colors duration-300 hover:bg-parchment/60 sm:grid-cols-[6rem_1fr_auto] sm:items-center sm:gap-x-8 sm:px-4 md:py-7">
              <p className="flex flex-col items-start leading-none sm:items-center">
                <span className="font-display text-4xl text-navy md:text-5xl">
                  {d.day}
                </span>
                <span className="label-caps mt-2 text-[0.6875rem] text-navy/80">
                  {d.month} {d.year}
                </span>
              </p>
              <div>
                <Heading className="text-xl md:text-2xl">
                  <Link
                    href={`/events/${e.slug}`}
                    className="after:absolute after:inset-0 after:content-['']"
                  >
                    <SampleText text={pick(e.title, locale)} />
                  </Link>
                </Heading>
                <p className="mt-2 font-sans text-sm text-ink/80">
                  {d.weekday} · {formatTime(e.startDate, locale)} ·{" "}
                  {plain(pick(e.place, locale))}
                </p>
              </div>
              <span
                aria-hidden
                className="col-start-2 hidden items-center gap-2 font-sans text-xs font-semibold tracking-[0.12em] text-navy uppercase sm:col-start-3 sm:flex"
              >
                {t("details")}
                <ArrowUpRight className="size-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </article>
          </FadeIn>
        );
      })}
    </ul>
  );
}

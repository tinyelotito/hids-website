import { getLocale, getTranslations } from "next-intl/server";
import { getCommissions } from "@/lib/content";
import { pick } from "@/lib/i18n";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { CommissionIcon, roman } from "@/components/ui/CommissionIcon";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SampleText } from "@/components/ui/SampleText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/components/ui/cn";

/** The five commission cards: three across, then two wider ones on desktop. */
export async function CommissionCards({
  withHeader = true,
}: {
  withHeader?: boolean;
}) {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const list = getCommissions();

  const grid = (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
      {list.map((c, i) => (
        <FadeIn
          as="li"
          key={c.slug}
          delay={i * 0.06}
          className={cn(
            i < 3 ? "lg:col-span-2" : "lg:col-span-3",
            i === 4 && "md:col-span-2 lg:col-span-3",
          )}
        >
          <article className="group relative flex h-full flex-col border border-navy/15 bg-ivory p-7 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_10px_30px_-18px_rgba(15,31,61,0.35)] motion-reduce:hover:translate-y-0">
            <div className="flex items-start justify-between">
              <span className="font-display text-3xl text-navy">
                {roman(c.number)}
              </span>
              <CommissionIcon slug={c.slug} className="size-7 text-gold" />
            </div>
            <div
              aria-hidden
              className="my-5 h-px w-10 bg-gold transition-[width] duration-500 group-hover:w-16"
            />
            <h3 className="text-2xl">
              <Link
                href={`/commissions/${c.slug}`}
                className="after:absolute after:inset-0 after:content-['']"
              >
                {pick(c.name, locale)}
              </Link>
            </h3>
            <p className="mt-3 flex-1 text-base text-ink/85">
              <SampleText text={pick(c.summary, locale)} />
            </p>
            <p className="label-caps mt-6 text-[0.6875rem] text-navy">
              <span className="link-underline">
                {t("commissions.viewCommission")}
              </span>
              <span
                aria-hidden
                className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </p>
          </article>
        </FadeIn>
      ))}
    </ul>
  );

  if (!withHeader) return grid;

  return (
    <Section labelledBy="commissions-heading">
      <Container>
        <FadeIn>
          <SectionHeader
            id="commissions-heading"
            label={t("home.commissionsLabel")}
            title={t("home.commissionsTitle")}
            action={
              <ButtonLink href="/commissions" variant="text">
                {t("home.commissionsLink")} <span aria-hidden>→</span>
              </ButtonLink>
            }
          />
        </FadeIn>
        {grid}
      </Container>
    </Section>
  );
}

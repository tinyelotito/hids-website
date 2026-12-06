import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { missionLine, introduction } from "@/content/sample/about";
import { pick } from "@/lib/i18n";
import type { Locale } from "@/i18n/routing";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Crest } from "@/components/ui/Crest";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SampleText } from "@/components/ui/SampleText";

export async function Hero() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container className="grid items-center gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-7">
          <p
            className="label-caps hero-in text-navy/75"
            style={{ "--d": "0ms" } as React.CSSProperties}
          >
            {t("home.heroEyebrow")}
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-[2.5rem] leading-[1.08] sm:text-5xl md:text-6xl xl:text-[4.25rem]"
          >
            <SampleText text={pick(missionLine, locale)} />
          </h1>
          <div
            aria-hidden
            className="hero-rule mt-8 h-px w-24 origin-left bg-gold"
          />
          <p
            className="hero-in mt-8 max-w-[58ch] text-lg text-ink/85 md:text-xl"
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            <SampleText text={pick(introduction, locale)} />
          </p>
          <div
            className="hero-in mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4"
            style={{ "--d": "220ms" } as React.CSSProperties}
          >
            <ButtonLink href="/join">
              {t("home.heroJoin")}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </ButtonLink>
            <ButtonLink href="/events" variant="secondary">
              {t("home.heroEvents")}
            </ButtonLink>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          {/* Offset gold frame behind the photo: purely decorative. */}
          <div
            aria-hidden
            className="absolute top-3 -right-3 -bottom-3 left-3 border border-gold/60 md:top-5 md:-right-5 md:-bottom-5 md:left-5"
          />
          <ImagePlaceholder
            label={t("common.photoToCome")}
            ratio="aspect-[4/3] lg:aspect-[4/5]"
            className="relative"
          />
          <div className="absolute -bottom-6 -left-4 hidden size-24 place-items-center border border-gold/60 bg-ivory md:grid">
            <Crest className="h-14 w-auto" />
          </div>
        </div>
      </Container>
    </section>
  );
}

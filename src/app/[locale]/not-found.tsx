import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Crest } from "@/components/ui/Crest";
import { Rule } from "@/components/ui/Rule";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <Container narrow className="py-20 text-center md:py-28">
      <title>{t("metaTitle")}</title>
      <Crest className="mx-auto h-20 w-auto opacity-90" />
      <p className="label-caps mt-8 text-navy/75">{t("label")}</p>
      <h1 className="mt-4 text-4xl md:text-5xl">{t("title")}</h1>
      <Rule variant="ornament" className="mx-auto mt-8 max-w-48" />
      <p className="mx-auto mt-8 max-w-[52ch] text-lg text-ink/85">
        {t("text")}
      </p>
      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
        <ButtonLink href="/">{t("home")}</ButtonLink>
        <ButtonLink href="/events" variant="secondary">
          {t("events")}
        </ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          {t("contact")}
        </ButtonLink>
      </div>
    </Container>
  );
}

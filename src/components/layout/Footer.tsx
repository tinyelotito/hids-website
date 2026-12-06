import { getTranslations } from "next-intl/server";
import { cacheLife } from "next/cache";
import { Link } from "@/i18n/navigation";
import { mainNav } from "@/lib/nav";
import { Container } from "@/components/ui/Container";
import { Crest } from "@/components/ui/Crest";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const t = await getTranslations();
  const year = await currentYear();

  const linkClass =
    "link-underline text-ivory/90 transition-colors hover:text-ivory";

  return (
    <footer className="on-navy bg-navy text-ivory">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Seal and name */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-4">
              <span className="grid size-20 place-items-center rounded-full border border-gold/70">
                <Crest className="h-12 w-auto" />
              </span>
              <span className="font-display text-2xl tracking-wide">
                {t("meta.siteNameShort")}
              </span>
            </Link>
            <p className="mt-5 max-w-xs font-display text-lg leading-snug">
              {t("meta.siteName")}
            </p>
            <p className="mt-2 font-display text-base text-ivory/80 italic">
              {t("meta.siteNameAlt")}
            </p>
            <p className="mt-4 font-sans text-sm text-ivory/80">
              {t("footer.tagline")}
            </p>
          </div>

          <nav aria-label={t("footer.explore")} className="md:col-span-2">
            <h2 className="label-caps mb-4 text-ivory/85">
              {t("footer.explore")}
            </h2>
            <ul className="space-y-2.5 font-sans text-sm">
              {mainNav.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("footer.getInvolved")} className="md:col-span-3">
            <h2 className="label-caps mb-4 text-ivory/85">
              {t("footer.getInvolved")}
            </h2>
            <ul className="space-y-2.5 font-sans text-sm">
              <li>
                <Link href="/join" className={linkClass}>
                  {t("nav.join")}
                </Link>
              </li>
              <li>
                <Link href="/partners#partner-form" className={linkClass}>
                  {t("footer.partnerWithUs")}
                </Link>
              </li>
              <li>
                <Link href="/resources" className={linkClass}>
                  {t("nav.resources")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className={linkClass}>
                  {t("nav.contact")}
                </Link>
              </li>
              <li className="flex flex-wrap items-center gap-2 text-ivory/80">
                {t("footer.telegramBot")}
                <span className="inline-flex items-center border border-dashed border-ivory/40 px-1.5 py-px text-[0.6875rem] tracking-wide">
                  {t("common.comingSoon")}
                </span>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <nav aria-label={t("footer.legal")}>
              <h2 className="label-caps mb-4 text-ivory/85">
                {t("footer.legal")}
              </h2>
              <ul className="space-y-2.5 font-sans text-sm">
                <li>
                  <Link href="/legal/privacy" className={linkClass}>
                    {t("footer.privacy")}
                  </Link>
                </li>
                <li>
                  <Link href="/legal/cookies" className={linkClass}>
                    {t("footer.cookies")}
                  </Link>
                </li>
              </ul>
            </nav>
            <h2 className="label-caps mt-8 mb-3 text-ivory/85">
              {t("footer.follow")}
            </h2>
            <p className="font-sans text-sm text-ivory/80">
              {t("footer.socialSoon")}
            </p>
          </div>
        </div>

        <div aria-hidden className="mt-14 flex items-center gap-3">
          <span className="h-px flex-1 bg-gold/60" />
          <span className="size-1.5 rotate-45 bg-gold" />
          <span className="h-px flex-1 bg-gold/60" />
        </div>

        <div className="mt-6 flex flex-col gap-2 font-sans text-xs text-ivory/80 md:flex-row md:justify-between">
          <p>
            © {year} {t("meta.siteName")}. {t("footer.rights")}
          </p>
          <p>{t("footer.crestNote")}</p>
        </div>
      </Container>
    </footer>
  );
}

import { useLocale, useTranslations } from "next-intl";
import { formatDate, pick } from "@/lib/i18n";
import type { NewsPost } from "@/lib/types";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SampleText } from "@/components/ui/SampleText";

/** News card: image, date and commission, title, summary. */
export function NewsCard({
  post,
  commissionName,
  headingLevel = "h3",
}: {
  post: NewsPost;
  commissionName?: string;
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col">
      <div className="overflow-hidden">
        <ImagePlaceholder
          label={t("photoToCome")}
          ratio="aspect-[3/2]"
          className="transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
        />
      </div>
      <p className="label-caps mt-5 text-[0.6875rem] text-navy/75">
        <time dateTime={post.publishedAt}>
          {formatDate(post.publishedAt, locale)}
        </time>
        {commissionName && (
          <>
            <span aria-hidden className="mx-2 text-gold">
              ·
            </span>
            {commissionName}
          </>
        )}
      </p>
      <Heading className="mt-3 text-2xl">
        <Link
          href={`/news/${post.slug}`}
          className="link-underline after:absolute after:inset-0 after:content-['']"
        >
          <SampleText text={pick(post.title, locale)} />
        </Link>
      </Heading>
      <p className="mt-3 text-base text-ink/85">
        <SampleText text={pick(post.summary, locale)} />
      </p>
    </article>
  );
}

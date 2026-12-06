import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getCommission, getNews, getNewsPost } from "@/lib/content";
import { formatDate, pick, pickParagraphs, plain } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Rule } from "@/components/ui/Rule";
import { SampleProse, SampleText } from "@/components/ui/SampleText";

export function generateStaticParams() {
  return getNews().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) return {};
  const locale = (await getLocale()) as Locale;
  const meta = pageMetadata({
    title: plain(pick(post.title, locale)),
    description: plain(pick(post.summary, locale)),
    path: `/news/${slug}`,
    locale,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default async function NewsPostPage({
  params,
}: PageProps<"/[locale]/news/[slug]">) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const commission = getCommission(post.commission);

  return (
    <article>
      <header className="pt-14 pb-10 md:pt-20">
        <Container
          narrow
          className="animate-[page-head_700ms_ease_both] text-center motion-reduce:animate-none"
        >
          <p className="label-caps text-navy/75">
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt, locale)}
            </time>
            {commission && (
              <>
                <span aria-hidden className="mx-2 text-gold">
                  ·
                </span>
                <Link
                  href={`/commissions/${commission.slug}`}
                  className="link-underline"
                >
                  {pick(commission.name, locale)}
                </Link>
              </>
            )}
          </p>
          <h1 className="mt-5 text-4xl md:text-6xl">
            <SampleText text={pick(post.title, locale)} />
          </h1>
          <Rule variant="ornament" className="mx-auto mt-8 max-w-40" />
          <p className="mt-6 font-display text-xl text-navy/85 italic md:text-2xl">
            <SampleText text={pick(post.summary, locale)} />
          </p>
          <p className="mt-6 font-sans text-sm text-ink/80">
            {t("news.by", { author: plain(post.authorName) })}
          </p>
        </Container>
      </header>
      <Container className="max-w-5xl">
        <FadeIn>
          <ImagePlaceholder
            label={t("common.photoToCome")}
            ratio="aspect-[16/9]"
          />
        </FadeIn>
      </Container>
      <Container narrow className="py-14 md:py-20">
        <SampleProse
          paragraphs={pickParagraphs(post.body, locale)}
          dropCap
          className="mx-auto"
        />
        <div className="mx-auto mt-14 max-w-[70ch] border-t border-navy/15 pt-6">
          <ButtonLink href="/news" variant="text">
            <ArrowLeft aria-hidden className="size-4" /> {t("news.back")}
          </ButtonLink>
        </div>
      </Container>
    </article>
  );
}

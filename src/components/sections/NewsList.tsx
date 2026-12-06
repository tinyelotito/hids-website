"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { NewsPost } from "@/lib/types";
import { cn } from "@/components/ui/cn";
import { NewsCard } from "./NewsCard";

/** News grid with a filter by commission (filters in the browser, no reload). */
export function NewsList({
  posts,
  commissions,
}: {
  posts: NewsPost[];
  commissions: { slug: string; name: string }[];
}) {
  const t = useTranslations("news");
  const [filter, setFilter] = useState<string | null>(null);
  const shown = filter ? posts.filter((p) => p.commission === filter) : posts;
  const nameOf = (slug: string) =>
    commissions.find((c) => c.slug === slug)?.name;

  const chip = (value: string | null, label: string) => (
    <button
      key={value ?? "all"}
      type="button"
      aria-pressed={filter === value}
      onClick={() => setFilter(value)}
      className={cn(
        "min-h-10 cursor-pointer border px-4 py-2 font-sans text-[0.8125rem] transition-colors duration-200",
        filter === value
          ? "border-navy bg-navy text-ivory"
          : "border-navy/25 text-navy hover:border-gold hover:bg-parchment",
      )}
    >
      {label}
    </button>
  );

  return (
    <>
      <div role="group" aria-label={t("filterLabel")} className="mb-12">
        <p className="label-caps mb-4 text-navy/75">{t("filterLabel")}</p>
        <div className="flex flex-wrap gap-2">
          {chip(null, t("all"))}
          {commissions.map((c) => chip(c.slug, c.name))}
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {shown.length}
      </p>
      {shown.length === 0 ? (
        <p className="text-lg">{t("empty")}</p>
      ) : (
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((post) => (
            <li
              key={post.slug}
              className="animate-[page-head_450ms_ease_both] motion-reduce:animate-none"
            >
              <NewsCard
                post={post}
                commissionName={nameOf(post.commission)}
                headingLevel="h2"
              />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

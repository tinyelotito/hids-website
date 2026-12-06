/**
 * Data layer. Pages ask for content through these functions only.
 *
 * Today they return the sample content in /src/content/sample. In Phase 4
 * they will query Sanity instead, keeping the same return types, so pages do
 * not need to change.
 */
import { cacheLife } from "next/cache";
import { commissions } from "@/content/sample/commissions";
import { events } from "@/content/sample/events";
import { news } from "@/content/sample/news";
import { partners } from "@/content/sample/partners";
import { resources } from "@/content/sample/resources";
import { team } from "@/content/sample/team";
import type { CommissionSlug, PartnerType, ResourceCategory } from "./types";

export function getCommissions() {
  return commissions;
}

export function getCommission(slug: string) {
  return commissions.find((c) => c.slug === slug);
}

const published = () => events.filter((e) => e.status === "published");

/** Upcoming and past events, split by today's date. Cached for an hour. */
export async function getEventsSplit() {
  "use cache";
  cacheLife("hours");
  const now = Date.now();
  const all = published();
  const upcoming = all
    .filter((e) => new Date(e.endDate ?? e.startDate).getTime() >= now)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const past = all
    .filter((e) => new Date(e.endDate ?? e.startDate).getTime() < now)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
  return { upcoming, past };
}

export function getEvent(slug: string) {
  return published().find((e) => e.slug === slug);
}

export function getAllEvents() {
  return published();
}

export function getNews(commission?: CommissionSlug) {
  return [...news]
    .filter((n) => !commission || n.commission === commission)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getNewsPost(slug: string) {
  return news.find((n) => n.slug === slug);
}

export const partnerTypeOrder: PartnerType[] = [
  "embassy",
  "ngo",
  "employer",
  "universityOffice",
  "studentCommunity",
  "other",
];

export function getPartners() {
  return [...partners].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getPartner(slug: string) {
  return partners.find((p) => p.slug === slug);
}

export function getTeam() {
  return [...team].sort((a, b) => a.displayOrder - b.displayOrder);
}

export const resourceCategoryOrder: ResourceCategory[] = [
  "arrival",
  "residence",
  "academic",
  "health",
  "dailyLife",
];

export function getResources() {
  return resources;
}

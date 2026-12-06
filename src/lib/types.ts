/**
 * Content shapes used by the pages.
 *
 * They mirror the planned Sanity schemas (see the build guide, section 6), so
 * swapping sample content for CMS queries later is a data-layer change only.
 * Every visitor-facing text has an English value and an optional Turkish one;
 * if Turkish is missing the English text is shown.
 */

export type LocalizedString = { en: string; tr?: string };
export type LocalizedParagraphs = { en: string[]; tr?: string[] };

/** An image. `src` is empty until real photos are supplied. */
export type ImageRef = {
  src?: string;
  alt: LocalizedString;
};

export type CommissionSlug =
  | "institutional-partnerships"
  | "career-pathways-and-communications"
  | "cultural-diplomacy-and-cohesion"
  | "digital-transformation"
  | "economic-strategy-and-finance";

export type Commission = {
  slug: CommissionSlug;
  number: number;
  name: LocalizedString;
  summary: LocalizedString;
  purpose: LocalizedParagraphs;
  activities: LocalizedString[];
  projects: { title: LocalizedString; summary: LocalizedString }[];
};

export type EventItem = {
  slug: string;
  title: LocalizedString;
  startDate: string; // ISO date-time
  endDate?: string;
  place: LocalizedString;
  description: LocalizedParagraphs;
  coverImage?: ImageRef;
  commission?: CommissionSlug;
  signupUrl?: string;
  eventLanguage: "en" | "tr" | "both";
  status: "published" | "draft";
};

export type NewsPost = {
  slug: string;
  title: LocalizedString;
  publishedAt: string;
  summary: LocalizedString;
  body: LocalizedParagraphs;
  image?: ImageRef;
  commission: CommissionSlug;
  authorName: string;
};

export type PartnerType =
  | "embassy"
  | "ngo"
  | "employer"
  | "universityOffice"
  | "studentCommunity"
  | "other";

export type Partner = {
  slug: string;
  name: string;
  logo?: ImageRef;
  type: PartnerType;
  description: LocalizedParagraphs;
  website?: string;
  tier: "strategic" | "programme" | "supporter";
  displayOrder: number;
};

export type TeamMember = {
  id: string;
  name: string;
  role: LocalizedString;
  group: "board" | "lead";
  commission?: CommissionSlug;
  photo?: ImageRef;
  bio: LocalizedString;
  displayOrder: number;
};

export type ResourceCategory =
  "arrival" | "residence" | "academic" | "health" | "dailyLife";

export type Resource = {
  slug: string;
  title: LocalizedString;
  category: ResourceCategory;
  summary: LocalizedString;
  lastChecked: string;
};

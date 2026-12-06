import type { Partner } from "@/lib/types";

/**
 * [SAMPLE] partners. These are NOT real organisations.
 * Real partner names and logos may only be added with the partner's written permission.
 */
const sampleDescription = {
  en: [
    "[SAMPLE] A short description of the partner organisation and what it does together with the society will appear here.",
  ],
  tr: [
    "[SAMPLE] Ortak kurumun kısa tanıtımı ve toplulukla birlikte yaptığı çalışmalar burada yer alacak.",
  ],
};

export const partners: Partner[] = [
  {
    slug: "sample-embassy-a",
    name: "[SAMPLE] Embassy Partner A",
    type: "embassy",
    tier: "strategic",
    displayOrder: 1,
    description: sampleDescription,
  },
  {
    slug: "sample-embassy-b",
    name: "[SAMPLE] Embassy Partner B",
    type: "embassy",
    tier: "programme",
    displayOrder: 2,
    description: sampleDescription,
  },
  {
    slug: "sample-ngo-a",
    name: "[SAMPLE] NGO Partner A",
    type: "ngo",
    tier: "programme",
    displayOrder: 3,
    description: sampleDescription,
  },
  {
    slug: "sample-ngo-b",
    name: "[SAMPLE] NGO Partner B",
    type: "ngo",
    tier: "supporter",
    displayOrder: 4,
    description: sampleDescription,
  },
  {
    slug: "sample-employer-a",
    name: "[SAMPLE] Employer Partner A",
    type: "employer",
    tier: "programme",
    displayOrder: 5,
    description: sampleDescription,
  },
  {
    slug: "sample-employer-b",
    name: "[SAMPLE] Employer Partner B",
    type: "employer",
    tier: "supporter",
    displayOrder: 6,
    description: sampleDescription,
  },
  {
    slug: "sample-university-office",
    name: "[SAMPLE] University Office",
    type: "universityOffice",
    tier: "strategic",
    displayOrder: 7,
    description: sampleDescription,
  },
  {
    slug: "sample-student-community",
    name: "[SAMPLE] Student Community",
    type: "studentCommunity",
    tier: "supporter",
    displayOrder: 8,
    description: sampleDescription,
  },
];

import type { TeamMember } from "@/lib/types";

/** [SAMPLE] team. Names, photos and bios will be supplied by the board. */
const bio = {
  en: "[SAMPLE] A short biography: field of study, home country and what they bring to the society.",
  tr: "[SAMPLE] Kısa biyografi: bölümü, memleketi ve topluluğa kattıkları.",
};

export const team: TeamMember[] = [
  {
    id: "president",
    name: "[SAMPLE] Name Surname",
    role: { en: "President", tr: "Başkan" },
    group: "board",
    bio,
    displayOrder: 1,
  },
  {
    id: "lead-partnerships",
    name: "[SAMPLE] Name Surname",
    role: {
      en: "Lead, Institutional Partnerships",
      tr: "Sorumlu, Kurumsal Ortaklıklar",
    },
    group: "lead",
    commission: "institutional-partnerships",
    bio,
    displayOrder: 2,
  },
  {
    id: "lead-careers",
    name: "[SAMPLE] Name Surname",
    role: {
      en: "Lead, Career Pathways and Communications",
      tr: "Sorumlu, Kariyer Yolları ve İletişim",
    },
    group: "lead",
    commission: "career-pathways-and-communications",
    bio,
    displayOrder: 3,
  },
  {
    id: "lead-culture",
    name: "[SAMPLE] Name Surname",
    role: {
      en: "Lead, Cultural Diplomacy and Cohesion",
      tr: "Sorumlu, Kültürel Diplomasi ve Uyum",
    },
    group: "lead",
    commission: "cultural-diplomacy-and-cohesion",
    bio,
    displayOrder: 4,
  },
  {
    id: "lead-digital",
    name: "[SAMPLE] Name Surname",
    role: {
      en: "Lead, Digital Transformation",
      tr: "Sorumlu, Dijital Dönüşüm",
    },
    group: "lead",
    commission: "digital-transformation",
    bio,
    displayOrder: 5,
  },
  {
    id: "lead-finance",
    name: "[SAMPLE] Name Surname",
    role: {
      en: "Lead, Economic Strategy and Finance",
      tr: "Sorumlu, Ekonomik Strateji ve Finans",
    },
    group: "lead",
    commission: "economic-strategy-and-finance",
    bio,
    displayOrder: 6,
  },
];

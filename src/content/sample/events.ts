import type { EventItem } from "@/lib/types";

/** [SAMPLE] events. Titles, dates and places are placeholders, not real plans. */
export const events: EventItem[] = [
  {
    slug: "welcome-evening-spring",
    title: {
      en: "[SAMPLE] Welcome Evening for New International Students",
      tr: "[SAMPLE] Yeni Uluslararası Öğrenciler için Karşılama Akşamı",
    },
    startDate: "2027-02-18T18:00:00+03:00",
    endDate: "2027-02-18T21:00:00+03:00",
    place: {
      en: "[SAMPLE] Beytepe Campus, Ankara",
      tr: "[SAMPLE] Beytepe Kampüsü, Ankara",
    },
    description: {
      en: [
        "[SAMPLE] An evening to welcome students who are starting their studies at Hacettepe this term. Meet the board, the commissions and other new students, and find out how the society can help you settle in.",
        "[SAMPLE] Light refreshments will be served. The evening will be held in English and Turkish.",
      ],
      tr: [
        "[SAMPLE] Bu dönem Hacettepe'de eğitimine başlayan öğrencileri karşılamak için bir akşam. Yönetim kurulu, komisyonlar ve diğer yeni öğrencilerle tanışın; topluluğun uyum sürecinizde size nasıl yardımcı olabileceğini öğrenin.",
        "[SAMPLE] Hafif ikramlar sunulacaktır. Etkinlik İngilizce ve Türkçe yapılacaktır.",
      ],
    },
    coverImage: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "cultural-diplomacy-and-cohesion",
    signupUrl: "#",
    eventLanguage: "both",
    status: "published",
  },
  {
    slug: "career-talk-first-steps",
    title: {
      en: "[SAMPLE] Career Talk: First Steps into Working Life",
      tr: "[SAMPLE] Kariyer Söyleşisi: İş Hayatına İlk Adımlar",
    },
    startDate: "2027-03-04T17:30:00+03:00",
    place: {
      en: "[SAMPLE] Venue to be confirmed",
      tr: "[SAMPLE] Yer daha sonra duyurulacak",
    },
    description: {
      en: [
        "[SAMPLE] A conversation about internships, applications and the first job, with time for questions from the audience.",
      ],
      tr: [
        "[SAMPLE] Stajlar, başvurular ve ilk iş hakkında bir söyleşi; katılımcıların soruları için de zaman ayrılacak.",
      ],
    },
    coverImage: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "career-pathways-and-communications",
    signupUrl: "#",
    eventLanguage: "en",
    status: "published",
  },
  {
    slug: "cultural-evening-tables-of-the-world",
    title: {
      en: "[SAMPLE] Cultural Evening: Tables of the World",
      tr: "[SAMPLE] Kültür Akşamı: Dünya Sofraları",
    },
    startDate: "2027-03-19T19:00:00+03:00",
    place: {
      en: "[SAMPLE] Beytepe Campus, Ankara",
      tr: "[SAMPLE] Beytepe Kampüsü, Ankara",
    },
    description: {
      en: [
        "[SAMPLE] Students from many countries share a dish, a song or a story from home. Everyone is welcome.",
      ],
      tr: [
        "[SAMPLE] Pek çok ülkeden öğrenci, memleketinden bir yemek, bir şarkı ya da bir hikâye paylaşıyor. Herkes davetlidir.",
      ],
    },
    coverImage: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "cultural-diplomacy-and-cohesion",
    eventLanguage: "both",
    status: "published",
  },
  {
    slug: "digital-skills-workshop",
    title: {
      en: "[SAMPLE] Digital Skills Workshop",
      tr: "[SAMPLE] Dijital Beceriler Atölyesi",
    },
    startDate: "2027-04-08T16:00:00+03:00",
    place: {
      en: "[SAMPLE] Venue to be confirmed",
      tr: "[SAMPLE] Yer daha sonra duyurulacak",
    },
    description: {
      en: [
        "[SAMPLE] A practical session on tools that make studying and working together easier.",
      ],
      tr: [
        "[SAMPLE] Birlikte ders çalışmayı ve çalışmayı kolaylaştıran araçlar üzerine uygulamalı bir oturum.",
      ],
    },
    coverImage: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "digital-transformation",
    eventLanguage: "en",
    status: "published",
  },
  {
    slug: "partners-roundtable",
    title: {
      en: "[SAMPLE] Partners' Roundtable",
      tr: "[SAMPLE] Ortaklar Yuvarlak Masası",
    },
    startDate: "2026-11-12T15:00:00+03:00",
    place: {
      en: "[SAMPLE] Beytepe Campus, Ankara",
      tr: "[SAMPLE] Beytepe Kampüsü, Ankara",
    },
    description: {
      en: [
        "[SAMPLE] A meeting with partner organisations to plan the year's joint activities.",
      ],
      tr: [
        "[SAMPLE] Yılın ortak faaliyetlerini planlamak için ortak kurumlarla bir toplantı.",
      ],
    },
    coverImage: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "institutional-partnerships",
    eventLanguage: "en",
    status: "published",
  },
  {
    slug: "autumn-welcome-gathering",
    title: {
      en: "[SAMPLE] Autumn Welcome Gathering",
      tr: "[SAMPLE] Güz Dönemi Tanışma Buluşması",
    },
    startDate: "2026-10-08T18:00:00+03:00",
    place: {
      en: "[SAMPLE] Beytepe Campus, Ankara",
      tr: "[SAMPLE] Beytepe Kampüsü, Ankara",
    },
    description: {
      en: [
        "[SAMPLE] The first gathering of the academic year for new and returning members.",
      ],
      tr: ["[SAMPLE] Yeni ve mevcut üyeler için akademik yılın ilk buluşması."],
    },
    coverImage: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "cultural-diplomacy-and-cohesion",
    eventLanguage: "both",
    status: "published",
  },
];

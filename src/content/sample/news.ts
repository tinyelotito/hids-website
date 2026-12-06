import type { NewsPost } from "@/lib/types";

/** [SAMPLE] news posts. None of these events happened; they show the layout only. */
export const news: NewsPost[] = [
  {
    slug: "society-launches-new-website",
    title: {
      en: "[SAMPLE] The society launches its new website",
      tr: "[SAMPLE] Topluluk yeni web sitesini yayına aldı",
    },
    publishedAt: "2026-12-01",
    summary: {
      en: "[SAMPLE] A new home for news, events and membership, in English and Turkish.",
      tr: "[SAMPLE] Haberler, etkinlikler ve üyelik için İngilizce ve Türkçe yeni bir adres.",
    },
    body: {
      en: [
        "[SAMPLE] This is placeholder text for a news article. It shows how a longer piece of writing will look on the site, with comfortable line lengths and clear typography.",
        "[SAMPLE] Real articles will be written by the commissions and published through the editing page, without any coding.",
        "[SAMPLE] A second paragraph continues the story and gives more detail about what readers can expect.",
      ],
      tr: [
        "[SAMPLE] Bu, bir haber yazısı için örnek metindir. Daha uzun bir yazının sitede nasıl görüneceğini, rahat satır uzunlukları ve net bir tipografiyle gösterir.",
        "[SAMPLE] Gerçek yazılar komisyonlar tarafından hazırlanacak ve kodlama gerekmeden düzenleme sayfasından yayımlanacaktır.",
        "[SAMPLE] İkinci paragraf hikâyeyi sürdürür ve okuyuculara daha fazla ayrıntı verir.",
      ],
    },
    image: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "digital-transformation",
    authorName: "[SAMPLE] Digital Transformation",
  },
  {
    slug: "autumn-welcome-recap",
    title: {
      en: "[SAMPLE] Looking back on the Autumn Welcome Gathering",
      tr: "[SAMPLE] Güz Dönemi Tanışma Buluşması'na bir bakış",
    },
    publishedAt: "2026-10-15",
    summary: {
      en: "[SAMPLE] A short recap of the first gathering of the year.",
      tr: "[SAMPLE] Yılın ilk buluşmasının kısa bir özeti.",
    },
    body: {
      en: [
        "[SAMPLE] Placeholder recap text. A real recap would describe the event, thank the people involved and link to the photo gallery.",
      ],
      tr: [
        "[SAMPLE] Örnek özet metni. Gerçek bir özet etkinliği anlatır, emeği geçenlere teşekkür eder ve fotoğraf galerisine bağlantı verir.",
      ],
    },
    image: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "cultural-diplomacy-and-cohesion",
    authorName: "[SAMPLE] Cultural Diplomacy and Cohesion",
  },
  {
    slug: "career-talk-series-announced",
    title: {
      en: "[SAMPLE] Career talk series announced for the spring term",
      tr: "[SAMPLE] Bahar dönemi kariyer söyleşileri duyuruldu",
    },
    publishedAt: "2026-11-20",
    summary: {
      en: "[SAMPLE] A monthly series of conversations with professionals.",
      tr: "[SAMPLE] Profesyonellerle aylık söyleşi dizisi.",
    },
    body: {
      en: [
        "[SAMPLE] Placeholder announcement text for the career talk series.",
      ],
      tr: ["[SAMPLE] Kariyer söyleşileri dizisi için örnek duyuru metni."],
    },
    image: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "career-pathways-and-communications",
    authorName: "[SAMPLE] Career Pathways and Communications",
  },
  {
    slug: "partners-roundtable-held",
    title: {
      en: "[SAMPLE] Partners meet to plan the year ahead",
      tr: "[SAMPLE] Ortaklar yeni yılı planlamak için bir araya geldi",
    },
    publishedAt: "2026-11-14",
    summary: {
      en: "[SAMPLE] Notes from the Partners' Roundtable.",
      tr: "[SAMPLE] Ortaklar Yuvarlak Masası'ndan notlar.",
    },
    body: {
      en: ["[SAMPLE] Placeholder text summarising the roundtable discussion."],
      tr: ["[SAMPLE] Yuvarlak masa görüşmesini özetleyen örnek metin."],
    },
    image: { alt: { en: "Photo to come", tr: "Fotoğraf eklenecek" } },
    commission: "institutional-partnerships",
    authorName: "[SAMPLE] Institutional Partnerships",
  },
];

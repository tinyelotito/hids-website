import type { Commission } from "@/lib/types";

/**
 * The five commissions.
 * - Names: real (from the build guide). Turkish names are drafts to be checked.
 * - Every other text: [SAMPLE] placeholder, to be replaced by the commissions.
 */
export const commissions: Commission[] = [
  {
    slug: "institutional-partnerships",
    number: 1,
    name: { en: "Institutional Partnerships", tr: "Kurumsal Ortaklıklar" },
    summary: {
      en: "[SAMPLE] Builds lasting relationships with embassies, NGOs, employers and university offices.",
      tr: "[SAMPLE] Büyükelçilikler, sivil toplum kuruluşları, işverenler ve üniversite birimleriyle kalıcı ilişkiler kurar.",
    },
    purpose: {
      en: [
        "[SAMPLE] The Institutional Partnerships commission is the society's link to the organisations that support international students. It identifies, approaches and looks after partners, and makes sure every partnership brings real value to members.",
        "[SAMPLE] It works closely with the other commissions so that partners can take part in events, career programmes and cultural projects.",
      ],
      tr: [
        "[SAMPLE] Kurumsal Ortaklıklar komisyonu, topluluğun uluslararası öğrencileri destekleyen kurumlarla bağlantısıdır. Ortakları belirler, onlarla iletişim kurar ve her ortaklığın üyelere gerçek değer katmasını sağlar.",
        "[SAMPLE] Ortakların etkinliklere, kariyer programlarına ve kültürel projelere katılabilmesi için diğer komisyonlarla yakından çalışır.",
      ],
    },
    activities: [
      {
        en: "[SAMPLE] Partner outreach and meetings",
        tr: "[SAMPLE] Ortaklarla iletişim ve toplantılar",
      },
      {
        en: "[SAMPLE] Partnership agreements and follow-up",
        tr: "[SAMPLE] Ortaklık anlaşmaları ve takibi",
      },
      {
        en: "[SAMPLE] Joint events with partner organisations",
        tr: "[SAMPLE] Ortak kurumlarla ortak etkinlikler",
      },
    ],
    projects: [
      {
        title: {
          en: "[SAMPLE] Partner directory",
          tr: "[SAMPLE] Ortak rehberi",
        },
        summary: {
          en: "[SAMPLE] A shared record of current and prospective partners.",
          tr: "[SAMPLE] Mevcut ve olası ortakların ortak kaydı.",
        },
      },
    ],
  },
  {
    slug: "career-pathways-and-communications",
    number: 2,
    name: {
      en: "Career Pathways and Communications",
      tr: "Kariyer Yolları ve İletişim",
    },
    summary: {
      en: "[SAMPLE] Opens doors to internships and careers, and tells the society's story.",
      tr: "[SAMPLE] Staj ve kariyer fırsatlarına kapı açar ve topluluğun hikâyesini anlatır.",
    },
    purpose: {
      en: [
        "[SAMPLE] This commission helps members prepare for working life in Türkiye and abroad, and runs the society's communications: announcements, social media and the newsletter.",
        "[SAMPLE] It connects members with employers and alumni, and keeps everyone informed about what the society is doing.",
      ],
      tr: [
        "[SAMPLE] Bu komisyon, üyelerin Türkiye'de ve yurt dışında iş hayatına hazırlanmasına yardımcı olur ve topluluğun duyurularını, sosyal medyasını ve bültenini yürütür.",
        "[SAMPLE] Üyeleri işverenler ve mezunlarla buluşturur ve herkesi topluluğun çalışmalarından haberdar eder.",
      ],
    },
    activities: [
      {
        en: "[SAMPLE] CV and interview workshops",
        tr: "[SAMPLE] Özgeçmiş ve mülakat atölyeleri",
      },
      {
        en: "[SAMPLE] Employer and alumni talks",
        tr: "[SAMPLE] İşveren ve mezun söyleşileri",
      },
      {
        en: "[SAMPLE] Social media and newsletter",
        tr: "[SAMPLE] Sosyal medya ve bülten",
      },
    ],
    projects: [
      {
        title: {
          en: "[SAMPLE] Career talk series",
          tr: "[SAMPLE] Kariyer söyleşileri dizisi",
        },
        summary: {
          en: "[SAMPLE] Monthly conversations with professionals from different sectors.",
          tr: "[SAMPLE] Farklı sektörlerden profesyonellerle aylık söyleşiler.",
        },
      },
    ],
  },
  {
    slug: "cultural-diplomacy-and-cohesion",
    number: 3,
    name: {
      en: "Cultural Diplomacy and Cohesion",
      tr: "Kültürel Diplomasi ve Uyum",
    },
    summary: {
      en: "[SAMPLE] Brings cultures together and helps international students feel at home.",
      tr: "[SAMPLE] Kültürleri bir araya getirir ve uluslararası öğrencilerin kendilerini evlerinde hissetmelerine yardımcı olur.",
    },
    purpose: {
      en: [
        "[SAMPLE] Cultural Diplomacy and Cohesion organises the gatherings where international and Turkish students meet, share their cultures and build friendships.",
        "[SAMPLE] Its work helps new students settle in and gives the whole campus a chance to learn from the world.",
      ],
      tr: [
        "[SAMPLE] Kültürel Diplomasi ve Uyum komisyonu, uluslararası ve Türk öğrencilerin buluştuğu, kültürlerini paylaştığı ve dostluk kurduğu etkinlikleri düzenler.",
        "[SAMPLE] Çalışmaları yeni öğrencilerin uyum sağlamasına yardımcı olur ve tüm kampüse dünyadan öğrenme fırsatı sunar.",
      ],
    },
    activities: [
      { en: "[SAMPLE] Cultural evenings", tr: "[SAMPLE] Kültür akşamları" },
      {
        en: "[SAMPLE] Welcome programme for new students",
        tr: "[SAMPLE] Yeni öğrenciler için karşılama programı",
      },
      {
        en: "[SAMPLE] Language exchange meetings",
        tr: "[SAMPLE] Dil değişimi buluşmaları",
      },
    ],
    projects: [
      {
        title: {
          en: "[SAMPLE] Buddy programme",
          tr: "[SAMPLE] Arkadaş programı",
        },
        summary: {
          en: "[SAMPLE] Pairing new international students with experienced members.",
          tr: "[SAMPLE] Yeni uluslararası öğrencileri deneyimli üyelerle eşleştirme.",
        },
      },
    ],
  },
  {
    slug: "digital-transformation",
    number: 4,
    name: { en: "Digital Transformation", tr: "Dijital Dönüşüm" },
    summary: {
      en: "[SAMPLE] Builds the tools that keep the society organised and connected.",
      tr: "[SAMPLE] Topluluğu düzenli ve bağlantıda tutan araçları geliştirir.",
    },
    purpose: {
      en: [
        "[SAMPLE] Digital Transformation looks after the society's website, membership tools and internal systems, so that members and partners can reach the society easily.",
        "[SAMPLE] It also helps members build digital skills through workshops and projects.",
      ],
      tr: [
        "[SAMPLE] Dijital Dönüşüm komisyonu, üyelerin ve ortakların topluluğa kolayca ulaşabilmesi için web sitesini, üyelik araçlarını ve iç sistemleri yönetir.",
        "[SAMPLE] Ayrıca atölyeler ve projelerle üyelerin dijital becerilerini geliştirmelerine yardımcı olur.",
      ],
    },
    activities: [
      {
        en: "[SAMPLE] Website and membership system",
        tr: "[SAMPLE] Web sitesi ve üyelik sistemi",
      },
      {
        en: "[SAMPLE] Telegram bot for members",
        tr: "[SAMPLE] Üyeler için Telegram botu",
      },
      {
        en: "[SAMPLE] Digital skills workshops",
        tr: "[SAMPLE] Dijital beceri atölyeleri",
      },
    ],
    projects: [
      {
        title: {
          en: "[SAMPLE] New society website",
          tr: "[SAMPLE] Yeni topluluk web sitesi",
        },
        summary: {
          en: "[SAMPLE] A bilingual website with an easy editing page for the team.",
          tr: "[SAMPLE] Ekip için kolay düzenleme sayfası olan iki dilli bir web sitesi.",
        },
      },
    ],
  },
  {
    slug: "economic-strategy-and-finance",
    number: 5,
    name: {
      en: "Economic Strategy and Finance",
      tr: "Ekonomik Strateji ve Finans",
    },
    summary: {
      en: "[SAMPLE] Plans the society's resources and keeps its finances transparent.",
      tr: "[SAMPLE] Topluluğun kaynaklarını planlar ve mali işlerini şeffaf tutar.",
    },
    purpose: {
      en: [
        "[SAMPLE] Economic Strategy and Finance prepares the society's budget, finds funding for projects and reports clearly on how resources are used.",
        "[SAMPLE] It makes sure every commission has what it needs to deliver its plans.",
      ],
      tr: [
        "[SAMPLE] Ekonomik Strateji ve Finans komisyonu topluluğun bütçesini hazırlar, projeler için kaynak bulur ve kaynakların nasıl kullanıldığını açıkça raporlar.",
        "[SAMPLE] Her komisyonun planlarını hayata geçirmek için ihtiyaç duyduklarına sahip olmasını sağlar.",
      ],
    },
    activities: [
      {
        en: "[SAMPLE] Annual budget planning",
        tr: "[SAMPLE] Yıllık bütçe planlaması",
      },
      {
        en: "[SAMPLE] Sponsorship and funding",
        tr: "[SAMPLE] Sponsorluk ve fon bulma",
      },
      {
        en: "[SAMPLE] Transparent financial reports",
        tr: "[SAMPLE] Şeffaf mali raporlar",
      },
    ],
    projects: [
      {
        title: {
          en: "[SAMPLE] Project funding guide",
          tr: "[SAMPLE] Proje finansman rehberi",
        },
        summary: {
          en: "[SAMPLE] A simple guide for commissions applying for project funds.",
          tr: "[SAMPLE] Proje fonuna başvuran komisyonlar için basit bir rehber.",
        },
      },
    ],
  },
];

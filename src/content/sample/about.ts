import type { LocalizedParagraphs, LocalizedString } from "@/lib/types";

/** [SAMPLE] About content. The board will supply the real text. */

export const missionLine: LocalizedString = {
  en: "[SAMPLE] A home for international students at Hacettepe, and a bridge between cultures.",
  tr: "[SAMPLE] Hacettepe'deki uluslararası öğrenciler için bir yuva, kültürler arasında bir köprü.",
};

export const introduction: LocalizedString = {
  en: "[SAMPLE] The society brings international and Turkish students together, helps newcomers settle in, and works with partners to open doors to learning, culture and careers.",
  tr: "[SAMPLE] Topluluk, uluslararası ve Türk öğrencileri bir araya getirir, yeni gelenlerin uyum sağlamasına yardımcı olur ve ortaklarıyla birlikte öğrenme, kültür ve kariyer alanlarında yeni kapılar açar.",
};

export const mission: LocalizedParagraphs = {
  en: [
    "[SAMPLE] Our mission statement will appear here: one or two sentences on why the society exists and whom it serves.",
  ],
  tr: [
    "[SAMPLE] Misyon metnimiz burada yer alacak: topluluğun neden var olduğunu ve kime hizmet ettiğini anlatan bir iki cümle.",
  ],
};

export const vision: LocalizedParagraphs = {
  en: [
    "[SAMPLE] Our vision statement will appear here: what the society hopes to achieve in the years ahead.",
  ],
  tr: [
    "[SAMPLE] Vizyon metnimiz burada yer alacak: topluluğun önümüzdeki yıllarda neyi başarmayı umduğu.",
  ],
};

export const story: LocalizedParagraphs = {
  en: [
    "[SAMPLE] The story of the society will be told here: how it began, who started it and what it has done since. This placeholder shows how a longer passage of editorial text will look, beginning with a drop cap.",
    "[SAMPLE] A second paragraph continues the story. The real text will be supplied by the board and can be edited at any time without changing the design.",
  ],
  tr: [
    "[SAMPLE] Topluluğun hikâyesi burada anlatılacak: nasıl başladığı, kimlerin kurduğu ve o günden bu yana neler yaptığı. Bu örnek metin, süslü bir ilk harfle başlayan uzun bir yazının nasıl görüneceğini gösterir.",
    "[SAMPLE] İkinci paragraf hikâyeyi sürdürür. Gerçek metin yönetim kurulu tarafından sağlanacak ve tasarım değişmeden her zaman düzenlenebilecektir.",
  ],
};

export const values: { title: LocalizedString; text: LocalizedString }[] = [
  {
    title: { en: "[SAMPLE] Welcome", tr: "[SAMPLE] Hoş karşılama" },
    text: {
      en: "[SAMPLE] Every student should feel at home.",
      tr: "[SAMPLE] Her öğrenci kendini evinde hissetmeli.",
    },
  },
  {
    title: { en: "[SAMPLE] Respect", tr: "[SAMPLE] Saygı" },
    text: {
      en: "[SAMPLE] We learn from every culture.",
      tr: "[SAMPLE] Her kültürden öğreniriz.",
    },
  },
  {
    title: { en: "[SAMPLE] Integrity", tr: "[SAMPLE] Dürüstlük" },
    text: {
      en: "[SAMPLE] We are open about what we do.",
      tr: "[SAMPLE] Yaptıklarımız konusunda şeffafız.",
    },
  },
  {
    title: { en: "[SAMPLE] Service", tr: "[SAMPLE] Hizmet" },
    text: {
      en: "[SAMPLE] We work for our members.",
      tr: "[SAMPLE] Üyelerimiz için çalışırız.",
    },
  },
];

export const presidentLetter: LocalizedParagraphs = {
  en: [
    "[SAMPLE] Dear students and friends of the society,",
    "[SAMPLE] This is placeholder text for the President's letter. The real letter will welcome readers, explain the society's priorities for the year and invite them to take part.",
    "[SAMPLE] With best wishes,",
  ],
  tr: [
    "[SAMPLE] Sevgili öğrenciler ve topluluğumuzun dostları,",
    "[SAMPLE] Bu, Başkanın mektubu için örnek bir metindir. Gerçek mektup okuyucuları karşılayacak, topluluğun bu yılki önceliklerini anlatacak ve onları katılmaya davet edecektir.",
    "[SAMPLE] En iyi dileklerimle,",
  ],
};

export const presidentQuote: LocalizedString = {
  en: "[SAMPLE] A short, memorable line from the President's letter will be highlighted here.",
  tr: "[SAMPLE] Başkanın mektubundan kısa ve akılda kalıcı bir cümle burada öne çıkarılacak.",
};

/** Timeline entries. Years are deliberately left as "Year TBC" until confirmed. */
export const timeline: { year: LocalizedString; text: LocalizedString }[] = [
  {
    year: { en: "Year TBC", tr: "Yıl belirlenecek" },
    text: {
      en: "[SAMPLE] The society is founded.",
      tr: "[SAMPLE] Topluluk kuruldu.",
    },
  },
  {
    year: { en: "Year TBC", tr: "Yıl belirlenecek" },
    text: {
      en: "[SAMPLE] The first commissions are formed.",
      tr: "[SAMPLE] İlk komisyonlar oluşturuldu.",
    },
  },
  {
    year: { en: "Year TBC", tr: "Yıl belirlenecek" },
    text: {
      en: "[SAMPLE] The first partnership agreement is signed.",
      tr: "[SAMPLE] İlk ortaklık anlaşması imzalandı.",
    },
  },
  {
    year: { en: "Year TBC", tr: "Yıl belirlenecek" },
    text: {
      en: "[SAMPLE] The new website is launched.",
      tr: "[SAMPLE] Yeni web sitesi yayına alındı.",
    },
  },
];

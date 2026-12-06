/**
 * DRAFT privacy and cookie notices.
 *
 * !! The President must approve this wording before launch, and it must be
 * !! checked against Turkish data-protection law (KVKK, Law No. 6698).
 * !! This is NOT legal advice. Items in [brackets] still need a decision.
 */
import type { LocalizedString } from "@/lib/types";

export type LegalSection = {
  heading: LocalizedString;
  paragraphs: LocalizedString[];
};

export const privacyUpdated = "2026-12-06";

export const privacySections: LegalSection[] = [
  {
    heading: { en: "Who we are", tr: "Biz kimiz" },
    paragraphs: [
      {
        en: 'This notice explains how the Hacettepe International Integration and Development Society ("the society") handles personal data collected through this website. Contact address: [society email address to be added].',
        tr: 'Bu bildirim, Uluslararası Uyum ve Gelişim Topluluğu\'nun ("topluluk") bu web sitesi aracılığıyla toplanan kişisel verileri nasıl işlediğini açıklar. İletişim adresi: [topluluk e-posta adresi eklenecek].',
      },
    ],
  },
  {
    heading: { en: "What we collect", tr: "Hangi verileri topluyoruz" },
    paragraphs: [
      {
        en: "Membership form: name, email address, faculty, year or level, country and interests. Partner form: organisation, contact person, role, email address, optional phone number, organisation type and your message. Contact form: name, email address, subject and message.",
        tr: "Üyelik formu: ad soyad, e-posta adresi, fakülte, sınıf veya düzey, ülke ve ilgi alanları. Ortaklık formu: kurum, irtibat kişisi, görev, e-posta adresi, isteğe bağlı telefon numarası, kurum türü ve mesajınız. İletişim formu: ad soyad, e-posta adresi, konu ve mesaj.",
      },
      {
        en: "We do not ask for more information than each form needs.",
        tr: "Her formun gerektirdiğinden fazla bilgi istemeyiz.",
      },
    ],
  },
  {
    heading: { en: "Why we use it", tr: "Verileri neden kullanıyoruz" },
    paragraphs: [
      {
        en: "Only to process your request: to register your membership, to reply to a partnership enquiry or to answer your message. We do not sell your data or use it for advertising.",
        tr: "Yalnızca talebinizi işlemek için: üyeliğinizi kaydetmek, ortaklık talebinize yanıt vermek veya mesajınızı cevaplamak. Verilerinizi satmayız ve reklam amacıyla kullanmayız.",
      },
    ],
  },
  {
    heading: {
      en: "Who we share it with",
      tr: "Verileri kimlerle paylaşıyoruz",
    },
    paragraphs: [
      {
        en: "To run the website and handle submissions we use these service providers: Vercel (website hosting), Google Sheets (storing submissions), Resend (sending emails), Telegram (notifying the responsible team members), Cloudflare Turnstile (spam protection) and Plausible (anonymous visitor statistics, without cookies). Some of these providers may process data outside Türkiye. [Final list and transfer basis to be confirmed.]",
        tr: "Web sitesini işletmek ve form gönderimlerini yönetmek için şu hizmet sağlayıcıları kullanırız: Vercel (web sitesi barındırma), Google Sheets (gönderimlerin saklanması), Resend (e-posta gönderimi), Telegram (sorumlu ekip üyelerinin bilgilendirilmesi), Cloudflare Turnstile (istenmeyen gönderimlere karşı koruma) ve Plausible (çerez kullanmayan, anonim ziyaretçi istatistikleri). Bu sağlayıcılardan bazıları verileri Türkiye dışında işleyebilir. [Nihai liste ve aktarım dayanağı teyit edilecek.]",
      },
    ],
  },
  {
    heading: {
      en: "How long we keep it",
      tr: "Verileri ne kadar süre saklıyoruz",
    },
    paragraphs: [
      {
        en: "[Retention period to be decided by the board, for example until the end of the academic year or until you ask us to delete it.]",
        tr: "[Saklama süresi yönetim kurulu tarafından belirlenecek; örneğin akademik yılın sonuna kadar veya silinmesini talep edene kadar.]",
      },
    ],
  },
  {
    heading: { en: "Your rights", tr: "Haklarınız" },
    paragraphs: [
      {
        en: "Under KVKK you may ask whether we process your data, request a copy, ask us to correct or delete it, and object to its processing. Write to the contact address above.",
        tr: "KVKK kapsamında verilerinizin işlenip işlenmediğini öğrenme, bir kopyasını talep etme, düzeltilmesini veya silinmesini isteme ve işlenmesine itiraz etme haklarına sahipsiniz. Yukarıdaki iletişim adresine yazabilirsiniz.",
      },
    ],
  },
];

export const cookieSections: LegalSection[] = [
  {
    heading: { en: "Do we use cookies?", tr: "Çerez kullanıyor muyuz?" },
    paragraphs: [
      {
        en: "We aim to use as few as possible. The website does not use advertising or tracking cookies, and our visitor statistics (Plausible) work without cookies.",
        tr: "Mümkün olduğunca az çerez kullanmayı amaçlıyoruz. Web sitesi reklam veya takip çerezi kullanmaz; ziyaretçi istatistiklerimiz (Plausible) çerez olmadan çalışır.",
      },
    ],
  },
  {
    heading: { en: "Strictly necessary storage", tr: "Zorunlu saklama" },
    paragraphs: [
      {
        en: "A small functional cookie may remember the language you chose (English or Turkish). Your browser's session storage remembers that the opening animation has already been shown, so it is not repeated. Neither identifies you.",
        tr: "Küçük bir işlevsel çerez, seçtiğiniz dili (İngilizce veya Türkçe) hatırlayabilir. Tarayıcınızın oturum deposu, açılış animasyonunun gösterildiğini hatırlar; böylece tekrar gösterilmez. Bunların hiçbiri kimliğinizi belirlemez.",
      },
    ],
  },
  {
    heading: {
      en: "Spam protection",
      tr: "İstenmeyen gönderimlere karşı koruma",
    },
    paragraphs: [
      {
        en: "When forms are switched on, Cloudflare Turnstile will check that submissions come from a person. [Its storage behaviour to be confirmed before launch.]",
        tr: "Formlar etkinleştirildiğinde Cloudflare Turnstile, gönderimlerin bir kişiden geldiğini kontrol edecektir. [Saklama davranışı yayından önce teyit edilecek.]",
      },
    ],
  },
];

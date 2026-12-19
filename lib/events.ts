import { mediaLocalesAr } from "@/lib/media-locales";
import { SITE_URL } from "@/lib/site-url";

// =============================================================================
// الفعالية القادمة — تُعرض في الصفحة الرئيسية وأعلى صفحة /news
//
// النصوص في `lib/media-locales.ts` تحت `media.events.items.<i18nKey>`،
// وهذا الملف يحمل الصورة والروابط والمواعيد — نفس نمط `lib/news.ts`.
//
// **لتغيير الفعالية:** عدّل `UPCOMING_EVENT` ونصوصها، أو اجعلها `null`
// لإخفاء القسم من الصفحتين بعد انتهاء الفعالية.
// =============================================================================

/** سطر تفصيلي تحت وصف الفعالية (الموعد، الوقت، المكان…) */
export type EventDetail = {
  /** لاحقة مفتاح الترجمة: `detailDate` → `media.events.items.<key>.detailDate` */
  i18nKey: string;
  /** صنف أيقونة Font Awesome كامل */
  icon: string;
};

export type EventRecord = {
  /** يطابق مفاتيح `media.events.items.*` في ملفات الترجمة */
  i18nKey: "cairoFair2027";
  /** صورة من `public/` — تُعرض بـ `<img>` */
  image: string;
  /**
   * `cover` يملأ الإطار (صور فوتوغرافية)، و`contain` يعرض الصورة كاملة على
   * خلفية `imageBg` — للملصقات التي تحمل نصًا لا يجوز اقتصاصه.
   */
  imageFit: "cover" | "contain";
  /** موضع الاقتصاص (صنف Tailwind `object-*`) أو لون الخلفية (`bg-*`) حسب `imageFit` */
  imageClass: string;
  details: EventDetail[];
  /** الزر الرئيسي — داخل الموقع */
  ctaHref: string;
  /** زر ثانوي اختياري — رابط خارجي (فيديو الإعلان مثلًا) */
  secondaryHref?: string;
  /** ISO 8601 بتوقيت القاهرة — لبيانات Event المنظّمة */
  startDate: string;
  endDate: string;
};

export const UPCOMING_EVENT: EventRecord | null = {
  i18nKey: "cairoFair2027",
  /** الملصق الرسمي للقاء — الدورة 58 من معرض القاهرة الدولي للكتاب */
  image: "/events/cairo-fair-2027.webp",
  imageFit: "contain",
  imageClass: "bg-[#0b1e2f]",
  details: [
    { i18nKey: "detailDate", icon: "fa-regular fa-calendar" },
    { i18nKey: "detailTime", icon: "fa-regular fa-clock" },
    { i18nKey: "detailVenue", icon: "fa-solid fa-location-dot" },
    { i18nKey: "detailHall", icon: "fa-solid fa-door-open" },
  ],
  ctaHref: "/publications/corruption",
  secondaryHref: "https://youtu.be/nY8w7_x2Tmk",
  startDate: "2027-01-21T18:00:00+02:00",
  endDate: "2027-01-21T19:00:00+02:00",
};

/** مفتاح ترجمة داخل نصوص الفعالية — مثال: `eventKey(event, "title")` */
export function eventKey(event: EventRecord, suffix: string): string {
  return `media.events.items.${event.i18nKey}.${suffix}`;
}

/** بيانات schema.org/Event لمحرّكات البحث — بالعربية لأنها لغة الصفحة الافتراضية */
export function eventJsonLd(event: EventRecord) {
  const item = mediaLocalesAr.events.items[event.i18nKey];
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: item.title,
    description: item.body,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    inLanguage: "ar",
    image: [`${SITE_URL}${event.image}`],
    location: {
      "@type": "Place",
      name: item.venueName,
      address: {
        "@type": "PostalAddress",
        addressLocality: item.venueLocality,
        addressCountry: "EG",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "مؤسسة باتل عبدالله الباتل للبحوث والدراسات",
      url: SITE_URL,
    },
    performer: item.authorNames.map((name) => ({ "@type": "Person", name })),
    url: `${SITE_URL}${event.ctaHref}`,
  };
}

export const SITE_CONFIG = {
  brandName: "TourDubai",
  domain: "tourdubai.ru",
  tagline: "Билеты в парки и экскурсии в ОАЭ с оплатой в рублях",
  usdToRubRate: 99.75,
  whatsappUrl: "https://wa.me/971528537681",
  telegramUrl: "https://t.me/shantours",
  telegramHandle: "@shantours",
  instagramUrl:
    "https://www.instagram.com/shantours?bqrl=ZzFmczBxbzBhOGFu&utm_source=qr",
  instagramHandle: "@shantours",
  vkUrl: "https://m.vk.ru/shantours_group",
  phoneDisplay: "+971 52 853 7681",
  email: "tourdubaisales@gmail.com",
  legalEntity: "ИП Байсунгурова Райса Анварпашаевна",
  inn: "053412005380",
  workHours: "Ежедневно 09:00 – 22:00 (по Дубаю)",
  seasonLabel: "Сезон 01.10.2026 – 31.05.2027",
};

export interface PdfCatalog {
  id: string;
  title: string;
  subtitle: string;
  fileName: string;
  pages: number;
}

export const PDF_CATALOGS: PdfCatalog[] = [
  {
    id: "tickets",
    title: "Билеты и развлечения (без трансфера)",
    subtitle: "45 парков, смотровых, музеев, шоу, вертолётов и морских активностей в Дубае и Абу-Даби",
    fileName: "tickets-dubai-abudhabi.pdf",
    pages: 5,
  },
  {
    id: "dubai",
    title: "Экскурсии из Дубая, Шарджи и Аджмана",
    subtitle: "Обзорные, круизы по Марине, пустыня, парки с трансфером, яхты, время сборов",
    fileName: "excursions-dubai-sharjah-ajman.pdf",
    pages: 7,
  },
  {
    id: "abu-dhabi",
    title: "Экскурсии из Абу-Даби",
    subtitle: "Парки о. Яс, обзорные, сафари, билеты в музеи, яхты, вертолёты, время сборов",
    fileName: "excursions-abu-dhabi.pdf",
    pages: 5,
  },
  {
    id: "rak",
    title: "Экскурсии из Рас-Аль-Хаймы и Умм-Аль-Кувейна",
    subtitle: "Обзорные, Оман Мусандам, пустыня, парки, море, воздушный шар, время сборов",
    fileName: "excursions-ras-al-khaimah.pdf",
    pages: 5,
  },
  {
    id: "fujairah",
    title: "Экскурсии из Фуджейры",
    subtitle: "Обзорные, Мусандам, сафари, дайвинг и рыбалка, экскурсия по Фуджейре, отели",
    fileName: "excursions-fujairah.pdf",
    pages: 4,
  },
];

export function convertUsdToRub(
  usd: number,
  rate: number = SITE_CONFIG.usdToRubRate
): number {
  const raw = usd * rate;
  return Math.ceil(raw / 100) * 100;
}

export function formatRub(amount: number): string {
  return new Intl.NumberFormat("ru-RU").format(amount) + " ₽";
}

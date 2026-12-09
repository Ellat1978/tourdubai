export type Emirate = "Все" | "Дубай" | "Абу-Даби";

export type Category =
  | "Все"
  | "Смотровые площадки"
  | "Тематические парки"
  | "Аквапарки"
  | "Музеи и иммерсив"
  | "Зоопарки и природа"
  | "Шоу и круизы"
  | "Экстрим, воздух и море";

export interface Tariff {
  id: string;
  name: string;
  description: string;
  adultUsd: number;
  childUsd: number;
  badge?: string;
  pricingType?: "per_person" | "per_unit";
  unitLabel?: string;
}

export interface TicketItem {
  slug: string;
  title: string;
  subtitle: string;
  emirate: Exclude<Emirate, "Все">;
  category: Exclude<Category, "Все">;
  location: string;
  duration: string;
  rating?: number;
  reviewsCount?: number;
  badge?: string;
  image?: string;
  gradientFallback: string;
  tariffs: Tariff[];
  description: string[];
  included: string[];
  notIncluded: string[];
  rules: string[];
  howToGet: string;
  faq: { q: string; a: string }[];
}

export const CATEGORIES: Category[] = [
  "Все",
  "Смотровые площадки",
  "Тематические парки",
  "Аквапарки",
  "Музеи и иммерсив",
  "Зоопарки и природа",
  "Шоу и круизы",
  "Экстрим, воздух и море",
];

export const DEFAULT_FAQ = [
  {
    q: "Как быстро приходят билеты после оплаты?",
    a: "В рабочее время (09:00–22:00) мы отправляем электронные QR-билеты в WhatsApp, Telegram и на Email в течение 15–30 минут.",
  },
  {
    q: "Нужно ли распечатывать билет?",
    a: "Нет, достаточно показать PDF/QR-код с экрана смартфона на входе.",
  },
];

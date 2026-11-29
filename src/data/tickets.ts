export {
  SITE_CONFIG,
  PDF_CATALOGS,
  convertUsdToRub,
  formatRub,
  type PdfCatalog,
} from "./site";
export {
  CATEGORIES,
  type Emirate,
  type Category,
  type Tariff,
  type TicketItem,
} from "./ticket-types";

import { SITE_CONFIG, convertUsdToRub } from "./site";
import { TicketItem } from "./ticket-types";
import { DUBAI_TICKETS_1 } from "./tickets-dubai-1";
import { DUBAI_TICKETS_2 } from "./tickets-dubai-2";
import { ABU_DHABI_TICKETS } from "./tickets-abudhabi";

export const TICKETS: TicketItem[] = [
  ...DUBAI_TICKETS_1,
  ...DUBAI_TICKETS_2,
  ...ABU_DHABI_TICKETS,
];

export const REVIEWS = [
  {
    id: 1,
    name: "Алексей М.",
    city: "Москва",
    park: "Бурдж-Халифа + Музей Будущего",
    rating: 5,
    text: "Удобно, что не пришлось искать зарубежную карту. Оплатили в рублях, через 20 минут билеты с QR-кодами уже были в WhatsApp.",
  },
  {
    id: 2,
    name: "Екатерина С.",
    city: "Санкт-Петербург",
    park: "Аквапарк Atlantis Aquaventure",
    rating: 5,
    text: "Брали комбо с океанариумом для семьи с двумя детьми. Всё чётко подсказали по правилам и времени, сэкономили и время, и деньги!",
  },
  {
    id: 3,
    name: "Дмитрий и Ольга",
    city: "Казань",
    park: "Экскурсия в Абу-Даби + Сафари",
    rating: 5,
    text: "Заказывали обзорную экскурсию с выездом из отеля и пустынное сафари. Сбор вовремя, отличный гид, оплатили картой РФ.",
  },
];

export function getTicketBySlug(slug: string): TicketItem | undefined {
  return TICKETS.find((t) => t.slug === slug);
}

export function getMinAdultPriceRub(
  ticket: TicketItem,
  rate: number = SITE_CONFIG.usdToRubRate
): number {
  const minUsd = Math.min(...ticket.tariffs.map((t) => t.adultUsd));
  return convertUsdToRub(minUsd, rate);
}

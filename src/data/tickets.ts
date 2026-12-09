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

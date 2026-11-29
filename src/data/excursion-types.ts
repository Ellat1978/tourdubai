export type DepartureRegionId = "dubai" | "abu-dhabi" | "rak" | "fujairah";

export type ExcursionCategory =
  | "Все"
  | "Обзорные"
  | "Пустыня"
  | "Парки с трансфером"
  | "Море и воздух";

export interface ExcursionTariff {
  id: string;
  name: string;
  description?: string;
  adultUsd: number;
  childUsd?: number;
  pricingType?: "per_person" | "per_unit";
  unitLabel?: string;
  badge?: string;
}

export interface ExcursionItem {
  id: string;
  title: string;
  category: Exclude<ExcursionCategory, "Все">;
  schedule: string;
  summary: string;
  notes?: string[];
  tariffs: ExcursionTariff[];
}

export interface TransferRow {
  vehicle: string;
  service: string;
  prices: string;
  extraHour?: string;
  orderUsd: number;
  orderLabel: string;
}

export interface PickupTable {
  title: string;
  note?: string;
  headers: string[];
  rows: { name: string; cells: string[] }[];
  fujairahHotels?: { zone: string; hotels: string[] }[];
}

export interface RegionCatalog {
  id: DepartureRegionId;
  shortName: string;
  title: string;
  ageRule: string;
  pdfFileName: string;
  importantNotes?: string[];
  excursions: ExcursionItem[];
  transfers: TransferRow[];
  transferNotes: string[];
  pickupTable: PickupTable;
}

export const EXCURSION_CATEGORIES: ExcursionCategory[] = [
  "Все",
  "Обзорные",
  "Пустыня",
  "Парки с трансфером",
  "Море и воздух",
];

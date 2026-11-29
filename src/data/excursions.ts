export * from "./excursion-types";
import { RegionCatalog } from "./excursion-types";
import { DUBAI_REGION } from "./excursions-dubai";
import { ABU_DHABI_REGION } from "./excursions-abudhabi";
import { RAK_REGION } from "./excursions-rak";
import { FUJAIRAH_REGION } from "./excursions-fujairah";

export const EXCURSION_REGIONS: RegionCatalog[] = [
  DUBAI_REGION,
  ABU_DHABI_REGION,
  RAK_REGION,
  FUJAIRAH_REGION,
];

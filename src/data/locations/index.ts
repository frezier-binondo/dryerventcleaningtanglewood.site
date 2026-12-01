import { GALLERIA_LOCATION } from "./galleria";
import { UPTOWN_LOCATION } from "./uptown";
import { RIVER_OAKS_LOCATION } from "./riverOaks";
import { BRIARGROVE_LOCATION } from "./briargrove";
import { MEMORIAL_LOCATION } from "./memorial";
import { LocationItem } from "./types";

export * from "./types";
export * from "./hub";

export const ALL_LOCATIONS: LocationItem[] = [
  GALLERIA_LOCATION,
  UPTOWN_LOCATION,
  RIVER_OAKS_LOCATION,
  BRIARGROVE_LOCATION,
  MEMORIAL_LOCATION,
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return ALL_LOCATIONS.find((loc) => loc.slug === slug);
}

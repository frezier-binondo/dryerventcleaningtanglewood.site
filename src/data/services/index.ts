import { CORE_SERVICES } from "./coreServices";
import { SPECIALTY_SERVICES } from "./specialtyServices";
import { ServiceItem } from "./types";

export * from "./types";
export * from "./hub";

export const ALL_SERVICES: ServiceItem[] = [...CORE_SERVICES, ...SPECIALTY_SERVICES];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}

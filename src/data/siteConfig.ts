export const SITE_CONFIG = {
  brandName: "Summit Dryer Vent Cleaning Tanglewood",
  shortName: "Summit Dryer Vent Cleaning",
  tagline: "Tanglewood's Trusted Dryer Vent Safety & Airflow Specialists",
  domain: "https://dryerventcleaningtanglewood.site",
  phoneRaw: "+16822553949",
  phoneDisplay: "+1 (682) 255-3949",
  phoneHref: "tel:+16822553949",
  email: "service@dryerventcleaningtanglewood.site",
  city: "Tanglewood",
  metro: "Houston",
  state: "TX",
  zips: ["77056", "77057"],
  hours: "Mon – Sat: 7:00 AM – 7:00 PM | Sun: By Appointment",
  googleMapsShareUrl: "https://maps.app.goo.gl/vfHEb1pX5MR28uMV6",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=32.7051468,-97.3812512+(Summit+Dryer+Vent+Cleaning+Tanglewood)&t=&z=14&ie=UTF8&iwloc=B&output=embed",
  coordinates: {
    lat: 32.7051468,
    lng: -97.3812512,
  },
} as const;

export const EXTERNAL_AUTHORITY_LINKS = {
  nfpa: {
    label: "NFPA clothes dryer fire safety guidelines",
    shortLabel: "NFPA clothes dryer fire safety",
    url: "https://www.nfpa.org/education-and-research/home-fire-safety/clothes-dryers",
  },
  cpsc: {
    label: "CPSC clothes dryer safety recommendations",
    shortLabel: "CPSC clothes dryer safety",
    url: "https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Clothes-Dryers",
  },
  energy: {
    label: "U.S. Department of Energy laundry efficiency tips",
    shortLabel: "U.S. Department of Energy laundry tips",
    url: "https://www.energy.gov/energysaver/laundry",
  },
  usfa: {
    label: "U.S. Fire Administration dryer fire prevention data",
    shortLabel: "U.S. Fire Administration",
    url: "https://www.usfa.fema.gov",
  },
  houstonPermitting: {
    label: "Houston Permitting Center mechanical venting standards",
    shortLabel: "Houston Permitting Center",
    url: "https://www.houstonpermittingcenter.org",
  },
  icc: {
    label: "ICC International Mechanical & Residential Building Codes",
    shortLabel: "ICC building codes",
    url: "https://codes.iccsafe.org",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
] as const;

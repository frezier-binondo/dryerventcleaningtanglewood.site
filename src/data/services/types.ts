export interface ContentSection {
  id: string;
  heading: string;
  image?: string;
  imageAlt?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  category: "Cleaning" | "Diagnostics" | "Restoration" | "Protection";
  priority: "P1" | "P2";
  h1: string;
  metaTitle: string; // <= 60 chars
  metaDescription: string; // <= 155 chars
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroSummary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  processSteps: { title: string; detail: string }[];
  sections: ContentSection[];
  faqs: ServiceFaq[];
  relatedServiceSlugs: string[];
  externalAuthority: {
    label: string;
    url: string;
  };
}

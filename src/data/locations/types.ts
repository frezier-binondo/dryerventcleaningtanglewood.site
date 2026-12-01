import { ContentSection, ServiceFaq } from "../services/types";

export interface LocationItem {
  slug: string;
  name: string;
  cityState: string;
  zips: string[];
  h1: string;
  metaTitle: string; // <= 60 chars
  metaDescription: string; // <= 155 chars
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroSummary: string;
  image: string;
  imageAlt: string;
  landmarks: string[];
  propertyTypes: string[];
  nearbySlugs: string[];
  localHighlights: { title: string; description: string }[];
  sections: ContentSection[];
  faqs: ServiceFaq[];
  testimonial: {
    quote: string;
    author: string;
    neighborhood: string;
  };
  externalAuthority: {
    label: string;
    url: string;
  };
}

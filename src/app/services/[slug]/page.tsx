import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { ALL_SERVICES, getServiceBySlug } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialSections } from "@/components/EditorialSections";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PhoneCallCard } from "@/components/PhoneCallCard";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export async function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: [service.primaryKeyword, ...service.secondaryKeywords],
    alternates: {
      canonical: `${SITE_CONFIG.domain}/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = service.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.name,
        serviceType: service.name,
        description: service.metaDescription,
        provider: {
          "@type": "LocalBusiness",
          name: SITE_CONFIG.brandName,
          telephone: SITE_CONFIG.phoneRaw,
          url: SITE_CONFIG.domain,
        },
        areaServed: [
          "Tanglewood, TX",
          "Galleria, TX",
          "Uptown, TX",
          "River Oaks, TX",
          "Briargrove, TX",
          "Memorial, TX",
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.domain}/services` },
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: `${SITE_CONFIG.domain}/services/${service.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schemaGraph} />

      {/* Service Hero */}
      <section className="relative bg-[#0F1F38] text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            priority
            className="object-cover opacity-55"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B172A]/90 via-[#0F1F38]/75 to-[#0F1F38]/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.shortName },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <FadeUp className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                {service.category} Service • Tanglewood, TX
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {service.h1}
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {service.heroSummary}
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-slate-100">
                {service.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-base shadow-xl transition-all hover:scale-[1.02]"
                >
                  <Phone className="w-5 h-5" />
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={service.externalAuthority.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="body-link-dark text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  Authority Source: {service.externalAuthority.label}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <PhoneCallCard serviceLabel={service.shortName} compact />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Step-by-Step Process Strip */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38]">
              Our {service.shortName} Process Step by Step
            </h2>
          </FadeUp>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.processSteps.map((step, idx) => (
              <StaggerItem
                key={step.title}
                className="p-6 rounded-2xl bg-[#FAFAF8] border border-slate-200 space-y-2.5"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0F1F38] text-orange-300 font-extrabold text-sm">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-[#0F1F38]">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Main 1,000+ Word Service Content */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialSections sections={service.sections} />
        </div>
      </section>

      {/* Related Services + Local Service Areas Silo Box */}
      <section className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl font-extrabold text-[#0F1F38]">
              Related Dryer Vent Services in Tanglewood
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedServices.map((rel) => (
                <div
                  key={rel.slug}
                  className="p-5 rounded-2xl bg-[#FAFAF8] border border-slate-200 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <h3 className="font-bold text-[#0F1F38] text-base mb-1">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {rel.heroSummary}
                    </p>
                  </div>
                  <Link
                    href={`/services/${rel.slug}`}
                    className="body-link text-xs self-start inline-flex items-center gap-1"
                  >
                    View {rel.shortName}
                    <ArrowRight className="w-3.5 h-3.5 inline" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0F1F38] text-white rounded-3xl p-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
              <MapPin className="w-4 h-4" />
              Available Across West Houston
            </span>
            <h2 className="text-xl font-extrabold">
              Where We Perform {service.shortName}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Our crews deliver {service.name.toLowerCase()} across Tanglewood (77056 &amp; 77057)
              and all five neighboring markets:
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link href="/locations" className="body-link-dark text-xs">
                Tanglewood, TX (Hub)
              </Link>
              {ALL_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="body-link-dark text-xs"
                >
                  {loc.cityState}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="py-16 bg-[#FAFAF8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-8 text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38]">
              {service.shortName} FAQs for Tanglewood Homeowners
            </h2>
            <p className="text-sm text-slate-600">
              See more answers on our complete{" "}
              <Link href="/faq" className="body-link">
                10 Dryer Vent Cleaning FAQs
              </Link>{" "}
              page.
            </p>
          </FadeUp>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      <CtaBanner
        title={`Schedule ${service.name} in Tanglewood Today`}
        subtitle="Call +1 (682) 255-3949 for a clear upfront quote, clean HEPA containment, and verified digital airflow testing."
      />
    </>
  );
}

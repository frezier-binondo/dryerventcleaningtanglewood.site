import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MapPin,
  CheckCircle2,
  Building2,
  Star,
  ExternalLink,
  ArrowRight,
  Compass,
} from "lucide-react";
import { ALL_LOCATIONS, getLocationBySlug } from "@/data/locations";
import { ALL_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialSections } from "@/components/EditorialSections";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PhoneCallCard } from "@/components/PhoneCallCard";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export async function generateStaticParams() {
  return ALL_LOCATIONS.map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    keywords: [location.primaryKeyword, ...location.secondaryKeywords],
    alternates: {
      canonical: `${SITE_CONFIG.domain}/locations/${location.slug}`,
    },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      images: [{ url: location.image, alt: location.imageAlt }],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const nearbyLocations = location.nearbySlugs
    .map((s) => getLocationBySlug(s))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: SITE_CONFIG.brandName,
        telephone: SITE_CONFIG.phoneRaw,
        url: `${SITE_CONFIG.domain}/locations/${location.slug}`,
        areaServed: location.cityState,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_CONFIG.domain}/locations` },
          {
            "@type": "ListItem",
            position: 3,
            name: location.cityState,
            item: `${SITE_CONFIG.domain}/locations/${location.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: location.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schemaGraph} />

      {/* Location Hero */}
      <section className="relative bg-[#0F1F38] text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={location.image}
            alt={location.imageAlt}
            fill
            priority
            className="object-cover opacity-55"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B172A]/90 via-[#0F1F38]/72 to-[#0F1F38]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Locations", href: "/locations" },
              { label: location.cityState },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <FadeUp className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                Local Service Area • ZIPs: {location.zips.join(", ")}
              </span>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {location.h1}
              </h1>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {location.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-base shadow-xl transition-all hover:scale-[1.02]"
                >
                  <Phone className="w-5 h-5" />
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={location.externalAuthority.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="body-link-dark text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  Safety Reference: {location.externalAuthority.label}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <PhoneCallCard areaLabel={location.cityState} compact />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Local Neighborhood Profile Strip */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {location.localHighlights.map((hl) => (
              <StaggerItem
                key={hl.title}
                className="p-6 rounded-2xl bg-[#FAFAF8] border border-slate-200 space-y-2"
              >
                <h2 className="text-lg font-extrabold text-[#0F1F38]">{hl.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{hl.description}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#0F1F38] text-white space-y-3">
              <h3 className="text-base font-bold flex items-center gap-2 text-orange-300">
                <Compass className="w-4 h-4" />
                {location.name} Landmarks &amp; Corridors Covered
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-200">
                {location.landmarks.map((lm) => (
                  <li key={lm} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{lm}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-orange-50/70 border border-orange-200/80 space-y-3">
              <h3 className="text-base font-bold flex items-center gap-2 text-[#0F1F38]">
                <Building2 className="w-4 h-4 text-[#EA580C]" />
                {location.name} Property Types We Service
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                {location.propertyTypes.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2,000-Word Unique Local Editorial */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialSections sections={location.sections} />
        </div>
      </section>

      {/* Local Testimonial Highlight */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="rounded-3xl bg-gradient-to-br from-[#0F1F38] to-[#1D3557] text-white p-8 sm:p-10 shadow-xl space-y-4">
            <div className="flex items-center gap-1 text-orange-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-orange-400" />
              ))}
            </div>
            <blockquote className="text-lg sm:text-xl font-medium leading-relaxed italic">
              &ldquo;{location.testimonial.quote}&rdquo;
            </blockquote>
            <div className="text-sm font-bold text-orange-300">
              — {location.testimonial.author}, {location.testimonial.neighborhood}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Services in This Area + Adjacent Areas Silo Links */}
      <section className="py-16 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="text-2xl font-extrabold text-[#0F1F38]">
              Dryer Vent Services Available in {location.cityState}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {ALL_SERVICES.map((svc) => (
                <div
                  key={svc.slug}
                  className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5"
                >
                  <Link href={`/services/${svc.slug}`} className="body-link text-sm">
                    {svc.shortName}
                  </Link>
                  <p className="text-xs text-slate-500">in {location.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4 bg-white rounded-3xl p-7 border border-slate-200 h-fit">
            <h2 className="text-xl font-extrabold text-[#0F1F38]">
              Nearby Areas Around {location.name}
            </h2>
            <p className="text-sm text-slate-600">
              We also provide fast dispatch across adjacent west and central Houston neighborhoods:
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/locations" className="body-link inline-flex items-center gap-1">
                  Tanglewood, TX (Primary Hub)
                  <ArrowRight className="w-3.5 h-3.5 inline" />
                </Link>
              </li>
              {nearbyLocations.map((adj) => (
                <li key={adj.slug}>
                  <Link
                    href={`/locations/${adj.slug}`}
                    className="body-link inline-flex items-center gap-1"
                  >
                    Dryer Vent Cleaning in {adj.cityState}
                    <ArrowRight className="w-3.5 h-3.5 inline" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38]">
              {location.name} Dryer Vent Cleaning FAQs
            </h2>
            <p className="text-sm text-slate-600">
              Browse all answers in our{" "}
              <Link href="/faq" className="body-link">
                10 Dryer Vent Cleaning FAQs
              </Link>
              .
            </p>
          </FadeUp>
          <FaqAccordion items={location.faqs} />
        </div>
      </section>

      <CtaBanner
        title={`Book Verified Dryer Vent Cleaning in ${location.cityState}`}
        subtitle={`Call Summit Dryer Vent Cleaning Tanglewood at +1 (682) 255-3949 for punctual ${location.name} scheduling, upfront quotes, and digital airflow verification.`}
      />
    </>
  );
}

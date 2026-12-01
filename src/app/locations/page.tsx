import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  ALL_LOCATIONS,
  LOCATIONS_HUB_META,
  LOCATIONS_HUB_SECTIONS,
  LOCATIONS_HUB_FAQS,
} from "@/data/locations";
import { ALL_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialSections } from "@/components/EditorialSections";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PhoneCallCard } from "@/components/PhoneCallCard";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: LOCATIONS_HUB_META.title,
  description: LOCATIONS_HUB_META.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/locations`,
  },
};

export default function LocationsHubPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: SITE_CONFIG.brandName,
        telephone: SITE_CONFIG.phoneRaw,
        url: `${SITE_CONFIG.domain}/locations`,
        areaServed: [
          "Tanglewood, TX 77056",
          "Tanglewood, TX 77057",
          ...ALL_LOCATIONS.map((l) => l.cityState),
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_CONFIG.domain}/locations` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: LOCATIONS_HUB_FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schemaData} />

      {/* Locations Hub Hero */}
      <section className="relative bg-[#0F1F38] text-white py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/exterior-texas-brick.jpg"
            alt="Tanglewood TX brick neighborhood served by Summit Dryer Vent Cleaning"
            fill
            priority
            className="object-cover opacity-60"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B172A]/90 via-[#0F1F38]/72 to-[#0F1F38]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations" }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <FadeUp className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                Tanglewood Priority Hub (77056 / 77057) + 5 Adjacent Markets
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {LOCATIONS_HUB_META.h1}
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {LOCATIONS_HUB_META.heroSubtitle}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {["77056", "77057", "77019", "77024", "77027", "77063", "77079"].map((zip) => (
                  <span
                    key={zip}
                    className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-orange-200"
                  >
                    ZIP {zip}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-base shadow-xl transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
                >
                  Explore All 9 Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <PhoneCallCard areaLabel="Tanglewood, TX (77056 / 77057)" compact />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 5 Nearby Markets Directory Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-10 max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              5 Dedicated Nearby Market Guides
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38]">
              Neighborhoods We Serve Around Tanglewood
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Select your community below for localized dryer vent advice, architectural insights,
              commercial &amp; residential coverage, and local homeowner reviews.
            </p>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ALL_LOCATIONS.map((loc) => (
              <StaggerItem key={loc.slug}>
                <div className="h-full bg-[#FAFAF8] rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-shadow flex flex-col">
                  <div className="relative h-48 w-full">
                    <Image
                      src={loc.image}
                      alt={loc.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0F1F38]/90 text-orange-300 text-xs font-bold">
                      {loc.zips.join(" • ")}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col space-y-3">
                    <h3 className="text-xl font-extrabold text-[#0F1F38]">
                      Dryer Vent Cleaning in {loc.cityState}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1">
                      {loc.heroSummary}
                    </p>
                    <div className="pt-2">
                      <Link
                        href={`/locations/${loc.slug}`}
                        className="body-link text-sm inline-flex items-center gap-1"
                      >
                        Explore {loc.name} Service Guide
                        <ArrowRight className="w-4 h-4 inline" />
                      </Link>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Main 2,000-Word Tanglewood Hub Editorial */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialSections sections={LOCATIONS_HUB_SECTIONS} />
        </div>
      </section>

      {/* Services Available in Tanglewood & Every Area */}
      <section className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-8 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              <ShieldCheck className="w-4 h-4" />
              Full Silo Availability
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38]">
              All 9 Dryer Vent Services Available in Tanglewood &amp; Nearby Markets
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALL_SERVICES.map((svc) => (
              <div
                key={svc.slug}
                className="p-5 rounded-2xl bg-[#FAFAF8] border border-slate-200 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <Link href={`/services/${svc.slug}`} className="body-link text-sm">
                    {svc.name}
                  </Link>
                  <p className="text-xs text-slate-600 line-clamp-2">{svc.heroSummary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tanglewood FAQs */}
      <section className="py-16 bg-[#FAFAF8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38]">
              Tanglewood Service Area FAQs
            </h2>
          </FadeUp>
          <FaqAccordion items={LOCATIONS_HUB_FAQS} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

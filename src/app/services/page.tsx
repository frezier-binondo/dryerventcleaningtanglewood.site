import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  ALL_SERVICES,
  SERVICES_HUB_META,
  SERVICES_HUB_SECTIONS,
} from "@/data/services";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialSections } from "@/components/EditorialSections";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: SERVICES_HUB_META.title,
  description: SERVICES_HUB_META.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/services`,
  },
};

export default function ServicesHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.domain}/services` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Page Hero */}
      <section className="relative bg-[#0F1F38] text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B172A] via-[#13294B] to-[#0F1F38]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          <FadeUp className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              9 Specialized Dryer Vent Silos
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {SERVICES_HUB_META.h1}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {SERVICES_HUB_META.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm sm:text-base shadow-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
              >
                Hours, Map &amp; Call Checklist
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* All 9 Service Cards */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-10 max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38]">
              Choose Your Dryer Vent Service Below
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Each service page covers local Tanglewood scope, step-by-step workflow, building code
              standards, and frequently asked questions.
            </p>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ALL_SERVICES.map((svc, idx) => (
              <StaggerItem key={svc.slug}>
                <div className="h-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-shadow flex flex-col">
                  <div className="relative h-52 w-full bg-slate-100">
                    <Image
                      src={svc.image}
                      alt={svc.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0F1F38]/90 text-white text-xs font-bold">
                      0{idx + 1} • {svc.category}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col space-y-4">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0F1F38] mb-2">
                        {svc.name}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {svc.heroSummary}
                      </p>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700 flex-1">
                      {svc.highlights.slice(0, 3).map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="body-link text-sm inline-flex items-center gap-1"
                      >
                        Read Full {svc.shortName} Guide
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

      {/* Locally Optimized Services Hub Editorial (~1,000+ words) */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialSections sections={SERVICES_HUB_SECTIONS} />
        </div>
      </section>

      <CtaBanner
        title="Not Sure Which Dryer Vent Service You Need?"
        subtitle="Call +1 (682) 255-3949 and tell us your symptoms—slow drying, Check Vent alerts, roof vents, or commercial towels—and we will recommend the most economical, code-compliant solution."
      />
    </>
  );
}

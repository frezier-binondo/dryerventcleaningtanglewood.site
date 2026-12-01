import type { Metadata } from "next";
import Link from "next/link";
import { Phone, HelpCircle, ExternalLink, ArrowRight } from "lucide-react";
import { FAQ_META, TEN_FAQS } from "@/data/faqs";
import { SITE_CONFIG, EXTERNAL_AUTHORITY_LINKS } from "@/data/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeUp } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: FAQ_META.title,
  description: FAQ_META.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/faq`,
  },
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: TEN_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_CONFIG.domain}/faq` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* FAQ Hero */}
      <section className="bg-[#0F1F38] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
          <FadeUp className="space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" />
              10 Complete Answers • Tanglewood, TX
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {FAQ_META.h1}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {FAQ_META.subtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm shadow-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                Ask a Technician: {SITE_CONFIG.phoneDisplay}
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

      {/* All 10 FAQs & Answers */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <FaqAccordion items={TEN_FAQS} defaultOpenAll />

          {/* Helpful Links & Safety Authorities Summary */}
          <FadeUp>
            <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-8 space-y-4 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1F38]">
                Explore Related Services, Areas &amp; National Safety Authorities
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Ready to dive deeper? Explore our{" "}
                <Link href="/services" className="body-link">
                  9 Dryer Vent Cleaning Services
                </Link>
                , check coverage across{" "}
                <Link href="/locations" className="body-link">
                  Tanglewood and 5 Nearby Houston Markets
                </Link>
                , or read practical seasonal maintenance guides on our{" "}
                <Link href="/blog" className="body-link">
                  Dryer Vent Safety Blog
                </Link>
                . You can also review independent national guidance from the{" "}
                <a
                  href={EXTERNAL_AUTHORITY_LINKS.cpsc.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="body-link-external"
                >
                  CPSC clothes dryer safety center
                  <ExternalLink className="inline w-3.5 h-3.5 ml-1" />
                </a>{" "}
                and{" "}
                <a
                  href={EXTERNAL_AUTHORITY_LINKS.energy.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="body-link-external"
                >
                  U.S. Department of Energy laundry tips
                  <ExternalLink className="inline w-3.5 h-3.5 ml-1" />
                </a>
                .
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

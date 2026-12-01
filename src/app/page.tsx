import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Star,
  Flame,
  Wind,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import {
  HOME_META,
  HOME_EDITORIAL_SECTIONS,
  HOME_PROCESS_STEPS,
  HOME_TESTIMONIALS,
  HOME_TRUST_STATS,
} from "@/data/homeContent";
import { ALL_SERVICES } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";
import { TEN_FAQS } from "@/data/faqs";
import { BLOG_POSTS } from "@/data/blog";
import { SITE_CONFIG, EXTERNAL_AUTHORITY_LINKS } from "@/data/siteConfig";
import { PhoneCallCard } from "@/components/PhoneCallCard";
import { CallerGuideStrip } from "@/components/CallerGuideStrip";
import { EditorialSections } from "@/components/EditorialSections";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: HOME_META.title,
  description: HOME_META.description,
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
};

export default function HomePage() {
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TEN_FAQS.slice(0, 4).map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
      },
    })),
  };

  return (
    <>
      <JsonLd data={homeFaqSchema} />

      {/* Phone-First Conversion Hero with Clearly Visible Background Image */}
      <section className="relative bg-[#0F1F38] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-banner.jpg"
            alt="Technician removing heavy lint clog from exterior dryer vent pipe with rotary brush and vacuum"
            fill
            priority
            className="object-cover object-center opacity-95"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B172A]/82 via-[#0F1F38]/52 to-[#0F1F38]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B172A]/65 via-transparent to-[#0B172A]/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <FadeUp className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B172A]/75 backdrop-blur-sm border border-orange-400/50 text-orange-300 text-xs font-bold uppercase tracking-wider shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                Tanglewood, TX (77056 &amp; 77057) • Phone-First Direct Dispatch
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.08] drop-shadow-md">
                {HOME_META.h1}
                <span className="block text-orange-400 mt-2 text-2xl sm:text-3xl lg:text-4xl drop-shadow">
                  Safer Airflow. Faster Single-Cycle Drying.
                </span>
              </h1>

              <p className="text-white text-base sm:text-lg leading-relaxed max-w-2xl drop-shadow-sm font-medium">
                {HOME_META.heroSubtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-white font-medium drop-shadow-sm">
                {[
                  "Before & After Digital Airflow Verification",
                  "Rotary Brush + Sealed HEPA Negative-Air Capture",
                  "Single-Family Homes, Townhomes, Condos & Spas",
                  "Direct Local Phone Dispatch — Zero Web Forms",
                ].map((bullet) => (
                  <div key={bullet} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-base sm:text-lg shadow-xl shadow-orange-600/35 transition-all hover:scale-[1.02]"
                >
                  <Phone className="w-5 h-5" />
                  Tap to Call {SITE_CONFIG.phoneDisplay}
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#0B172A]/75 hover:bg-[#0B172A]/90 backdrop-blur-sm border border-white/30 text-white font-bold text-sm transition-colors"
                >
                  Explore All 9 Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeUp>

            {/* Above-the-Fold Phone-Only Dispatch Card */}
            <FadeUp delay={0.12} className="lg:col-span-5">
              <PhoneCallCard compact />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Trust Metrics Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_TRUST_STATS.map((stat) => (
              <StaggerItem
                key={stat.label}
                className="text-center p-4 rounded-2xl bg-[#FAFAF8] border border-slate-200/70"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-[#EA580C]">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#0F1F38] mt-1">
                  {stat.label}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Scannable Caller Guide: Problem, When to Call Pro, What to Have Ready */}
      <CallerGuideStrip />

      {/* 9 Service Silos Grid */}
      <section className="py-16 sm:py-22 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                <Wind className="w-4 h-4" />
                Complete 9-Service Dryer Vent Silo
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1F38] tracking-tight">
                Our Dryer Vent Services in Tanglewood, TX
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                From routine annual cleaning and camera inspections to rigid metal replacements,
                inline booster fans, and rooftop vertical runs—every service is engineered for
                maximum airflow and safety.
              </p>
            </div>
            <Link
              href="/services"
              className="body-link shrink-0 inline-flex items-center gap-1.5 text-sm"
            >
              View All 9 Service Pages
              <ArrowRight className="w-4 h-4 inline" />
            </Link>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ALL_SERVICES.map((service) => (
              <StaggerItem key={service.slug}>
                <div className="h-full bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-shadow flex flex-col">
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0F1F38]/90 text-white text-[11px] font-bold uppercase tracking-wider">
                      {service.category}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-extrabold text-[#0F1F38] mb-2">
                      {service.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-5">
                      {service.heroSummary}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="body-link inline-flex items-center gap-1.5 text-sm self-start"
                    >
                      Explore {service.shortName}
                      <ArrowRight className="w-4 h-4 inline" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4-Step Verified Process */}
      <section className="py-16 sm:py-20 bg-[#0F1F38] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
              <ShieldCheck className="w-4 h-4" />
              No Guesswork • Measurable Results
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              How Our Tanglewood Dryer Vent Service Works
            </h2>
            <p className="text-slate-300 text-base">
              Every residential and commercial appointment follows our proven 4-step rotary
              extraction and digital anemometer verification protocol.
            </p>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_PROCESS_STEPS.map((item) => (
              <StaggerItem
                key={item.step}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-3 hover:bg-white/10 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EA580C] text-white font-extrabold text-lg flex items-center justify-center shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Locally Optimized 2,000-Word Tanglewood Editorial Sections */}
      <section className="py-16 sm:py-22 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialSections sections={HOME_EDITORIAL_SECTIONS} />
        </div>
      </section>

      {/* Areas We Serve Hub Showcase */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                <MapPin className="w-4 h-4" />
                Local Coverage Around Tanglewood
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1F38] tracking-tight">
                Tanglewood &amp; 5 Nearby West Houston Markets
              </h2>
              <p className="text-slate-600 text-base">
                Click your neighborhood for tailored residential and commercial dryer vent guides,
                local landmarks, and fast dispatch availability.
              </p>
            </div>
            <Link href="/locations" className="body-link text-sm shrink-0">
              View Tanglewood Hub &amp; All Areas →
            </Link>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Primary Tanglewood Card */}
            <StaggerItem>
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#0F1F38] to-[#1D3557] text-white p-6 flex flex-col justify-between shadow-lg">
                <div className="space-y-3">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#EA580C] text-white text-[11px] font-bold uppercase tracking-wider">
                    Primary Service Hub
                  </span>
                  <h3 className="text-2xl font-extrabold">Tanglewood, TX</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    ZIP Codes 77056 &amp; 77057 — Serving mid-century ranch homes, multi-story
                    estates, and local spas &amp; salons along Tanglewood Blvd, San Felipe &amp; Woodway.
                  </p>
                </div>
                <div className="pt-5">
                  <Link href="/locations" className="body-link-dark text-sm">
                    Explore Tanglewood Hub →
                  </Link>
                </div>
              </div>
            </StaggerItem>

            {ALL_LOCATIONS.map((loc) => (
              <StaggerItem key={loc.slug}>
                <div className="h-full rounded-2xl bg-[#FAFAF8] border border-slate-200 p-6 flex flex-col justify-between hover:border-orange-300 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-[#0F1F38]">
                        {loc.cityState}
                      </h3>
                      <span className="text-xs font-semibold text-slate-500">
                        {loc.zips.join(", ")}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {loc.heroSummary}
                    </p>
                  </div>
                  <div className="pt-5">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="body-link text-sm"
                    >
                      Dryer Vent Cleaning in {loc.name} →
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              <Star className="w-4 h-4 fill-[#EA580C]" />
              Local Homeowner &amp; Commercial Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1F38] tracking-tight">
              Trusted Across Tanglewood &amp; West Houston
            </h2>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {HOME_TESTIMONIALS.map((t) => (
              <StaggerItem
                key={t.author}
                className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-[#EA580C]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#EA580C]" />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <div className="font-bold text-[#0F1F38] text-sm">{t.author}</div>
                  <div className="text-xs text-slate-500">
                    {t.location} • {t.service}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Recent Blog Guides Preview */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                <Flame className="w-4 h-4" />
                Dryer Fire Safety &amp; Maintenance Insights
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1F38]">
                Latest Guides From Our Blog
              </h2>
            </div>
            <Link href="/blog" className="body-link text-sm">
              Read All Safety Guides →
            </Link>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BLOG_POSTS.map((post) => (
              <StaggerItem key={post.slug}>
                <article className="h-full bg-[#FAFAF8] rounded-2xl overflow-hidden border border-slate-200 flex flex-col">
                  <div className="relative h-40 w-full">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C] mb-1.5">
                      {post.category} • {post.readTime}
                    </span>
                    <h3 className="text-base font-extrabold text-[#0F1F38] mb-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed flex-1 mb-4">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="body-link text-xs self-start"
                    >
                      Read Full Guide →
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Home FAQ Preview + Authority Citation */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8] border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center space-y-3 mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F1F38]">
              Common Tanglewood Dryer Vent Questions
            </h2>
            <p className="text-slate-600 text-base">
              Quick answers below—or browse all{" "}
              <Link href="/faq" className="body-link">
                10 Dryer Vent Cleaning FAQs
              </Link>{" "}
              and official{" "}
              <a
                href={EXTERNAL_AUTHORITY_LINKS.nfpa.url}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="body-link-external"
              >
                NFPA clothes dryer fire safety guidelines
                <ExternalLink className="inline w-3.5 h-3.5 ml-1" />
              </a>
              .
            </p>
          </FadeUp>

          <FaqAccordion items={TEN_FAQS.slice(0, 4)} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

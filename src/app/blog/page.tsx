import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight, Flame, Phone } from "lucide-react";
import { BLOG_HUB_META, BLOG_HUB_EDITORIAL, BLOG_POSTS } from "@/data/blog";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialSections } from "@/components/EditorialSections";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: BLOG_HUB_META.title,
  description: BLOG_HUB_META.description,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/blog`,
  },
};

export default function BlogHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.domain}/blog` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Blog Hero */}
      <section className="relative bg-[#0F1F38] text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/lint-clog-extraction.jpg"
            alt="Dense dryer lint clog being removed during Tanglewood safety service"
            fill
            priority
            className="object-cover opacity-50"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B172A]/90 via-[#0F1F38]/72 to-[#0F1F38]/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <FadeUp className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" />
              Safety Guides &amp; Airflow Education
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {BLOG_HUB_META.h1}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {BLOG_HUB_META.subtitle}
            </p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm shadow-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                Questions? Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Featured Blog Articles Grid */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-10 max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38]">
              Featured Tanglewood Dryer Vent Articles
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Deep-dive safety checklists, building code comparisons, and commercial maintenance
              insights written for Tanglewood and west Houston property owners.
            </p>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <StaggerItem key={post.slug}>
                <article className="h-full bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-shadow flex flex-col">
                  <div className="relative h-60 w-full bg-slate-100">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0F1F38]/90 text-orange-300 text-xs font-bold uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-7 flex-1 flex flex-col space-y-4">
                    <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#EA580C]" />
                        {post.publishedDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#EA580C]" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F1F38] leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="pt-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="body-link text-sm inline-flex items-center gap-1.5"
                      >
                        Read Full Article
                        <ArrowRight className="w-4 h-4 inline" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Editorial Guide Section (~1,000+ words on /blog hub) */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialSections sections={BLOG_HUB_EDITORIAL} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, User, Phone, ExternalLink, ArrowLeft } from "lucide-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { SITE_CONFIG } from "@/data/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EditorialSections } from "@/components/EditorialSections";
import { CtaBanner } from "@/components/CtaBanner";
import { FadeUp } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: post.publishedDate,
      images: [{ url: post.image, alt: post.imageAlt }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription,
        image: `${SITE_CONFIG.domain}${post.image}`,
        datePublished: post.publishedDate,
        author: {
          "@type": "Organization",
          name: SITE_CONFIG.brandName,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.brandName,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.domain}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${SITE_CONFIG.domain}/blog/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      {/* Article Header */}
      <section className="bg-[#0F1F38] text-white py-14 sm:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.category },
            ]}
          />
          <FadeUp className="space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              {post.title}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-orange-400" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-orange-400" />
                {post.publishedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-orange-400" />
                {post.readTime}
              </span>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Featured Cover Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>
      </div>

      {/* Article Body */}
      <section className="py-14 sm:py-18 bg-[#FAFAF8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialSections sections={post.sections} alternateImages={false} />

          {/* External Source Citation Box */}
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
                Verified Safety Reference
              </div>
              <p className="text-sm text-slate-700">
                Learn more from official standards published by{" "}
                <a
                  href={post.externalAuthority.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="body-link-external"
                >
                  {post.externalAuthority.label}
                  <ExternalLink className="inline w-3.5 h-3.5 ml-1" />
                </a>
                .
              </p>
            </div>
            <a
              href={SITE_CONFIG.phoneHref}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>

          {/* Back to Blog + Related Articles */}
          <div className="pt-8 border-t border-slate-200 space-y-6">
            <Link href="/blog" className="body-link text-sm inline-flex items-center gap-1.5">
              <ArrowLeft className="w-4 h-4 inline" />
              Back to All Tanglewood Dryer Vent Articles
            </Link>

            <h2 className="text-2xl font-extrabold text-[#0F1F38]">
              More Guides You May Find Helpful
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherPosts.map((rel) => (
                <div
                  key={rel.slug}
                  className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                      {rel.category}
                    </span>
                    <h3 className="font-bold text-[#0F1F38] text-sm leading-snug">
                      {rel.title}
                    </h3>
                  </div>
                  <Link href={`/blog/${rel.slug}`} className="body-link text-xs self-start">
                    Read Article →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

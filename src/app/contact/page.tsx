import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG, EXTERNAL_AUTHORITY_LINKS } from "@/data/siteConfig";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PhoneCallCard } from "@/components/PhoneCallCard";
import { CallerGuideStrip } from "@/components/CallerGuideStrip";
import { FadeUp } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact Summit Dryer Vent Cleaning Tanglewood TX",
  description:
    "Call Summit Dryer Vent Cleaning Tanglewood at +1 (682) 255-3949 for fast phone estimates in 77056/77057 & nearby Houston areas. View hours & map.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "Contact Summit Dryer Vent Cleaning Tanglewood",
        url: `${SITE_CONFIG.domain}/contact`,
        mainEntity: {
          "@type": "LocalBusiness",
          name: SITE_CONFIG.brandName,
          telephone: SITE_CONFIG.phoneRaw,
          email: SITE_CONFIG.email,
          hasMap: SITE_CONFIG.googleMapsShareUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "Contact Us", item: `${SITE_CONFIG.domain}/contact` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={contactSchema} />

      {/* Phone-First Contact Hero */}
      <section className="bg-[#0F1F38] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Phone-Only Dispatch • Zero Waiting on Forms
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Call Summit Dryer Vent Cleaning Tanglewood
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                We keep scheduling fast and straightforward by phone—no web forms or delayed email
                threads. Tap below to call our Tanglewood line directly for clear upfront pricing
                and same-week service across 77056, 77057, and five nearby Houston markets.
              </p>
              <div className="pt-2">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-lg sm:text-xl shadow-xl shadow-orange-600/30 transition-all hover:scale-[1.02]"
                >
                  <Phone className="w-6 h-6" />
                  Tap to Call {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-5">
              <PhoneCallCard />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Scannable Guide: Problem, When to Call Pro, What to Have Ready */}
      <CallerGuideStrip />

      {/* Direct Dispatch Info + Visible Interactive Map */}
      <section className="py-16 sm:py-20 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <FadeUp className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <h2 className="text-2xl font-extrabold text-[#0F1F38]">
                  Direct Dispatch &amp; Hours
                </h2>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-orange-50 border border-orange-200 hover:bg-orange-100 transition-colors"
                >
                  <span className="w-12 h-12 rounded-xl bg-[#EA580C] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Phone className="w-6 h-6" />
                  </span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                      Tap to Call Directly
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold text-[#0F1F38]">
                      {SITE_CONFIG.phoneDisplay}
                    </div>
                  </div>
                </a>

                <div className="space-y-3 text-sm text-slate-700 pt-1">
                  <p className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#0F1F38]">Hours:</strong> {SITE_CONFIG.hours}
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#0F1F38]">Primary Coverage:</strong> Tanglewood, TX
                      (77056 &amp; 77057) plus Galleria, Uptown, River Oaks, Briargrove, and Memorial.
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#0F1F38]">Commercial Billing / Records:</strong>{" "}
                      {SITE_CONFIG.email}
                    </span>
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <h3 className="text-sm font-bold text-[#0F1F38]">What Happens When You Call</h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                    {[
                      "Share your ZIP code, dryer type, and vent exit (wall, 2nd floor, or roof).",
                      "Get a straightforward upfront phone quote and exact arrival window.",
                      "Our uniformed technician protects floors, clears the full run, and verifies airflow.",
                    ].map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>

            {/* Large Interactive Google Map */}
            <FadeUp delay={0.1} className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-3">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0F1F38] flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#EA580C]" />
                  Summit Dryer Vent Cleaning Tanglewood Map
                </h2>
                <div className="w-full h-96 rounded-2xl overflow-hidden border border-slate-200">
                  <iframe
                    title="Summit Dryer Vent Cleaning Tanglewood Contact Map"
                    src={SITE_CONFIG.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <a
                  href={SITE_CONFIG.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="body-link text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  Open Directions in Google Maps
                  <ExternalLink className="w-3.5 h-3.5 inline" />
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Contextual Internal & External Links Box */}
          <FadeUp className="mt-14">
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0F1F38]">
                Popular Services &amp; Areas Requested by Tanglewood Callers
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Before calling, explore our detailed guides for{" "}
                <Link href="/services/residential-dryer-vent-cleaning" className="body-link">
                  Residential Dryer Vent Cleaning
                </Link>
                ,{" "}
                <Link href="/services/commercial-dryer-vent-cleaning" className="body-link">
                  Commercial Dryer Vent Cleaning
                </Link>
                , and camera-assisted{" "}
                <Link href="/services/dryer-vent-inspection" className="body-link">
                  Dryer Vent Inspection
                </Link>
                . We also publish dedicated neighborhood details across{" "}
                <Link href="/locations" className="body-link">
                  Tanglewood &amp; All Service Areas
                </Link>
                —including{" "}
                <Link href="/locations/galleria-tx" className="body-link">
                  dryer vent cleaning in Galleria
                </Link>{" "}
                and{" "}
                <Link href="/locations/briargrove-tx" className="body-link">
                  dryer vent cleaning in Briargrove
                </Link>
                —plus our{" "}
                <Link href="/faq" className="body-link">
                  10 Dryer Vent Cleaning FAQs
                </Link>
                . For national fire prevention recommendations, review{" "}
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
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}

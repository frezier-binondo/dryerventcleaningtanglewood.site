import React from "react";
import Link from "next/link";
import { Phone, Mail, Clock, MapPin, ExternalLink, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG, EXTERNAL_AUTHORITY_LINKS } from "@/data/siteConfig";
import { ALL_SERVICES } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";

export function Footer() {
  return (
    <footer className="bg-[#0B172A] text-slate-300 border-t border-white/10 pb-20 lg:pb-0">
      {/* Top Footer Map + Brand Feature Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Direct CTA */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label={SITE_CONFIG.brandName}>
              <BrandLogo dark />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              Dedicated residential and commercial dryer vent cleaning, airflow diagnostics, rigid
              metal repair, replacement, rerouting, and inline booster fan service for Tanglewood
              (77056 &amp; 77057) and five neighboring Houston communities.
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2.5 text-white font-bold text-base hover:text-orange-300 transition-colors"
              >
                <span className="w-9 h-9 rounded-lg bg-[#EA580C] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </span>
                {SITE_CONFIG.phoneDisplay}
              </a>
              <p className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </p>
              <p className="flex items-center gap-2.5 text-slate-300">
                <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                <span>{SITE_CONFIG.hours}</span>
              </p>
              <p className="flex items-center gap-2.5 text-emerald-300 text-xs font-medium pt-1">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Every cleaning includes before &amp; after digital airflow verification.
              </p>
            </div>
          </div>

          {/* 9 Service Silos */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Our 9 Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services"
                  className="text-orange-300 hover:text-white underline decoration-orange-400/70 underline-offset-4 font-semibold"
                >
                  All Dryer Vent Services
                </Link>
              </li>
              {ALL_SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="hover:text-orange-300 transition-colors"
                  >
                    {svc.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas & Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Service Areas
            </h3>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <Link
                  href="/locations"
                  className="text-orange-300 hover:text-white underline decoration-orange-400/70 underline-offset-4 font-semibold"
                >
                  Tanglewood, TX (Hub)
                </Link>
              </li>
              {ALL_LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="hover:text-orange-300 transition-colors"
                  >
                    {loc.cityState}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
              Resources
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog" className="hover:text-orange-300 transition-colors">
                  Safety Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-orange-300 transition-colors">
                  10 Dryer Vent FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-orange-300 transition-colors">
                  Contact, Hours &amp; Map
                </Link>
              </li>
              <li>
                <a
                  href={EXTERNAL_AUTHORITY_LINKS.nfpa.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-300 hover:text-white underline decoration-sky-400/70 underline-offset-4"
                >
                  NFPA Safety Guide
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Visible Interactive Google Map in Footer */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-white font-bold text-sm uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-orange-400" />
                Find Us on Google Maps
              </h3>
            </div>
            <div className="w-full h-56 rounded-2xl overflow-hidden border border-white/20 shadow-xl bg-slate-900">
              <iframe
                title="Summit Dryer Vent Cleaning Tanglewood Location Map"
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
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-300 hover:text-white underline decoration-orange-400 underline-offset-4 transition-colors"
            >
              Open Summit Dryer Vent Cleaning Tanglewood in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/sitemap.xml" className="hover:text-orange-300 underline underline-offset-4">
              XML Sitemap
            </Link>
            <Link href="/robots.txt" className="hover:text-orange-300 underline underline-offset-4">
              Robots.txt
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="text-orange-300 font-semibold hover:text-white"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

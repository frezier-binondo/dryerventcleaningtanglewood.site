"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronDown, MapPin, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/siteConfig";
import { ALL_SERVICES } from "@/data/services";
import { ALL_LOCATIONS } from "@/data/locations";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "locations" | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      {/* Top local trust & direct call bar */}
      <div className="bg-[#0F1F38] text-slate-200 text-xs sm:text-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-orange-300 font-medium">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              Serving Tanglewood, TX (77056 / 77057) & Nearby Houston Markets
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              Before &amp; After Airflow Verified
            </span>
          </div>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 font-bold text-white hover:text-orange-300 transition-colors underline decoration-orange-400 decoration-2 underline-offset-4"
          >
            <Phone className="w-3.5 h-3.5 text-orange-400" />
            Call Now: {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            <Link href="/" aria-label={SITE_CONFIG.brandName} className="shrink-0">
              <BrandLogo />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);

                if (item.href === "/services") {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown("services")}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <Link
                        href={item.href}
                        className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                          active
                            ? "nav-link-active bg-orange-50/70"
                            : "text-slate-700 hover:text-[#EA580C] hover:bg-orange-50/50"
                        }`}
                      >
                        {item.label}
                        <ChevronDown className="w-4 h-4" />
                      </Link>
                      <AnimatePresence>
                        {openDropdown === "services" && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.18 }}
                            className="absolute left-0 top-full pt-2 w-[360px] z-50"
                          >
                            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-3 grid grid-cols-1 gap-1">
                              <Link
                                href="/services"
                                className="px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-[#EA580C] bg-orange-50 hover:bg-orange-100 transition-colors"
                              >
                                View All 9 Dryer Vent Services →
                              </Link>
                              {ALL_SERVICES.map((svc) => (
                                <Link
                                  key={svc.slug}
                                  href={`/services/${svc.slug}`}
                                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    pathname === `/services/${svc.slug}`
                                      ? "bg-orange-50 text-[#EA580C] underline decoration-2 underline-offset-4 font-semibold"
                                      : "text-slate-700 hover:bg-slate-50 hover:text-[#EA580C]"
                                  }`}
                                >
                                  {svc.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                if (item.href === "/locations") {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown("locations")}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <Link
                        href={item.href}
                        className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                          active
                            ? "nav-link-active bg-orange-50/70"
                            : "text-slate-700 hover:text-[#EA580C] hover:bg-orange-50/50"
                        }`}
                      >
                        {item.label}
                        <ChevronDown className="w-4 h-4" />
                      </Link>
                      <AnimatePresence>
                        {openDropdown === "locations" && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.18 }}
                            className="absolute left-0 top-full pt-2 w-[290px] z-50"
                          >
                            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-3 grid grid-cols-1 gap-1">
                              <Link
                                href="/locations"
                                className="px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-[#EA580C] bg-orange-50 hover:bg-orange-100 transition-colors"
                              >
                                Tanglewood Hub &amp; All Areas →
                              </Link>
                              {ALL_LOCATIONS.map((loc) => (
                                <Link
                                  key={loc.slug}
                                  href={`/locations/${loc.slug}`}
                                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    pathname === `/locations/${loc.slug}`
                                      ? "bg-orange-50 text-[#EA580C] underline decoration-2 underline-offset-4 font-semibold"
                                      : "text-slate-700 hover:bg-slate-50 hover:text-[#EA580C]"
                                  }`}
                                >
                                  {loc.cityState}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                      active
                        ? "nav-link-active bg-orange-50/70"
                        : "text-slate-700 hover:text-[#EA580C] hover:bg-orange-50/50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm shadow-md shadow-orange-600/20 transition-all hover:scale-[1.02] active:scale-[0.99]"
              >
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl border border-slate-200 text-[#0F1F38] hover:bg-slate-50"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24 }}
              className="lg:hidden overflow-hidden bg-white border-t border-slate-200 shadow-lg"
            >
              <div className="px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-1 gap-1.5">
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                        isActive(item.href)
                          ? "bg-orange-50 text-[#EA580C] underline decoration-2 underline-offset-4"
                          : "text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <p className="px-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    9 Dryer Vent Services
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {ALL_SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/services/${svc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-2 text-sm text-slate-700 hover:text-[#EA580C] rounded-lg hover:bg-orange-50/50"
                      >
                        {svc.shortName}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <p className="px-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Nearby Markets
                  </p>
                  <div className="flex flex-wrap gap-2 px-2">
                    {ALL_LOCATIONS.map((loc) => (
                      <Link
                        key={loc.slug}
                        href={`/locations/${loc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-full bg-slate-100 text-slate-700 hover:bg-orange-100 hover:text-[#EA580C]"
                      >
                        {loc.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-3 flex flex-col gap-2">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-4 rounded-xl bg-[#EA580C] text-white font-extrabold text-base shadow-md"
                  >
                    <Phone className="w-5 h-5" />
                    Tap to Call {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Sticky Bottom One-Tap Call Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#0F1F38]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 shadow-2xl">
        <a
          href={SITE_CONFIG.phoneHref}
          className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-base shadow-lg"
        >
          <Phone className="w-5 h-5 shrink-0" />
          Tap to Call Now: {SITE_CONFIG.phoneDisplay}
        </a>
      </div>
    </>
  );
}

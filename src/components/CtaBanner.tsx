import React from "react";
import Link from "next/link";
import { Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { FadeUp } from "./MotionPrimitives";

export function CtaBanner({
  title = "Ready for Safer Airflow & Faster Single-Cycle Drying?",
  subtitle = "Call Summit Dryer Vent Cleaning Tanglewood for upfront pricing, punctual scheduling across 77056/77057 and nearby Houston neighborhoods, and verified before-and-after airflow readings.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F1F38] via-[#172E52] to-[#0F1F38] p-8 sm:p-12 lg:p-14 text-white shadow-2xl border border-white/10">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#EA580C]/20 blur-3xl pointer-events-none" />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Summit Dryer Vent Cleaning Tanglewood
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                  {title}
                </h2>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {subtitle}
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-base sm:text-lg shadow-xl shadow-orange-600/30 transition-all hover:scale-[1.02]"
                >
                  <Phone className="w-5 h-5 shrink-0" />
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
                >
                  Hours, Map &amp; Call Checklist
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

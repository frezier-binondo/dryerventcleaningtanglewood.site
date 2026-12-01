import React from "react";
import {
  Phone,
  AlertTriangle,
  Wrench,
  ClipboardCheck,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { FadeUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function CallerGuideStrip() {
  return (
    <section className="py-14 sm:py-18 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div className="max-w-2xl space-y-2">
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
              Fast Phone-Only Service • Easy to Scan
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F1F38] tracking-tight">
              Before You Call: Problem, Signs &amp; Quick Checklist
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              No slow web forms or email back-and-forth. Scan the three quick points below and tap
              to speak directly with our Tanglewood team.
            </p>
          </div>
          <a
            href={SITE_CONFIG.phoneHref}
            className="shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-base shadow-lg shadow-orange-600/25 transition-all"
          >
            <Phone className="w-5 h-5" />
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </FadeUp>

        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: The Problem */}
          <StaggerItem className="rounded-2xl bg-[#FAFAF8] border border-slate-200 p-6 sm:p-7 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-[#0F1F38]">
              1. The Problem Behind Your Wall
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your lint trap only catches 70–80% of fibers. The rest mixes with humid Houston air
              inside hidden ductwork, elbows, and roof caps until airflow chokes.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              {[
                "Highly flammable lint packed near heating coils & gas burners",
                "Trapped moisture & heat inflating monthly utility bills",
                "Carbon monoxide backdraft risk on natural-gas dryers",
                "Premature burnout of thermal fuses, belts & heating elements",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Card 2: When Professional Help Is Needed */}
          <StaggerItem className="rounded-2xl bg-[#FAFAF8] border border-slate-200 p-6 sm:p-7 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-orange-100 text-[#EA580C] flex items-center justify-center">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-[#0F1F38]">
              2. When Professional Help Is Needed
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Skip hardware-store rod kits that detach inside bends or puncture foil ducts. Call a
              pro immediately if you notice any of these signs:
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              {[
                "Towels, jeans, or bedding take 2+ cycles to dry",
                "Dryer top feels scorching hot or laundry room turns steamy",
                "Sensor dryers flash 'Check Vent', 'd80', or 'd90' codes",
                "Burning lint odor, chirping birds, or 12+ months since last service",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Card 3: What Callers Should Have Ready */}
          <StaggerItem className="rounded-2xl bg-[#0F1F38] text-white border border-white/10 p-6 sm:p-7 space-y-4 shadow-xl">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-white">
              3. What to Have Ready When Calling
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Having these four quick details handy lets us confirm an exact upfront phone estimate
              in under two minutes:
            </p>
            <ul className="space-y-2 text-sm text-slate-100">
              {[
                "Your ZIP code (77056, 77057, etc.) & neighborhood",
                "Residential home, condo, or commercial spa/salon & dryer count",
                "Where the vent exits (1st-floor wall, 2nd-story wall, or roof)",
                "Symptoms: slow drying, error code, booster fan noise, or bird nest",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                Tap to Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}

import React from "react";
import {
  Phone,
  AlertTriangle,
  Wrench,
  ClipboardCheck,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

interface PhoneCallCardProps {
  areaLabel?: string;
  serviceLabel?: string;
  compact?: boolean;
}

export function PhoneCallCard({
  areaLabel = "Tanglewood, TX (77056 / 77057)",
  serviceLabel = "Dryer Vent Cleaning & Safety Dispatch",
  compact = false,
}: PhoneCallCardProps) {
  return (
    <div
      className={`bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/60 text-slate-900 ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      } space-y-5`}
    >
      <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#EA580C]">
          <ShieldCheck className="w-4 h-4" />
          Phone-Only Direct Dispatch • {areaLabel}
        </span>
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1F38] leading-tight">
          Call Now for {serviceLabel}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Skip waiting on web forms. Speak straight to a local Tanglewood specialist for upfront
          pricing and same-week scheduling.
        </p>
      </div>

      {/* Giant Mobile-First Tap-to-Call CTA */}
      <a
        href={SITE_CONFIG.phoneHref}
        className="w-full flex items-center justify-center gap-3 py-4 px-5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] active:scale-[0.99] text-white font-extrabold text-lg sm:text-xl shadow-xl shadow-orange-600/30 transition-all"
      >
        <Phone className="w-6 h-6 shrink-0" />
        <span>{SITE_CONFIG.phoneDisplay}</span>
      </a>

      <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-600">
        <Clock className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
        <span>{SITE_CONFIG.hours}</span>
      </div>

      {/* Fast Scannable 3-Part Caller Checklist */}
      <div className="pt-4 border-t border-slate-200 space-y-3.5 text-xs sm:text-sm">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#0F1F38]">The Problem:</strong> Lint clogs, crushed foil
            hoses, and bird nests trap scalding moisture—causing long cycles, high bills, and fire
            or CO hazards.
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Wrench className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#0F1F38]">When to Call a Pro:</strong> Towels take 2+ cycles,
            dryer feels hot, <span className="font-semibold">Check Vent / d80</span> code appears,
            roof vent drips, or 12+ months since last cleaning.
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <ClipboardCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#0F1F38]">Have Ready When Calling:</strong> Your ZIP code
            (77056/77057), residential or commercial, gas or electric dryer, and where the vent
            exits (ground wall, 2nd floor, or roof).
          </div>
        </div>
      </div>
    </div>
  );
}

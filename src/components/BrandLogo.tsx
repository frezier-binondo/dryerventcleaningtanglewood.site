import React from "react";

interface BrandLogoProps {
  dark?: boolean;
  compact?: boolean;
}

export function BrandLogo({ dark = false, compact = false }: BrandLogoProps) {
  return (
    <div className="inline-flex items-center gap-3 group">
      <div
        className={`relative flex items-center justify-center rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-105 ${
          compact ? "w-10 h-10" : "w-11 h-11"
        } bg-gradient-to-br from-[#0F1F38] via-[#1D3557] to-[#EA580C] shadow-md ring-1 ring-white/15`}
      >
        <svg
          viewBox="0 0 40 40"
          className="w-7 h-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Mountain peak / Summit icon integrated with clean airflow waves */}
          <path
            d="M6 28L17.5 10L24 20.5L28 14.5L35 28H6Z"
            fill="white"
            fillOpacity="0.95"
          />
          <path
            d="M17.5 10L21.5 16.5L17.5 14.5L14 17L17.5 10Z"
            fill="#FDBA74"
          />
          <path
            d="M7 32C12 29.8 18 29.8 23 32C27 33.8 31 33.5 34 31.8"
            stroke="#FB923C"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? "text-sm sm:text-base" : "text-base sm:text-lg"
          } ${dark ? "text-white" : "text-[#0F1F38]"}`}
        >
          Summit Dryer Vent Cleaning
        </span>
        <span
          className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] ${
            dark ? "text-orange-300" : "text-[#EA580C]"
          }`}
        >
          Tanglewood, TX
        </span>
      </div>
    </div>
  );
}

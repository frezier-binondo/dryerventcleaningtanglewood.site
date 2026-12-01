import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, dark = true }: { items: BreadcrumbItem[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${dark ? "text-slate-400" : "text-slate-400"}`}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span className={dark ? "text-orange-300 font-semibold" : "text-[#EA580C] font-semibold"}>
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={
                    dark
                      ? "text-slate-300 hover:text-orange-300 underline decoration-white/30 underline-offset-4 transition-colors"
                      : "text-slate-600 hover:text-[#EA580C] underline decoration-slate-300 underline-offset-4 transition-colors"
                  }
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

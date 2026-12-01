"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { RichText } from "./RichText";

export interface AccordionItem {
  question: string;
  answer: string;
  category?: string;
}

export function FaqAccordion({
  items,
  defaultOpenAll = false,
}: {
  items: AccordionItem[];
  defaultOpenAll?: boolean;
}) {
  const [openIndices, setOpenIndices] = useState<number[]>(
    defaultOpenAll ? items.map((_, i) => i) : [0]
  );

  const toggle = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? "border-orange-300 bg-white shadow-md shadow-orange-900/5"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-1">
                {item.category && (
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                    {item.category}
                  </span>
                )}
                <h3 className="text-base sm:text-lg font-bold text-[#0F1F38] leading-snug">
                  {item.question}
                </h3>
              </div>
              <span
                className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all ${
                  isOpen ? "bg-[#EA580C] text-white rotate-180" : "bg-slate-100 text-slate-600"
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-slate-100">
                    <RichText
                      text={item.answer}
                      className="text-slate-700 leading-relaxed text-sm sm:text-base"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

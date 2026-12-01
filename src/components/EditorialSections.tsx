import React from "react";
import Image from "next/image";
import { ContentSection } from "@/data/services/types";
import { RichText } from "./RichText";
import { FadeUp } from "./MotionPrimitives";

export function EditorialSections({
  sections,
  alternateImages = true,
}: {
  sections: ContentSection[];
  alternateImages?: boolean;
}) {
  return (
    <div className="space-y-14 sm:space-y-18">
      {sections.map((section, idx) => {
        const hasImage = Boolean(section.image);
        const imageFirst = alternateImages && idx % 2 === 1;

        return (
          <FadeUp key={section.id} delay={0.04}>
            <article id={section.id} className="scroll-mt-28">
              {hasImage ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  <div
                    className={`lg:col-span-7 space-y-4 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38] tracking-tight leading-tight">
                      {section.heading}
                    </h2>
                    <div className="space-y-4">
                      {section.paragraphs.map((p, pIdx) => (
                        <RichText
                          key={pIdx}
                          text={p}
                          className="text-slate-700 text-base leading-[1.8]"
                        />
                      ))}
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      imageFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-100 lg:sticky lg:top-28">
                      <Image
                        src={section.image!}
                        alt={section.imageAlt || section.heading}
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-sm space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1F38] tracking-tight leading-tight">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.paragraphs.map((p, pIdx) => (
                      <RichText
                        key={pIdx}
                        text={p}
                        className="text-slate-700 text-base leading-[1.8]"
                      />
                    ))}
                  </div>
                </div>
              )}
            </article>
          </FadeUp>
        );
      })}
    </div>
  );
}

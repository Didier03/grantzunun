"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Coffee,
  Utensils,
  Sprout,
  MessageCircle,
  BookOpen,
  Download,
  ZoomIn,
  Clock,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useTranslation } from "@/i18n";
import { MenuViewerModal } from "./MenuViewerModal";

export function GastronomySection() {
  const { t } = useTranslation();
  const sec = t.gastronomySection;

  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedMenuIdx, setSelectedMenuIdx] = useState(0);

  const openMenuAt = (idx: number) => {
    setSelectedMenuIdx(idx);
    setViewerOpen(true);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Coffee":
        return <Coffee className="w-5 h-5 text-[#006948]" />;
      case "Utensils":
        return <Utensils className="w-5 h-5 text-[#006948]" />;
      case "Sprout":
        return <Sprout className="w-5 h-5 text-[#006948]" />;
      default:
        return <Utensils className="w-5 h-5 text-[#006948]" />;
    }
  };

  return (
    <section className="w-full py-20 bg-white scroll-mt-24" id="gastronomia">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Interactive 2-Page Menu Showcase + Orchard Highlight */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-neutral-50 border border-neutral-200/80 p-4 sm:p-5 shadow-sm">
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                {sec.menuPages.map((page, idx) => (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => openMenuAt(idx)}
                    className="group text-left flex flex-col focus:outline-none cursor-pointer"
                  >
                    <div className="relative w-full rounded-xl overflow-hidden shadow-md border border-neutral-200 bg-[#fbf2e6] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-[#006948]">
                      <Image
                        src={page.image}
                        alt={`${page.label} - ${page.shortTitle}`}
                        width={page.width}
                        height={page.height}
                        quality={90}
                        sizes="(min-width: 1024px) 230px, 44vw"
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />

                      {/* Interactive Hover / Tap Scrim Badge */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5 sm:p-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-950/80 backdrop-blur-xs text-white text-[11px] font-semibold">
                          <ZoomIn className="w-3 h-3 text-[#85f8c4]" />
                          {sec.previewBadge}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 px-0.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#006948] block">
                        {page.label}
                      </span>
                      <p className="text-xs text-neutral-600 line-clamp-1 mt-0.5">
                        {page.shortTitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Orchard to Table Banner */}
              <div className="mt-4 bg-[#006948] text-white p-3.5 sm:p-4 rounded-xl flex items-start gap-3 border border-emerald-400/30 shadow-xs">
                <div className="p-2 rounded-lg bg-white/10 shrink-0 mt-0.5">
                  <Sprout className="w-4 h-4 text-[#85f8c4]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#85f8c4]">
                    {sec.floatingTagTitle}
                  </p>
                  <p className="text-xs text-emerald-50 mt-0.5 leading-snug">
                    {sec.floatingTagDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy, 3 Pillars, Hours & Menu Actions */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9b3e3b] block mb-2">
              {sec.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-5 font-display">
              {sec.title}
            </h2>
            <p className="text-neutral-600 text-base mb-7 leading-relaxed">
              {sec.description}
            </p>

            {/* 3 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {sec.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/80 hover:bg-neutral-100/70 transition-colors"
                >
                  <div className="mb-2">{getIcon(pillar.iconName)}</div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1 font-display">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Restaurant Hours Strip */}
            <div className="flex items-start sm:items-center gap-2.5 px-4 py-3 rounded-xl bg-emerald-50/60 border border-emerald-900/10 text-xs text-neutral-700 mb-7">
              <Clock className="w-4 h-4 text-[#006948] shrink-0 mt-0.5 sm:mt-0" />
              <div>
                <span className="font-semibold text-neutral-900 mr-1.5">
                  {sec.hoursLabel}:
                </span>
                <span>{sec.hoursSummary}</span>
              </div>
            </div>

            {/* Primary & Secondary Actions: View Menu, Download PDF & WhatsApp */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openMenuAt(0)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#006948] hover:bg-[#005137] text-white rounded-lg text-sm font-semibold transition-all shadow-sm hover:shadow active:scale-95 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#85f8c4]" />
                <span>{sec.viewMenuBtn}</span>
              </button>

              <a
                href={sec.pdfUrl}
                download={sec.pdfDownloadName}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-300 rounded-lg text-sm font-semibold transition-all shadow-2xs active:scale-95"
              >
                <Download className="w-4 h-4 text-[#006948]" />
                <span>{sec.downloadMenuBtn}</span>
              </a>

              <a
                href={getWhatsAppUrl(sec.ctaWhatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 text-[#006948] hover:bg-emerald-50 rounded-lg text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{sec.ctaText}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <MenuViewerModal
        isOpen={viewerOpen}
        initialIndex={selectedMenuIdx}
        onClose={() => setViewerOpen(false)}
      />
    </section>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  ZoomIn,
  ZoomOut,
  ImageDown,
} from "lucide-react";
import { useTranslation } from "@/i18n";

interface MenuViewerModalProps {
  isOpen: boolean;
  initialIndex?: number;
  onClose: () => void;
}

export function MenuViewerModal({
  isOpen,
  initialIndex = 0,
  onClose,
}: MenuViewerModalProps) {
  if (!isOpen) return null;
  return (
    <MenuViewerDialog
      key={initialIndex}
      initialIndex={initialIndex}
      onClose={onClose}
    />
  );
}

function MenuViewerDialog({
  initialIndex,
  onClose,
}: {
  initialIndex: number;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const sec = t.gastronomySection;
  const pages = sec.menuPages;

  const [activeIndex, setActiveIndex] = useState(() =>
    Math.min(Math.max(initialIndex, 0), pages.length - 1)
  );
  const [isZoomed, setIsZoomed] = useState(false);

  const activePage = pages[activeIndex];

  const handleSelectPage = (index: number) => {
    setActiveIndex(index);
    setIsZoomed(false);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + pages.length) % pages.length);
        setIsZoomed(false);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % pages.length);
        setIsZoomed(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, pages.length]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={sec.modal.title}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-4xl h-[94vh] sm:h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-neutral-200 animate-in zoom-in-95 duration-200"
      >
        {/* Header Toolbar */}
        <div className="bg-[#006948] text-white px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-bold font-display truncate">
              {sec.modal.title}
            </h3>
            <p className="text-xs text-emerald-100 truncate hidden sm:block">
              {activePage.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Page Switcher Tabs */}
            <div className="inline-flex rounded-lg bg-black/20 p-1 border border-white/15">
              {pages.map((page, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handleSelectPage(idx)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      selected
                        ? "bg-white text-[#006948] shadow-xs"
                        : "text-emerald-50 hover:bg-white/10"
                    }`}
                  >
                    {page.label}
                  </button>
                );
              })}
            </div>

            {/* Zoom Toggle (Desktop / Tablet helpfulness) */}
            <button
              type="button"
              onClick={() => setIsZoomed((prev) => !prev)}
              aria-label={
                isZoomed ? sec.modal.zoomOutLabel : sec.modal.zoomInLabel
              }
              title={isZoomed ? sec.modal.zoomOutLabel : sec.modal.zoomInLabel}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              {isZoomed ? (
                <>
                  <ZoomOut className="w-3.5 h-3.5" />
                  <span>{sec.modal.zoomOutLabel}</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{sec.modal.zoomInLabel}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={sec.modal.closeAria}
              className="p-1.5 rounded-lg hover:bg-white/15 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Menu Canvas */}
        <div className="relative flex-1 overflow-auto bg-neutral-900/95 flex justify-center items-start p-3 sm:p-6">
          {/* Floating Side Prev/Next Arrows on larger screens */}
          {pages.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  handleSelectPage(
                    (activeIndex - 1 + pages.length) % pages.length
                  )
                }
                aria-label={sec.modal.prevPageAria}
                className="hidden md:flex fixed left-6 lg:left-10 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/90 hover:bg-white text-neutral-900 shadow-lg transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  handleSelectPage((activeIndex + 1) % pages.length)
                }
                aria-label={sec.modal.nextPageAria}
                className="hidden md:flex fixed right-6 lg:right-10 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/90 hover:bg-white text-neutral-900 shadow-lg transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            onClick={() => setIsZoomed((prev) => !prev)}
            className={`transition-all duration-200 rounded-xl overflow-hidden shadow-2xl bg-[#fbf2e6] my-auto ${
              isZoomed
                ? "w-full max-w-[820px] sm:cursor-zoom-out"
                : "w-full max-w-[540px] sm:cursor-zoom-in"
            }`}
          >
            <Image
              src={activePage.image}
              alt={`${activePage.label} - ${activePage.shortTitle}`}
              width={activePage.width}
              height={activePage.height}
              unoptimized
              className="w-full h-auto block select-none"
            />
          </div>
        </div>

        {/* Footer Controls & Download Actions */}
        <div className="bg-white border-t border-neutral-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
          {/* Mobile / Compact Prev-Next & Page Indicator */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                handleSelectPage(
                  (activeIndex - 1 + pages.length) % pages.length
                )
              }
              aria-label={sec.modal.prevPageAria}
              className="p-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-medium text-neutral-600 px-1">
              {sec.modal.pageIndicator} {activeIndex + 1} {sec.modal.ofLabel}{" "}
              {pages.length}
            </span>
            <button
              type="button"
              onClick={() =>
                handleSelectPage((activeIndex + 1) % pages.length)
              }
              aria-label={sec.modal.nextPageAria}
              className="p-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-100 text-neutral-700 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Download Actions */}
          <div className="flex items-center gap-2.5 ml-auto">
            <a
              href={activePage.image}
              download={activePage.downloadName}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-200 hover:bg-neutral-50 text-neutral-700 text-xs font-semibold transition-colors"
            >
              <ImageDown className="w-3.5 h-3.5 text-neutral-500" />
              <span className="hidden sm:inline">
                {sec.modal.downloadPageLabel}
              </span>
            </a>

            <a
              href={sec.pdfUrl}
              download={sec.pdfDownloadName}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#006948] hover:bg-[#005137] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
            >
              <Download className="w-4 h-4 text-[#85f8c4]" />
              <span>{sec.modal.downloadPdfLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

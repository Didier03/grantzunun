"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Trees,
  ArrowRight,
  Ticket,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { TrustBadges } from "./TrustBadges";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useTranslation } from "@/i18n";

type SlidePresentation = "showcase-right" | "cover";

const SLIDE_PRESENTATION: Record<
  string,
  {
    mode: SlidePresentation;
    mobileObjectPosition?: string;
    desktopObjectPosition?: string;
  }
> = {
  "slide-1": {
    mode: "showcase-right",
    mobileObjectPosition: "object-[58%_55%]",
  },
  "slide-2": {
    mode: "cover",
    mobileObjectPosition: "object-center",
    desktopObjectPosition: "object-center",
  },
};

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useTranslation();
  const slides = t.hero.slides;

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearTimeout(timer);
  }, [currentSlide, slides.length]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative w-full min-h-[92vh] flex items-center overflow-hidden bg-neutral-950 pt-24 lg:pt-28">
      {/* Background Slides */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          const config = SLIDE_PRESENTATION[slide.id] ?? {
            mode: "cover" as const,
            mobileObjectPosition: "object-center",
            desktopObjectPosition: "object-center",
          };

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-[1]" : "opacity-0 z-0"
              }`}
            >
              {config.mode === "showcase-right" ? (
                <>
                  {/* Mobile / Tablet: full-bleed framed around the zipliner */}
                  <div
                    className={`lg:hidden absolute inset-0 w-full h-full transition-transform duration-[7000ms] ease-out ${
                      isActive ? "scale-105" : "scale-100"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.caption}
                      fill
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : undefined}
                      sizes="100vw"
                      className={`object-cover ${
                        config.mobileObjectPosition ?? "object-center"
                      }`}
                    />
                  </div>

                  {/* Desktop: ambient blurred jungle fill across the full canvas */}
                  <div className="hidden lg:block absolute inset-0 w-full h-full overflow-hidden">
                    <Image
                      src={slide.image}
                      alt=""
                      fill
                      sizes="100vw"
                      className="object-cover object-center scale-110 blur-2xl opacity-50 brightness-50"
                    />
                  </div>

                  {/* Desktop: crisp uncropped 1:1 showcase seamlessly blended on the right */}
                  <div className="hidden lg:flex absolute inset-x-0 top-[104px] bottom-0 items-center justify-end overflow-hidden">
                    <div
                      className={`relative h-full max-h-[820px] max-w-[49vw] xl:max-w-[53vw] aspect-square transition-transform duration-[7000ms] ease-out ${
                        isActive ? "scale-[1.03]" : "scale-100"
                      }`}
                      style={{
                        WebkitMaskImage:
                          "linear-gradient(to right, transparent 0%, black 14%, black 100%)",
                        maskImage:
                          "linear-gradient(to right, transparent 0%, black 14%, black 100%)",
                      }}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.caption}
                        fill
                        loading={index === 0 ? "eager" : "lazy"}
                        fetchPriority={index === 0 ? "high" : undefined}
                        sizes="(min-width: 1280px) 53vw, (min-width: 1024px) 49vw, 100vw"
                        className="object-contain object-right"
                      />
                    </div>
                  </div>

                  {/* Tailored Scrims for Showcase Slide */}
                  <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-neutral-950/92 via-neutral-950/65 to-neutral-950/55" />
                  <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-neutral-950/95 via-neutral-950/75 via-42% to-transparent to-62%" />
                  <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-950/25" />
                </>
              ) : (
                <>
                  {/* Widescreen full-bleed photo with smooth Ken Burns zoom */}
                  <div
                    className={`absolute inset-0 w-full h-full transition-transform duration-[7000ms] ease-out ${
                      isActive ? "scale-105" : "scale-100"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.caption}
                      fill
                      loading={index === 0 ? "eager" : "lazy"}
                      sizes="100vw"
                      className={`object-cover ${
                        config.desktopObjectPosition ?? "object-center"
                      }`}
                    />
                  </div>

                  {/* Cinematic Scrim & Gradients for Crisp Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/92 via-neutral-950/65 to-neutral-950/15" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-transparent to-neutral-950/35" />
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-[1280px] mx-auto px-6 md:px-12 py-16 lg:py-20 w-full z-10">
        <div className="max-w-xl text-white">
          {/* Park Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#006948]/90 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider mb-6 border border-emerald-400/30 shadow-sm">
            <Trees className="w-4 h-4 text-[#85f8c4]" />
            <span>{t.hero.tagline}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-6 font-display">
            {t.hero.headlinePrefix}{" "}
            <span className="text-[#85f8c4] inline-block drop-shadow-sm">
              {t.hero.brandName}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-neutral-300 font-normal mb-8 max-w-xl leading-relaxed">
            {t.hero.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
            <a
              href={getWhatsAppUrl(t.hero.planVisitWhatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-semibold rounded shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 group active:scale-95"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>{t.hero.planVisitCta}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#paquetes"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded backdrop-blur-sm transition-all duration-200 border border-white/20 active:scale-95"
            >
              <Ticket className="w-4 h-4 text-emerald-300" />
              <span>{t.hero.viewPackagesCta}</span>
            </a>
          </div>

          {/* Trust Badges */}
          <TrustBadges />
        </div>
      </div>

      {/* Carousel Controls & Slide Navigation Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        <button
          type="button"
          onClick={handlePrevSlide}
          aria-label={t.hero.prevSlideAria}
          className="p-1.5 rounded-full bg-neutral-950/50 hover:bg-neutral-950/80 text-white/80 hover:text-white border border-white/15 backdrop-blur-sm transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`${t.hero.slideAriaPrefix} ${index + 1}`}
              aria-current={index === currentSlide ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-[#85f8c4]"
                  : "w-2.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNextSlide}
          aria-label={t.hero.nextSlideAria}
          className="p-1.5 rounded-full bg-neutral-950/50 hover:bg-neutral-950/80 text-white/80 hover:text-white border border-white/15 backdrop-blur-sm transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

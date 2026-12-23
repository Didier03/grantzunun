"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Zap, Leaf, Compass, Mountain, Tent, Star, Bed, Utensils, Sparkles, Feather } from "lucide-react";
import { ParkActivity } from "@/types";
import { getWhatsAppUrl } from "@/lib/whatsapp";

interface ActivityCardProps {
  activity: ParkActivity;
}

type ActivityImageMode = "cover" | "showcase-right";

const ACTIVITY_IMAGE_CONFIG: Record<
  string,
  {
    mode: ActivityImageMode;
    objectPosition?: string;
    mobileObjectPosition?: string;
  }
> = {
  exatlon: {
    mode: "showcase-right",
    mobileObjectPosition: "object-[50%_20%]",
  },
  albercas: {
    mode: "cover",
    objectPosition: "object-[50%_55%]",
  },
};

export function ActivityCard({ activity }: ActivityCardProps) {
  const isImageCard = Boolean(activity.image);
  const imageConfig = ACTIVITY_IMAGE_CONFIG[activity.id] ?? {
    mode: "cover" as const,
    objectPosition: "object-center",
  };

  // Icon mapping
  const renderIcon = () => {
    switch (activity.iconName) {
      case "Zap":
        return <Zap className="w-6 h-6 text-[#006948]" />;
      case "Leaf":
        return <Leaf className="w-6 h-6 text-[#9b3e3b]" />;
      case "Mountain":
        return <Mountain className="w-6 h-6 text-[#006948]" />;
      case "Tent":
        return <Tent className="w-6 h-6 text-[#006948]" />;
      case "Star":
        return <Star className="w-6 h-6 text-[#006948]" />;
      case "Bed":
        return <Bed className="w-6 h-6 text-[#006948]" />;
      case "Utensils":
        return <Utensils className="w-6 h-6 text-[#9b3e3b]" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-[#006948]" />;
      case "Feather":
        return <Feather className="w-6 h-6 text-[#006948]" />;
      default:
        return <Compass className="w-6 h-6 text-[#006948]" />;
    }
  };

  // Determine span classes
  const spanClass =
    activity.colSpan === "full"
      ? "md:col-span-12 min-h-[320px]"
      : activity.colSpan === "two-thirds"
        ? "md:col-span-8 min-h-[380px]"
        : activity.colSpan === "half"
          ? "md:col-span-6 min-h-[300px]"
          : "md:col-span-4 min-h-[300px]";

  const imageSizes =
    activity.colSpan === "full"
      ? "100vw"
      : activity.colSpan === "two-thirds"
        ? "(min-width: 1280px) 780px, (min-width: 768px) 66vw, 100vw"
        : activity.colSpan === "half"
          ? "(min-width: 1280px) 580px, (min-width: 768px) 50vw, 100vw"
          : "(min-width: 1280px) 380px, (min-width: 768px) 33vw, 100vw";

  if (isImageCard) {
    const isShowcaseRight = imageConfig.mode === "showcase-right";

    return (
      <div
        className={`${spanClass} group relative rounded-xl overflow-hidden shadow-sm bg-neutral-950 flex flex-col justify-end p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-1`}
      >
        {activity.image &&
          (isShowcaseRight ? (
            <>
              {/* Mobile / Tablet: top-focused cover so graphic and climbers stay visible */}
              <Image
                src={activity.image}
                alt={activity.title}
                fill
                sizes={imageSizes}
                className={`lg:hidden object-cover ${
                  imageConfig.mobileObjectPosition ?? "object-center"
                } group-hover:scale-105 transition-transform duration-700`}
              />

              {/* Desktop: ambient blurred background matching the photo tones */}
              <Image
                src={activity.image}
                alt=""
                fill
                sizes={imageSizes}
                className="hidden lg:block object-cover object-center scale-110 blur-2xl opacity-45 brightness-50"
              />

              {/* Desktop: full uncropped 1:1 graphic smoothly blended on the right */}
              <div className="hidden lg:flex absolute inset-0 items-center justify-end overflow-hidden pointer-events-none">
                <div
                  className="relative h-full max-w-[52%] aspect-square transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, black 16%, black 100%)",
                    maskImage:
                      "linear-gradient(to right, transparent 0%, black 16%, black 100%)",
                  }}
                >
                  <Image
                    src={activity.image}
                    alt={activity.title}
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 320px, 100vw"
                    className="object-contain object-right"
                  />
                </div>
              </div>

              {/* Tailored Scrims */}
              <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/15" />
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-neutral-950/95 via-neutral-950/80 via-46% to-transparent to-68%" />
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent" />
            </>
          ) : (
            <>
              <Image
                src={activity.image}
                alt={activity.title}
                fill
                sizes={imageSizes}
                className={`object-cover ${
                  imageConfig.objectPosition ?? "object-center"
                } group-hover:scale-105 transition-transform duration-700`}
              />
              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
            </>
          ))}

        <div
          className={`relative z-10 text-white ${
            isShowcaseRight ? "lg:max-w-[52%]" : ""
          }`}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[#006948] text-white text-xs font-semibold uppercase tracking-wider mb-3">
            {activity.category}
          </span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 font-display">
            {activity.title}
          </h3>
          <p
            className={`text-neutral-200 text-sm md:text-base mb-4 leading-relaxed ${
              isShowcaseRight ? "max-w-md" : "max-w-xl"
            }`}
          >
            {activity.description}
          </p>
          <a
            href={getWhatsAppUrl(activity.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#85f8c4] hover:text-white transition-colors group/link"
          >
            <span>{activity.ctaText}</span>
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    );
  }

  // Non-image card (Exatlón, Cacao & Herbolaria)
  return (
    <div
      className={`${spanClass} group rounded-xl overflow-hidden shadow-sm bg-white p-6 md:p-8 flex flex-col justify-between border border-neutral-200/80 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md`}
    >
      <div>
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
            activity.categoryColor === "tertiary" ? "bg-rose-100" : "bg-emerald-100"
          }`}
        >
          {renderIcon()}
        </div>
        <span
          className={`text-xs font-semibold uppercase tracking-wider ${
            activity.categoryColor === "tertiary" ? "text-[#9b3e3b]" : "text-[#565e74]"
          }`}
        >
          {activity.category}
        </span>
        <h3 className="text-xl font-bold text-neutral-900 mt-1 mb-2 font-display">
          {activity.title}
        </h3>
        <p className="text-neutral-600 text-sm leading-relaxed mb-4">
          {activity.description}
        </p>
      </div>

      <a
        href={getWhatsAppUrl(activity.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#006948] hover:text-[#00855d] transition-colors pt-2 group/link"
      >
        <span>{activity.ctaText}</span>
        <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
      </a>
    </div>
  );
}

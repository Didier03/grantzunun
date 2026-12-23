"use client";

import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import {
  PARK_MAPS_URL,
  FACEBOOK_WEB_URL,
  INSTAGRAM_WEB_URL,
  handleSocialDeepLink,
} from "@/lib/social";
import { useTranslation } from "@/i18n";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.474 1.332 4.988L2 22l5.188-1.361a9.932 9.932 0 0 0 4.843 1.258h.004c5.515 0 9.965-4.452 9.965-9.968A9.907 9.907 0 0 0 19.082 4.92 9.905 9.905 0 0 0 12.031 2Zm0 18.216h-.003a8.26 8.26 0 0 1-4.211-1.153l-.302-.179-3.133.822.836-3.053-.197-.313a8.248 8.248 0 0 1-1.273-4.371c0-4.568 3.716-8.284 8.287-8.284 2.213 0 4.293.862 5.857 2.428a8.232 8.232 0 0 1 2.425 5.859c0 4.569-3.717 8.244-8.286 8.244Zm4.545-6.197c-.249-.125-1.473-.727-1.701-.81-.228-.083-.394-.125-.56.125-.166.249-.643.81-.789.976-.145.166-.29.187-.539.062-.249-.125-1.051-.387-2.002-1.235-.74-.66-1.24-1.476-1.385-1.725-.145-.249-.015-.384.109-.508.112-.112.249-.291.374-.436.124-.145.166-.249.249-.415.083-.166.041-.311-.021-.436-.062-.125-.56-1.35-.768-1.848-.202-.485-.407-.419-.56-.427l-.477-.008c-.166 0-.436.062-.664.311-.228.249-.871.851-.871 2.076 0 1.225.892 2.408 1.016 2.574.125.166 1.755 2.68 4.252 3.758.594.256 1.058.409 1.419.524.596.19 1.139.163 1.568.099.478-.071 1.473-.602 1.68-1.183.208-.581.208-1.079.146-1.183-.063-.104-.229-.166-.478-.291Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12Z" />
    </svg>
  );
}

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#f2f4f6] border-t border-neutral-300/70 w-full py-12">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        {/* Brand & Rights */}
        <div className="text-center md:text-left">
          <span className="text-xl font-bold text-neutral-900 block mb-2 font-display">
            El Gran T´Zunun
          </span>
          <p className="text-sm text-neutral-600">
            © {new Date().getFullYear()} El Gran T´Zunun Nature Park.{" "}
            {t.footer.rightsReserved}
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            {t.footer.locationTagline}
          </p>
        </div>

        {/* Navigation & Social Links */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <nav className="flex flex-wrap justify-center md:justify-end gap-5 text-sm font-medium text-neutral-700">
            <Link
              href="/historia"
              className="hover:text-[#006948] transition-colors"
            >
              {t.navbar.institutionalLinks.history}
            </Link>
            <Link
              href="/reglamentos"
              className="hover:text-[#006948] transition-colors"
            >
              {t.navbar.institutionalLinks.rules}
            </Link>
            <Link
              href="/certificaciones"
              className="hover:text-[#006948] transition-colors"
            >
              {t.navbar.institutionalLinks.certifications}
            </Link>
            <Link
              href="/convenios"
              className="hover:text-[#006948] transition-colors"
            >
              {t.navbar.institutionalLinks.alliances}
            </Link>
          </nav>

          <nav className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 text-xs font-medium">
            <a
              href={getWhatsAppUrl(t.footer.directContactMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-neutral-200/90 text-neutral-700 hover:text-[#006948] hover:border-[#006948]/40 shadow-2xs transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#006948]" />
              <span>{t.footer.directContact}</span>
            </a>

            <a
              href={PARK_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.locationAria}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-neutral-200/90 text-neutral-700 hover:text-[#006948] hover:border-[#006948]/40 shadow-2xs transition-all"
            >
              <MapPin className="w-4 h-4 text-[#9b3e3b]" />
              <span>{t.footer.location}</span>
            </a>

            <a
              href={INSTAGRAM_WEB_URL}
              onClick={(e) => handleSocialDeepLink(e, "instagram")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.instagramAria}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-neutral-200/90 text-neutral-700 hover:text-[#E1306C] hover:border-[#E1306C]/35 shadow-2xs transition-all"
            >
              <InstagramIcon className="w-4 h-4 text-[#E1306C]" />
              <span>Instagram</span>
            </a>

            <a
              href={FACEBOOK_WEB_URL}
              onClick={(e) => handleSocialDeepLink(e, "facebook")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.facebookAria}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-neutral-200/90 text-neutral-700 hover:text-[#1877F2] hover:border-[#1877F2]/35 shadow-2xs transition-all"
            >
              <FacebookIcon className="w-4 h-4 text-[#1877F2]" />
              <span>Facebook</span>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

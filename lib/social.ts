import type React from "react";

export const PARK_MAPS_URL = "https://maps.app.goo.gl/VG2ki3WzU7qDrky79";

export const FACEBOOK_WEB_URL =
  "https://www.facebook.com/ElGranTzunun/photos?locale=es_LA";

export const INSTAGRAM_WEB_URL =
  "https://www.instagram.com/elgrantzunun.park/";

export type SocialPlatform = "facebook" | "instagram";

/**
 * Opens Facebook or Instagram in the installed native mobile app when available,
 * falling back cleanly to the official web URL if the app is not installed or on desktop.
 *
 * - Android: Uses official `intent://` URIs with `S.browser_fallback_url` so Android
 *   opens the native Facebook/Instagram app immediately if installed, or silently
 *   loads the web URL if not installed (avoiding mobile browser login walls).
 * - iOS: Allows the native `<a href="https://...">` tap to trigger iOS Universal Links
 *   directly into the installed app without triggering "invalid address" alerts when
 *   the app is absent.
 * - Desktop: Opens the standard web URL in a new tab.
 */
export function handleSocialDeepLink(
  e: React.MouseEvent<HTMLAnchorElement>,
  platform: SocialPlatform
): void {
  if (typeof navigator === "undefined") return;

  const ua = navigator.userAgent || "";
  const isAndroid = /android/i.test(ua);

  if (!isAndroid) {
    return;
  }

  e.preventDefault();
  const encodedFbWeb = encodeURIComponent(FACEBOOK_WEB_URL);
  const encodedIgWeb = encodeURIComponent(INSTAGRAM_WEB_URL);

  const intentUrl =
    platform === "facebook"
      ? `intent://facewebmodal/f?href=${encodedFbWeb}#Intent;package=com.facebook.katana;scheme=fb;S.browser_fallback_url=${encodedFbWeb};end`
      : `intent://instagram.com/_u/elgrantzunun.park/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=${encodedIgWeb};end`;

  window.location.href = intentUrl;
}

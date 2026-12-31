"use client";

import type { MouseEvent, ReactNode } from "react";
import { site } from "@/lib/site";

const webUrl = `https://wa.me/${site.whatsappNumber}`;

/** Opens the chat in the WhatsApp app on Android, or the wa.me page if no app handles it. */
const androidUrl = `intent://send?phone=${site.whatsappNumber}#Intent;scheme=whatsapp;S.browser_fallback_url=${encodeURIComponent(webUrl)};end`;

/**
 * Desktop: opens wa.me in a new tab.
 * Phones: stays in the same tab so the phone can hand over to the WhatsApp app
 * without leaving an empty tab behind.
 */
const WhatsAppLink = ({ className, children }: { className?: string; children: ReactNode }) => {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const ua = navigator.userAgent;
    const isAndroid = /Android/i.test(ua);
    if (!isAndroid && !/iPhone|iPad|iPod/i.test(ua)) return;

    e.currentTarget.target = "_self";
    // Browsers built into other apps (Facebook, Instagram) can't open intent links.
    if (isAndroid && !/; wv\)/.test(ua)) e.currentTarget.href = androidUrl;
  };

  return (
    <a href={webUrl} target="_blank" rel="noopener noreferrer" onClick={handleClick} className={className}>
      {children}
    </a>
  );
};

export default WhatsAppLink;

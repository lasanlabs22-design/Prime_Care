import type { Metadata } from "next";
import { site } from "@/content/site";

/** The share card served from app/opengraph-image.jpg (1200x630). */
const CARD = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Prime Care Hospital, Tirupati: specialist consultants Dr. Vinay Bharadwaj, Dr. Rekha P and Dr. Pavan Chandhar D",
};

/**
 * Per-page link preview (WhatsApp, Facebook, X). A page that sets its own
 * openGraph no longer inherits the root image file, so the card is set here.
 */
export function shareMeta(title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", title, description, url: path, images: [CARD] },
    twitter: { card: "summary_large_image", title, description, images: [CARD.url] },
  };
}

import type { Metadata } from "next";
import { VENUE } from "@/lib/venue";

// The picture Facebook, iMessage and Google show when a page is shared.
// 1200x630 crop of barn-drone-dusk.jpg.
export const OG_IMAGE = {
  url: "/images/og/the-grove-at-defoor-farm.jpg",
  width: 1200,
  height: 630,
  alt: "The Barn at The Grove at DeFoor Farm at dusk, with the lake behind it",
};

/**
 * Title, description, canonical URL and share-preview tags for one page.
 * Next.js replaces `openGraph` wholesale per segment, so every page builds
 * its own here; otherwise a shared link shows the home page's title.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description?: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: VENUE.name,
      locale: "en_US",
      title,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

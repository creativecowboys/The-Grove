import type { Metadata } from "next";
import LegacyPage, { getLegacyEntry } from "@/components/LegacyPage";
import { pageMetadata } from "@/lib/seo";

const SLUG = "essential-tips-for-stress-free-wedding-planning";

export function generateMetadata(): Metadata {
  const entry = getLegacyEntry(SLUG);
  return pageMetadata({
    title: entry?.seoTitle || entry?.title || "The Grove at DeFoor Farm",
    description: entry?.seoDescription || undefined,
    path: `/${SLUG}`,
  });
}

export default function Page() {
  return <LegacyPage slug={SLUG} />;
}

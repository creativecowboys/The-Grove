import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

// The About page is a client component and can't export metadata itself.
export const metadata: Metadata = pageMetadata({
  title: "About | The Grove at DeFoor Farm",
  description:
    "A family-owned event venue in Temple, Georgia — once a working pasture, now centered on a 7,200 sq ft climate-controlled barn overlooking a 6-acre lake.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}

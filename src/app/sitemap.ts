import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/servicii`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/despre`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/zodii`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/atlas`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];
}

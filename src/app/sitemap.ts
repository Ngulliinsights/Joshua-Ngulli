import type { MetadataRoute } from "next";
import { caseStudies, lastUpdated, SITE_URL } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(lastUpdated);
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((study) => ({
      url: `${SITE_URL}/work/${study.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

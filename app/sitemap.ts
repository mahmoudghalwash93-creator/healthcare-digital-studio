import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site.config";
import { getContent } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const content = getContent();
  const lastModified = new Date();

  const demos = content.work.demos
    .filter((demo) => demo.status === "live" && demo.href)
    .map((demo) => ({
      url: `${siteConfig.url}${demo.href}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [
    { url: siteConfig.url, lastModified, changeFrequency: "monthly", priority: 1 },
    ...demos,
  ];
}

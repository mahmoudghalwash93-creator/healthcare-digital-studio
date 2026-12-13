import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site.config";
import { getContent } from "@/lib/content";

export const dynamic = "force-static";

/** Demo slugs that also have an Arabic page at /demos/<slug>/ar/ */
const arabicDemos = ["physiocare", "dentalcraft", "nutrilife", "dermaglow", "dr-alex-morgan"];

export default function sitemap(): MetadataRoute.Sitemap {
  const content = getContent();
  const lastModified = new Date();

  const demos: MetadataRoute.Sitemap = [];
  for (const demo of content.work.demos) {
    if (demo.status !== "live" || !demo.href) continue;
    demos.push({
      url: `${siteConfig.url}${demo.href}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    });
    if (arabicDemos.includes(demo.slug)) {
      demos.push({
        url: `${siteConfig.url}${demo.href}ar/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return [
    { url: siteConfig.url, lastModified, changeFrequency: "monthly", priority: 1 },
    ...demos,
  ];
}

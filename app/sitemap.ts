import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = [
    { url: SITE.url, priority: 1, changeFrequency: "monthly" as const },
    { url: `${SITE.url}/work`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${SITE.url}/about`, priority: 0.7, changeFrequency: "yearly" as const },
    { url: `${SITE.url}/contact`, priority: 0.7, changeFrequency: "yearly" as const },
  ];

  const projects = PROJECTS.map((p) => ({
    url: `${SITE.url}/work/${p.slug}`,
    priority: 0.8,
    changeFrequency: "yearly" as const,
  }));

  return [...pages, ...projects].map((p) => ({ ...p, lastModified: now }));
}

import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const base: MetadataRoute.Sitemap = [
    { url: `${site}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${site}/projects`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  ];
  try {
    const projects = await getProjects();
    const projectEntries: MetadataRoute.Sitemap = projects.map((p) => ({
      url: `${site}/projects/${p.slug}`,
      lastModified: new Date(p.updated_at || p.created_at),
      changeFrequency: "monthly",
      priority: 0.6,
    }));
    return [...base, ...projectEntries];
  } catch {
    return base;
  }
}

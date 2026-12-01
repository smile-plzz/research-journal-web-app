import { MetadataRoute } from "next";
import { getAllWorks } from "@/lib/catalog/queries";
import { getAllProjects } from "@/lib/showcase/queries";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const works = getAllWorks();
  const projects = getAllProjects();
  const baseUrl = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/research`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const workRoutes: MetadataRoute.Sitemap = works.map((w) => ({
    url: `${baseUrl}/works/${w.slug}`,
    lastModified: new Date(w.lastPushedAt),
    changeFrequency: "monthly",
    priority: w.featured ? 0.9 : 0.7,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "weekly",
    priority: p.featured ? 0.9 : p.curated ? 0.8 : 0.5,
  }));

  return [...staticRoutes, ...workRoutes, ...projectRoutes];
}

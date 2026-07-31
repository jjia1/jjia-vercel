import type { MetadataRoute } from "next";

import { projects } from "@/data/projects";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/work", "/research", "/about"];
  const projectRoutes = projects.map((project) =>
    project.slug === "doomed-reasoning"
      ? "/research/doomed-reasoning"
      : `/work/${project.slug}`,
  );

  return [...staticRoutes, ...projectRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route.split("/").length === 2 ? 0.8 : 0.6,
  }));
}

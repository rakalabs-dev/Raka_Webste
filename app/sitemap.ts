import type { MetadataRoute } from "next";
import { flags, site } from "@/lib/site";
import { projects } from "@/app/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/about", "/contact"];

  if (flags.showProof) {
    paths.push(
      "/portfolio",
      ...projects.filter((project) => !project.href).map((project) => `/portfolio/${project.slug}`),
      "/case-studies/ev-crm-automation",
      "/case-studies/autovolt",
    );
  }

  return paths.map((path) => ({ url: `${site.url}${path}` }));
}

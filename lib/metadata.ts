import type { Metadata } from "next";
import { site } from "./site";

/** Unique title, description, canonical URL and social tags for one page. */
export const pageMetadata = (title: string, description: string, path: string): Metadata => ({
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: site.name, type: "website" },
  twitter: { card: "summary", title, description },
});

import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://portzon.vercel.app", lastModified: new Date() }];
}

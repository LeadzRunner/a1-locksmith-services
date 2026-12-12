import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { TOWNS } from "@/data/towns";
import { POSTS } from "@/data/posts";

// No lastModified: we only add honest dates once pages have real content dates.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services/",
    ...SERVICES.map((s) => `/services/${s.slug}/`),
    "/service-areas/",
    ...TOWNS.map((t) => `/service-areas/${t.slug}/`),
    "/gallery/",
    "/faq/",
    "/about-us/",
    "/contact-us/",
    "/blogs/",
    ...POSTS.map((p) => `/blogs/${p.slug}/`),
  ];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}

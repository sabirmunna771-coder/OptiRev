import type { MetadataRoute } from "next";
import { SITE_URL, services, specialties, articles } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services", "/specialties", "/pricing", "/why-optirev", "/free-ar-review", "/resources", "/faq", "/about", "/contact", "/privacy-policy", "/terms", "/hipaa-security",
    ...services.map(s => `/services/${s.slug}`),
    ...specialties.map(s => `/specialties/${s.slug}`),
    ...articles.map(a => `/resources/${a.slug}`)];
  return paths.map(p => ({ url: `${SITE_URL}${p}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8 }));
}
